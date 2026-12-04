"use client";

import React from "react";
import { InputMode } from "@/types/typing";
import {
  ChartIcon,
  HelpIcon,
  KeyboardIcon,
  PaletteIcon,
  VolumeOffIcon,
  VolumeOnIcon,
} from "./Icons";

interface HeaderProps {
  inputMode: InputMode;
  onToggleInputMode: () => void;
  showKeyboard: boolean;
  onToggleKeyboard: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenStats: () => void;
  onOpenCheatSheet: () => void;
  onOpenTheme: () => void;
  themeName: string;
  onLogoClick: () => void;
}

export function Header({
  inputMode,
  onToggleInputMode,
  showKeyboard,
  onToggleKeyboard,
  soundEnabled,
  onToggleSound,
  onOpenStats,
  onOpenCheatSheet,
  onOpenTheme,
  themeName,
  onLogoClick,
}: HeaderProps) {
  return (
    <header className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-6 pb-2 flex flex-wrap items-center justify-between gap-4">
      <button
        type="button"
        onClick={onLogoClick}
        className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
        title="Restart test"
      >
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center font-myanmar text-lg font-bold transition-transform group-hover:scale-105"
          style={{
            backgroundColor: "var(--mt-main)",
            color: "var(--mt-bg)",
          }}
        >
          က
        </div>
        <div>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-xl font-bold tracking-tight" style={{ color: "var(--mt-text)" }}>
              myan<span style={{ color: "var(--mt-main)" }}>type</span>
            </span>
            <span
              className="font-myanmar text-xs px-1.5 py-0.5 rounded"
              style={{
                backgroundColor: "var(--mt-surface)",
                color: "var(--mt-sub)",
              }}
            >
              မြန်မာစာရိုက်
            </span>
          </div>
          <p className="text-[11px] font-mono" style={{ color: "var(--mt-sub)" }}>
            unicode typing studio
          </p>
        </div>
      </button>

      <nav className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
        <button
          type="button"
          onClick={onToggleInputMode}
          className="px-2.5 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer flex items-center gap-1.5 border"
          style={{
            backgroundColor: "var(--mt-bg-sub)",
            borderColor: "var(--mt-border)",
            color: inputMode === "myanmar3" ? "var(--mt-main)" : "var(--mt-text)",
          }}
          title="Switch between built-in Myanmar3 QWERTY mapper and OS System IME"
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: "var(--mt-main)" }}
          />
          {inputMode === "myanmar3" ? "Myanmar3 QWERTY" : "System IME"}
        </button>

        <button
          type="button"
          onClick={onToggleKeyboard}
          className="p-2 rounded-lg transition-colors cursor-pointer"
          style={{
            backgroundColor: showKeyboard ? "var(--mt-surface)" : "transparent",
            color: showKeyboard ? "var(--mt-main)" : "var(--mt-sub)",
          }}
          title="Toggle visual Myanmar3 keyboard guide"
          aria-label="Toggle visual keyboard"
        >
          <KeyboardIcon className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onToggleSound}
          className="p-2 rounded-lg transition-colors cursor-pointer"
          style={{
            color: soundEnabled ? "var(--mt-main)" : "var(--mt-sub)",
          }}
          title={soundEnabled ? "Mute key sounds" : "Enable key sounds"}
          aria-label="Toggle sound"
        >
          {soundEnabled ? (
            <VolumeOnIcon className="w-4 h-4" />
          ) : (
            <VolumeOffIcon className="w-4 h-4" />
          )}
        </button>

        <button
          type="button"
          onClick={onOpenCheatSheet}
          className="p-2 rounded-lg transition-colors cursor-pointer hover:opacity-90"
          style={{ color: "var(--mt-sub)" }}
          title="Myanmar3 keyboard layout guide"
          aria-label="Open layout guide"
        >
          <HelpIcon className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onOpenStats}
          className="p-2 rounded-lg transition-colors cursor-pointer hover:opacity-90"
          style={{ color: "var(--mt-sub)" }}
          title="View personal bests & test history"
          aria-label="Open stats"
        >
          <ChartIcon className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onOpenTheme}
          className="px-2.5 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer flex items-center gap-1.5 hover:opacity-90"
          style={{
            backgroundColor: "var(--mt-surface)",
            color: "var(--mt-text)",
          }}
          title="Change theme"
        >
          <PaletteIcon className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{themeName}</span>
        </button>
      </nav>
    </header>
  );
}
