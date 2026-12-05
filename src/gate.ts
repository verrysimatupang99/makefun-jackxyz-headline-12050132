const MAX_CHARACTERS = 200;

export function assertGateText(text: string): string {
  const normalized = text.normalize("NFC");

  if (normalized.length === 0 || normalized.length > MAX_CHARACTERS) {
    throw new Error(`headline must contain 1-${MAX_CHARACTERS} characters`);
  }
  if (!/\S/u.test(normalized)) {
    throw new Error("headline must contain non-whitespace text");
  }
  if (/[\r\n]/u.test(normalized)) {
    throw new Error("headline must be exactly one line");
  }

  return normalized;
}
