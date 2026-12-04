import { normalizeMyanmarOrder } from "./segmenter";

export interface KeyCap {
  code: string;
  key: string;
  shiftKey?: string;
  label: string;
  myanmar: string;
  myanmarShift: string;
  width?: "normal" | "backspace" | "tab" | "caps" | "enter" | "shift" | "space";
}

/**
 * Standard Myanmar3 / Pyidaungsu QWERTY keyboard rows.
 * Matches the Myanmar Unicode national standard layout.
 */
export const KEYBOARD_ROWS: KeyCap[][] = [
  [
    { code: "Backquote", key: "`", shiftKey: "~", label: "`", myanmar: "ၐ", myanmarShift: "ဎ" },
    { code: "Digit1", key: "1", shiftKey: "!", label: "1", myanmar: "၁", myanmarShift: "ဍ" },
    { code: "Digit2", key: "2", shiftKey: "@", label: "2", myanmar: "၂", myanmarShift: "ၒ" },
    { code: "Digit3", key: "3", shiftKey: "#", label: "3", myanmar: "၃", myanmarShift: "ဋ" },
    { code: "Digit4", key: "4", shiftKey: "$", label: "4", myanmar: "၄", myanmarShift: "ၓ" },
    { code: "Digit5", key: "5", shiftKey: "%", label: "5", myanmar: "၅", myanmarShift: "ၔ" },
    { code: "Digit6", key: "6", shiftKey: "^", label: "6", myanmar: "၆", myanmarShift: "ၕ" },
    { code: "Digit7", key: "7", shiftKey: "&", label: "7", myanmar: "၇", myanmarShift: "ရ" },
    { code: "Digit8", key: "8", shiftKey: "*", label: "8", myanmar: "၈", myanmarShift: "*" },
    { code: "Digit9", key: "9", shiftKey: "(", label: "9", myanmar: "၉", myanmarShift: "(" },
    { code: "Digit0", key: "0", shiftKey: ")", label: "0", myanmar: "၀", myanmarShift: ")" },
    { code: "Minus", key: "-", shiftKey: "_", label: "-", myanmar: "-", myanmarShift: "_" },
    { code: "Equal", key: "=", shiftKey: "+", label: "=", myanmar: "=", myanmarShift: "+" },
    { code: "Backspace", key: "Backspace", label: "⌫", myanmar: "", myanmarShift: "", width: "backspace" },
  ],
  [
    { code: "Tab", key: "Tab", label: "Tab", myanmar: "", myanmarShift: "", width: "tab" },
    { code: "KeyQ", key: "q", shiftKey: "Q", label: "Q", myanmar: "ဆ", myanmarShift: "ဈ" },
    { code: "KeyW", key: "w", shiftKey: "W", label: "W", myanmar: "တ", myanmarShift: "ဝ" },
    { code: "KeyE", key: "e", shiftKey: "E", label: "E", myanmar: "န", myanmarShift: "ဣ" },
    { code: "KeyR", key: "r", shiftKey: "R", label: "R", myanmar: "မ", myanmarShift: "၎" },
    { code: "KeyT", key: "t", shiftKey: "T", label: "T", myanmar: "အ", myanmarShift: "ဤ" },
    { code: "KeyY", key: "y", shiftKey: "Y", label: "Y", myanmar: "ပ", myanmarShift: "၌" },
    { code: "KeyU", key: "u", shiftKey: "U", label: "U", myanmar: "က", myanmarShift: "ဥ" },
    { code: "KeyI", key: "i", shiftKey: "I", label: "I", myanmar: "င", myanmarShift: "၍" },
    { code: "KeyO", key: "o", shiftKey: "O", label: "O", myanmar: "သ", myanmarShift: "ဿ" },
    { code: "KeyP", key: "p", shiftKey: "P", label: "P", myanmar: "စ", myanmarShift: "ဏ" },
    { code: "BracketLeft", key: "[", shiftKey: "{", label: "[", myanmar: "ဟ", myanmarShift: "ဧ" },
    { code: "BracketRight", key: "]", shiftKey: "}", label: "]", myanmar: "ဩ", myanmarShift: "ဪ" },
    { code: "Backslash", key: "\\", shiftKey: "|", label: "\\", myanmar: "၏", myanmarShift: "ၑ" },
  ],
  [
    { code: "CapsLock", key: "CapsLock", label: "Caps", myanmar: "", myanmarShift: "", width: "caps" },
    { code: "KeyA", key: "a", shiftKey: "A", label: "A", myanmar: "\u1031", myanmarShift: "ဗ" },
    { code: "KeyS", key: "s", shiftKey: "S", label: "S", myanmar: "\u103B", myanmarShift: "\u103E" },
    { code: "KeyD", key: "d", shiftKey: "D", label: "D", myanmar: "\u102D", myanmarShift: "\u102E" },
    { code: "KeyF", key: "f", shiftKey: "F", label: "F", myanmar: "\u103A", myanmarShift: "\u1039" },
    { code: "KeyG", key: "g", shiftKey: "G", label: "G", myanmar: "\u102B", myanmarShift: "\u103D" },
    { code: "KeyH", key: "h", shiftKey: "H", label: "H", myanmar: "\u1037", myanmarShift: "\u1036" },
    { code: "KeyJ", key: "j", shiftKey: "J", label: "J", myanmar: "\u103C", myanmarShift: "\u1032" },
    { code: "KeyK", key: "k", shiftKey: "K", label: "K", myanmar: "\u102F", myanmarShift: "ဒ" },
    { code: "KeyL", key: "l", shiftKey: "L", label: "L", myanmar: "\u1030", myanmarShift: "ဓ" },
    { code: "Semicolon", key: ";", shiftKey: ":", label: ";", myanmar: "\u1038", myanmarShift: "ဂ" },
    { code: "Quote", key: "'", shiftKey: '"', label: "'", myanmar: "'", myanmarShift: '"' },
    { code: "Enter", key: "Enter", label: "Enter", myanmar: "", myanmarShift: "", width: "enter" },
  ],
  [
    { code: "ShiftLeft", key: "Shift", label: "Shift", myanmar: "", myanmarShift: "", width: "shift" },
    { code: "KeyZ", key: "z", shiftKey: "Z", label: "Z", myanmar: "ဖ", myanmarShift: "ဇ" },
    { code: "KeyX", key: "x", shiftKey: "X", label: "X", myanmar: "ထ", myanmarShift: "ဌ" },
    { code: "KeyC", key: "c", shiftKey: "C", label: "C", myanmar: "ခ", myanmarShift: "ဃ" },
    { code: "KeyV", key: "v", shiftKey: "V", label: "V", myanmar: "လ", myanmarShift: "ဠ" },
    { code: "KeyB", key: "b", shiftKey: "B", label: "B", myanmar: "ဘ", myanmarShift: "ယ" },
    { code: "KeyN", key: "n", shiftKey: "N", label: "N", myanmar: "ည", myanmarShift: "ဉ" },
    { code: "KeyM", key: "m", shiftKey: "M", label: "M", myanmar: "\u102C", myanmarShift: "ဦ" },
    { code: "Comma", key: ",", shiftKey: "<", label: ",", myanmar: ",", myanmarShift: "၊" },
    { code: "Period", key: ".", shiftKey: ">", label: ".", myanmar: ".", myanmarShift: "။" },
    { code: "Slash", key: "/", shiftKey: "?", label: "/", myanmar: "/", myanmarShift: "?" },
    { code: "ShiftRight", key: "Shift", label: "Shift", myanmar: "", myanmarShift: "", width: "shift" },
  ],
  [
    { code: "Space", key: " ", label: "Space", myanmar: "␣", myanmarShift: "␣", width: "space" },
  ],
];

