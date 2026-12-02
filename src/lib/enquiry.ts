/**
 * Enquiry hand-off. The site has no database for leads: every form composes a
 * plain-text message and opens it in WhatsApp or the visitor's mail client.
 * Encoding the whole body once avoids broken links when a name, company or
 * specification contains `&`, `#`, `+` or a line break.
 */
export type ContactMethod = "whatsapp" | "email";

export function sendEnquiry({
  subject,
  fields,
  contactMethod,
}: {
  subject: string;
  fields: Array<[label: string, value: string]>;
  contactMethod: ContactMethod;
}): ContactMethod {
  const body = [subject, "", ...fields.map(([label, value]) => `${label}: ${value}`)].join("\n");

  if (contactMethod === "email") {
    window.location.href = `mailto:veepeeengr@gmail.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    return "email";
  }

  window.open(
    `https://wa.me/919125142400?text=${encodeURIComponent(body)}`,
    "_blank",
    "noopener,noreferrer",
  );
  return "whatsapp";
}
