"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  findKeyHintForChar,
  getNextExpectedChar,
  KEYBOARD_ROWS,
  KeyCap,
} from "@/lib/myanmar/keymap";

interface VirtualKeyboardProps {
  targetWord: string;
  typedWord: string;
}

function getKeyWidthClass(width?: KeyCap["width"]) {
  switch (width) {
    case "backspace":
      return "flex-[1.7]";
    case "tab":
      return "flex-[1.4]";
    case "caps":
      return "flex-[1.65]";
    case "enter":
      return "flex-[1.9]";
    case "shift":
      return "flex-[2.2]";
    case "space":
      return "w-56 sm:w-72";
    default:
      return "flex-1";
  }
}

export function VirtualKeyboard({ targetWord, typedWord }: VirtualKeyboardProps) {
  const [pressedCodes, setPressedCodes] = useState<Set<string>>(new Set());

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      setPressedCodes((prev) => {
        if (prev.has(e.code)) return prev;
        const next = new Set(prev);
        next.add(e.code);
        return next;
      });
    };
    const up = (e: KeyboardEvent) => {
      setPressedCodes((prev) => {
        if (!prev.has(e.code)) return prev;
        const next = new Set(prev);
        next.delete(e.code);
        return next;
      });
    };
    const blur = () => setPressedCodes(new Set());

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", blur);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", blur);
    };
  }, []);

  const hint = useMemo(() => {
    const nextChar = getNextExpectedChar(targetWord, typedWord);
    return findKeyHintForChar(nextChar);
  }, [targetWord, typedWord]);

  const isShiftPressed =
    pressedCodes.has("ShiftLeft") || pressedCodes.has("ShiftRight");

  return (
    <div className="w-full max-w-3xl mx-auto px-2 sm:px-4 mt-2 select-none">
      <div
        className="rounded-2xl p-2.5 sm:p-3.5 border flex flex-col gap-1.5"
        style={{
          backgroundColor: "var(--mt-bg-sub)",
          borderColor: "var(--mt-border)",
        }}
      >
        <div className="flex items-center justify-between px-1 pb-1 text-[11px] font-mono" style={{ color: "var(--mt-sub)" }}>
          <span>Myanmar3 / Pyidaungsu Guide</span>
          {hint && (
            <span>
              Next:{" "}
              <span className="font-myanmar text-sm font-semibold" style={{ color: "var(--mt-main)" }}>
                {hint.char === " " ? "Space" : hint.char}
              </span>{" "}
              ({hint.shift ? "Shift + " : ""}
              {hint.label})
            </span>
          )}
        </div>

        {KEYBOARD_ROWS.map((row, rIdx) => (
          <div
            key={rIdx}
            className={`flex gap-1 sm:gap-1.5 ${
              rIdx === KEYBOARD_ROWS.length - 1 ? "justify-center" : ""
            }`}
          >
            {row.map((cap) => {
              const isTargetKey = hint?.code === cap.code;
              const isTargetShift =
                Boolean(hint?.shift) &&
                (cap.code === "ShiftLeft" || cap.code === "ShiftRight");
              const isPressed = pressedCodes.has(cap.code);
              const highlighted = isTargetKey || isTargetShift;

              const showShiftedMain =
                isShiftPressed || (isTargetKey && Boolean(hint?.shift));

              return (
                <div
                  key={cap.code}
                  className={`${getKeyWidthClass(
                    cap.width
                  )} h-10 sm:h-11 rounded-lg border flex flex-col justify-between px-1.5 py-1 transition-all duration-75 relative overflow-hidden`}
                  style={{
                    backgroundColor: isPressed
                      ? "var(--mt-main)"
                      : highlighted
                      ? "var(--mt-surface)"
                      : "var(--mt-bg)",
                    borderColor: highlighted
                      ? "var(--mt-main)"
                      : "var(--mt-border)",
                    color: isPressed
                      ? "var(--mt-bg)"
                      : highlighted
                      ? "var(--mt-main)"
                      : "var(--mt-text)",
                    boxShadow: highlighted
                      ? "0 0 0 1px var(--mt-main)"
                      : "none",
                    transform: isPressed ? "translateY(1px)" : "none",
                  }}
                >
                  {cap.myanmar ? (
                    <>
                      <div className="flex items-center justify-between leading-none">
                        <span
                          className="text-[9px] font-mono opacity-65"
                          style={{
                            color: isPressed ? "var(--mt-bg)" : "var(--mt-sub)",
                          }}
                        >
                          {cap.label}
                        </span>
                        {cap.myanmarShift && cap.myanmarShift !== cap.myanmar && (
                          <span
                            className="font-myanmar text-[10px] leading-none"
                            style={{
                              color: isPressed
                                ? "var(--mt-bg)"
                                : hint?.shift && isTargetKey
                                ? "var(--mt-main)"
                                : "var(--mt-sub)",
                              opacity: hint?.shift && isTargetKey ? 1 : 0.75,
                            }}
                          >
                            {cap.myanmarShift}
                          </span>
                        )}
                      </div>
                      <div className="text-center font-myanmar text-sm sm:text-base leading-none font-medium">
                        {showShiftedMain && cap.myanmarShift
                          ? cap.myanmarShift
                          : cap.myanmar}
                      </div>
                    </>
                  ) : (
                    <div className="m-auto text-[10px] font-mono font-medium opacity-80">
                      {cap.label}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
