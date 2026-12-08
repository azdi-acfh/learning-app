export function isBrowserSpeechSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof SpeechSynthesisUtterance !== "undefined"
  );
}

export function speakEnglishPhrase(text: string, rate: number = 0.9): void {
  if (!isBrowserSpeechSupported()) return;

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore speech synthesis errors on restricted browsers.
  }
}

export function speakEnglishSequence(
  lines: string[],
  options?: {
    rate?: number;
    onLineStart?: (index: number) => void;
    onEnd?: () => void;
  }
): void {
  if (!isBrowserSpeechSupported() || lines.length === 0) {
    options?.onEnd?.();
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const rate = options?.rate ?? 0.9;

    lines.forEach((line, index) => {
      const utterance = new SpeechSynthesisUtterance(line);
      utterance.lang = "en-US";
      utterance.rate = rate;
      utterance.onstart = () => options?.onLineStart?.(index);
      if (index === lines.length - 1) {
        utterance.onend = () => options?.onEnd?.();
        utterance.onerror = () => options?.onEnd?.();
      }
      window.speechSynthesis.speak(utterance);
    });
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
  if (!isBrowserSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore cancel failures.
  }
}
