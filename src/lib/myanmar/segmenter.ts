/**
 * Myanmar Unicode orthographic syllable cluster segmenter and normalizer.
 *
 * Wrapping individual combining marks or virama-stacked consonants in separate
 * DOM spans breaks HarfBuzz/CoreText shaping (producing dotted circles ◌).
 * This module splits Myanmar text into self-contained orthographic clusters
 * and normalizes diacritic ordering so both logical-order and visual-order
 * (pre-posed ေ) typing work seamlessly.
 */

const MYANMAR_BASE_RE = /[\u1000-\u102A\u103F\u1040-\u104F\u1050-\u1055]/;
const MYANMAR_COMBINING_RE =
  /[\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D]/;

const isBase = (ch: string) => MYANMAR_BASE_RE.test(ch);
const isCombining = (ch: string) => MYANMAR_COMBINING_RE.test(ch);

/**
 * Segment a string (typically a word or phrase) into valid visual clusters
 * where each cluster can be rendered inside its own <span> without breaking
 * Myanmar script shaping.
 */
export function segmentMyanmarClusters(text: string): string[] {
  if (!text) return [];

  const chars = Array.from(text);
  const clusters: string[] = [];
  let i = 0;

  while (i < chars.length) {
    const ch = chars[i];

    // If a pre-posed E-vowel (\u1031) appears standalone (e.g. while user is mid-keystroke),
    // keep it as its own temporary token until a consonant follows & normalizes it.
    if (ch === "\u1031" && (i === 0 || !isBase(chars[i - 1]))) {
      let cluster = ch;
      i++;
      while (i < chars.length && isCombining(chars[i])) {
        cluster += chars[i];
        i++;
      }
      clusters.push(cluster);
      continue;
    }

    if (isBase(ch)) {
      let cluster = ch;
      i++;

      while (i < chars.length) {
        const next = chars[i];

        // Kinzi pattern: \u1004\u103A\u1039 + following base consonant
        // e.g. င်္ဂ in မင်္ဂလာ or င်္ကြ in သင်္ကြန်
        if (
          cluster.endsWith("\u1004") &&
          next === "\u103A" &&
          chars[i + 1] === "\u1039" &&
          chars[i + 2] &&
          isBase(chars[i + 2])
        ) {
          cluster += "\u103A\u1039" + chars[i + 2];
          i += 3;
          continue;
        }

        // Direct virama stacking: \u1039 + base consonant (e.g. မ္ဘ in ကမ္ဘာ)
        if (next === "\u1039" && chars[i + 1] && isBase(chars[i + 1])) {
          cluster += "\u1039" + chars[i + 1];
          i += 2;
          continue;
        }

        // Trailing virama while user is mid-typing a stacked cluster
        if (next === "\u1039" && i + 1 >= chars.length) {
          cluster += next;
          i++;
          continue;
        }

        if (isCombining(next)) {
          cluster += next;
          i++;
          continue;
        }

        break;
      }

      clusters.push(cluster);
      continue;
    }

    // Non-Myanmar or stray combining mark: attach stray combining marks if possible,
    // otherwise emit single character (preserving spaces/punctuation cleanly).
    if (isCombining(ch) && clusters.length > 0 && !/\s/.test(clusters[clusters.length - 1])) {
      clusters[clusters.length - 1] += ch;
      i++;
      continue;
    }

    clusters.push(ch);
    i++;
  }

  return clusters;
}

/**
 * Canonicalize Myanmar Unicode ordering within a string:
 * 1. Reorder visual pre-posed E-vowel (\u1031) typed before a base consonant (+ optional medials)
 *    into logical order: Base + Medials + \u1031.
 * 2. Normalize common equivalent vowel/tone combinations (e.g. ု+ိ -> ိ+ု, ့+် -> ်+့, း before tones).
 */
export function normalizeMyanmarOrder(text: string): string {
  if (!text) return "";

  let s = text.normalize("NFC");

  // Reorder visual-order \u1031 ONLY when it is not already preceded by a consonant or medial
  // (so multi-syllable Unicode words like ရွှေအိုး or မေတ္တာ are never corrupted).
  s = s.replace(
    /(^|[^\u1000-\u1021\u103B-\u103E\u103F])\u1031((?:[\u1000-\u1021\u103F])(?:\u103A?\u1039[\u1000-\u1021])?[\u103B-\u103E]*)/g,
    "$1$2\u1031"
  );

  // If user typed Base + \u1031 + Medial (e.g. က + ေ + ျ), move medial before \u1031
  s = s.replace(/\u1031([\u103B-\u103E]+)/g, "$1\u1031");

  // Canonicalize ု/ူ typed before ိ/ီ -> ိ/ီ before ု/ူ (Unicode UTN #11)
  s = s.replace(/([\u102F\u1030])([\u102D\u102E])/g, "$2$1");

  // Canonicalize ာ/ါ typed before ေ -> ေ before ာ/ါ
  s = s.replace(/([\u102B\u102C])\u1031/g, "\u1031$1");

  // Canonicalize း (\u1038) after ်/့, then apply Unicode NFC
  // (which puts aukmyit \u1037 [ccc=7] before asat \u103A [ccc=9]).
  s = s.replace(/\u1038([\u1037\u103A])/g, "$1\u1038");

  return s.normalize("NFC");
}

