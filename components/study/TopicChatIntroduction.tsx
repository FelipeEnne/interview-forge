"use client";

import { useState } from "react";
import Link from "next/link";

import { useTranslations } from "@/components/LocaleProvider";
import type { LocalizedText } from "@/i18n/localized-text";
import type { TopicDefinition } from "@/data/topic-registry";
import styles from "./TopicChatIntroduction.module.css";

type TopicChatIntroductionProps = {
  topic: TopicDefinition;
  prompt: LocalizedText;
};

type CopyState = "ready" | "copied" | "failed";

export function TopicChatIntroduction({
  topic,
  prompt: localizedPrompt,
}: TopicChatIntroductionProps) {
  const { t, localize } = useTranslations();
  const [copyState, setCopyState] = useState<CopyState>("ready");
  const prompt = localize(localizedPrompt);
  const copyLabel = t(
    copyState === "copied"
      ? "promptCopied"
      : copyState === "failed"
        ? "promptCopyFailed"
        : "copyStarterPrompt",
  );

  async function copyStarterPrompt(): Promise<void> {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  return (
    <main className={styles.main}>
      <Link className={styles.backLink} href={`/topics/${topic.id}`}>
        {t("backToTopic", { topic: localize(topic.displayName) })}
      </Link>
      <header className={styles.header}>
        <h1 className={styles.title}>
          {t("learnTopicWithChatGPT", { topic: localize(topic.displayName) })}
        </h1>
        <p className={styles.intro}>{t("chatIntroduction")}</p>
      </header>
      <section
        className={styles.promptCard}
        aria-labelledby="starter-prompt-title"
      >
        <div className={styles.promptHeading}>
          <h2 id="starter-prompt-title" className={styles.subtitle}>
            {t("starterPrompt")}
          </h2>
          <button
            className={styles.copyButton}
            onClick={copyStarterPrompt}
            type="button"
          >
            {copyLabel}
          </button>
        </div>
        <pre className={styles.prompt}>
          <code>{prompt}</code>
        </pre>
        <a
          className={styles.chatLink}
          href="https://chatgpt.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("openChatGPT")}
        </a>
        <p className={styles.note}>{t("chatLocationNote")}</p>
      </section>
    </main>
  );
}
