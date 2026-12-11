"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState, useTransition } from "react";
import { useForm, type FieldErrors, type FieldValues, type Path } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle, SpinnerGap, WarningCircle } from "@phosphor-icons/react";
import { submitForm, type SubmitResult } from "@/app/actions/submit-form";
import {
  CV_ACCEPT,
  CV_MAX_BYTES,
  CV_TYPES,
  fields as allFields,
  formMeta,
  schemas,
  type FieldDef,
  type FormId,
} from "@/forms/definitions";
import { trackEvent } from "@/lib/analytics";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const showPreviewNote = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS !== "false";

const cvSchema = z.custom<FileList>(
  (v) => typeof FileList !== "undefined" && v instanceof FileList && v.length === 1,
  { message: "Attach your CV." },
)
  .refine((v) => !v?.[0] || CV_TYPES.includes(v[0].type), { message: "Your CV must be a PDF or Word document." })
  .refine((v) => !v?.[0] || v[0].size <= CV_MAX_BYTES, { message: "Your CV must be 5 MB or smaller." });

interface LeadFormProps {
  formId: FormId;
  /** Options for select fields whose choices depend on content (e.g. the course list). */
  options?: Record<string, string[]>;
  defaultValues?: Record<string, string>;
  /** Fields whose value is fixed by the page (e.g. the role being applied for). */
  hidden?: string[];
  compact?: boolean;
  /** One row: the field and the submit button side by side, labels visually hidden (home newsletter). */
  inline?: boolean;
  className?: string;
}

const inputBase =
  "block w-full rounded-[var(--radius-button)] border border-steel/80 bg-white px-3.5 py-3 text-body text-charcoal placeholder:text-steel/80 transition-colors hover:border-charcoal focus-visible:border-ruby focus-visible:outline-2 focus-visible:outline-offset-1 aria-[invalid=true]:border-error";

