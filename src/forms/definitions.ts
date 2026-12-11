import { z } from "zod";

/**
 * Form inventory (PRD §4.1). One definition per form drives the client form
 * (React Hook Form + Zod) and the server action's validation, so the two can
 * never drift apart.
 */

export type FormId =
  | "consulting"
  | "demo"
  | "productInterest"
  | "partnership"
  | "training"
  | "newsletter"
  | "general"
  | "job";

export interface FieldDef {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "url" | "textarea" | "select" | "file";
  required: boolean;
  autoComplete?: string;
  options?: string[];
  hint?: string;
  /** Spans one column on wide screens instead of the full row. */
  half?: boolean;
}

const msg = {
  required: "This field is required.",
  email: "Enter a valid email address, like name@organisation.com.",
  phone: "Enter a valid phone number, including the country code if outside Nigeria.",
  url: "Enter a full web address beginning with https://",
};

const text = (max = 120) => z.string().trim().min(1, msg.required).max(max, `Use ${max} characters or fewer.`);
const optionalText = (max = 120) => z.string().trim().max(max, `Use ${max} characters or fewer.`).optional().or(z.literal(""));
const email = z.string().trim().min(1, msg.required).pipe(z.email(msg.email)).pipe(z.string().max(160));
const phone = z
  .string()
  .trim()
  .min(1, msg.required)
  .regex(/^\+?[0-9\s()-]{7,20}$/, msg.phone);
const message = (min = 10) =>
  z.string().trim().min(min, `Please add a little more detail (at least ${min} characters).`).max(3000, "Use 3,000 characters or fewer.");
const choice = (options: readonly string[]) =>
  z.string().refine((v) => options.includes(v), { message: "Choose one of the options." });

/** NDPR consent (PRD §4.2, C3). Accepts a boolean from the browser or "true"/"on" from FormData. */
export const consentSchema = z.preprocess(
  (v) => v === true || v === "true" || v === "on",
  z.literal(true, { error: "Please confirm you agree to Rubion using these details to respond to you." }),
);

export const serviceInterestOptions = [
  "Enterprise IT Consulting & Digital Transformation",
  "Government Technology Solutions",
  "Cybersecurity & Cloud Infrastructure",
  "Technology Distribution & Partnerships",
  "Training, Workshops & Capacity Building",
  "Products & Platforms",
  "Custom Software Development",
  "Managed IT",
  "Technology Partnerships",
  "Security Advisory",
  "Not sure yet",
] as const;

export const timelineOptions = ["As soon as possible", "Within 3 months", "3–6 months", "6–12 months", "Not decided yet"] as const;

export const organisationTypeOptions = [
  "Government ministry, department or agency",
  "Public institution",
  "Technology vendor / manufacturer",
  "Distributor or reseller",
  "Systems integrator",
  "Enterprise",
  "Other",
] as const;

export const partnershipNatureOptions = [
  "Government / institutional collaboration",
  "Technology partnership",
  "Distribution programme / channel partner",
  "Integration partnership",
  "Other",
] as const;

export const deliveryModeOptions = ["In-person", "Virtual", "Hybrid", "No preference"] as const;

export const CV_MAX_BYTES = 5 * 1024 * 1024;
export const CV_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
export const CV_ACCEPT = ".pdf,.doc,.docx";

export const schemas = {
  consulting: z.object({
    fullName: text(),
    jobTitle: text(),
    organisation: text(160),
    email,
    phone,
    serviceInterest: choice(serviceInterestOptions),
    projectTimeline: choice(timelineOptions),
    message: message(),
    consent: consentSchema,
  }),
  demo: z.object({
    fullName: text(),
    organisation: text(160),
    role: text(),
    email,
    phone,
    product: text(160),
    message: message(),
    consent: consentSchema,
  }),
  productInterest: z.object({
    fullName: text(),
    email,
    organisation: optionalText(160),
    message: optionalText(1000),
    consent: consentSchema,
  }),
  partnership: z.object({
    organisationName: text(160),
    organisationType: choice(organisationTypeOptions),
    contactPerson: text(),
    email,
    phone,
    partnershipNature: choice(partnershipNatureOptions),
    message: message(),
    consent: consentSchema,
  }),
  training: z.object({
    fullName: text(),
    email,
    phone,
    organisation: optionalText(160),
    course: text(200),
    deliveryMode: choice(deliveryModeOptions),
    message: optionalText(3000),
    consent: consentSchema,
  }),
  newsletter: z.object({
    email,
    firstName: optionalText(80),
    consent: consentSchema,
  }),
  general: z.object({
    fullName: text(),
    email,
    subject: text(160),
    message: message(),
    consent: consentSchema,
  }),
  job: z.object({
    fullName: text(),
    email,
    phone,
    linkedin: z
      .string()
      .trim()
      .optional()
      .or(z.literal(""))
      .refine((v) => !v || /^https:\/\/([a-z]{2,3}\.)?linkedin\.com\/.+/i.test(v), {
        message: "Enter your LinkedIn profile address, beginning with https://linkedin.com/ or https://www.linkedin.com/",
      }),
    coverNote: message(20),
    /** Set by the page (role title or "General application"); sent as a hidden field. */
    role: text(200),
    consent: consentSchema,
  }),
} satisfies Record<FormId, z.ZodType>;

export type FormValues<T extends FormId> = z.infer<(typeof schemas)[T]>;

