import { notFound } from "next/navigation";

import { TopicChatIntroduction } from "@/components/study/TopicChatIntroduction";
import { ANGULAR_CHAT_STARTER_PROMPT } from "@/data/topics/angular/chat-starter";
import { NODEJS_CHAT_STARTER_PROMPT } from "@/data/topics/nodejs/chat-starter";
import { REACT_CHAT_STARTER_PROMPT } from "@/data/topics/react/chat-starter";
import { getTopicById } from "@/data/topic-registry";

const CHAT_STARTERS = {
  angular: ANGULAR_CHAT_STARTER_PROMPT,
  nodejs: NODEJS_CHAT_STARTER_PROMPT,
  react: REACT_CHAT_STARTER_PROMPT,
} as const;

type ConversationPageProps = {
  params: Promise<{ topic: string }>;
};

export default async function ConversationPage({
  params,
}: ConversationPageProps) {
  const { topic } = await params;
  const topicDefinition = getTopicById(topic);

  if (!topicDefinition) {
    notFound();
  }

  return (
    <TopicChatIntroduction
      topic={topicDefinition}
      prompt={CHAT_STARTERS[topicDefinition.id]}
    />
  );
}
