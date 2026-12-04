"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DRILL_LESSONS } from "@/data/drills";
import { MYANMAR_QUOTES, MyanmarQuote } from "@/data/quotes";
import { BEGINNER_WORDS } from "@/data/words-beginner";
import { STANDARD_WORDS } from "@/data/words-standard";
import { mapQwertyKeyToMyanmar } from "@/lib/myanmar/keymap";
import {
  calculateTypingMetrics,
  TimelineSample,
  TypingResultMetrics,
} from "@/lib/myanmar/metrics";
import { normalizeMyanmarOrder } from "@/lib/myanmar/segmenter";
import { InputMode, TestConfig, TestStatus } from "@/types/typing";

function pickRandomWords(pool: string[], count: number, shuffle: boolean): string[] {
  if (!shuffle) {
    const out: string[] = [];
    for (let i = 0; i < count; i++) {
      out.push(pool[i % pool.length]);
    }
    return out;
  }

  const out: string[] = [];
  let lastWord = "";
  for (let i = 0; i < count; i++) {
    let candidate = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1 && candidate === lastWord) {
      candidate = pool[(pool.indexOf(candidate) + 1) % pool.length];
    }
    out.push(candidate);
    lastWord = candidate;
  }
  return out;
}

function buildWordsForConfig(
  config: TestConfig,
  shuffle: boolean
): { words: string[]; quote: MyanmarQuote | null } {
  if (config.mode === "time") {
    const pool = config.wordPool === "beginner" ? BEGINNER_WORDS : STANDARD_WORDS;
    return { words: pickRandomWords(pool, 100, shuffle), quote: null };
  }

  if (config.mode === "words") {
    const pool = config.wordPool === "beginner" ? BEGINNER_WORDS : STANDARD_WORDS;
    return { words: pickRandomWords(pool, config.wordCount, shuffle), quote: null };
  }

  if (config.mode === "quote") {
    const candidates = MYANMAR_QUOTES.filter((q) => q.length === config.quoteLength);
    const list = candidates.length > 0 ? candidates : MYANMAR_QUOTES;
    const chosen = shuffle
      ? list[Math.floor(Math.random() * list.length)]
      : list[0];
    return {
      words: chosen.text.trim().split(/\s+/).filter(Boolean),
      quote: chosen,
    };
  }

  if (config.mode === "drill") {
    const lesson =
      DRILL_LESSONS.find((d) => d.id === config.drillId) ?? DRILL_LESSONS[0];
    const tokens = lesson.tokens;
    if (!shuffle) {
      return { words: tokens.slice(0, 30), quote: null };
    }
    const ordered = [...tokens];
    const extra = pickRandomWords(tokens, Math.max(0, 36 - ordered.length), true);
    return { words: [...ordered, ...extra], quote: null };
  }

  const raw = config.customText.trim();
  const split = raw ? raw.split(/\s+/).filter(Boolean) : [];
  return {
    words: split.length > 0 ? split : ["မင်္ဂလာပါ", "မြန်မာ", "စာရိုက်", "လေ့ကျင့်ခန်း"],
    quote: null,
  };
}

interface UseTypingEngineOptions {
  config: TestConfig;
  inputMode: InputMode;
  shuffleOnInit?: boolean;
  onKeystroke?: (isError: boolean) => void;
  onFinish?: (metrics: TypingResultMetrics, subLabel: string) => void;
}

