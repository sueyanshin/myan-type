"use client";

import React from "react";
import { APP_THEMES, ThemeId } from "@/lib/themes";
import { AppSettings, CaretStyle, InputMode } from "@/types/typing";
import { CloseIcon } from "./Icons";

interface ThemeModalProps {
  open: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (updater: (prev: AppSettings) => AppSettings) => void;
}

export function ThemeModal({
  open,
  onClose,
  settings,
  onUpdateSettings,
}: ThemeModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border p-6 shadow-2xl"
        style={{
          backgroundColor: "var(--mt-bg)",
          borderColor: "var(--mt-border)",
          color: "var(--mt-text)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-mono text-lg font-semibold">
            Appearance &amp; Input
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg cursor-pointer hover:opacity-80"
            style={{ color: "var(--mt-sub)" }}
            aria-label="Close settings"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Themes */}
        <div className="mb-5">
          <div className="text-xs font-mono mb-2.5" style={{ color: "var(--mt-sub)" }}>
            theme
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {APP_THEMES.map((theme) => {
              const active = settings.themeId === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() =>
                    onUpdateSettings((prev) => ({
                      ...prev,
                      themeId: theme.id as ThemeId,
                    }))
                  }
                  className="p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all text-left"
                  style={{
                    backgroundColor: theme.colors.bg,
                    borderColor: active
                      ? theme.colors.main
                      : theme.colors.border,
                    color: theme.colors.text,
                    boxShadow: active
                      ? `0 0 0 1px ${theme.colors.main}`
                      : "none",
                  }}
                >
                  <span className="font-mono text-xs font-medium">
                    {theme.name}
                  </span>
                  <div className="flex items-center gap-1">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: theme.colors.main }}
                    />
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: theme.colors.text }}
                    />
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: theme.colors.error }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Caret style */}
        <div className="mb-5">
          <div className="text-xs font-mono mb-2" style={{ color: "var(--mt-sub)" }}>
            caret style
          </div>
          <div className="grid grid-cols-3 gap-2 font-mono text-xs">
            {(["line", "block", "underline"] as CaretStyle[]).map((style) => {
              const active = settings.caretStyle === style;
              return (
                <button
                  key={style}
                  type="button"
                  onClick={() =>
                    onUpdateSettings((prev) => ({ ...prev, caretStyle: style }))
                  }
                  className="py-2 rounded-lg border cursor-pointer capitalize transition-colors"
                  style={{
                    backgroundColor: active
                      ? "var(--mt-surface)"
                      : "var(--mt-bg-sub)",
                    borderColor: active ? "var(--mt-main)" : "var(--mt-border)",
                    color: active ? "var(--mt-main)" : "var(--mt-text)",
                  }}
                >
                  {style}
                </button>
              );
            })}
          </div>
        </div>

        {/* Input mode */}
        <div>
          <div className="text-xs font-mono mb-2" style={{ color: "var(--mt-sub)" }}>
            keyboard input mode
          </div>
          <div className="grid grid-cols-2 gap-2 font-mono text-xs">
            {(
              [
                {
                  id: "myanmar3",
                  title: "Myanmar3 QWERTY",
                  desc: "Type directly on US keyboard",
                },
                {
                  id: "ime",
                  title: "System IME",
                  desc: "Use your OS Myanmar keyboard",
                },
              ] as Array<{ id: InputMode; title: string; desc: string }>
            ).map((opt) => {
              const active = settings.inputMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    onUpdateSettings((prev) => ({ ...prev, inputMode: opt.id }))
                  }
                  className="p-3 rounded-xl border text-left cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active
                      ? "var(--mt-surface)"
                      : "var(--mt-bg-sub)",
                    borderColor: active ? "var(--mt-main)" : "var(--mt-border)",
                  }}
                >
                  <div
                    className="font-semibold"
                    style={{
                      color: active ? "var(--mt-main)" : "var(--mt-text)",
                    }}
                  >
                    {opt.title}
                  </div>
                  <div
                    className="text-[11px] mt-0.5"
                    style={{ color: "var(--mt-sub)" }}
                  >
                    {opt.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
