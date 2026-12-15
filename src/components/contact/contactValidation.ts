export type ContactFieldName = "name" | "email" | "message";

export type ContactValues = Record<ContactFieldName, string>;
export type ContactErrors = Partial<Record<ContactFieldName, string>>;

export function validateContactField(
  field: ContactFieldName,
  value: string,
): string {
  const trimmed = value.trim();
  if (field === "name") {
    return trimmed.length < 2 ? "Please enter your name." : "";
  }
  if (field === "email") {
    return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
      ? "Please enter a valid email address."
      : "";
  }
  return trimmed.length < 10 ? "Please add at least 10 characters." : "";
}

export function buildGmailComposeUrl(to: string, values: ContactValues): string {
  const subject = encodeURIComponent(
    `Portfolio enquiry from ${values.name.trim()}`,
  );
  const body = encodeURIComponent(
    `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
  );
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`;
}
