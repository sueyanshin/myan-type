import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  evaluateWordClusters,
  isClusterPrefixMatch,
  looksLikeZawgyi,
  normalizeMyanmarOrder,
  segmentMyanmarClusters,
} from "../segmenter";
import {
  findKeyHintForChar,
  getNextExpectedChar,
  mapQwertyKeyToMyanmar,
} from "../keymap";
import { calculateTypingMetrics } from "../metrics";
import { DRILL_LESSONS } from "../../../data/drills";
import { MYANMAR_QUOTES } from "../../../data/quotes";
import { BEGINNER_WORDS } from "../../../data/words-beginner";
import { STANDARD_WORDS } from "../../../data/words-standard";

describe("Myanmar Unicode segmenter", () => {
  it("keeps stacked virama and kinzi clusters intact", () => {
    assert.deepEqual(segmentMyanmarClusters("မင်္ဂလာပါ"), ["မ", "င်္ဂ", "လာ", "ပါ"]);
    assert.deepEqual(segmentMyanmarClusters("သင်္ကြန်"), ["သ", "င်္ကြ", "န်"]);
    assert.deepEqual(segmentMyanmarClusters("ကမ္ဘာ"), ["က", "မ္ဘာ"]);
    assert.deepEqual(segmentMyanmarClusters("ကျောင်း"), ["ကျော", "င်း"]);
  });

  it("normalizes visual-order ေ vowel and diacritic ordering", () => {
    // Visual order: ေ + က -> က + ေ
    assert.equal(normalizeMyanmarOrder("\u1031\u1000"), "\u1000\u1031");
    // Visual order: ေ + က + ျ -> က + ျ + ေ
    assert.equal(
      normalizeMyanmarOrder("\u1031\u1000\u103B\u102C"),
      "\u1000\u103B\u1031\u102C"
    );
    // ု before ိ -> ိ before ု
    assert.equal(
      normalizeMyanmarOrder("\u1016\u102F\u102D\u1037"),
      "\u1016\u102D\u102F\u1037"
    );
    // Multi-syllable Unicode words with ေ followed by another consonant stay intact
    assert.equal(normalizeMyanmarOrder("ရွှေအိုး"), "ရွှေအိုး");
    assert.equal(normalizeMyanmarOrder("မေတ္တာ"), "မေတ္တာ");
  });

  it("supports visual-order ေ prefix matching during active typing", () => {
    assert.equal(isClusterPrefixMatch("ကျော", "\u1031"), true);
    assert.equal(isClusterPrefixMatch("ကျော", "\u1031က"), true);
    assert.equal(isClusterPrefixMatch("ကျော", "မ"), false);
  });

  it("evaluates active, correct, incorrect, and extra clusters accurately", () => {
    const partial = evaluateWordClusters("မင်္ဂလာ", "မင", true, false);
    assert.equal(partial[0].status, "correct");
    assert.equal(partial[1].status, "active");
    assert.equal(partial[2].status, "pending");

    const extra = evaluateWordClusters("မာ", "မာပါ", true, false);
    assert.equal(extra.length, 2);
    assert.equal(extra[0].status, "correct");
    assert.equal(extra[1].status, "extra");
  });

  it("detects Zawgyi-encoded text while accepting valid Myanmar Unicode", () => {
    assert.equal(looksLikeZawgyi("မင်္ဂလာပါ ကျောင်းသား"), false);
    assert.equal(looksLikeZawgyi("\u1031\u1000\u102C\u1004\u1039\u1038"), true);
    assert.equal(looksLikeZawgyi("\u107E\u1019\u1014\u1039"), true);
  });
});

