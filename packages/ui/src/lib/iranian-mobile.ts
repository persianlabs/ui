import { normalizePersianDigits } from "@workspace/ui/lib/normalize-persian-digits"

/**
 * Normalizes an Iranian mobile phone number to the standard 11-digit local
 * format: 09xxxxxxxxx. Accepts +989121234567, 989121234567, 09121234567,
 * 9121234567, Persian/Arabic-Indic digits, and any non-digit characters
 * around or between them (spaces, dashes, invisible direction marks, ...).
 * Falls back to the cleaned numeric digits when the value can't be shaped
 * into a valid Iranian mobile number.
 */
export function normalizeIranPhone(phone: string | null | undefined) {
  // Drop every non-digit before looking at the prefix: numbers copied from
  // contacts or chat apps often start with invisible direction marks, which
  // would otherwise hide the country code.
  let value = normalizePersianDigits(phone ?? "").replace(/\D/g, "")
  if (value.startsWith("0098")) value = value.slice(4)
  else if (value.startsWith("98")) value = value.slice(2)
  return /^9\d{9}$/.test(value) ? `0${value}` : value
}

/** Validates that the normalized value matches the 09xxxxxxxxx shape. */
export function isValidIranPhone(phone: string | null | undefined) {
  return /^09\d{9}$/.test(normalizeIranPhone(phone))
}

/** Masks a phone number, showing only the first 3 and last 4 digits. */
export function maskIranPhone(phone: string | null | undefined) {
  const normalized = normalizeIranPhone(phone)
  if (!normalized) return phone ?? ""
  return `${normalized.slice(0, 3)}***${normalized.slice(-4)}`
}
