"use client";

import React, { useState } from "react";
import { looksLikeZawgyi } from "@/lib/myanmar/segmenter";
import { CloseIcon } from "./Icons";

interface CustomTextModalProps {
  open: boolean;
  initialText: string;
  onClose: () => void;
  onApply: (text: string) => void;
}

const SAMPLE_CUSTOM_TEXT =
  "မင်္ဂလာပါ မြန်မာ စာရိုက် လေ့ကျင့်ခန်း မှ ကြိုဆိုပါတယ် နေ့စဉ် လေ့ကျင့်ခြင်း ဖြင့် လက်ကွက် မြန်ဆန် လာပါမည်";

function CustomTextModalBody({
  initialText,
  onClose,
  onApply,
}: Omit<CustomTextModalProps, "open">) {
  const [draft, setDraft] = useState(initialText || SAMPLE_CUSTOM_TEXT);
  const isZawgyi = looksLikeZawgyi(draft);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border p-6 shadow-2xl"
        style={{
          backgroundColor: "var(--mt-bg)",
          borderColor: "var(--mt-border)",
          color: "var(--mt-text)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-mono text-lg font-semibold">Custom Myanmar Text</h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg cursor-pointer hover:opacity-80"
            style={{ color: "var(--mt-sub)" }}
            aria-label="Close custom text modal"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs font-mono mb-3" style={{ color: "var(--mt-sub)" }}>
          Paste space-separated Myanmar words or phrases to practice.
        </p>

        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={5}
          placeholder="မင်္ဂလာပါ မြန်မာ..."
          className="w-full rounded-xl border p-3.5 font-myanmar text-lg leading-relaxed focus:outline-none resize-none"
          style={{
            backgroundColor: "var(--mt-bg-sub)",
            borderColor: "var(--mt-border)",
            color: "var(--mt-text)",
          }}
        />

        {isZawgyi && (
          <div
            className="mt-3 rounded-lg border px-3 py-2 text-xs font-mono"
            style={{
              backgroundColor: "var(--mt-surface)",
              borderColor: "var(--mt-error)",
              color: "var(--mt-error)",
            }}
          >
            Notice: This text appears to be Zawgyi-encoded. MyanType uses Myanmar
            Unicode (Pyidaungsu/Myanmar3)—please convert to Unicode for accurate
            rendering and key checking.
          </div>
        )}

        <div className="mt-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setDraft(SAMPLE_CUSTOM_TEXT)}
            className="text-xs font-mono cursor-pointer underline underline-offset-4"
            style={{ color: "var(--mt-sub)" }}
          >
            load sample text
          </button>

          <div className="flex items-center gap-2 font-mono text-xs">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border cursor-pointer"
              style={{
                backgroundColor: "var(--mt-bg-sub)",
                borderColor: "var(--mt-border)",
                color: "var(--mt-text)",
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                const cleaned = draft.trim();
                if (cleaned) {
                  onApply(cleaned);
                  onClose();
                }
              }}
              className="px-4 py-2 rounded-lg font-semibold cursor-pointer"
              style={{
                backgroundColor: "var(--mt-main)",
                color: "var(--mt-bg)",
              }}
            >
              Start Practice
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CustomTextModal({
  open,
  initialText,
  onClose,
  onApply,
}: CustomTextModalProps) {
  if (!open) return null;
  return (
    <CustomTextModalBody
      key={initialText}
      initialText={initialText}
      onClose={onClose}
      onApply={onApply}
    />
  );
}
