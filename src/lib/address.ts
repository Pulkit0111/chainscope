const ADDRESS_PATTERN = /^0x[0-9a-fA-F]{40}$/;

export function isValidAddress(input: string): boolean {
  return typeof input === "string" && ADDRESS_PATTERN.test(input);
}