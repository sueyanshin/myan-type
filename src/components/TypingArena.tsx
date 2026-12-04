"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { MyanmarQuote } from "@/data/quotes";
import { evaluateWordClusters } from "@/lib/myanmar/segmenter";
import { CaretStyle, InputMode, TestStatus } from "@/types/typing";
import { RefreshIcon } from "./Icons";

interface TypingArenaProps {
  targetWords: string[];
  typedWords: string[];
  activeWordIndex: number;
  activeQuote: MyanmarQuote | null;
  status: TestStatus;
  inputMode: InputMode;
  caretStyle: CaretStyle;
  isComposing: boolean;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCompositionStart: () => void;
  onCompositionEnd: (e: React.CompositionEvent<HTMLInputElement>) => void;
  onRestart: () => void;
}

export function TypingArena({
  targetWords,
  typedWords,
  activeWordIndex,
  activeQuote,
  status,
  inputMode,
  caretStyle,
  isComposing,
  onKeyDown,
  onInputChange,
  onCompositionStart,
  onCompositionEnd,
  onRestart,
}: TypingArenaProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const wordsContainerRef = useRef<HTMLDivElement | null>(null);
  const activeWordRef = useRef<HTMLSpanElement | null>(null);

  const [isFocused, setIsFocused] = useState(true);
  const [capsLock, setCapsLock] = useState(false);
  const [scrollOffset, setScrollOffset] = useState(0);
  const [caretPos, setCaretPos] = useState<{
    left: number;
    top: number;
    height: number;
    width: number;
  }>({ left: 0, top: 8, height: 34, width: 3 });

  const focusInput = () => {
    inputRef.current?.focus({ preventScroll: true });
    setIsFocused(true);
  };

  // Focus hidden input when test resets to idle
  useEffect(() => {
    if (status === "idle") {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [status, targetWords]);

  // Keep hidden input value synchronized with active word when not mid-IME composition
  useEffect(() => {
    if (inputRef.current && !isComposing) {
      inputRef.current.value = typedWords[activeWordIndex] ?? "";
    }
  }, [activeWordIndex, typedWords, isComposing]);

  const evaluatedWords = useMemo(() => {
    return targetWords.map((word, idx) => {
      const typed = typedWords[idx] ?? "";
      const isActive = idx === activeWordIndex;
      const isSubmitted = idx < activeWordIndex;
      return {
        word,
        idx,
        isActive,
        isSubmitted,
        hasError: isSubmitted && typed !== word,
        clusters: evaluateWordClusters(word, typed, isActive, isSubmitted),
      };
    });
  }, [targetWords, typedWords, activeWordIndex]);

  // Measure caret coordinates & 3-line viewport scroll offset after DOM layout
  useLayoutEffect(() => {
    const container = wordsContainerRef.current;
    const activeWordEl = activeWordRef.current;
    if (!container || !activeWordEl) return;

    const lineHeight = 56;
    const wordTop = activeWordEl.offsetTop;
    const targetScroll = wordTop > lineHeight * 1.35 ? wordTop - lineHeight : 0;
    setScrollOffset(targetScroll);

    const activeClusterEl = activeWordEl.querySelector<HTMLElement>(
      '[data-active-cluster="true"]'
    );
    const lastClusterEl = activeWordEl.lastElementChild as HTMLElement | null;

    if (activeClusterEl) {
      setCaretPos({
        left: activeClusterEl.offsetLeft,
        top: activeClusterEl.offsetTop + 10,
        height: 36,
        width: Math.max(12, activeClusterEl.offsetWidth),
      });
    } else if (lastClusterEl) {
      setCaretPos({
        left: lastClusterEl.offsetLeft + lastClusterEl.offsetWidth + 1,
        top: lastClusterEl.offsetTop + 10,
        height: 36,
        width: 14,
      });
    } else {
      setCaretPos({
        left: activeWordEl.offsetLeft,
        top: activeWordEl.offsetTop + 10,
        height: 36,
        width: 14,
      });
    }
  }, [activeWordIndex, typedWords, targetWords]);

  const currentTypedWord = typedWords[activeWordIndex] ?? "";

  const handleKeyDownWrapper = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (typeof e.getModifierState === "function") {
      setCapsLock(e.getModifierState("CapsLock"));
    }
    onKeyDown(e);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 select-none">
      {/* Status badges: Caps Lock & live composing preview */}
      <div className="h-7 flex items-center justify-between mb-1 font-mono text-xs">
        <div className="flex items-center gap-2">
          {capsLock && (
            <span
              className="px-2 py-0.5 rounded font-semibold"
              style={{
                backgroundColor: "var(--mt-main)",
                color: "var(--mt-bg)",
              }}
            >
              Caps Lock ON
            </span>
          )}
          {activeQuote && (
            <span style={{ color: "var(--mt-sub)" }} className="font-myanmar text-xs">
              {activeQuote.source}
            </span>
          )}
        </div>

        {/* Live typed buffer pill so partial Myanmar syllables are always crystal clear */}
        <div className="flex items-center gap-2">
          {currentTypedWord && status !== "finished" && (
            <span
              className="px-2.5 py-0.5 rounded-md font-myanmar text-sm border transition-all"
              style={{
                backgroundColor: "var(--mt-bg-sub)",
                borderColor: "var(--mt-border)",
                color: "var(--mt-text)",
              }}
              title="Current typed syllable buffer"
            >
              {currentTypedWord}
            </span>
          )}
        </div>
      </div>

      {/* Main 3-line rolling word viewport */}
      <div
        onClick={focusInput}
        className="relative rounded-2xl px-2 sm:px-4 py-3 cursor-text overflow-hidden"
        style={{ height: "176px" }}
      >
        <input
          ref={inputRef}
          type="text"
          aria-label="Myanmar typing input"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDownWrapper}
          onChange={onInputChange}
          onCompositionStart={onCompositionStart}
          onCompositionEnd={onCompositionEnd}
          className="absolute opacity-0 pointer-events-none w-px h-px top-4 left-4"
        />

        {/* Words stream */}
        <div
          ref={wordsContainerRef}
          className={`relative flex flex-wrap items-baseline gap-x-4 font-myanmar text-[1.65rem] sm:text-[1.85rem] leading-[56px] transition-transform duration-200 ease-out ${
            !isFocused && status !== "finished" ? "blur-[4px] opacity-40" : "opacity-100"
          }`}
          style={{ transform: `translateY(-${scrollOffset}px)` }}
        >
          {/* Smooth Caret */}
          {isFocused && status !== "finished" && (
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute z-10 transition-all duration-75 ease-out ${
                status === "idle" ? "animate-caret-blink" : ""
              }`}
              style={
                caretStyle === "line"
                  ? {
                      left: `${caretPos.left - 1}px`,
                      top: `${caretPos.top}px`,
                      width: "2.5px",
                      height: `${caretPos.height}px`,
                      backgroundColor: "var(--mt-caret)",
                      borderRadius: "2px",
                    }
                  : caretStyle === "underline"
                  ? {
                      left: `${caretPos.left}px`,
                      top: `${caretPos.top + caretPos.height - 3}px`,
                      width: `${caretPos.width}px`,
                      height: "3px",
                      backgroundColor: "var(--mt-caret)",
                      borderRadius: "2px",
                    }
                  : {
                      left: `${caretPos.left - 1}px`,
                      top: `${caretPos.top}px`,
                      width: `${caretPos.width + 2}px`,
                      height: `${caretPos.height}px`,
                      backgroundColor: "var(--mt-caret)",
                      opacity: 0.28,
                      borderRadius: "4px",
                    }
              }
            />
          )}

          {evaluatedWords.map((w) => {
            const wordErrorUnderline = w.hasError
              ? "underline decoration-2 underline-offset-8"
              : "";
            return (
              <span
                key={`${w.idx}-${w.word}`}
                ref={w.isActive ? activeWordRef : undefined}
                className={`inline-flex items-baseline whitespace-nowrap ${wordErrorUnderline}`}
                style={
                  w.hasError
                    ? { textDecorationColor: "var(--mt-error)" }
                    : undefined
                }
              >
                {w.clusters.map((cluster, cIdx) => {
                  const isActiveCluster = w.isActive && cluster.status === "active";

                  let color = "var(--mt-sub)";
                  if (cluster.status === "correct") {
                    color = "var(--mt-text)";
                  } else if (cluster.status === "incorrect") {
                    color = "var(--mt-error)";
                  } else if (cluster.status === "extra") {
                    color = "var(--mt-error-extra)";
                  } else if (cluster.status === "active") {
                    color = cluster.typedText ? "var(--mt-main)" : "var(--mt-sub)";
                  }

                  return (
                    <span
                      key={cIdx}
                      data-active-cluster={isActiveCluster ? "true" : undefined}
                      className="transition-colors duration-75"
                      style={{ color }}
                    >
                      {cluster.text}
                    </span>
                  );
                })}
              </span>
            );
          })}
        </div>

        {/* Unfocused overlay */}
        {!isFocused && status !== "finished" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 z-20 cursor-pointer">
            <div
              className="px-4 py-2 rounded-xl text-sm font-mono flex items-center gap-2 shadow-lg border"
              style={{
                backgroundColor: "var(--mt-bg-sub)",
                borderColor: "var(--mt-border)",
                color: "var(--mt-text)",
              }}
            >
              <span>Click here to focus and type</span>
              <span
                className="text-[11px] px-1.5 py-0.5 rounded"
                style={{
                  backgroundColor: "var(--mt-surface)",
                  color: "var(--mt-main)",
                }}
              >
                {inputMode === "myanmar3" ? "Myanmar3" : "System IME"}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Quick restart bar below typing area */}
      <div className="mt-4 flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={onRestart}
          className="px-4 py-2 rounded-lg transition-colors cursor-pointer flex items-center gap-2 text-xs font-mono hover:opacity-90"
          style={{ color: "var(--mt-sub)" }}
          title="Restart test (Esc)"
        >
          <RefreshIcon className="w-4 h-4" />
          <span>Restart Test</span>
        </button>
        <p className="text-[11px] font-mono" style={{ color: "var(--mt-sub)" }}>
          <kbd
            className="px-1.5 py-0.5 rounded text-[10px]"
            style={{ backgroundColor: "var(--mt-surface)" }}
          >
            Tab
          </kbd>
          +
          <kbd
            className="px-1.5 py-0.5 rounded text-[10px]"
            style={{ backgroundColor: "var(--mt-surface)" }}
          >
            Enter
          </kbd>{" "}
          or{" "}
          <kbd
            className="px-1.5 py-0.5 rounded text-[10px]"
            style={{ backgroundColor: "var(--mt-surface)" }}
          >
            Esc
          </kbd>{" "}
          to restart &middot;{" "}
          <kbd
            className="px-1.5 py-0.5 rounded text-[10px]"
            style={{ backgroundColor: "var(--mt-surface)" }}
          >
            Space
          </kbd>{" "}
          next word &middot;{" "}
          <kbd
            className="px-1.5 py-0.5 rounded text-[10px]"
            style={{ backgroundColor: "var(--mt-surface)" }}
          >
            Ctrl/Cmd+⌫
          </kbd>{" "}
          clear word
        </p>
      </div>
    </div>
  );
}