/**
 * Checks whether a partially typed cluster matches the start of a target cluster,
 * accounting for visual-order typing of pre-posed ေ (\u1031).
 */
export function isClusterPrefixMatch(targetCluster: string, typedCluster: string): boolean {
  if (!typedCluster) return true;

  const normTarget = normalizeMyanmarOrder(targetCluster);
  const normTyped = normalizeMyanmarOrder(typedCluster);

  if (normTarget.startsWith(normTyped)) return true;

  // Visual-order typing: user pressed ေ (\u1031) first before typing the consonant/medial
  if (normTyped === "\u1031" && normTarget.includes("\u1031")) {
    return true;
  }

  // User pressed ေ + partial base (Wait: normalizeMyanmarOrder moves \u1031 after base,
  // e.g. typed "ေက" becomes "ကေ", whereas target might be "ကျော" = "က+ျ+ေ+ာ"!)
  if (normTyped.includes("\u1031") && normTarget.includes("\u1031")) {
    const typedWithoutE = normTyped.replace("\u1031", "");
    const targetWithoutE = normTarget.replace("\u1031", "");
    if (targetWithoutE.startsWith(typedWithoutE)) {
      return true;
    }
  }

  return false;
}

export type ClusterStatus = "pending" | "active" | "correct" | "incorrect" | "extra";

export interface EvaluatedCluster {
  text: string;
  status: ClusterStatus;
  typedText?: string;
}

/**
 * Evaluates a target word against the user's current typed input for that word,
 * returning cluster-level statuses that preserve Myanmar glyph shaping.
 */
export function evaluateWordClusters(
  targetWord: string,
  typedWord: string,
  isWordActive: boolean,
  isWordSubmitted: boolean
): EvaluatedCluster[] {
  const targetClusters = segmentMyanmarClusters(normalizeMyanmarOrder(targetWord));
  const typedClusters = segmentMyanmarClusters(normalizeMyanmarOrder(typedWord));

  const result: EvaluatedCluster[] = [];
  let hasActiveCluster = false;

  for (let i = 0; i < targetClusters.length; i++) {
    const target = targetClusters[i];
    const typed = typedClusters[i];

    if (typed === undefined) {
      if (isWordSubmitted) {
        result.push({ text: target, status: "incorrect" });
      } else if (isWordActive && i === typedClusters.length && !hasActiveCluster) {
        hasActiveCluster = true;
        result.push({ text: target, status: "active" });
      } else {
        result.push({ text: target, status: "pending" });
      }
      continue;
    }

    const exactMatch =
      normalizeMyanmarOrder(target) === normalizeMyanmarOrder(typed);

    if (exactMatch) {
      result.push({ text: target, status: "correct", typedText: typed });
      continue;
    }

    // If this is the last typed cluster and the word is still actively being typed,
    // allow prefix matches (including visual-order ေ) to stay highlighted cleanly instead of flashing red.
    const isCurrentlyComposingThisCluster =
      isWordActive && !isWordSubmitted && i === typedClusters.length - 1;

    if (
      isCurrentlyComposingThisCluster &&
      isClusterPrefixMatch(target, typed)
    ) {
      hasActiveCluster = true;
      result.push({ text: target, status: "active", typedText: typed });
    } else {
      result.push({ text: target, status: "incorrect", typedText: typed });
    }
  }

  // Extra clusters typed past the end of the target word
  if (typedClusters.length > targetClusters.length) {
    for (let j = targetClusters.length; j < typedClusters.length; j++) {
      result.push({ text: typedClusters[j], status: "extra" });
    }
  }

  return result;
}

/**
 * Heuristic check to detect Zawgyi-encoded Burmese text (which uses visual ordering
 * for ေ, uses \u1039 as killer asat instead of virama stacking, and uses code points U+1060..U+1097).
 */
export function looksLikeZawgyi(text: string): boolean {
  if (!text) return false;
  return /[\u1060-\u1097]|(?:^|[\s\u104A\u104B])\u1031|\u1039(?:$|[\s\u102B-\u1038\u104A\u104B])/.test(
    text
  );
}
