export type ContactFieldName = "name" | "email" | "message";

export type ContactValues = Record<ContactFieldName, string>;
export type ContactErrors = Partial<Record<ContactFieldName, string>>;

export const CONTACT_LIMITS = {
  nameMax: 100,
  emailMax: 254,
  messageMax: 2000,
} as const;

export function validateContactField(
  field: ContactFieldName,
  value: string,
): string {
  const trimmed = value.trim();
  if (field === "name") {
    if (trimmed.length < 2) return "Please enter your name.";
    if (trimmed.length > CONTACT_LIMITS.nameMax) {
      return `Name must be ${CONTACT_LIMITS.nameMax} characters or less.`;
    }
    return "";
  }
  if (field === "email") {
    if (
      trimmed.length > CONTACT_LIMITS.emailMax ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
    ) {
      return "Please enter a valid email address.";
    }
    return "";
  }
  if (trimmed.length < 10) return "Please add at least 10 characters.";
  if (trimmed.length > CONTACT_LIMITS.messageMax) {
    return `Message must be ${CONTACT_LIMITS.messageMax} characters or less.`;
  }
  return "";
}
