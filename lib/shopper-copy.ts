/**
 * Storefront-only trimming of product copy. Shopify descriptions and
 * product JSON-LD keep the full text; callers pass a copy of the lines
 * into the page, not into schema.
 */

const SECTION_LABELS = new Set([
  "how to make",
  "ingredients",
  "cold brew",
  "size",
  "storage",
  "why you'll love it",
]);

/** Sections the product page already shows in their own blocks. */
const OMITTED_SECTIONS = new Set(["how to make", "ingredients", "cold brew"]);

function normalize(value: string) {
  return value.replace(/\s+/g, " ").trim().toLowerCase();
}

function sectionLabel(line: string) {
  const normalized = line.replace(/[’‘]/g, "'");
  const match = normalized.match(/^([^:]{1,48}):\s*(.*)$/);
  if (!match) return undefined;
  const name = match[1]?.trim().toLowerCase();
  if (!name || !SECTION_LABELS.has(name)) return undefined;
  return name;
}

/**
 * Drop brew and ingredient lines the page already renders beside the
 * Shopify description. Size, storage, and the "why you'll love it" list stay.
 */
export function shopperDescriptionLines(lines: string[], brewBodies: string[]) {
  const brew = new Set(brewBodies.map(normalize).filter(Boolean));
  let omitting = false;
  const visible: string[] = [];

  for (const line of lines) {
    const label = sectionLabel(line);
    if (label) {
      omitting = OMITTED_SECTIONS.has(label);
      if (omitting) continue;
      visible.push(line);
      continue;
    }
    if (omitting) continue;
    if (brew.has(normalize(line))) continue;
    visible.push(line);
  }

  return visible;
}

/** One ingredients sentence. Keeps the no-coffee-beans fact without repeating it. */
export function shopperIngredients(ingredients: string) {
  const text = ingredients.replace(/\s+/g, " ").trim();
  if (/no coffee beans/i.test(text)) {
    return /[.!?]$/.test(text) ? text : `${text}.`;
  }
  if (!text || /^roasted date seeds\.?$/i.test(text)) {
    return "Roasted date seeds. No coffee beans.";
  }
  return `${text.replace(/\.+$/, "")}. No coffee beans.`;
}