const CHAR_TO_KEY_MAP = new Map<string, string>();
const KEY_HINT_MAP = new Map<
  string,
  { code: string; label: string; shift: boolean; char: string }
>();

for (const row of KEYBOARD_ROWS) {
  for (const cap of row) {
    if (cap.myanmar && cap.key.length === 1) {
      CHAR_TO_KEY_MAP.set(cap.key, cap.myanmar);
      if (!KEY_HINT_MAP.has(cap.myanmar)) {
        KEY_HINT_MAP.set(cap.myanmar, {
          code: cap.code,
          label: cap.label,
          shift: false,
          char: cap.myanmar,
        });
      }
    }
    if (cap.myanmarShift && cap.shiftKey && cap.shiftKey.length === 1) {
      CHAR_TO_KEY_MAP.set(cap.shiftKey, cap.myanmarShift);
      if (!KEY_HINT_MAP.has(cap.myanmarShift)) {
        KEY_HINT_MAP.set(cap.myanmarShift, {
          code: cap.code,
          label: cap.label,
          shift: true,
          char: cap.myanmarShift,
        });
      }
    }
  }
}

// Explicit Space hint
KEY_HINT_MAP.set(" ", {
  code: "Space",
  label: "Space",
  shift: false,
  char: " ",
});

/**
 * Maps a physical QWERTY character key (e.g. 'u', 'A', '&') to Myanmar3 Unicode.
 * Returns null if the key is not mapped (e.g. control keys).
 */
export function mapQwertyKeyToMyanmar(key: string): string | null {
  return CHAR_TO_KEY_MAP.get(key) ?? null;
}

/**
 * Finds the keycap hint for a given Myanmar character (or space).
 */
export function findKeyHintForChar(ch: string) {
  return KEY_HINT_MAP.get(ch) ?? null;
}

/**
 * Determines the next expected Unicode character in `targetWord` given `typedWord`,
 * returning `" "` when the target word is complete and ready for Space.
 */
export function getNextExpectedChar(targetWord: string, typedWord: string): string {
  const normTarget = normalizeMyanmarOrder(targetWord);
  const normTyped = normalizeMyanmarOrder(typedWord);

  if (normTyped === normTarget) {
    return " ";
  }

  const targetChars = Array.from(normTarget);
  const typedChars = Array.from(normTyped);

  // Find longest common prefix
  let idx = 0;
  while (
    idx < targetChars.length &&
    idx < typedChars.length &&
    targetChars[idx] === typedChars[idx]
  ) {
    idx++;
  }

  // If user typed visual-order ေ before the consonant, skip past the ေ mismatch
  if (idx < typedChars.length && typedChars[idx] === "\u1031") {
    const remainingTarget = targetChars.slice(idx).filter((c) => c !== "\u1031");
    return remainingTarget[0] ?? " ";
  }

  return targetChars[idx] ?? " ";
}
