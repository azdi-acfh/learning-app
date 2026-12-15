import type { LessonItem } from "@/types/learning";
import { PROGRAM2_FLUENCY_LESSONS } from "@/data/lessons/program2Fluency";
import { PROGRAM3_MASTERY_LESSONS } from "@/data/lessons/program3Mastery";

export const ADVANCED_LESSONS: LessonItem[] = [
  ...PROGRAM2_FLUENCY_LESSONS,
  ...PROGRAM3_MASTERY_LESSONS,
];
