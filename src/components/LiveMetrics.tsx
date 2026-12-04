"use client";

import React from "react";
import { TypingResultMetrics } from "@/lib/myanmar/metrics";
import { TestConfig, TestStatus } from "@/types/typing";

interface LiveMetricsProps {
  config: TestConfig;
  status: TestStatus;
  timeRemaining: number;
  activeWordIndex: number;
  totalWords: number;
  metrics: TypingResultMetrics;
}

export function LiveMetrics({
  config,
  status,
  timeRemaining,
  activeWordIndex,
  totalWords,
  metrics,
}: LiveMetricsProps) {
  const isRunning = status === "running";

  return (
    <div className="w-full max-w-4xl mx-auto px-4 flex items-end justify-between min-h-[2.5rem] font-mono select-none">
      {/* Primary counter: countdown in time mode, word progress in others */}
      <div className="flex items-baseline gap-4">
        <span
          className="text-2xl sm:text-3xl font-semibold tabular-nums transition-opacity duration-200"
          style={{
            color: "var(--mt-main)",
            opacity: status === "idle" && config.mode !== "time" ? 0.65 : 1,
          }}
        >
          {config.mode === "time"
            ? timeRemaining
            : `${Math.min(activeWordIndex + 1, totalWords)}/${totalWords}`}
        </span>
      </div>

      {/* Live speed & accuracy */}
      <div
        className={`flex items-center gap-5 text-sm transition-opacity duration-300 ${
          isRunning ? "opacity-100" : "opacity-0"
        }`}
        style={{ color: "var(--mt-sub)" }}
      >
        <div className="flex items-baseline gap-1.5">
          <span className="text-lg font-semibold tabular-nums" style={{ color: "var(--mt-text)" }}>
            {metrics.wpm}
          </span>
          <span className="text-xs">wpm</span>
        </div>
        <div className="hidden sm:flex items-baseline gap-1.5">
          <span className="text-lg font-semibold tabular-nums" style={{ color: "var(--mt-text)" }}>
            {metrics.spm}
          </span>
          <span className="text-xs" title="Myanmar Syllables Per Minute">
            spm
          </span>
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-lg font-semibold tabular-nums" style={{ color: "var(--mt-text)" }}>
            {metrics.accuracy}%
          </span>
          <span className="text-xs">acc</span>
        </div>
      </div>
    </div>
  );
}
