import { useState } from "react";
import { z } from "zod";
import { Loader2, Send, CheckCircle2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .max(20)
    .regex(/^[0-9+\-\s()]+$/, "Digits, +, -, () only"),
  email: z.string().trim().email("Enter a valid email").max(160).optional().or(z.literal("")),
  service: z.string().min(1, "Pick a service"),
  message: z.string().trim().min(10, "Tell us a little about your project").max(1000),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const SERVICES = [
  "Laser cutting",
  "CNC fabrication",
  "Gates and railings",
  "Architectural metal / jaali",
  "Industrial manufacturing",
  "Hot-dip galvanizing",
  "Tubewell fittings",
  "Other",
];

const WHATSAPP_NUMBER = "919125142400";

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const raw = Object.fromEntries(form.entries());
    const parsed = schema.safeParse(raw);

    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setSending(true);
    const d = parsed.data;

    const text =
      `*New enquiry — VEEPEE Engineers*%0A` +
      `*Name:* ${encodeURIComponent(d.name)}%0A` +
      `*Phone:* ${encodeURIComponent(d.phone)}%0A` +
      (d.email ? `*Email:* ${encodeURIComponent(d.email)}%0A` : "") +
      `*Service:* ${encodeURIComponent(d.service)}%0A` +
      `*Details:* ${encodeURIComponent(d.message)}`;

    trackEvent("contact_form_submit", { service: d.service });
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
    setSending(false);
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-3 py-6">
        <CheckCircle2 className="h-5 w-5 text-[color:var(--accent-ink)]" aria-hidden />
        <h3 className="text-[16px] font-medium text-[color:var(--ink)]">Enquiry prepared</h3>
        <p className="max-w-sm text-[14px] leading-relaxed text-[color:var(--ink-soft)]">
          WhatsApp should have opened with your details filled in. If it did not, send the
          drawing directly to{" "}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            className="text-[color:var(--accent-ink)] underline underline-offset-2"
          >
            +91 91251 42400
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mono mt-2 text-[12px] text-[color:var(--ink-muted)] underline underline-offset-2 hover:text-[color:var(--ink)]"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="cf-name" className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]">
          Name
        </label>
        <input
          id="cf-name"
          name="name"
          className="field"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "cf-name-error" : undefined}
        />
        {errors.name ? (
          <p id="cf-name-error" className="mt-1 text-[12px] text-[color:var(--accent-ink)]">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="cf-phone" className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]">
          Phone or WhatsApp
        </label>
        <input
          id="cf-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          className="field"
          autoComplete="tel"
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "cf-phone-error" : undefined}
        />
        {errors.phone ? (
          <p id="cf-phone-error" className="mt-1 text-[12px] text-[color:var(--accent-ink)]">
            {errors.phone}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="cf-email" className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]">
          Email <span className="text-[color:var(--ink-muted)]">(optional)</span>
        </label>
        <input
          id="cf-email"
          name="email"
          type="email"
          className="field"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "cf-email-error" : undefined}
        />
        {errors.email ? (
          <p id="cf-email-error" className="mt-1 text-[12px] text-[color:var(--accent-ink)]">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="cf-service" className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]">
          Service
        </label>
        <select
          id="cf-service"
          name="service"
          className="field"
          defaultValue=""
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? "cf-service-error" : undefined}
        >
          <option value="" disabled>
            Select a service
          </option>
          {SERVICES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {errors.service ? (
          <p id="cf-service-error" className="mt-1 text-[12px] text-[color:var(--accent-ink)]">
            {errors.service}
          </p>
        ) : null}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]">
          What do you need made?
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={4}
          className="field"
          placeholder="Part, material, quantity and deadline. A drawing reference helps."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "cf-message-error" : undefined}
        />
        {errors.message ? (
          <p id="cf-message-error" className="mt-1 text-[12px] text-[color:var(--accent-ink)]">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:col-span-2">
        <button type="submit" className="btn btn-primary" disabled={sending}>
          {sending ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          ) : (
            <Send className="h-4 w-4" aria-hidden />
          )}
          {sending ? "Preparing enquiry" : "Send enquiry on WhatsApp"}
        </button>
        <p className="text-[12px] text-[color:var(--ink-muted)]">
          DXF, DWG, STEP or PDF — attach it in the chat.
        </p>
      </div>
    </form>
  );
}
