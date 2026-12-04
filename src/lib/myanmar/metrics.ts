import { normalizeMyanmarOrder, segmentMyanmarClusters } from "./segmenter";

export interface TimelineSample {
  second: number;
  wpm: number;
  rawWpm: number;
  errors: number;
}

export interface ClusterBreakdown {
  correct: number;
  incorrect: number;
  extra: number;
  missed: number;
}

export interface WeakCluster {
  cluster: string;
  misses: number;
}

export interface TypingResultMetrics {
  wpm: number;
  rawWpm: number;
  spm: number;
  accuracy: number;
  consistency: number;
  elapsedSeconds: number;
  clusters: ClusterBreakdown;
  weakClusters: WeakCluster[];
  correctWords: number;
  totalWords: number;
}

/**
 * Evaluates full session metrics across all typed words and keystroke stats.
 */
export function calculateTypingMetrics(params: {
  targetWords: string[];
  typedWords: string[];
  activeWordIndex: number;
  elapsedSeconds: number;
  totalKeystrokes: number;
  errorKeystrokes: number;
  samples: TimelineSample[];
}): TypingResultMetrics {
  const {
    targetWords,
    typedWords,
    activeWordIndex,
    elapsedSeconds,
    totalKeystrokes,
    errorKeystrokes,
    samples,
  } = params;

  const safeElapsed = Math.max(elapsedSeconds, 0.5);
  const minutes = safeElapsed / 60;

  let correctChars = 0;
  let totalChars = 0;
  let correctClusters = 0;
  let incorrectClusters = 0;
  let extraClusters = 0;
  let missedClusters = 0;
  let correctWords = 0;

  const missMap = new Map<string, number>();

  // Evaluate up through activeWordIndex (or all typed words)
  const wordLimit = Math.min(targetWords.length, activeWordIndex + 1);

  for (let wIdx = 0; wIdx < wordLimit; wIdx++) {
    const target = normalizeMyanmarOrder(targetWords[wIdx] ?? "");
    const typed = normalizeMyanmarOrder(typedWords[wIdx] ?? "");
    const isSubmitted = wIdx < activeWordIndex;

    // Skip untouched active word at the very end if user didn't type anything into it
    if (!isSubmitted && typed.length === 0) continue;

    const targetClusterList = segmentMyanmarClusters(target);
    const typedClusterList = segmentMyanmarClusters(typed);

    if (typed === target && target.length > 0) {
      correctWords++;
    }

    const pairCount = Math.min(targetClusterList.length, typedClusterList.length);
    for (let c = 0; c < pairCount; c++) {
      const tc = targetClusterList[c];
      const uc = typedClusterList[c];
      if (tc === uc) {
        correctClusters++;
        correctChars += Array.from(tc).length;
      } else {
        incorrectClusters++;
        missMap.set(tc, (missMap.get(tc) ?? 0) + 1);
      }
      totalChars += Array.from(uc).length;
    }

    if (typedClusterList.length > targetClusterList.length) {
      for (let c = targetClusterList.length; c < typedClusterList.length; c++) {
        extraClusters++;
        totalChars += Array.from(typedClusterList[c]).length;
      }
    } else if (isSubmitted && targetClusterList.length > typedClusterList.length) {
      for (let c = typedClusterList.length; c < targetClusterList.length; c++) {
        missedClusters++;
        const tc = targetClusterList[c];
        missMap.set(tc, (missMap.get(tc) ?? 0) + 1);
      }
    }

    // Count space keystroke for submitted words
    if (isSubmitted) {
      if (typed === target) {
        correctChars += 1;
      }
      totalChars += 1;
    }
  }

  const wpm = Math.max(0, Math.round(correctChars / 5 / minutes));
  const rawWpm = Math.max(0, Math.round(totalChars / 5 / minutes));
  const spm = Math.max(0, Math.round(correctClusters / minutes));

  const accuracy =
    totalKeystrokes > 0
      ? Math.max(
          0,
          Math.min(100, Math.round(((totalKeystrokes - errorKeystrokes) / totalKeystrokes) * 100))
        )
      : 100;

  const consistency = computeConsistency(samples);

  const weakClusters: WeakCluster[] = Array.from(missMap.entries())
    .map(([cluster, misses]) => ({ cluster, misses }))
    .sort((a, b) => b.misses - a.misses)
    .slice(0, 8);

  return {
    wpm,
    rawWpm,
    spm,
    accuracy,
    consistency,
    elapsedSeconds: Math.round(safeElapsed * 10) / 10,
    clusters: {
      correct: correctClusters,
      incorrect: incorrectClusters,
      extra: extraClusters,
      missed: missedClusters,
    },
    weakClusters,
    correctWords,
    totalWords: wordLimit,
  };
}

function computeConsistency(samples: TimelineSample[]): number {
  if (samples.length < 2) return 100;
  const values = samples.map((s) => s.rawWpm);
  const mean = values.reduce((acc, v) => acc + v, 0) / values.length;
  if (mean <= 0) return 100;
  const variance =
    values.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / values.length;
  const stdDev = Math.sqrt(variance);
  const cv = (stdDev / mean) * 100;
  return Math.max(0, Math.min(100, Math.round(100 - cv)));
}
