import { notFound } from "next/navigation";
import {
  GRAMMAR_TOPICS,
  getGrammarTopicById,
} from "@/data/grammar/grammarTopics";
import { GrammarTopicClient } from "@/components/grammar/GrammarTopicClient";

export function generateStaticParams() {
  return GRAMMAR_TOPICS.map((topic) => ({
    topicId: topic.id,
  }));
}

export default async function GrammarTopicPage({
  params,
}: {
  params: Promise<{ topicId: string }>;
}) {
  const { topicId } = await params;
  const topic = getGrammarTopicById(topicId);

  if (!topic) {
    notFound();
  }

  return <GrammarTopicClient topic={topic} />;
}