export function LeadForm({ formId, options, defaultValues, hidden = [], compact, inline, className }: LeadFormProps) {
  const uid = useId();
  const meta = formMeta[formId];
  const fieldDefs = allFields[formId];
  const schema = useMemo(
    () => (formId === "job" ? schemas.job.extend({ cv: cvSchema }) : schemas[formId]) as z.ZodObject,
    [formId],
  );

  const {
    register,
    handleSubmit,
    setError,
    reset,
    setFocus,
    formState: { errors },
  } = useForm<FieldValues>({
    resolver: zodResolver(schema),
    defaultValues: { consent: false, ...defaultValues },
    // Focus is moved to the first invalid field in visual order (see onInvalid).
    shouldFocusError: false,
  });

  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<SubmitResult | null>(null);
  /** When the form was rendered; the server rejects implausibly fast submissions (PRD §4.2). */
  const startedAt = useRef(0);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  useEffect(() => {
    if (result?.ok) successRef.current?.focus();
  }, [result]);

  const onSubmit = (values: FieldValues, event?: React.BaseSyntheticEvent) => {
    if (pending) return;
    const fd = new FormData();
    for (const [key, value] of Object.entries(values)) {
      if (value instanceof FileList) {
        if (value[0]) fd.append(key, value[0]);
      } else if (typeof value === "boolean") {
        fd.append(key, value ? "true" : "false");
      } else if (value != null) {
        fd.append(key, String(value));
      }
    }
    const form = event?.target as HTMLFormElement | undefined;
    const honeypot = form?.elements.namedItem("company_website") as HTMLInputElement | null | undefined;
    fd.append("company_website", honeypot?.value ?? "");
    fd.append("_started", String(startedAt.current));
    fd.append("_page", window.location.href);

    startTransition(async () => {
      try {
        const res = await submitForm(formId, fd);
        setResult(res);
        if (res.ok) {
          trackEvent("generate_lead", { form_id: formId });
        } else if (res.fieldErrors) {
          const names = Object.keys(res.fieldErrors);
          names.forEach((name) => setError(name as Path<FieldValues>, { type: "server", message: res.fieldErrors![name] }));
          if (names[0]) setFocus(names[0] as Path<FieldValues>);
        }
      } catch {
        setResult({ ok: false, message: "We couldn’t send your submission just now. Please check your connection and try again." });
      }
    });
  };

  const onInvalid = (errs: FieldErrors) => {
    const first = [...fieldDefs.map((f) => f.name), "consent"].find((name) => errs[name]);
    if (first) setFocus(first as Path<FieldValues>);
  };

  if (result?.ok) {
    return (
      <div
        role="status"
        data-form-success=""
        className={cn("rounded-[var(--radius-card)] border border-success/30 bg-success-bg p-6", className)}
      >
        <div className="flex items-start gap-3">
          <CheckCircle size={28} weight="fill" className="mt-0.5 shrink-0 text-success" aria-hidden="true" />
          <div>
            <h3 ref={successRef} tabIndex={-1} className="text-h3 font-semibold text-obsidian focus:outline-none">
              {meta.successTitle}
            </h3>
            <p className="mt-2 text-charcoal">
              {meta.successText}
              {result.confirmationSent ? " A confirmation has been sent to your email address." : ""}
            </p>
            {result.logOnly && showPreviewNote ? (
              <p className="mt-3 font-mono text-caption text-steel">
                Preview note: no CRM or email provider is connected yet, so this submission was recorded in the server log only.
              </p>
            ) : null}
            <button
              type="button"
              onClick={() => {
                reset();
                setResult(null);
                startedAt.current = Date.now();
              }}
              className="mt-4 text-caption font-semibold text-ruby underline underline-offset-4"
            >
              Send another response
            </button>
          </div>
        </div>
      </div>
    );
  }

  const visibleFields = fieldDefs.filter((f) => !hidden.includes(f.name));
  const consentId = `${uid}-consent`;

  return (
    <form
      noValidate
      onSubmit={(e) => handleSubmit(onSubmit, onInvalid)(e)}
      className={cn("relative", className)}
      aria-describedby={`${uid}-required-note`}
    >
      <p id={`${uid}-required-note`} className={cn("mb-5 text-caption text-steel", (compact || inline) && "sr-only")}>
        Fields marked <span aria-hidden="true" className="font-semibold text-error">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      {result && !result.ok ? (
        <div role="alert" className="mb-5 flex items-start gap-2 rounded-md border border-error/30 bg-error-bg p-4 text-charcoal">
          <WarningCircle size={22} weight="fill" className="mt-0.5 shrink-0 text-error" aria-hidden="true" />
          <p>{result.message}</p>
        </div>
      ) : null}

      <div className={cn(inline ? "flex flex-col gap-3.5 sm:flex-row sm:items-start" : "grid gap-5", !compact && !inline && "sm:grid-cols-2")}>
        {visibleFields.map((f) => (
          <Field
            key={f.name}
            def={{ ...f, options: options?.[f.name] ?? f.options }}
            id={`${uid}-${f.name}`}
            error={errors[f.name]?.message as string | undefined}
            register={register}
            compact={compact}
            inline={inline}
          />
        ))}
        {hidden.map((name) => (
          <input key={name} type="hidden" {...register(name)} />
        ))}
        {inline ? <SubmitButton pending={pending} label={meta.submitLabel} className="min-h-[54px] shrink-0 bg-rich-crimson px-8" /> : null}
      </div>

      {/* Honeypot (PRD §4.2) — hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${uid}-hp`}>Leave this field empty</label>
        <input id={`${uid}-hp`} name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={inline ? "mt-4" : "mt-6"}>
        <div className="flex items-start gap-3">
          <input
            id={consentId}
            type="checkbox"
            {...register("consent")}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${consentId}-error` : undefined}
            className="mt-1 size-5 shrink-0 cursor-pointer accent-ruby"
          />
          <label htmlFor={consentId} className={cn("text-caption", compact || inline ? "text-steel" : "text-charcoal")}>
            {formId === "newsletter"
              ? "I agree to receive the Rubion newsletter and understand I can unsubscribe at any time."
              : formId === "job"
                ? "I agree to Rubion Technologies processing my application, including my CV, for recruitment purposes."
                : "I agree to Rubion Technologies using these details to respond to my inquiry."}{" "}
            <span aria-hidden="true" className="font-semibold text-error">*</span>
            <span className="sr-only">(required)</span>{" "}
            See our{" "}
            <Link href="/privacy-policy" className="font-semibold text-ruby underline underline-offset-2">
              Privacy Policy
            </Link>{" "}
            for how we use and keep your data.
          </label>
        </div>
        {errors.consent ? (
          <FieldError id={`${consentId}-error`} message={errors.consent.message as string} />
        ) : null}
      </div>

      {inline ? null : (
        <SubmitButton pending={pending} label={meta.submitLabel} className={cn("mt-6", compact && "w-full")} />
      )}
    </form>
  );
}

function SubmitButton({ pending, label, className }: { pending: boolean; label: string; className?: string }) {
  return (
    <Button type="submit" disabled={pending} aria-disabled={pending} className={className}>
      {pending ? (
        <>
          <SpinnerGap size={18} className="animate-spin" aria-hidden="true" /> Sending…
        </>
      ) : (
        label
      )}
    </Button>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-start gap-1.5 text-caption font-medium text-error">
      <WarningCircle size={18} weight="fill" className="mt-px shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

function Field({
  def,
  id,
  error,
  register,
  compact,
  inline,
}: {
  def: FieldDef;
  id: string;
  error?: string;
  register: ReturnType<typeof useForm<FieldValues>>["register"];
  compact?: boolean;
  inline?: boolean;
}) {
  const hintId = def.hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const common = {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    "aria-required": def.required || undefined,
  } as const;

  return (
    <div className={cn(inline ? "min-w-0 flex-1" : !compact && !def.half && "sm:col-span-2")}>
      <label htmlFor={id} className={cn("mb-1.5 block text-caption font-semibold text-charcoal", inline && "sr-only")}>
        {def.label}
        {def.required ? (
          <>
            {" "}
            <span aria-hidden="true" className="text-error">*</span>
          </>
        ) : (
          <span className="font-normal text-steel"> (optional)</span>
        )}
      </label>
      {def.hint ? (
        <p id={hintId} className="mb-1.5 text-caption text-steel">
          {def.hint}
        </p>
      ) : null}
      {def.type === "textarea" ? (
        <textarea rows={5} className={inputBase} {...common} {...register(def.name)} />
      ) : def.type === "select" ? (
        <select className={cn(inputBase, "pr-10")} defaultValue="" {...common} {...register(def.name)}>
          <option value="" disabled>
            Select an option
          </option>
          {def.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : def.type === "file" ? (
        <input
          type="file"
          accept={CV_ACCEPT}
          className={cn(
            inputBase,
            "py-2.5 file:mr-4 file:rounded-md file:border-0 file:bg-mist file:px-3 file:py-1.5 file:font-semibold file:text-charcoal",
          )}
          {...common}
          {...register(def.name)}
        />
      ) : (
        <input
          type={def.type}
          autoComplete={def.autoComplete}
          inputMode={def.type === "tel" ? "tel" : undefined}
          placeholder={inline && def.type === "email" ? "Your email address" : undefined}
          className={cn(inputBase, inline && "min-h-[54px] border-steel/60 bg-mist px-4")}
          {...common}
          {...register(def.name)}
        />
      )}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}
