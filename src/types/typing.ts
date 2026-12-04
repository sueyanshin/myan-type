import { DrillId } from "@/data/drills";
import { QuoteLength } from "@/data/quotes";
import { ThemeId } from "@/lib/themes";

export type TestMode = "time" | "words" | "quote" | "drill" | "custom";
export type WordPool = "beginner" | "standard";
export type InputMode = "myanmar3" | "ime";
export type CaretStyle = "line" | "block" | "underline";
export type TestStatus = "idle" | "running" | "finished";

export interface TestConfig {
  mode: TestMode;
  timeLimit: 15 | 30 | 60 | 120;
  wordCount: 10 | 25 | 50 | 100;
  quoteLength: QuoteLength;
  drillId: DrillId;
  wordPool: WordPool;
  customText: string;
}

export interface AppSettings {
  themeId: ThemeId;
  inputMode: InputMode;
  showKeyboard: boolean;
  soundEnabled: boolean;
  caretStyle: CaretStyle;
}

export interface TestRecord {
  id: string;
  timestamp: number;
  mode: TestMode;
  subLabel: string;
  wpm: number;
  rawWpm: number;
  spm: number;
  accuracy: number;
  consistency: number;
  elapsedSeconds: number;
}
