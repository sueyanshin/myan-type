"use client";

import React, { useCallback, useEffect, useState } from "react";
import { CheatSheetModal } from "@/components/CheatSheetModal";
import { CustomTextModal } from "@/components/CustomTextModal";
import { Header } from "@/components/Header";
import { LiveMetrics } from "@/components/LiveMetrics";
import { ModeBar } from "@/components/ModeBar";
import { ResultsDashboard } from "@/components/ResultsDashboard";
import { StatsModal } from "@/components/StatsModal";
import { ThemeModal } from "@/components/ThemeModal";
import { TypingArena } from "@/components/TypingArena";
import { VirtualKeyboard } from "@/components/VirtualKeyboard";
import { BEGINNER_WORDS } from "@/data/words-beginner";
import { STANDARD_WORDS } from "@/data/words-standard";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useSoundEffects } from "@/hooks/useSoundEffects";
import { useTypingEngine } from "@/hooks/useTypingEngine";
import { TypingResultMetrics } from "@/lib/myanmar/metrics";
import { getThemeById } from "@/lib/themes";
import { AppSettings, TestConfig, TestRecord } from "@/types/typing";

const DEFAULT_CONFIG: TestConfig = {
  mode: "time",
  timeLimit: 30,
  wordCount: 25,
  quoteLength: "medium",
  drillId: "consonants",
  wordPool: "standard",
  customText:
    "မင်္ဂလာပါ မြန်မာ စာရိုက် လေ့ကျင့်ခန်း မှ ကြိုဆိုပါတယ် နေ့စဉ် လေ့ကျင့်ခြင်း ဖြင့် လက်ကွက် မြန်ဆန် လာပါမည်",
};

const DEFAULT_SETTINGS: AppSettings = {
  themeId: "serika-dark",
  inputMode: "myanmar3",
  showKeyboard: true,
  soundEnabled: false,
  caretStyle: "line",
};

const EMPTY_HISTORY: TestRecord[] = [];

interface TypingSessionProps {
  config: TestConfig;
  settings: AppSettings;
  shuffleOnInit: boolean;
  onChangeConfig: (updater: (prev: TestConfig) => TestConfig) => void;
  onOpenCustomModal: () => void;
  onKeystroke: (isError: boolean) => void;
  onFinish: (metrics: TypingResultMetrics, subLabel: string) => void;
  onPracticeWeak: (clusters: string[]) => void;
}

function TypingSession({
  config,
  settings,
  shuffleOnInit,
  onChangeConfig,
  onOpenCustomModal,
  onKeystroke,
  onFinish,
  onPracticeWeak,
}: TypingSessionProps) {
  const engine = useTypingEngine({
    config,
    inputMode: settings.inputMode,
    shuffleOnInit,
    onKeystroke,
    onFinish,
  });

  const activeTargetWord = engine.targetWords[engine.activeWordIndex] ?? "";
  const activeTypedWord = engine.typedWords[engine.activeWordIndex] ?? "";

  return (
    <>
      <ModeBar
        config={config}
        onChangeConfig={onChangeConfig}
        onOpenCustomModal={onOpenCustomModal}
        dimmed={engine.status === "running"}
      />

      {engine.status === "finished" && engine.finalMetrics ? (
        <ResultsDashboard
          metrics={engine.finalMetrics}
          samples={engine.samples}
          config={config}
          activeQuote={engine.activeQuote}
          onNextTest={() => engine.restartTest(false)}
          onRepeatSame={() => engine.restartTest(true)}
          onPracticeWeak={onPracticeWeak}
        />
      ) : (
        <div className="flex flex-col gap-3">
          <LiveMetrics
            config={config}
            status={engine.status}
            timeRemaining={engine.timeRemaining}
            activeWordIndex={engine.activeWordIndex}
            totalWords={engine.targetWords.length}
            metrics={engine.liveMetrics}
          />

          <TypingArena
            targetWords={engine.targetWords}
            typedWords={engine.typedWords}
            activeWordIndex={engine.activeWordIndex}
            activeQuote={engine.activeQuote}
            status={engine.status}
            inputMode={settings.inputMode}
            caretStyle={settings.caretStyle}
            isComposing={engine.isComposing}
            onKeyDown={engine.handleKeyDown}
            onInputChange={engine.handleInputChange}
            onCompositionStart={engine.handleCompositionStart}
            onCompositionEnd={engine.handleCompositionEnd}
            onRestart={() => engine.restartTest(false)}
          />

          {settings.showKeyboard && (
            <VirtualKeyboard
              targetWord={activeTargetWord}
              typedWord={activeTypedWord}
            />
          )}
        </div>
      )}
    </>
  );
}

