"use client";

import React, { useMemo } from "react";
import { TestRecord } from "@/types/typing";
import { CloseIcon, TrophyIcon } from "./Icons";

interface StatsModalProps {
  open: boolean;
  onClose: () => void;
  history: TestRecord[];
  onClearHistory: () => void;
}

export function StatsModal({
  open,
  onClose,
  history,
  onClearHistory,
}: StatsModalProps) {
  const summary = useMemo(() => {
    if (history.length === 0) {
      return { bestWpm: 0, avgWpm: 0, avgAcc: 0, totalTests: 0, bestSpm: 0 };
    }
    const bestWpm = Math.max(...history.map((h) => h.wpm));
    const bestSpm = Math.max(...history.map((h) => h.spm));
    const avgWpm = Math.round(
      history.reduce((sum, h) => sum + h.wpm, 0) / history.length
    );
    const avgAcc = Math.round(
      history.reduce((sum, h) => sum + h.accuracy, 0) / history.length
    );
    return {
      bestWpm,
      bestSpm,
      avgWpm,
      avgAcc,
      totalTests: history.length,
    };
  }, [history]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border p-6 shadow-2xl max-h-[85vh] flex flex-col"
        style={{
          backgroundColor: "var(--mt-bg)",
          borderColor: "var(--mt-border)",
          color: "var(--mt-text)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2 font-mono text-lg font-semibold">
            <TrophyIcon className="w-5 h-5" />
            <span>Personal Stats</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg cursor-pointer hover:opacity-80"
            style={{ color: "var(--mt-sub)" }}
            aria-label="Close stats"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5 font-mono">
          <div
            className="p-3 rounded-xl border"
            style={{
              backgroundColor: "var(--mt-bg-sub)",
              borderColor: "var(--mt-border)",
            }}
          >
            <div className="text-[11px]" style={{ color: "var(--mt-sub)" }}>
              best wpm
            </div>
            <div
              className="text-2xl font-bold mt-0.5 tabular-nums"
              style={{ color: "var(--mt-main)" }}
            >
              {summary.bestWpm}
            </div>
          </div>
          <div
            className="p-3 rounded-xl border"
            style={{
              backgroundColor: "var(--mt-bg-sub)",
              borderColor: "var(--mt-border)",
            }}
          >
            <div className="text-[11px]" style={{ color: "var(--mt-sub)" }}>
              avg wpm
            </div>
            <div className="text-2xl font-bold mt-0.5 tabular-nums">
              {summary.avgWpm}
            </div>
          </div>
          <div
            className="p-3 rounded-xl border"
            style={{
              backgroundColor: "var(--mt-bg-sub)",
              borderColor: "var(--mt-border)",
            }}
          >
            <div className="text-[11px]" style={{ color: "var(--mt-sub)" }}>
              avg accuracy
            </div>
            <div className="text-2xl font-bold mt-0.5 tabular-nums">
              {summary.avgAcc}%
            </div>
          </div>
          <div
            className="p-3 rounded-xl border"
            style={{
              backgroundColor: "var(--mt-bg-sub)",
              borderColor: "var(--mt-border)",
            }}
          >
            <div className="text-[11px]" style={{ color: "var(--mt-sub)" }}>
              tests completed
            </div>
            <div className="text-2xl font-bold mt-0.5 tabular-nums">
              {summary.totalTests}
            </div>
          </div>
        </div>

        {/* Recent history table */}
        <div className="flex-1 overflow-y-auto pr-1">
          {history.length === 0 ? (
            <div
              className="py-12 text-center font-mono text-sm"
              style={{ color: "var(--mt-sub)" }}
            >
              Complete a typing test to record your progress here.
            </div>
          ) : (
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr
                  className="border-b"
                  style={{
                    borderColor: "var(--mt-border)",
                    color: "var(--mt-sub)",
                  }}
                >
                  <th className="py-2 pr-3 font-normal">mode</th>
                  <th className="py-2 pr-3 font-normal">wpm</th>
                  <th className="py-2 pr-3 font-normal">spm</th>
                  <th className="py-2 pr-3 font-normal">acc</th>
                  <th className="py-2 pr-3 font-normal">raw</th>
                  <th className="py-2 font-normal text-right">date</th>
                </tr>
              </thead>
              <tbody>
                {history.slice(0, 25).map((item) => (
                  <tr
                    key={item.id}
                    className="border-b last:border-b-0"
                    style={{ borderColor: "var(--mt-border)" }}
                  >
                    <td className="py-2.5 pr-3">
                      <span style={{ color: "var(--mt-main)" }}>{item.mode}</span>{" "}
                      <span style={{ color: "var(--mt-sub)" }}>{item.subLabel}</span>
                    </td>
                    <td className="py-2.5 pr-3 font-semibold tabular-nums">
                      {item.wpm}
                    </td>
                    <td className="py-2.5 pr-3 tabular-nums">{item.spm}</td>
                    <td className="py-2.5 pr-3 tabular-nums">{item.accuracy}%</td>
                    <td
                      className="py-2.5 pr-3 tabular-nums"
                      style={{ color: "var(--mt-sub)" }}
                    >
                      {item.rawWpm}
                    </td>
                    <td
                      className="py-2.5 text-right tabular-nums"
                      style={{ color: "var(--mt-sub)" }}
                    >
                      {new Date(item.timestamp).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {history.length > 0 && (
          <div className="mt-4 pt-3 border-t flex justify-end" style={{ borderColor: "var(--mt-border)" }}>
            <button
              type="button"
              onClick={onClearHistory}
              className="px-3 py-1.5 rounded-lg text-xs font-mono cursor-pointer hover:opacity-80"
              style={{ color: "var(--mt-error)" }}
            >
              Clear local history
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