export const fields: Record<FormId, FieldDef[]> = {
  consulting: [
    { name: "fullName", label: "Full name", type: "text", required: true, autoComplete: "name", half: true },
    { name: "jobTitle", label: "Job title", type: "text", required: true, autoComplete: "organization-title", half: true },
    { name: "organisation", label: "Organisation", type: "text", required: true, autoComplete: "organization", half: true },
    { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", half: true },
    { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel", half: true, hint: "Include the country code if outside Nigeria." },
    { name: "serviceInterest", label: "Service of interest", type: "select", required: true, options: [...serviceInterestOptions], half: true },
    { name: "projectTimeline", label: "Project timeline", type: "select", required: true, options: [...timelineOptions], half: true },
    { name: "message", label: "How can we help?", type: "textarea", required: true, hint: "Briefly describe your objectives, current situation and any constraints." },
  ],
  demo: [
    { name: "fullName", label: "Full name", type: "text", required: true, autoComplete: "name", half: true },
    { name: "organisation", label: "Organisation", type: "text", required: true, autoComplete: "organization", half: true },
    { name: "role", label: "Role", type: "text", required: true, autoComplete: "organization-title", half: true },
    { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", half: true },
    { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel", half: true },
    { name: "product", label: "Product of interest", type: "text", required: true, half: true },
    { name: "message", label: "What would you like to see in the demo?", type: "textarea", required: true },
  ],
  productInterest: [
    { name: "fullName", label: "Full name", type: "text", required: true, autoComplete: "name", half: true },
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
    { name: "organisation", label: "Organisation", type: "text", required: false, autoComplete: "organization" },
    { name: "message", label: "What problem are you hoping a Rubion product could solve?", type: "textarea", required: false },
  ],
  partnership: [
    { name: "organisationName", label: "Organisation name", type: "text", required: true, autoComplete: "organization", half: true },
    { name: "organisationType", label: "Organisation type", type: "select", required: true, options: [...organisationTypeOptions], half: true },
    { name: "contactPerson", label: "Contact person", type: "text", required: true, autoComplete: "name", half: true },
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
    { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel", half: true },
    { name: "partnershipNature", label: "Nature of inquiry or partnership", type: "select", required: true, options: [...partnershipNatureOptions], half: true },
    { name: "message", label: "Message", type: "textarea", required: true, hint: "Tell us about your organisation and what you would like to explore together." },
  ],
  training: [
    { name: "fullName", label: "Full name", type: "text", required: true, autoComplete: "name", half: true },
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
    { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel", half: true },
    { name: "organisation", label: "Organisation", type: "text", required: false, autoComplete: "organization", half: true },
    { name: "course", label: "Course or programme of interest", type: "select", required: true, options: [], half: true },
    { name: "deliveryMode", label: "Delivery mode preference", type: "select", required: true, options: [...deliveryModeOptions], half: true },
    { name: "message", label: "Anything else we should know?", type: "textarea", required: false },
  ],
  newsletter: [
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
    { name: "firstName", label: "First name", type: "text", required: false, autoComplete: "given-name" },
  ],
  general: [
    { name: "fullName", label: "Full name", type: "text", required: true, autoComplete: "name", half: true },
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
    { name: "subject", label: "Subject", type: "text", required: true },
    { name: "message", label: "Message", type: "textarea", required: true },
  ],
  job: [
    { name: "fullName", label: "Full name", type: "text", required: true, autoComplete: "name", half: true },
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", half: true },
    { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel", half: true },
    { name: "linkedin", label: "LinkedIn profile URL", type: "url", required: false, autoComplete: "url", half: true },
    { name: "cv", label: "CV", type: "file", required: true, hint: "PDF or Word document, up to 5 MB." },
    { name: "coverNote", label: "Cover note", type: "textarea", required: true },
  ],
};

export const formMeta: Record<FormId, { submitLabel: string; successTitle: string; successText: string; team: string }> = {
  consulting: {
    submitLabel: "Send inquiry",
    successTitle: "Thank you — your inquiry has been sent",
    successText: "A member of the Rubion team will review your request and contact you.",
    team: "Sales",
  },
  demo: {
    submitLabel: "Request a demo",
    successTitle: "Thank you — your demo request has been sent",
    successText: "The Rubion team will contact you to arrange a suitable time.",
    team: "Sales",
  },
  productInterest: {
    submitLabel: "Register interest",
    successTitle: "Thank you for your interest",
    successText: "We will let you know when Rubion products are available.",
    team: "Product",
  },
  partnership: {
    submitLabel: "Send inquiry",
    successTitle: "Thank you — your inquiry has been sent",
    successText: "Our business development team will review your inquiry and respond.",
    team: "Business Development",
  },
  training: {
    submitLabel: "Register interest",
    successTitle: "Thank you — your registration has been received",
    successText: "The Rubion training team will contact you with joining instructions and, where applicable, payment details.",
    team: "Training",
  },
  newsletter: {
    submitLabel: "Subscribe",
    successTitle: "You’re subscribed",
    successText: "Thank you for subscribing to Rubion Insights.",
    team: "Marketing",
  },
  general: {
    submitLabel: "Send message",
    successTitle: "Thank you — your message has been sent",
    successText: "We will reply as soon as we can.",
    team: "General",
  },
  job: {
    submitLabel: "Submit application",
    successTitle: "Thank you — your application has been received",
    successText: "Our HR team will review your application and contact you if your experience matches the role.",
    team: "HR",
  },
};
