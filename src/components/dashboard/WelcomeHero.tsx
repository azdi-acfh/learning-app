import Link from "next/link";
import { ArrowRight, Calendar, Clock, Play } from "lucide-react";
import type { DailyPlanTemplateItem, LearnerProfile } from "@/types/learning";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

export interface WelcomeHeroProps {
  profile: LearnerProfile;
  todayMinutes: number;
  completedLessonsCount: number;
  recommendedNextStep?: DailyPlanTemplateItem;
  onContinueLearning: () => void;
}

function formatIndonesianDate(date: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function WelcomeHero({
  profile,
  todayMinutes,
  completedLessonsCount,
  recommendedNextStep,
  onContinueLearning,
}: WelcomeHeroProps) {
  const greetingName = profile.name ? `, ${profile.name}` : "";
  const formattedDate = formatIndonesianDate(new Date());
  const targetReached = todayMinutes >= profile.dailyTargetMinutes;

  return (
    <Card variant="navy" className="overflow-hidden">
      <CardContent className="p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="border-white/20 bg-white/10 text-white">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {formattedDate}
              </Badge>
              <Badge className="border-indigo-300/30 bg-indigo-500/25 text-indigo-100">
                Level Awal: {profile.startingLevel}
              </Badge>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Halo{greetingName}! Siap belajar hari ini?
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-slate-200">
              {targetReached ? (
                <>
                  Target harian <strong>{profile.dailyTargetMinutes} menit</strong>{" "}
                  sudah tercapai hari ini. Pertahankan ritme belajar Anda atau
                  tinjau ulang materi sebelumnya.
                </>
              ) : recommendedNextStep ? (
                <>
                  Langkah berikutnya yang disarankan:{" "}
                  <strong>
                    {recommendedNextStep.title} ({recommendedNextStep.defaultMinutes}{" "}
                    menit)
                  </strong>
                  . Belajar sedikit demi sedikit setiap hari lebih efektif
                  daripada terburu-buru.
                </>
              ) : (
                <>
                  Lanjutkan rutinitas belajar Anda dengan target{" "}
                  <strong>{profile.dailyTargetMinutes} menit</strong> per hari.
                </>
              )}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
                Hari ini: {todayMinutes} / {profile.dailyTargetMinutes} menit
              </span>
              <span>•</span>
              <span>Lesson selesai: {completedLessonsCount}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button
              type="button"
              variant="accent"
              size="lg"
              onClick={onContinueLearning}
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              Continue Learning
            </Button>
            <Link
              href="/help"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 text-sm font-medium text-white transition-colors hover:bg-white/15"
            >
              Panduan Harian
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