export default function HomePage() {
  const [config, setConfig] = useLocalStorage<TestConfig>(
    "myantype:config",
    DEFAULT_CONFIG
  );
  const [settings, setSettings] = useLocalStorage<AppSettings>(
    "myantype:settings",
    DEFAULT_SETTINGS
  );
  const [history, setHistory] = useLocalStorage<TestRecord[]>(
    "myantype:history",
    EMPTY_HISTORY
  );

  const [sessionNonce, setSessionNonce] = useState(0);
  const [statsOpen, setStatsOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [customOpen, setCustomOpen] = useState(false);
  const [cheatSheetOpen, setCheatSheetOpen] = useState(false);

  const activeTheme = getThemeById(settings.themeId);

  useEffect(() => {
    const root = document.documentElement;
    const c = activeTheme.colors;
    root.style.setProperty("--mt-bg", c.bg);
    root.style.setProperty("--mt-bg-sub", c.bgSub);
    root.style.setProperty("--mt-surface", c.surface);
    root.style.setProperty("--mt-text", c.text);
    root.style.setProperty("--mt-sub", c.sub);
    root.style.setProperty("--mt-main", c.main);
    root.style.setProperty("--mt-caret", c.caret);
    root.style.setProperty("--mt-error", c.error);
    root.style.setProperty("--mt-error-extra", c.errorExtra);
    root.style.setProperty("--mt-border", c.border);
  }, [activeTheme]);

  const { playClick, playError } = useSoundEffects(settings.soundEnabled);

  const handleKeystrokeSound = useCallback(
    (isError: boolean) => {
      if (isError) playError();
      else playClick();
    },
    [playClick, playError]
  );

  const handleTestFinish = useCallback(
    (metrics: TypingResultMetrics, subLabel: string) => {
      const record: TestRecord = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: Date.now(),
        mode: config.mode,
        subLabel,
        wpm: metrics.wpm,
        rawWpm: metrics.rawWpm,
        spm: metrics.spm,
        accuracy: metrics.accuracy,
        consistency: metrics.consistency,
        elapsedSeconds: metrics.elapsedSeconds,
      };
      setHistory((prev) => [record, ...prev].slice(0, 100));
    },
    [config.mode, setHistory]
  );

  const handleConfigChange = useCallback(
    (updater: (prev: TestConfig) => TestConfig) => {
      setConfig(updater);
      setSessionNonce((n) => n + 1);
    },
    [setConfig]
  );

  const handlePracticeWeak = useCallback(
    (weakClusters: string[]) => {
      const allWords = [...BEGINNER_WORDS, ...STANDARD_WORDS];
      const matched = allWords.filter((w) =>
        weakClusters.some((cluster) => w.includes(cluster))
      );

      const practiceTokens: string[] = [];
      for (const cluster of weakClusters) {
        practiceTokens.push(cluster);
      }
      for (const word of matched.slice(0, 20)) {
        practiceTokens.push(word);
      }

      const finalTokens: string[] = [];
      while (finalTokens.length < 24 && practiceTokens.length > 0) {
        for (const t of practiceTokens) {
          if (finalTokens.length >= 24) break;
          finalTokens.push(t);
        }
      }

      handleConfigChange((prev) => ({
        ...prev,
        mode: "custom",
        customText: finalTokens.join(" "),
      }));
    },
    [handleConfigChange]
  );

  const sessionKey = `${config.mode}:${config.timeLimit}:${config.wordCount}:${config.quoteLength}:${config.drillId}:${config.wordPool}:${config.customText}:${sessionNonce}`;

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Header
        inputMode={settings.inputMode}
        onToggleInputMode={() =>
          setSettings((prev) => ({
            ...prev,
            inputMode: prev.inputMode === "myanmar3" ? "ime" : "myanmar3",
          }))
        }
        showKeyboard={settings.showKeyboard}
        onToggleKeyboard={() =>
          setSettings((prev) => ({ ...prev, showKeyboard: !prev.showKeyboard }))
        }
        soundEnabled={settings.soundEnabled}
        onToggleSound={() =>
          setSettings((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
        }
        onOpenStats={() => setStatsOpen(true)}
        onOpenCheatSheet={() => setCheatSheetOpen(true)}
        onOpenTheme={() => setThemeOpen(true)}
        themeName={activeTheme.name}
        onLogoClick={() => setSessionNonce((n) => n + 1)}
      />

      <main className="flex-1 flex flex-col justify-center py-6 gap-6">
        <TypingSession
          key={sessionKey}
          config={config}
          settings={settings}
          shuffleOnInit={sessionNonce > 0}
          onChangeConfig={handleConfigChange}
          onOpenCustomModal={() => setCustomOpen(true)}
          onKeystroke={handleKeystrokeSound}
          onFinish={handleTestFinish}
          onPracticeWeak={handlePracticeWeak}
        />
      </main>

      <footer
        className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono"
        style={{ color: "var(--mt-sub)" }}
      >
        <div>
          <span>MyanType &middot; Pyidaungsu / Myanmar3 Unicode</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setThemeOpen(true)}
            className="cursor-pointer hover:underline underline-offset-4"
          >
            theme: {activeTheme.name}
          </button>
          <button
            type="button"
            onClick={() => setStatsOpen(true)}
            className="cursor-pointer hover:underline underline-offset-4"
          >
            history ({history.length})
          </button>
        </div>
      </footer>

      <StatsModal
        open={statsOpen}
        onClose={() => setStatsOpen(false)}
        history={history}
        onClearHistory={() => setHistory([])}
      />

      <CheatSheetModal
        open={cheatSheetOpen}
        onClose={() => setCheatSheetOpen(false)}
      />

      <ThemeModal
        open={themeOpen}
        onClose={() => setThemeOpen(false)}
        settings={settings}
        onUpdateSettings={setSettings}
      />

      <CustomTextModal
        open={customOpen}
        initialText={config.customText}
        onClose={() => setCustomOpen(false)}
        onApply={(text) =>
          handleConfigChange((prev) => ({
            ...prev,
            mode: "custom",
            customText: text,
          }))
        }
      />
    </div>
  );
}
