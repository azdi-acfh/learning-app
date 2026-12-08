import { notFound } from "next/navigation";
import { STARTER_LESSONS, getLessonById } from "@/data/lessons/starterLessons";
import { LessonDetailClient } from "@/components/learning/LessonDetailClient";

export function generateStaticParams() {
  return STARTER_LESSONS.map((lesson) => ({
    lessonId: lesson.id,
  }));
}

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const lesson = getLessonById(lessonId);

  if (!lesson) {
    notFound();
  }

  return <LessonDetailClient lesson={lesson} />;
}
