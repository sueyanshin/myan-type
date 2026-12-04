"use client";

import React, { useMemo, useState } from "react";
import { MyanmarQuote } from "@/data/quotes";
import { TimelineSample, TypingResultMetrics } from "@/lib/myanmar/metrics";
import { TestConfig } from "@/types/typing";
import { RefreshIcon, RepeatIcon, TargetIcon } from "./Icons";

interface ResultsDashboardProps {
  metrics: TypingResultMetrics;
  samples: TimelineSample[];
  config: TestConfig;
  activeQuote: MyanmarQuote | null;
  onNextTest: () => void;
  onRepeatSame: () => void;
  onPracticeWeak: (clusters: string[]) => void;
}

export function ResultsDashboard({
  metrics,
  samples,
  config,
  activeQuote,
  onNextTest,
  onRepeatSame,
  onPracticeWeak,
}: ResultsDashboardProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const chartData = useMemo(() => {
    if (samples.length === 0) {
      return [{ second: 1, wpm: metrics.wpm, rawWpm: metrics.rawWpm, errors: 0 }];
    }
    return samples;
  }, [samples, metrics.wpm, metrics.rawWpm]);

  const width = 640;
  const height = 190;
  const padL = 36;
  const padR = 16;
  const padT = 18;
  const padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const maxY = useMemo(() => {
    const peak = Math.max(
      20,
      ...chartData.map((d) => Math.max(d.wpm, d.rawWpm))
    );
    return Math.ceil(peak / 10) * 10 + 10;
  }, [chartData]);

  const points = useMemo(() => {
    const count = chartData.length;
    return chartData.map((d, i) => {
      const x =
        count === 1 ? padL + plotW / 2 : padL + (i / (count - 1)) * plotW;
      const yWpm = padT + plotH - (d.wpm / maxY) * plotH;
      const yRaw = padT + plotH - (d.rawWpm / maxY) * plotH;
      return { ...d, x, yWpm, yRaw };
    });
  }, [chartData, maxY, plotH, plotW]);

  const wpmPath = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.yWpm.toFixed(1)}`)
    .join(" ");
  const rawPath = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.yRaw.toFixed(1)}`)
    .join(" ");
  const areaPath =
    points.length > 1
      ? `${wpmPath} L${points[points.length - 1].x.toFixed(1)},${(
          padT + plotH
        ).toFixed(1)} L${points[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} Z`
      : "";

  const hoveredPoint = hoveredIdx !== null ? points[hoveredIdx] : null;

  const testTypeSummary =
    config.mode === "time"
      ? `time ${config.timeLimit}s (${config.wordPool})`
      : config.mode === "words"
      ? `words ${config.wordCount} (${config.wordPool})`
      : config.mode === "quote"
      ? `quote (${config.quoteLength})`
      : config.mode === "drill"
      ? `drill (${config.drillId})`
      : "custom";

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-4 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left primary metrics */}
        <div className="md:col-span-3 flex md:flex-col justify-between md:justify-center gap-4">
          <div>
            <div className="text-sm font-mono" style={{ color: "var(--mt-sub)" }}>
              wpm
            </div>
            <div
              className="text-5xl sm:text-6xl font-mono font-bold tabular-nums leading-none mt-1"
              style={{ color: "var(--mt-main)" }}
            >
              {metrics.wpm}
            </div>
          </div>

          <div>
            <div className="text-sm font-mono" style={{ color: "var(--mt-sub)" }}>
              acc
            </div>
            <div
              className="text-4xl sm:text-5xl font-mono font-bold tabular-nums leading-none mt-1"
              style={{ color: "var(--mt-text)" }}
            >
              {metrics.accuracy}%
            </div>
          </div>

          <div>
            <div
              className="text-xs font-mono"
              style={{ color: "var(--mt-sub)" }}
              title="Myanmar Syllables Per Minute"
            >
              spm (syllables/min)
            </div>
            <div
              className="text-2xl font-mono font-semibold tabular-nums leading-none mt-1"
              style={{ color: "var(--mt-text)" }}
            >
              {metrics.spm}
            </div>
          </div>
        </div>

        {/* Right SVG performance timeline chart */}
        <div
          className="md:col-span-9 rounded-2xl p-4 border relative"
          style={{
            backgroundColor: "var(--mt-bg-sub)",
            borderColor: "var(--mt-border)",
          }}
        >
          <div className="flex items-center justify-between mb-2 text-xs font-mono" style={{ color: "var(--mt-sub)" }}>
            <span>speed over time</span>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-0.5 inline-block" style={{ backgroundColor: "var(--mt-main)" }} />
                wpm
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-0.5 inline-block border-t border-dashed" style={{ borderColor: "var(--mt-sub)" }} />
                raw
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: "var(--mt-error)" }} />
                errors
              </span>
            </div>
          </div>

          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-44 sm:h-48 overflow-visible"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {/* Horizontal grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
              const y = padT + plotH * (1 - t);
              const val = Math.round(maxY * t);
              return (
                <g key={idx}>
                  <line
                    x1={padL}
                    x2={width - padR}
                    y1={y}
                    y2={y}
                    stroke="var(--mt-border)"
                    strokeWidth="1"
                    strokeOpacity="0.6"
                  />
                  <text
                    x={padL - 8}
                    y={y + 4}
                    textAnchor="end"
                    fontSize="10"
                    fill="var(--mt-sub)"
                    fontFamily="var(--font-mono)"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Area fill under WPM */}
            {areaPath && (
              <path d={areaPath} fill="var(--mt-main)" fillOpacity="0.09" />
            )}

            {/* Raw WPM dashed line */}
            {points.length > 1 && (
              <path
                d={rawPath}
                fill="none"
                stroke="var(--mt-sub)"
                strokeWidth="1.75"
                strokeDasharray="4 4"
              />
            )}

            {/* Net WPM solid line */}
            {points.length > 1 && (
              <path
                d={wpmPath}
                fill="none"
                stroke="var(--mt-main)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Data points & hover hit targets */}
            {points.map((p, idx) => (
              <g key={idx}>
                {p.errors > 0 && (
                  <circle
                    cx={p.x}
                    cy={p.yWpm}
                    r="4"
                    fill="var(--mt-error)"
                    stroke="var(--mt-bg)"
                    strokeWidth="1.5"
                  />
                )}
                {points.length === 1 && (
                  <circle cx={p.x} cy={p.yWpm} r="5" fill="var(--mt-main)" />
                )}
                <rect
                  x={p.x - 10}
                  y={padT}
                  width="20"
                  height={plotH}
                  fill="transparent"
                  onMouseEnter={() => setHoveredIdx(idx)}
                />
              </g>
            ))}

            {/* X axis labels */}
            {points
              .filter((_, i) => {
                if (points.length <= 10) return true;
                const step = Math.ceil(points.length / 8);
                return i % step === 0 || i === points.length - 1;
              })
              .map((p, idx) => (
                <text
                  key={idx}
                  x={p.x}
                  y={height - 6}
                  textAnchor="middle"
                  fontSize="10"
                  fill="var(--mt-sub)"
                  fontFamily="var(--font-mono)"
                >
                  {p.second}s
                </text>
              ))}

            {/* Hover vertical guide */}
            {hoveredPoint && (
              <line
                x1={hoveredPoint.x}
                x2={hoveredPoint.x}
                y1={padT}
                y2={padT + plotH}
                stroke="var(--mt-sub)"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
            )}
          </svg>

          {hoveredPoint && (
            <div
              className="absolute top-3 right-4 px-2.5 py-1 rounded-lg text-[11px] font-mono border pointer-events-none"
              style={{
                backgroundColor: "var(--mt-surface)",
                borderColor: "var(--mt-border)",
                color: "var(--mt-text)",
              }}
            >
              {hoveredPoint.second}s &middot; {hoveredPoint.wpm} wpm &middot;{" "}
              {hoveredPoint.rawWpm} raw
              {hoveredPoint.errors > 0 ? ` · ${hoveredPoint.errors} err` : ""}
            </div>
          )}
        </div>
      </div>

      {/* Detailed breakdown grid */}
      <div
        className="mt-6 rounded-2xl p-4 border grid grid-cols-2 sm:grid-cols-5 gap-4 font-mono"
        style={{
          backgroundColor: "var(--mt-bg-sub)",
          borderColor: "var(--mt-border)",
        }}
      >
        <div>
          <div className="text-xs" style={{ color: "var(--mt-sub)" }}>
            test type
          </div>
          <div className="text-sm font-medium mt-1" style={{ color: "var(--mt-text)" }}>
            {testTypeSummary}
          </div>
        </div>

        <div>
          <div className="text-xs" style={{ color: "var(--mt-sub)" }}>
            raw wpm
          </div>
          <div className="text-lg font-semibold mt-0.5 tabular-nums" style={{ color: "var(--mt-text)" }}>
            {metrics.rawWpm}
          </div>
        </div>

        <div>
          <div className="text-xs" style={{ color: "var(--mt-sub)" }}>
            consistency
          </div>
          <div className="text-lg font-semibold mt-0.5 tabular-nums" style={{ color: "var(--mt-text)" }}>
            {metrics.consistency}%
          </div>
        </div>

        <div>
          <div
            className="text-xs"
            style={{ color: "var(--mt-sub)" }}
            title="correct / incorrect / extra / missed syllables"
          >
            syllables
          </div>
          <div className="text-sm font-semibold mt-1 tabular-nums">
            <span style={{ color: "var(--mt-text)" }}>{metrics.clusters.correct}</span>
            <span style={{ color: "var(--mt-sub)" }}>/</span>
            <span style={{ color: "var(--mt-error)" }}>{metrics.clusters.incorrect}</span>
            <span style={{ color: "var(--mt-sub)" }}>/</span>
            <span style={{ color: "var(--mt-error-extra)" }}>{metrics.clusters.extra}</span>
            <span style={{ color: "var(--mt-sub)" }}>/</span>
            <span style={{ color: "var(--mt-sub)" }}>{metrics.clusters.missed}</span>
          </div>
        </div>

        <div>
          <div className="text-xs" style={{ color: "var(--mt-sub)" }}>
            time
          </div>
          <div className="text-lg font-semibold mt-0.5 tabular-nums" style={{ color: "var(--mt-text)" }}>
            {metrics.elapsedSeconds}s
          </div>
        </div>
      </div>

      {/* Quote meaning if applicable */}
      {activeQuote && (
        <div
          className="mt-4 rounded-xl px-4 py-3 border text-sm"
          style={{
            backgroundColor: "var(--mt-bg-sub)",
            borderColor: "var(--mt-border)",
          }}
        >
          <span className="font-mono text-xs mr-2" style={{ color: "var(--mt-main)" }}>
            {activeQuote.source}:
          </span>
          <span style={{ color: "var(--mt-sub)" }}>{activeQuote.meaning}</span>
        </div>
      )}

      {/* Weak syllables breakdown */}
      {metrics.weakClusters.length > 0 && (
        <div
          className="mt-4 rounded-xl px-4 py-3 border flex flex-wrap items-center justify-between gap-3"
          style={{
            backgroundColor: "var(--mt-bg-sub)",
            borderColor: "var(--mt-border)",
          }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono mr-1" style={{ color: "var(--mt-sub)" }}>
              syllables to practice:
            </span>
            {metrics.weakClusters.map((w) => (
              <span
                key={w.cluster}
                className="px-2.5 py-1 rounded-lg border font-myanmar text-base flex items-center gap-1.5"
                style={{
                  backgroundColor: "var(--mt-surface)",
                  borderColor: "var(--mt-border)",
                  color: "var(--mt-text)",
                }}
              >
                <span>{w.cluster}</span>
                <span className="font-mono text-[10px]" style={{ color: "var(--mt-error)" }}>
                  ×{w.misses}
                </span>
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              onPracticeWeak(metrics.weakClusters.map((w) => w.cluster))
            }
            className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium cursor-pointer flex items-center gap-1.5 transition-opacity hover:opacity-90"
            style={{
              backgroundColor: "var(--mt-main)",
              color: "var(--mt-bg)",
            }}
          >
            <TargetIcon className="w-3.5 h-3.5" />
            Practice Missed
          </button>
        </div>
      )}

      {/* Action buttons */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3 font-mono text-sm">
        <button
          type="button"
          onClick={onNextTest}
          className="px-5 py-2.5 rounded-xl font-medium cursor-pointer flex items-center gap-2 transition-transform hover:scale-[1.02]"
          style={{
            backgroundColor: "var(--mt-main)",
            color: "var(--mt-bg)",
          }}
        >
          <RefreshIcon className="w-4 h-4" />
          Next Test
        </button>

        <button
          type="button"
          onClick={onRepeatSame}
          className="px-5 py-2.5 rounded-xl font-medium cursor-pointer flex items-center gap-2 border transition-colors"
          style={{
            backgroundColor: "var(--mt-surface)",
            borderColor: "var(--mt-border)",
            color: "var(--mt-text)",
          }}
        >
          <RepeatIcon className="w-4 h-4" />
          Repeat Same Words
        </button>
      </div>
    </div>
  );
}
