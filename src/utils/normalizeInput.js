export function normalizeInput(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}