"use client";

import React from "react";
import { DRILL_LESSONS, DrillId } from "@/data/drills";
import { QuoteLength } from "@/data/quotes";
import { TestConfig, TestMode, WordPool } from "@/types/typing";

interface ModeBarProps {
  config: TestConfig;
  onChangeConfig: (updater: (prev: TestConfig) => TestConfig) => void;
  onOpenCustomModal: () => void;
  dimmed?: boolean;
}

const MODES: { id: TestMode; label: string }[] = [
  { id: "time", label: "time" },
  { id: "words", label: "words" },
  { id: "quote", label: "quote" },
  { id: "drill", label: "drill" },
  { id: "custom", label: "custom" },
];

const TIME_OPTIONS: Array<15 | 30 | 60 | 120> = [15, 30, 60, 120];
const WORD_OPTIONS: Array<10 | 25 | 50 | 100> = [10, 25, 50, 100];
const QUOTE_OPTIONS: QuoteLength[] = ["short", "medium", "long"];

export function ModeBar({
  config,
  onChangeConfig,
  onOpenCustomModal,
  dimmed = false,
}: ModeBarProps) {
  return (
    <div
      className={`w-full max-w-4xl mx-auto px-4 transition-opacity duration-300 ${
        dimmed ? "opacity-35 hover:opacity-100" : "opacity-100"
      }`}
    >
      <div
        className="rounded-xl px-3 py-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 text-xs font-mono border"
        style={{
          backgroundColor: "var(--mt-bg-sub)",
          borderColor: "var(--mt-border)",
        }}
      >
        {/* Pool toggle for time & words */}
        {(config.mode === "time" || config.mode === "words") && (
          <>
            <div className="flex items-center gap-1">
              {(["beginner", "standard"] as WordPool[]).map((pool) => {
                const active = config.wordPool === pool;
                return (
                  <button
                    key={pool}
                    type="button"
                    onClick={() =>
                      onChangeConfig((prev) => ({ ...prev, wordPool: pool }))
                    }
                    className="px-2 py-1 rounded-md transition-colors cursor-pointer"
                    style={{
                      color: active ? "var(--mt-main)" : "var(--mt-sub)",
                      backgroundColor: active ? "var(--mt-surface)" : "transparent",
                    }}
                  >
                    {pool}
                  </button>
                );
              })}
            </div>
            <span className="h-4 w-px mx-1" style={{ backgroundColor: "var(--mt-border)" }} />
          </>
        )}

        {/* Primary Modes */}
        <div className="flex items-center gap-1">
          {MODES.map((m) => {
            const active = config.mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  if (m.id === "custom" && !config.customText.trim()) {
                    onOpenCustomModal();
                  }
                  onChangeConfig((prev) => ({ ...prev, mode: m.id }));
                }}
                className="px-2.5 py-1 rounded-md transition-colors cursor-pointer font-medium"
                style={{
                  color: active ? "var(--mt-main)" : "var(--mt-sub)",
                  backgroundColor: active ? "var(--mt-surface)" : "transparent",
                }}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <span className="h-4 w-px mx-1" style={{ backgroundColor: "var(--mt-border)" }} />

        {/* Sub-options */}
        {config.mode === "time" && (
          <div className="flex items-center gap-1">
            {TIME_OPTIONS.map((sec) => {
              const active = config.timeLimit === sec;
              return (
                <button
                  key={sec}
                  type="button"
                  onClick={() =>
                    onChangeConfig((prev) => ({ ...prev, timeLimit: sec }))
                  }
                  className="px-2 py-1 rounded-md transition-colors cursor-pointer"
                  style={{
                    color: active ? "var(--mt-main)" : "var(--mt-sub)",
                  }}
                >
                  {sec}s
                </button>
              );
            })}
          </div>
        )}

        {config.mode === "words" && (
          <div className="flex items-center gap-1">
            {WORD_OPTIONS.map((cnt) => {
              const active = config.wordCount === cnt;
              return (
                <button
                  key={cnt}
                  type="button"
                  onClick={() =>
                    onChangeConfig((prev) => ({ ...prev, wordCount: cnt }))
                  }
                  className="px-2 py-1 rounded-md transition-colors cursor-pointer"
                  style={{
                    color: active ? "var(--mt-main)" : "var(--mt-sub)",
                  }}
                >
                  {cnt}
                </button>
              );
            })}
          </div>
        )}

        {config.mode === "quote" && (
          <div className="flex items-center gap-1">
            {QUOTE_OPTIONS.map((len) => {
              const active = config.quoteLength === len;
              return (
                <button
                  key={len}
                  type="button"
                  onClick={() =>
                    onChangeConfig((prev) => ({ ...prev, quoteLength: len }))
                  }
                  className="px-2 py-1 rounded-md transition-colors cursor-pointer"
                  style={{
                    color: active ? "var(--mt-main)" : "var(--mt-sub)",
                  }}
                >
                  {len}
                </button>
              );
            })}
          </div>
        )}

        {config.mode === "drill" && (
          <div className="flex items-center gap-1 flex-wrap justify-center">
            {DRILL_LESSONS.map((d) => {
              const active = config.drillId === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() =>
                    onChangeConfig((prev) => ({
                      ...prev,
                      drillId: d.id as DrillId,
                    }))
                  }
                  className="px-2 py-1 rounded-md transition-colors cursor-pointer"
                  style={{
                    color: active ? "var(--mt-main)" : "var(--mt-sub)",
                  }}
                >
                  {d.label}
                </button>
              );
            })}
          </div>
        )}

        {config.mode === "custom" && (
          <button
            type="button"
            onClick={onOpenCustomModal}
            className="px-2.5 py-1 rounded-md transition-colors cursor-pointer underline underline-offset-4"
            style={{ color: "var(--mt-main)" }}
          >
            edit text
          </button>
        )}
      </div>
    </div>
  );
}
