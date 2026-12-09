"use server";

import { headers } from "next/headers";
import { CV_MAX_BYTES, CV_TYPES, formMeta, schemas, type FormId } from "@/forms/definitions";
import { deliverLead } from "@/lib/integrations/leads";
import { isRateLimited } from "@/lib/integrations/rate-limit";

export type SubmitResult =
  | { ok: true; confirmationSent: boolean; logOnly: boolean }
  | { ok: false; message: string; fieldErrors?: Record<string, string> };

const formNames: Record<FormId, string> = {
  consulting: "Consulting inquiry",
  demo: "Product demo request",
  productInterest: "Product interest sign-up",
  partnership: "Government / partnership inquiry",
  training: "Training registration",
  newsletter: "Newsletter subscription",
  general: "General inquiry",
  job: "Job application",
};

/** Minimum time a person takes to complete a form; faster submissions are treated as bots. */
const MIN_FILL_MS = 2500;

export async function submitForm(formId: FormId, formData: FormData): Promise<SubmitResult> {
  if (!(formId in schemas)) return { ok: false, message: "Unknown form." };

  // Honeypot: real visitors never see or fill this field. Pretend success to bots.
  if (String(formData.get("company_website") ?? "").length > 0) {
    return { ok: true, confirmationSent: false, logOnly: true };
  }
  const startedAt = Number(formData.get("_started") ?? 0);
  if (startedAt && Date.now() - startedAt < MIN_FILL_MS) {
    return { ok: true, confirmationSent: false, logOnly: true };
  }

  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (isRateLimited(`${formId}:${ip}`)) {
    return { ok: false, message: "Too many submissions from your connection. Please wait a few minutes and try again." };
  }

  const raw: Record<string, unknown> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string" && !key.startsWith("_") && key !== "company_website") raw[key] = value;
  }

  const parsed = schemas[formId].safeParse(raw);
  const fieldErrors: Record<string, string> = {};
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
  }

  let attachment: { filename: string; contentType: string; content: Buffer } | undefined;
  if (formId === "job") {
    const cv = formData.get("cv");
    if (!(cv instanceof File) || cv.size === 0) {
      fieldErrors.cv = "Attach your CV.";
    } else if (!CV_TYPES.includes(cv.type)) {
      fieldErrors.cv = "Your CV must be a PDF or Word document.";
    } else if (cv.size > CV_MAX_BYTES) {
      fieldErrors.cv = "Your CV must be 5 MB or smaller.";
    } else {
      const safeName = cv.name.replace(/[^\w.\- ]+/g, "_").slice(0, 120);
      attachment = { filename: safeName, contentType: cv.type, content: Buffer.from(await cv.arrayBuffer()) };
    }
  }

  if (!parsed.success || Object.keys(fieldErrors).length) {
    return { ok: false, message: "Please correct the highlighted fields and try again.", fieldErrors };
  }

  const data = Object.fromEntries(
    Object.entries(parsed.data).map(([k, v]) => [k, typeof v === "boolean" ? (v ? "yes" : "no") : String(v ?? "")]),
  );

  try {
    const result = await deliverLead({
      formId,
      formName: formNames[formId],
      team: formMeta[formId].team,
      submittedAt: new Date().toISOString(),
      pageUrl: String(formData.get("_page") ?? ""),
      data,
      attachment,
    });
    return { ok: true, confirmationSent: result.confirmationSent, logOnly: !result.delivered };
  } catch (error) {
    console.error("[lead:delivery-failed]", formId, error);
    return {
      ok: false,
      message: "We couldn’t send your submission just now. Please try again, or email info@rubion.ng.",
    };
  }
}
