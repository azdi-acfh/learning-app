import type { DictionaryBilingualGroup } from "../../types/learning";

const NAMED_HTML_ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&apos;": "'",
  "&nbsp;": " ",
};

/**
 * Decodes HTML entities (e.g. `&#10;`, `&#39;`, `&amp;`) and normalizes whitespace.
 */
export function cleanTranslationText(raw: string): string {
  if (!raw) return "";

  const decodedNumeric = raw
    .replace(/&#(\d+);/g, (_, dec: string) => {
      const code = Number.parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : " ";
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : " ";
    });

  const decodedNamed = decodedNumeric.replace(
    /&(?:amp|lt|gt|quot|apos|nbsp);/gi,
    (match) => NAMED_HTML_ENTITIES[match.toLowerCase()] ?? match
  );

  return decodedNamed.replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim();
}

export function stripParentheticalLabel(word: string): string {
  return word.replace(/\s*\([^)]*\)/g, "").trim();
}

/**
 * Picks the clearest Indonesian/English headline translation for a single word or phrase.
 * When translating a single word, prefers the primary bilingual dictionary entry if
 * the generic machine translation diverges from the dominant dictionary sense
 * (e.g. bare "effect" -> "efek / pengaruh / akibat" instead of verb-biased "memengaruhi").
 */
export function pickBestBilingualTranslation(input: {
  primaryText: string;
  bilingualGroups: DictionaryBilingualGroup[];
  isSingleWord: boolean;
}): string {
  const cleanPrimary = cleanTranslationText(input.primaryText);
  if (!input.isSingleWord || input.bilingualGroups.length === 0) {
    return cleanPrimary;
  }

  const firstGroup = input.bilingualGroups[0];
  const cleanTerms = firstGroup.terms
    .map(cleanTranslationText)
    .filter((term) => term.length > 0);

  if (cleanTerms.length === 0) {
    return cleanPrimary;
  }

  if (cleanPrimary) {
    const normalizedPrimary = cleanPrimary.toLowerCase();
    const matchesFirstGroup = cleanTerms.some((term) => {
      const normTerm = term.toLowerCase();
      return (
        normTerm === normalizedPrimary ||
        normTerm.includes(normalizedPrimary) ||
        normalizedPrimary.includes(normTerm)
      );
    });

    if (matchesFirstGroup) {
      return cleanPrimary;
    }
  }

  return cleanTerms.slice(0, 3).join(" / ");
}

/**
 * Normalizes a lookup word/phrase for consistent local comparison.
 */
export function normalizeLookupPhrase(value: string): string {
  return value
    .replace(/[’‘]/g, "'")
    .replace(/^[\s.,!?;:"()]+|[\s.,!?;:"()]+$/g, "")
    .replace(/,/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/**
 * Strips common leading English articles/introducers so variants like
 * "a piece of cake" or "it's a piece of cake" match "piece of cake".
 */
export function stripLeadingArticles(phrase: string): string {
  const norm = normalizeLookupPhrase(phrase);
  const stripped = norm.replace(/^(?:it's a |it is a |a |an |the |to )+/, "").trim();
  return stripped.length > 0 ? stripped : norm;
}

/**
 * Computes Levenshtein edit distance between two normalized strings.
 */
export function levenshteinDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);

  for (let j = 0; j <= b.length; j += 1) {
    prev[j] = j;
  }

  for (let i = 1; i <= a.length; i += 1) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(
        prev[j] + 1, // deletion
        curr[j - 1] + 1, // insertion
        prev[j - 1] + cost // substitution
      );
    }
    for (let j = 0; j <= b.length; j += 1) {
      prev[j] = curr[j];
    }
  }

  return prev[b.length];
}

const HOMOPHONE_PAIRS: ReadonlyArray<readonly [string, string]> = [
  ["peace", "piece"],
  ["brake", "break"],
  ["whether", "weather"],
  ["tail", "tale"],
  ["steal", "steel"],
  ["wait", "weight"],
  ["waist", "waste"],
  ["loose", "lose"],
  ["sight", "site"],
  ["heal", "heel"],
  ["flour", "flower"],
  ["bare", "bear"],
  ["hear", "here"],
  ["there", "their"],
  ["know", "no"],
  ["write", "right"],
  ["whole", "hole"],
  ["stare", "stair"],
  ["sail", "sale"],
  ["pail", "pale"],
];

const HOMOPHONE_MAP = new Map<string, string>();
for (const [left, right] of HOMOPHONE_PAIRS) {
  HOMOPHONE_MAP.set(left, right);
  HOMOPHONE_MAP.set(right, left);
}