export function useTypingEngine({
  config,
  inputMode,
  shuffleOnInit = false,
  onKeystroke,
  onFinish,
}: UseTypingEngineOptions) {
  const initialBuild = useMemo(
    () => buildWordsForConfig(config, shuffleOnInit),
    [config, shuffleOnInit]
  );

  const [targetWords, setTargetWords] = useState<string[]>(initialBuild.words);
  const [activeQuote, setActiveQuote] = useState<MyanmarQuote | null>(initialBuild.quote);
  const [typedWords, setTypedWords] = useState<string[]>(() =>
    initialBuild.words.map(() => "")
  );
  const [activeWordIndex, setActiveWordIndex] = useState(0);
  const [status, setStatus] = useState<TestStatus>("idle");
  const [elapsedMs, setElapsedMs] = useState(0);
  const [samples, setSamples] = useState<TimelineSample[]>([]);
  const [keystrokeStats, setKeystrokeStats] = useState({ total: 0, errors: 0 });
  const [finalMetrics, setFinalMetrics] = useState<TypingResultMetrics | null>(null);
  const [isComposing, setIsComposing] = useState(false);

  // Refs synced inside effects & event handlers (never mutated or read during render)
  const statusRef = useRef<TestStatus>("idle");
  const startTimeRef = useRef<number>(0);
  const targetWordsRef = useRef<string[]>(initialBuild.words);
  const typedWordsRef = useRef<string[]>(initialBuild.words.map(() => ""));
  const activeWordIndexRef = useRef<number>(0);
  const totalKeystrokesRef = useRef<number>(0);
  const errorKeystrokesRef = useRef<number>(0);
  const secondErrorsRef = useRef<number>(0);
  const lastSampleSecondRef = useRef<number>(0);
  const samplesRef = useRef<TimelineSample[]>([]);
  const configRef = useRef<TestConfig>(config);
  const onFinishRef = useRef(onFinish);
  const onKeystrokeRef = useRef(onKeystroke);
  const tabArmedUntilRef = useRef<number>(0);

  useEffect(() => {
    configRef.current = config;
    onFinishRef.current = onFinish;
    onKeystrokeRef.current = onKeystroke;
  }, [config, onFinish, onKeystroke]);

  const getSubLabel = useCallback((cfg: TestConfig) => {
    if (cfg.mode === "time") return `${cfg.timeLimit}s (${cfg.wordPool})`;
    if (cfg.mode === "words") return `${cfg.wordCount} words (${cfg.wordPool})`;
    if (cfg.mode === "quote") return `quote (${cfg.quoteLength})`;
    if (cfg.mode === "drill") return `drill (${cfg.drillId})`;
    return "custom";
  }, []);

  const resetWithWords = useCallback((words: string[], quote: MyanmarQuote | null) => {
    statusRef.current = "idle";
    targetWordsRef.current = words;
    const emptyTyped = words.map(() => "");
    typedWordsRef.current = emptyTyped;
    activeWordIndexRef.current = 0;
    totalKeystrokesRef.current = 0;
    errorKeystrokesRef.current = 0;
    secondErrorsRef.current = 0;
    lastSampleSecondRef.current = 0;
    samplesRef.current = [];
    startTimeRef.current = 0;

    setTargetWords(words);
    setActiveQuote(quote);
    setTypedWords(emptyTyped);
    setActiveWordIndex(0);
    setStatus("idle");
    setElapsedMs(0);
    setSamples([]);
    setKeystrokeStats({ total: 0, errors: 0 });
    setFinalMetrics(null);
    setIsComposing(false);
  }, []);

  const restartTest = useCallback(
    (keepSameWords = false) => {
      if (keepSameWords) {
        resetWithWords([...targetWordsRef.current], activeQuote);
      } else {
        const built = buildWordsForConfig(configRef.current, true);
        resetWithWords(built.words, built.quote);
      }
    },
    [activeQuote, resetWithWords]
  );

  const finishTest = useCallback(() => {
    if (statusRef.current === "finished") return;
    statusRef.current = "finished";

    const now = performance.now();
    const rawElapsedSec =
      startTimeRef.current > 0 ? (now - startTimeRef.current) / 1000 : 0.5;
    const elapsedSec =
      configRef.current.mode === "time"
        ? Math.min(configRef.current.timeLimit, Math.max(0.5, rawElapsedSec))
        : Math.max(0.5, rawElapsedSec);

    setElapsedMs(elapsedSec * 1000);
    setStatus("finished");

    const metrics = calculateTypingMetrics({
      targetWords: targetWordsRef.current,
      typedWords: typedWordsRef.current,
      activeWordIndex: activeWordIndexRef.current,
      elapsedSeconds: elapsedSec,
      totalKeystrokes: totalKeystrokesRef.current,
      errorKeystrokes: errorKeystrokesRef.current,
      samples: samplesRef.current,
    });

    if (samplesRef.current.length === 0) {
      const point: TimelineSample = {
        second: Math.max(1, Math.round(elapsedSec)),
        wpm: metrics.wpm,
        rawWpm: metrics.rawWpm,
        errors: errorKeystrokesRef.current,
      };
      samplesRef.current = [point];
      setSamples([point]);
    }

    setFinalMetrics(metrics);
    onFinishRef.current?.(metrics, getSubLabel(configRef.current));
  }, [getSubLabel]);

  useEffect(() => {
    if (status !== "running") return;

    const interval = window.setInterval(() => {
      if (statusRef.current !== "running") return;
      const ms = performance.now() - startTimeRef.current;
      setElapsedMs(ms);

      const wholeSec = Math.floor(ms / 1000);
      if (wholeSec > lastSampleSecondRef.current) {
        lastSampleSecondRef.current = wholeSec;
        const snapshot = calculateTypingMetrics({
          targetWords: targetWordsRef.current,
          typedWords: typedWordsRef.current,
          activeWordIndex: activeWordIndexRef.current,
          elapsedSeconds: wholeSec,
          totalKeystrokes: totalKeystrokesRef.current,
          errorKeystrokes: errorKeystrokesRef.current,
          samples: samplesRef.current,
        });
        const nextSample: TimelineSample = {
          second: wholeSec,
          wpm: snapshot.wpm,
          rawWpm: snapshot.rawWpm,
          errors: secondErrorsRef.current,
        };
        secondErrorsRef.current = 0;
        samplesRef.current = [...samplesRef.current, nextSample];
        setSamples(samplesRef.current);
      }

      if (
        configRef.current.mode === "time" &&
        ms >= configRef.current.timeLimit * 1000
      ) {
        finishTest();
      }
    }, 100);

    return () => window.clearInterval(interval);
  }, [status, finishTest]);

  const ensureStarted = useCallback(() => {
    if (statusRef.current === "idle") {
      statusRef.current = "running";
      startTimeRef.current = performance.now();
      setStatus("running");
    }
  }, []);

  const maybeAppendTimeWords = useCallback((nextIdx: number) => {
    if (
      configRef.current.mode === "time" &&
      nextIdx > targetWordsRef.current.length - 25
    ) {
      const pool =
        configRef.current.wordPool === "beginner"
          ? BEGINNER_WORDS
          : STANDARD_WORDS;
      const extra = pickRandomWords(pool, 50, true);
      const mergedTargets = [...targetWordsRef.current, ...extra];
      const mergedTyped = [
        ...typedWordsRef.current,
        ...extra.map(() => ""),
      ];
      targetWordsRef.current = mergedTargets;
      typedWordsRef.current = mergedTyped;
      setTargetWords(mergedTargets);
      setTypedWords(mergedTyped);
    }
  }, []);

  const recordKeystrokeDelta = useCallback(
    (prevValue: string, nextValue: string, targetWord: string) => {
      const normNext = normalizeMyanmarOrder(nextValue);
      const normPrev = normalizeMyanmarOrder(prevValue);
      if (normNext.length <= normPrev.length) return;

      totalKeystrokesRef.current += 1;
      const normTarget = normalizeMyanmarOrder(targetWord);

      const isPrefixOk =
        normTarget.startsWith(normNext) ||
        (normNext.endsWith("\u1031") &&
          normTarget.includes("\u1031") &&
          normTarget.startsWith(normNext.slice(0, -1)));

      if (!isPrefixOk) {
        errorKeystrokesRef.current += 1;
        secondErrorsRef.current += 1;
        onKeystrokeRef.current?.(true);
      } else {
        onKeystrokeRef.current?.(false);
      }

      setKeystrokeStats({
        total: totalKeystrokesRef.current,
        errors: errorKeystrokesRef.current,
      });
    },
    []
  );

  const commitWordAdvance = useCallback(() => {
    const idx = activeWordIndexRef.current;
    const currentTyped = typedWordsRef.current[idx] ?? "";
    if (!currentTyped) return;

    totalKeystrokesRef.current += 1;
    const target = targetWordsRef.current[idx] ?? "";
    if (normalizeMyanmarOrder(currentTyped) !== normalizeMyanmarOrder(target)) {
      errorKeystrokesRef.current += 1;
      secondErrorsRef.current += 1;
      onKeystrokeRef.current?.(true);
    } else {
      onKeystrokeRef.current?.(false);
    }

    setKeystrokeStats({
      total: totalKeystrokesRef.current,
      errors: errorKeystrokesRef.current,
    });

    if (
      configRef.current.mode !== "time" &&
      idx >= targetWordsRef.current.length - 1
    ) {
      finishTest();
      return;
    }

    const nextIdx = idx + 1;
    activeWordIndexRef.current = nextIdx;
    setActiveWordIndex(nextIdx);
    maybeAppendTimeWords(nextIdx);
  }, [finishTest, maybeAppendTimeWords]);

  const updateActiveWordValue = useCallback(
    (rawNext: string, normalize = true) => {
      if (statusRef.current === "finished") return;
      ensureStarted();

      const idx = activeWordIndexRef.current;
      const prevValue = typedWordsRef.current[idx] ?? "";
      const targetWord = targetWordsRef.current[idx] ?? "";

      const processed = normalize ? normalizeMyanmarOrder(rawNext) : rawNext;

      recordKeystrokeDelta(prevValue, processed, targetWord);

      const updated = [...typedWordsRef.current];
      updated[idx] = processed;
      typedWordsRef.current = updated;
      setTypedWords(updated);

      if (
        configRef.current.mode !== "time" &&
        idx === targetWordsRef.current.length - 1 &&
        normalizeMyanmarOrder(processed) === normalizeMyanmarOrder(targetWord)
      ) {
        finishTest();
      }
    },
    [ensureStarted, finishTest, recordKeystrokeDelta]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Escape") {
        e.preventDefault();
        tabArmedUntilRef.current = 0;
        restartTest(false);
        return;
      }

      if (e.key === "Tab") {
        e.preventDefault();
        tabArmedUntilRef.current = performance.now() + 1500;
        return;
      }

      if (e.key === "Enter" && performance.now() <= tabArmedUntilRef.current) {
        e.preventDefault();
        tabArmedUntilRef.current = 0;
        restartTest(false);
        return;
      }

      tabArmedUntilRef.current = 0;

      if (statusRef.current === "finished") return;

      if (e.nativeEvent.isComposing || isComposing) return;
      if (e.ctrlKey || e.metaKey || e.altKey) {
        if (e.key === "Backspace" && (e.ctrlKey || e.metaKey || e.altKey)) {
          e.preventDefault();
          const idx = activeWordIndexRef.current;
          const updated = [...typedWordsRef.current];
          updated[idx] = "";
          typedWordsRef.current = updated;
          setTypedWords(updated);
        }
        return;
      }

      const idx = activeWordIndexRef.current;
      const currentVal = typedWordsRef.current[idx] ?? "";

      if (e.key === " ") {
        e.preventDefault();
        ensureStarted();
        commitWordAdvance();
        return;
      }

      if (e.key === "Backspace") {
        e.preventDefault();
        if (currentVal.length > 0) {
          const chars = Array.from(currentVal);
          chars.pop();
          const nextVal = chars.join("");
          const updated = [...typedWordsRef.current];
          updated[idx] = nextVal;
          typedWordsRef.current = updated;
          setTypedWords(updated);
        } else if (idx > 0) {
          const prevIdx = idx - 1;
          const prevTarget = normalizeMyanmarOrder(targetWordsRef.current[prevIdx] ?? "");
          const prevTyped = normalizeMyanmarOrder(typedWordsRef.current[prevIdx] ?? "");
          if (prevTyped !== prevTarget) {
            activeWordIndexRef.current = prevIdx;
            setActiveWordIndex(prevIdx);
          }
        }
        return;
      }

      if (inputMode === "myanmar3" && e.key.length === 1) {
        const mapped = mapQwertyKeyToMyanmar(e.key);
        if (mapped !== null) {
          e.preventDefault();
          updateActiveWordValue(currentVal + mapped, true);
          return;
        }
      }
    },
    [
      commitWordAdvance,
      ensureStarted,
      inputMode,
      isComposing,
      restartTest,
      updateActiveWordValue,
    ]
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (statusRef.current === "finished") return;
      const val = e.target.value;

      if (!e.nativeEvent || !(e.nativeEvent as InputEvent).isComposing) {
        if (val.endsWith(" ")) {
          const trimmed = val.slice(0, -1);
          if (trimmed.length > 0) {
            ensureStarted();
            const idx = activeWordIndexRef.current;
            const updated = [...typedWordsRef.current];
            updated[idx] = normalizeMyanmarOrder(trimmed);
            typedWordsRef.current = updated;
            setTypedWords(updated);
            commitWordAdvance();
          }
          return;
        }
      }

      updateActiveWordValue(val, !isComposing);
    },
    [commitWordAdvance, ensureStarted, isComposing, updateActiveWordValue]
  );

  const handleCompositionStart = useCallback(() => {
    setIsComposing(true);
    ensureStarted();
  }, [ensureStarted]);

  const handleCompositionEnd = useCallback(
    (e: React.CompositionEvent<HTMLInputElement>) => {
      setIsComposing(false);
      const val = e.currentTarget.value;
      if (val.endsWith(" ")) {
        const trimmed = val.slice(0, -1);
        const idx = activeWordIndexRef.current;
        const updated = [...typedWordsRef.current];
        updated[idx] = normalizeMyanmarOrder(trimmed);
        typedWordsRef.current = updated;
        setTypedWords(updated);
        commitWordAdvance();
      } else {
        updateActiveWordValue(val, true);
      }
    },
    [commitWordAdvance, updateActiveWordValue]
  );

  const liveMetrics = useMemo(() => {
    if (status === "finished" && finalMetrics) return finalMetrics;
    if (status === "idle") {
      return {
        wpm: 0,
        rawWpm: 0,
        spm: 0,
        accuracy: 100,
        consistency: 100,
        elapsedSeconds: 0,
        clusters: { correct: 0, incorrect: 0, extra: 0, missed: 0 },
        weakClusters: [],
        correctWords: 0,
        totalWords: targetWords.length,
      } satisfies TypingResultMetrics;
    }

    return calculateTypingMetrics({
      targetWords,
      typedWords,
      activeWordIndex,
      elapsedSeconds: Math.max(0.5, elapsedMs / 1000),
      totalKeystrokes: keystrokeStats.total,
      errorKeystrokes: keystrokeStats.errors,
      samples,
    });
  }, [
    activeWordIndex,
    elapsedMs,
    finalMetrics,
    keystrokeStats,
    samples,
    status,
    targetWords,
    typedWords,
  ]);

  const timeRemaining =
    config.mode === "time"
      ? Math.max(0, Math.ceil(config.timeLimit - elapsedMs / 1000))
      : Math.floor(elapsedMs / 1000);

  return {
    targetWords,
    typedWords,
    activeWordIndex,
    activeQuote,
    status,
    elapsedMs,
    timeRemaining,
    samples,
    liveMetrics,
    finalMetrics,
    isComposing,
    restartTest,
    handleKeyDown,
    handleInputChange,
    handleCompositionStart,
    handleCompositionEnd,
  };
}
