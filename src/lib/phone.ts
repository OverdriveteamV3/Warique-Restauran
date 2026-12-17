/** Strip everything except digits. */
export function digitsOnly(phone: string): string {
  return phone.replace(/\D/g, "");
}

/** Keep at most 10 US national digits; drop a leading country code 1. */
export function normalizeUSPhoneDigits(raw: string): string {
  let digits = digitsOnly(raw);
  if (digits.length > 10 && digits.startsWith("1")) {
    digits = digits.slice(1);
  }
  return digits.slice(0, 10);
}

/** Format digits as (XXX) XXX-XXXX; partial input formats progressively. */
export function formatUSPhone(raw: string): string {
  const d = normalizeUSPhoneDigits(raw);
  if (d.length === 0) return "";
  if (d.length <= 3) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export function isCompleteUSPhone(raw: string): boolean {
  return normalizeUSPhoneDigits(raw).length === 10;
}

/** Place cursor after the Nth digit in a formatted phone string. */
export function caretAfterDigitIndex(formatted: string, digitIndex: number): number {
  if (digitIndex <= 0) return 0;
  let seen = 0;
  for (let i = 0; i < formatted.length; i++) {
    if (/\d/.test(formatted[i]!)) {
      seen++;
      if (seen >= digitIndex) return i + 1;
    }
  }
  return formatted.length;
}