describe("Myanmar3 / Pyidaungsu keymap", () => {
  it("maps QWERTY keys to standard Myanmar3 characters", () => {
    assert.equal(mapQwertyKeyToMyanmar("u"), "က");
    assert.equal(mapQwertyKeyToMyanmar("r"), "မ");
    assert.equal(mapQwertyKeyToMyanmar("&"), "ရ");
    assert.equal(mapQwertyKeyToMyanmar("a"), "\u1031");
    assert.equal(mapQwertyKeyToMyanmar("f"), "\u103A");
    assert.equal(mapQwertyKeyToMyanmar("F"), "\u1039");
  });

  it("finds key hints and next expected character", () => {
    const next = getNextExpectedChar("မာ", "မ");
    assert.equal(next, "ာ");
    const hint = findKeyHintForChar(next);
    assert.equal(hint?.label, "M");
    assert.equal(hint?.shift, false);

    const spaceNext = getNextExpectedChar("မာ", "မာ");
    assert.equal(spaceNext, " ");
  });
});

describe("Typing metrics", () => {
  it("computes WPM, SPM, accuracy, consistency, and weak clusters", () => {
    const metrics = calculateTypingMetrics({
      targetWords: ["မင်္ဂလာပါ", "မြန်မာ"],
      typedWords: ["မင်္ဂလာပါ", "မြန်မ"],
      activeWordIndex: 1,
      elapsedSeconds: 10,
      totalKeystrokes: 16,
      errorKeystrokes: 2,
      samples: [
        { second: 1, wpm: 30, rawWpm: 32, errors: 0 },
        { second: 2, wpm: 34, rawWpm: 36, errors: 1 },
      ],
    });

    assert.ok(metrics.wpm > 0);
    assert.ok(metrics.spm > 0);
    assert.equal(metrics.accuracy, 88);
    assert.equal(metrics.correctWords, 1);
    assert.equal(metrics.weakClusters[0]?.cluster, "မာ");
  });
});

describe("Myanmar quotes dataset", () => {
  it("has valid canonical Unicode quotes with unique IDs", () => {
    const ids = new Set<string>();
    for (const q of MYANMAR_QUOTES) {
      assert.ok(q.text.trim().length > 0, `Empty quote ${q.id}`);
      assert.equal(ids.has(q.id), false, `Duplicate quote id ${q.id}`);
      ids.add(q.id);
      assert.equal(looksLikeZawgyi(q.text), false, `Zawgyi detected in ${q.id}`);
      assert.equal(
        normalizeMyanmarOrder(q.text),
        q.text.normalize("NFC"),
        `Non-canonical Unicode order in ${q.id}`
      );
    }
  });
});

describe("Myanmar word pools", () => {
  it("contains unique, non-empty, canonical Unicode words in beginner and standard pools", () => {
    for (const [name, pool] of [
      ["beginner", BEGINNER_WORDS],
      ["standard", STANDARD_WORDS],
    ] as const) {
      const seen = new Set<string>();
      for (const word of pool) {
        assert.ok(word.length > 0 && !/\s/.test(word), `Invalid token in ${name}: ${word}`);
        assert.equal(seen.has(word), false, `Duplicate word in ${name}: ${word}`);
        seen.add(word);
        assert.equal(looksLikeZawgyi(word), false, `Zawgyi detected in ${name}: ${word}`);
        assert.equal(
          normalizeMyanmarOrder(word),
          word.normalize("NFC"),
          `Non-canonical Unicode order in ${name}: ${word}`
        );
      }
    }
  });
});

describe("Myanmar drill lessons", () => {
  it("contains valid canonical Unicode tokens and unique drill IDs", () => {
    const ids = new Set<string>();
    for (const lesson of DRILL_LESSONS) {
      assert.equal(ids.has(lesson.id), false, `Duplicate drill id ${lesson.id}`);
      ids.add(lesson.id);
      assert.ok(lesson.tokens.length >= 15, `Too few tokens in ${lesson.id}`);
      for (const token of lesson.tokens) {
        assert.ok(
          token.length > 0 && !/\s/.test(token),
          `Invalid token in drill ${lesson.id}: ${token}`
        );
        assert.equal(
          looksLikeZawgyi(token),
          false,
          `Zawgyi detected in drill ${lesson.id}: ${token}`
        );
        assert.equal(
          normalizeMyanmarOrder(token),
          token.normalize("NFC"),
          `Non-canonical Unicode order in drill ${lesson.id}: ${token}`
        );
      }
    }
  });
});
