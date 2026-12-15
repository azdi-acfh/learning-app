import type { LessonItem } from "@/types/learning";
import { PROGRAM1_PRE_A1_LESSONS } from "@/data/lessons/program1PreA1";
import { PROGRAM1_A1_LESSONS } from "@/data/lessons/program1A1";
import { ADVANCED_LESSONS } from "@/data/lessons/advancedLessons";

export const STARTER_LESSONS: LessonItem[] = [
  ...PROGRAM1_PRE_A1_LESSONS,
  ...PROGRAM1_A1_LESSONS,
  ...ADVANCED_LESSONS,
].map((lesson, index) => ({
  ...lesson,
  order: index + 1,
}));

export function getLessonById(lessonId: string): LessonItem | undefined {
  return STARTER_LESSONS.find((lesson) => lesson.id === lessonId);
}
