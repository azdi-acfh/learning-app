import { notFound } from "next/navigation";
import {
  READING_PASSAGES,
  getReadingPassageById,
} from "@/data/reading/readingPassages";
import { ReadingDetailClient } from "@/components/reading/ReadingDetailClient";

export function generateStaticParams() {
  return READING_PASSAGES.map((passage) => ({
    passageId: passage.id,
  }));
}

export default async function ReadingDetailPage({
  params,
}: {
  params: Promise<{ passageId: string }>;
}) {
  const { passageId } = await params;
  const passage = getReadingPassageById(passageId);

  if (!passage) {
    notFound();
  }

  return <ReadingDetailClient passage={passage} />;
}
