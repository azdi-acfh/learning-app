"use client";

import * as React from "react";
import {
  CheckCircle2,
  Clock,
  Eye,
  Mic,
  Square,
  Volume2,
} from "lucide-react";
import { SPEAKING_PROMPTS } from "@/data/speaking/speakingPrompts";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import {
  isBrowserSpeechSupported,
  speakEnglishPhrase,
} from "@/components/vocabulary/speechHelper";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { cn } from "@/lib/utils/cn";

export function SpeakingRoomClient() {
  const { isHydrated, logSkillPractice } = useLearningProgress();
  const [selectedId, setSelectedId] = React.useState(SPEAKING_PROMPTS[0].id);
  const [hasPracticed, setHasPracticed] = React.useState(false);
  const [showSample, setShowSample] = React.useState(false);
  const [checklist, setChecklist] = React.useState<Record<number, boolean>>({});
  const [sessionLogged, setSessionLogged] = React.useState(false);

  // Optional local microphone recording (stays in browser memory only)
  const [isRecording, setIsRecording] = React.useState(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = React.useState<string | null>(
    null
  );
  const [micError, setMicError] = React.useState<string | null>(null);
  const recorderRef = React.useRef<MediaRecorder | null>(null);
  const chunksRef = React.useRef<BlobPart[]>([]);

  React.useEffect(() => {
    return () => {
      if (recordedAudioUrl) {
        URL.revokeObjectURL(recordedAudioUrl);
      }
      if (recorderRef.current && recorderRef.current.state !== "inactive") {
        recorderRef.current.stop();
      }
    };
  }, [recordedAudioUrl]);

  if (!isHydrated) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat Speaking Room">
        <div className="h-32 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
        <div className="h-72 animate-pulse rounded-2xl bg-surface-subtle border border-border" />
      </div>
    );
  }

  const speechSupported = isBrowserSpeechSupported();
  const activePrompt =
    SPEAKING_PROMPTS.find((item) => item.id === selectedId) ??
    SPEAKING_PROMPTS[0];

  const handleSelectPrompt = (id: string) => {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
    setIsRecording(false);
    if (recordedAudioUrl) {
      URL.revokeObjectURL(recordedAudioUrl);
      setRecordedAudioUrl(null);
    }
    setSelectedId(id);
    setHasPracticed(false);
    setShowSample(false);
    setChecklist({});
    setSessionLogged(false);
    setMicError(null);
  };

  const handleStartRecording = async () => {
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      typeof navigator.mediaDevices.getUserMedia !== "function" ||
      typeof MediaRecorder === "undefined"
    ) {
      setMicError(
        "Browser atau perangkat ini tidak mendukung perekaman mikrofon. Anda tetap dapat berlatih berbicara langsung dengan checklist mandiri."
      );
      return;
    }

    try {
      setMicError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        setRecordedAudioUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
        stream.getTracks().forEach((track) => track.stop());
        setHasPracticed(true);
      };

      recorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      setMicError(
        "Izin mikrofon ditolak atau tidak tersedia. Anda tetap dapat melanjutkan latihan berbicara tanpa rekaman."
      );
    }
  };

  const handleStopRecording = () => {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const handleRecordPracticeSession = () => {
    logSkillPractice({
      skill: "speaking",
      title: `Speaking: ${activePrompt.title}`,
      durationMinutes: activePrompt.estimatedMinutes,
      path: "/speaking",
    });
    setSessionLogged(true);
  };

  return (
    <div className="space-y-6">
      <Card variant="elevated">
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Mic className="h-5 w-5 text-accent-600" aria-hidden="true" />
                <CardTitle className="text-xl">Speaking Room</CardTitle>
              </div>
              <CardDescription>
                {SPEAKING_PROMPTS.length} latihan berbicara terpandu dari
                tingkat Pre-A1 hingga C2 untuk membiasakan komunikasi aktif.
              </CardDescription>
            </div>
            <Badge variant="navy">Evaluasi Mandiri</Badge>
          </div>
        </CardHeader>

        <CardContent>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {SPEAKING_PROMPTS.map((item) => {
              const isSelected = item.id === activePrompt.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectPrompt(item.id)}
                  className={cn(
                    "rounded-xl border p-3.5 text-left transition-colors cursor-pointer space-y-1.5",
                    isSelected
                      ? "border-navy-900 bg-navy-900 text-white"
                      : "border-border bg-surface hover:bg-surface-subtle/60"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                        isSelected
                          ? "bg-white/15 text-white"
                          : "bg-accent-50 text-accent-700"
                      )}
                    >
                      {item.level}
                    </span>
                    <span
                      className={cn(
                        "text-[10px] font-medium",
                        isSelected ? "text-slate-200" : "text-ink-muted"
                      )}
                    >
                      {item.typeLabel}
                    </span>
                  </div>
                  <p
                    className={cn(
                      "font-display text-sm font-semibold",
                      isSelected ? "text-white" : "text-navy-900"
                    )}
                  >
                    {item.title}
                  </p>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card variant="elevated" className="lg:col-span-2">
          <CardHeader>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="navy">{activePrompt.level}</Badge>
              <Badge variant="accent">{activePrompt.typeLabel}</Badge>
              <Badge variant="neutral">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {activePrompt.estimatedMinutes} mnt
              </Badge>
            </div>
            <CardTitle className="text-lg pt-1">{activePrompt.title}</CardTitle>
            <CardDescription>{activePrompt.situation}</CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            <div className="rounded-xl border border-border bg-surface-subtle/50 p-4 space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Instruksi Latihan
              </p>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {activePrompt.instruction}
              </p>
            </div>

            <div className="rounded-xl border border-accent-100 bg-accent-50/70 p-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-700">
                Prompt Latihan Anda
              </p>
              <p className="font-display text-base font-bold text-navy-900">
                {activePrompt.promptQuestion}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-surface p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-navy-900">
                    Rekam Suara Lokal (Opsional)
                  </p>
                  <p className="text-xs text-ink-muted">
                    Rekaman hanya diputar ulang di browser Anda untuk evaluasi
                    pribadi dan tidak dikirim ke server mana pun.
                  </p>
                </div>

                {!isRecording ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleStartRecording}
                  >
                    <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                    Rekam Suara
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    variant="danger"
                    onClick={handleStopRecording}
                  >
                    <Square className="h-3.5 w-3.5" aria-hidden="true" />
                    Hentikan Rekaman
                  </Button>
                )}
              </div>

              {micError && (
                <p className="text-xs font-medium text-warning">{micError}</p>
              )}

              {recordedAudioUrl && (
                <div className="pt-1 space-y-1">
                  <p className="text-xs font-medium text-success">
                    Rekaman siap diputar ulang:
                  </p>
                  <audio controls src={recordedAudioUrl} className="w-full" />
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {!hasPracticed && (
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => setHasPracticed(true)}
                >
                  Saya Sudah Mencoba Ucapkan
                </Button>
              )}

              <Button
                type="button"
                variant="outline"
                disabled={!hasPracticed && !showSample}
                onClick={() => setShowSample((prev) => !prev)}
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                {showSample ? "Sembunyikan Contoh Jawaban" : "Lihat Contoh Jawaban"}
              </Button>
            </div>

            {showSample && (
              <div className="rounded-xl border border-info-border bg-info-bg/60 p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                    Contoh Jawaban Referensi
                  </p>
                  {speechSupported && (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => speakEnglishPhrase(activePrompt.sampleAnswer)}
                    >
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Dengarkan Contoh
                    </Button>
                  )}
                </div>
                <p className="font-display text-sm font-semibold text-navy-900">
                  {activePrompt.sampleAnswer}
                </p>
                <p className="text-xs text-ink-secondary">
                  Arti: {activePrompt.sampleTranslation}
                </p>
              </div>
            )}
          </CardContent>

          <CardFooter className="flex-wrap justify-between gap-3">
            <span className="text-xs text-ink-muted">
              Penilaian AI otomatis belum tersedia di MVP; gunakan checklist
              evaluasi mandiri.
            </span>
            {sessionLogged ? (
              <Badge variant="success" dot>
                Latihan (+{activePrompt.estimatedMinutes} mnt) tercatat
              </Badge>
            ) : (
              <Button
                type="button"
                variant="accent"
                disabled={!hasPracticed}
                onClick={handleRecordPracticeSession}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Catat Latihan (+{activePrompt.estimatedMinutes} mnt)
              </Button>
            )}
          </CardFooter>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Contoh Ungkapan Berguna</CardTitle>
              <CardDescription>
                Gunakan pola kalimat ini saat berlatih berbicara.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {activePrompt.usefulExpressions.map((expr) => (
                <div
                  key={expr.english}
                  className="rounded-xl border border-border bg-surface-subtle/50 p-3 space-y-1"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-display text-sm font-semibold text-navy-900">
                      {expr.english}
                    </p>
                    {speechSupported && (
                      <button
                        type="button"
                        onClick={() => speakEnglishPhrase(expr.english)}
                        aria-label={`Putar ungkapan ${expr.english}`}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-navy-900 hover:bg-surface-muted cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-ink-secondary">{expr.indonesian}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Checklist Evaluasi Mandiri</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {activePrompt.selfChecklist.map((criterion, idx) => (
                <label
                  key={criterion}
                  className="flex items-start gap-2.5 text-sm text-ink-secondary cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(checklist[idx])}
                    onChange={(e) =>
                      setChecklist((prev) => ({
                        ...prev,
                        [idx]: e.target.checked,
                      }))
                    }
                    className="mt-1 h-4 w-4 rounded border-border-strong accent-accent-600"
                  />
                  <span>{criterion}</span>
                </label>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
