/** Regex that matches the whole (trimmed) text exactly, e.g. "Fiction" but not "Fiction EX". */
export function exactText(text: string): RegExp {
  const escaped = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`^\\s*${escaped}\\s*$`);
}
