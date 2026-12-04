"use client";

import React from "react";
import { CloseIcon } from "./Icons";

interface CheatSheetModalProps {
  open: boolean;
  onClose: () => void;
}

const KEY_GROUPS = [
  {
    title: "Vowels & Tones (Home Row)",
    items: [
      { keys: "a", char: "ေ", note: "Before or after consonant" },
      { keys: "m", char: "ာ", note: "Standard aa" },
      { keys: "g", char: "ါ", note: "Tall aa (ခ ဂ င ဒ ပ ဝ)" },
      { keys: "d / D", char: "ိ / ီ", note: "Short / long i" },
      { keys: "k / l", char: "ု / ူ", note: "Short / long u" },
      { keys: "J", char: "ဲ", note: "Shift+j (ai)" },
      { keys: "H", char: "ံ", note: "Shift+h (anusvara)" },
      { keys: "h", char: "့", note: "Aukmyit (creaky tone)" },
      { keys: ";", char: "း", note: "Visarga (high tone)" },
    ],
  },
  {
    title: "Medials & Stacking",
    items: [
      { keys: "s", char: "ျ", note: "Ya-pin" },
      { keys: "j", char: "ြ", note: "Ya-yit" },
      { keys: "G", char: "ွ", note: "Shift+g (wa-hswe)" },
      { keys: "S", char: "ှ", note: "Shift+s (ha-hto)" },
      { keys: "f", char: "်", note: "Asat (killer)" },
      { keys: "F", char: "္", note: "Shift+f (virama stacker)" },
    ],
  },
  {
    title: "Common Tricky Keys",
    items: [
      { keys: "&", char: "ရ", note: "Shift+7 (ra)" },
      { keys: ":", char: "ဂ", note: "Shift+; (ga)" },
      { keys: "W", char: "ဝ", note: "Shift+w (wa)" },
      { keys: "B", char: "ယ", note: "Shift+b (ya)" },
      { keys: "< / >", char: "၊ / ။", note: "Shift+, / Shift+." },
      { keys: "M", char: "ဦ", note: "Shift+m" },
    ],
  },
];

const EXAMPLES = [
  {
    word: "မင်္ဂလာ",
    keys: "r → i → f → F → : → v → m",
    hint: "Use F (Shift+f) after ် to stack င်္ above ဂ",
  },
  {
    word: "ကျောင်း",
    keys: "a → u → s → m → i → f → ;",
    hint: "You can type a (ေ) either before or after u (က)",
  },
  {
    word: "ရန်ကုန်",
    keys: "& → e → f → u → k → e → f",
    hint: "ရ is on Shift+7 (&)",
  },
];

export function CheatSheetModal({ open, onClose }: CheatSheetModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border p-6 shadow-2xl max-h-[85vh] overflow-y-auto"
        style={{
          backgroundColor: "var(--mt-bg)",
          borderColor: "var(--mt-border)",
          color: "var(--mt-text)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-mono text-lg font-semibold">
              Myanmar3 / Pyidaungsu Layout Guide
            </h2>
            <p className="text-xs font-mono mt-0.5" style={{ color: "var(--mt-sub)" }}>
              Quick reference for tricky keys, stacking, and tone marks
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg cursor-pointer hover:opacity-80"
            style={{ color: "var(--mt-sub)" }}
            aria-label="Close layout guide"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          {KEY_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border p-3.5"
              style={{
                backgroundColor: "var(--mt-bg-sub)",
                borderColor: "var(--mt-border)",
              }}
            >
              <div
                className="text-xs font-mono font-semibold mb-2.5"
                style={{ color: "var(--mt-main)" }}
              >
                {group.title}
              </div>
              <div className="flex flex-col gap-2">
                {group.items.map((item) => (
                  <div
                    key={item.keys}
                    className="flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <kbd
                        className="px-1.5 py-0.5 rounded font-mono text-[11px] shrink-0"
                        style={{ backgroundColor: "var(--mt-surface)" }}
                      >
                        {item.keys}
                      </kbd>
                      <span
                        className="truncate text-[11px] font-mono"
                        style={{ color: "var(--mt-sub)" }}
                      >
                        {item.note}
                      </span>
                    </div>
                    <span className="font-myanmar text-base font-medium shrink-0">
                      {item.char}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          className="rounded-xl border p-4"
          style={{
            backgroundColor: "var(--mt-bg-sub)",
            borderColor: "var(--mt-border)",
          }}
        >
          <div
            className="text-xs font-mono font-semibold mb-3"
            style={{ color: "var(--mt-main)" }}
          >
            Step-by-step Examples
          </div>
          <div className="flex flex-col gap-2.5">
            {EXAMPLES.map((ex) => (
              <div
                key={ex.word}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 border-b last:border-b-0 pb-2 last:pb-0"
                style={{ borderColor: "var(--mt-border)" }}
              >
                <div className="flex items-center gap-3">
                  <span className="font-myanmar text-lg font-medium min-w-[5rem]">
                    {ex.word}
                  </span>
                  <span className="font-mono text-xs" style={{ color: "var(--mt-main)" }}>
                    {ex.keys}
                  </span>
                </div>
                <span className="font-mono text-[11px]" style={{ color: "var(--mt-sub)" }}>
                  {ex.hint}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
