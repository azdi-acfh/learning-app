export function isBrowserSpeechSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof SpeechSynthesisUtterance !== "undefined"
  );
}

let activeSequenceTimer: ReturnType<typeof setTimeout> | null = null;
let sequenceRunId = 0;

function clearSequenceTimer(): void {
  if (activeSequenceTimer !== null) {
    clearTimeout(activeSequenceTimer);
    activeSequenceTimer = null;
  }
}

export function speakEnglishPhrase(
  text: string,
  rate: number = 0.9,
  callbacks?: {
    onStart?: () => void;
    onEnd?: () => void;
  }
): void {
  if (!isBrowserSpeechSupported()) {
    callbacks?.onEnd?.();
    return;
  }

  try {
    sequenceRunId += 1;
    clearSequenceTimer();
    window.speechSynthesis.cancel();
    const runId = sequenceRunId;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = rate;
    utterance.onstart = () => {
      if (runId === sequenceRunId) callbacks?.onStart?.();
    };
    utterance.onend = () => {
      if (runId === sequenceRunId) callbacks?.onEnd?.();
    };
    utterance.onerror = () => {
      if (runId === sequenceRunId) callbacks?.onEnd?.();
    };
    window.speechSynthesis.speak(utterance);
  } catch {
    callbacks?.onEnd?.();
  }
}

function normalizeSpeakerKey(speaker: string): string {
  return speaker
    .replace(/\([^)]*\)/g, "")
    .trim()
    .toLowerCase();
}

function resolveVoiceAndPitch(
  speaker: string | undefined,
  speakerSlots: Map<string, number>
): { voice: SpeechSynthesisVoice | null; pitch: number } {
  if (!speaker || !speaker.trim()) {
    return { voice: null, pitch: 1 };
  }

  const key = normalizeSpeakerKey(speaker) || speaker.trim().toLowerCase();
  let slot = speakerSlots.get(key);
  if (slot === undefined) {
    slot = speakerSlots.size;
    speakerSlots.set(key, slot);
  }

  const wantsFemale = /\b(woman|female|girl|librarian|she)\b/.test(key);
  const wantsMale = /\b(man|male|boy|professor|advisor|he)\b/.test(key);
  const pitch = wantsFemale
    ? 1.08
    : wantsMale
    ? 0.92
    : slot % 2 === 0
    ? 1.04
    : 0.94;

  try {
    const allVoices = window.speechSynthesis.getVoices();
    const enVoices = allVoices.filter((v) =>
      v.lang.toLowerCase().startsWith("en")
    );
    if (enVoices.length === 0) {
      return { voice: null, pitch };
    }

    const usVoices = enVoices.filter((v) =>
      v.lang.toLowerCase().startsWith("en-us")
    );
    const pool = usVoices.length >= 2 ? usVoices : enVoices;

    if (wantsFemale) {
      const femaleVoice = pool.find((v) =>
        /(female|zira|aria|jenny|samantha|hazel|susan|victoria|sonia|libby)/i.test(
          v.name
        )
      );
      if (femaleVoice) return { voice: femaleVoice, pitch };
    }

    if (wantsMale) {
      const maleVoice = pool.find((v) =>
        /(male|david|mark|guy|andrew|ryan|george|daniel|alex|thomas)/i.test(
          v.name
        )
      );
      if (maleVoice) return { voice: maleVoice, pitch };
    }

    return { voice: pool[slot % pool.length], pitch };
  } catch {
    return { voice: null, pitch };
  }
}

export function speakEnglishSequence(
  lines: string[],
  options?: {
    rate?: number;
    pauseBetweenMs?: number;
    speakers?: string[];
    onLineStart?: (index: number) => void;
    onPauseBetween?: (completedIndex: number) => void;
    onEnd?: () => void;
  }
): void {
  if (!isBrowserSpeechSupported() || lines.length === 0) {
    options?.onEnd?.();
    return;
  }

  try {
    sequenceRunId += 1;
    clearSequenceTimer();
    window.speechSynthesis.cancel();
    const runId = sequenceRunId;
    const rate = options?.rate ?? 0.9;
    const pauseBetweenMs = Math.max(0, options?.pauseBetweenMs ?? 0);
    const speakerSlots = new Map<string, number>();

    const playIndex = (index: number) => {
      if (runId !== sequenceRunId) return;
      const line = lines[index];
      if (!line) {
        options?.onEnd?.();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(line);
      utterance.lang = "en-US";
      utterance.rate = rate;
      const { voice, pitch } = resolveVoiceAndPitch(
        options?.speakers?.[index],
        speakerSlots
      );
      if (voice) {
        utterance.voice = voice;
      }
      utterance.pitch = pitch;
      utterance.onstart = () => {
        if (runId === sequenceRunId) {
          options?.onLineStart?.(index);
        }
      };
      utterance.onend = () => {
        if (runId !== sequenceRunId) return;
        if (index >= lines.length - 1) {
          options?.onEnd?.();
          return;
        }
        if (pauseBetweenMs > 0) {
          options?.onPauseBetween?.(index);
          activeSequenceTimer = setTimeout(() => {
            activeSequenceTimer = null;
            if (runId === sequenceRunId) {
              playIndex(index + 1);
            }
          }, pauseBetweenMs);
        } else {
          playIndex(index + 1);
        }
      };
      utterance.onerror = () => {
        if (runId === sequenceRunId) {
          options?.onEnd?.();
        }
      };

      window.speechSynthesis.speak(utterance);
    };

    playIndex(0);
  } catch {
    options?.onEnd?.();
  }
}

export function pauseSpeech(): void {
  if (!isBrowserSpeechSupported()) return;
  try {
    window.speechSynthesis.pause();
  } catch {
    // Ignore pause failures.
  }
}

export function resumeSpeech(): void {
  if (!isBrowserSpeechSupported()) return;
  try {
    window.speechSynthesis.resume();
  } catch {
    // Ignore resume failures.
  }
}

export function stopSpeech(): void {
  sequenceRunId += 1;
  clearSequenceTimer();
  if (!isBrowserSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore cancel failures.
  }
}
