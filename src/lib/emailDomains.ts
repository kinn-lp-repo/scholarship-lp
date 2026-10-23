/**
 * Email domains the enquiry forms accept: the common mail providers, plus
 * institutional addresses. Same list as the DPS sites (their src/lib/lead.ts);
 * keep the two in step.
 */
export const ALLOWED_EMAIL_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "rediffmail.com",
  "outlook.com",
  "hotmail.com",
  "icloud.com",
  "live.com",
  "ymail.com",
  "rocketmail.com",
  "aol.com",
  "protonmail.com",
  "zoho.com",
  "zohomail.com",
  "mail.com",
  "gmx.com",
  "fastmail.com",
];

export const ALLOWED_EMAIL_TLDS = [".edu", ".ac.in", ".gov.in", ".nic.in"];

/** True when the address uses one of the allowed mail providers or ends with an allowed institutional suffix. */
export function isAllowedEmailDomain(email: string): boolean {
  const domain = email.trim().toLowerCase().split("@")[1] ?? "";
  if (!domain) return false;
  return ALLOWED_EMAIL_DOMAINS.includes(domain) || ALLOWED_EMAIL_TLDS.some((tld) => domain.endsWith(tld));
}