/**
 * Generates candidate multi-word queries by swapping one common English homophone
 * token at a time (e.g. "peace of cake" -> "piece of cake").
 */
export function generateHomophoneVariants(phrase: string): string[] {
  const tokens = normalizeLookupPhrase(phrase).split(" ").filter(Boolean);
  if (tokens.length < 2) return [];

  const variants: string[] = [];
  for (let i = 0; i < tokens.length; i += 1) {
    const swapped = HOMOPHONE_MAP.get(tokens[i]);
    if (!swapped) continue;
    const copy = [...tokens];
    copy[i] = swapped;
    variants.push(copy.join(" "));
  }
  return variants;
}

export interface LocalEntryCandidate {
  word: string;
  aliases?: string[];
}

export interface LocalMatchResult<T extends LocalEntryCandidate> {
  entry: T;
  matchType: "exact" | "variant" | "typo";
}

/**
 * Matches an English lookup query against local entries in four safe passes:
 * 1. Exact match on word or alias
 * 2. Variant match after stripping leading articles ("a piece of cake" -> "piece of cake")
 * 3. Homophone swap on multi-word phrases ("peace of cake" -> "piece of cake")
 * 4. Strict Levenshtein typo match on multi-word phrases only (never fuzzy-matches single words
 *    so valid online words like "planet" aren't falsely coerced to local "plant").
 */
export function findBestLocalEnglishMatch<T extends LocalEntryCandidate>(
  rawQuery: string,
  entries: readonly T[]
): LocalMatchResult<T> | null {
  const normQuery = normalizeLookupPhrase(rawQuery);
  if (!normQuery) return null;

  const getForms = (entry: T): string[] => {
    const forms = [normalizeLookupPhrase(entry.word)];
    if (entry.aliases) {
      for (const alias of entry.aliases) {
        const normAlias = normalizeLookupPhrase(alias);
        if (normAlias) forms.push(normAlias);
      }
    }
    return forms;
  };

  // Pass 1: Exact normalized match
  for (const entry of entries) {
    if (getForms(entry).includes(normQuery)) {
      return { entry, matchType: "exact" };
    }
  }

  // Pass 2: Article-stripped variant match
  const strippedQuery = stripLeadingArticles(normQuery);
  for (const entry of entries) {
    const strippedForms = getForms(entry).map(stripLeadingArticles);
    if (strippedForms.includes(strippedQuery)) {
      return { entry, matchType: "variant" };
    }
  }

  // Passes 3 & 4 apply strictly to multi-word phrases (idioms / expressions)
  const queryWords = strippedQuery.split(" ").filter(Boolean);
  if (queryWords.length < 2) {
    return null;
  }

  // Pass 3: Single-token homophone swap ("peace of cake" -> "piece of cake")
  const homophoneVariants = generateHomophoneVariants(strippedQuery);
  if (homophoneVariants.length > 0) {
    const variantSet = new Set(homophoneVariants.map(stripLeadingArticles));
    for (const entry of entries) {
      const strippedForms = getForms(entry).map(stripLeadingArticles);
      if (strippedForms.some((form) => variantSet.has(form))) {
        return { entry, matchType: "typo" };
      }
    }
  }

  // Pass 4: Strict Levenshtein typo match for multi-word phrases
  if (strippedQuery.length < 8) {
    return null;
  }

  const maxAllowedDistance = queryWords.length >= 3 ? 2 : 1;
  let bestMatch: { entry: T; distance: number } | null = null;

  for (const entry of entries) {
    const strippedForms = getForms(entry).map(stripLeadingArticles);
    for (const form of strippedForms) {
      const formWords = form.split(" ").filter(Boolean);
      if (formWords.length < 2) continue;
      if (Math.abs(formWords.length - queryWords.length) > 1) continue;
      if (Math.abs(form.length - strippedQuery.length) > maxAllowedDistance) {
        continue;
      }

      const distance = levenshteinDistance(strippedQuery, form);
      const maxLen = Math.max(strippedQuery.length, form.length);
      if (
        distance > 0 &&
        distance <= maxAllowedDistance &&
        distance / maxLen <= 0.22
      ) {
        if (!bestMatch || distance < bestMatch.distance) {
          bestMatch = { entry, distance };
        }
      }
    }
  }

  if (bestMatch) {
    return { entry: bestMatch.entry, matchType: "typo" };
  }

  return null;
}
