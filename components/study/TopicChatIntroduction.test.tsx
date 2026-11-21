import { fireEvent, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { renderWithLocale } from "@/i18n/render-with-locale";
import { REACT_CHAT_STARTER_PROMPT } from "@/data/topics/react/chat-starter";
import { TopicChatIntroduction } from "./TopicChatIntroduction";

const originalClipboard = Object.getOwnPropertyDescriptor(
  navigator,
  "clipboard",
);

afterEach(() => {
  if (originalClipboard) {
    Object.defineProperty(navigator, "clipboard", originalClipboard);
    return;
  }
  Reflect.deleteProperty(navigator, "clipboard");
});

describe("TopicChatIntroduction", () => {
  it("copies the localized topic-specific prompt", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    renderWithLocale(
      <TopicChatIntroduction
        topic={{
          id: "react",
          displayName: { en: "React", pt: "React" },
        }}
        prompt={REACT_CHAT_STARTER_PROMPT}
      />,
      "pt",
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Copiar prompt inicial" }),
    );

    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("Hooks"));
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("renderização"),
    );
    expect(
      await screen.findByRole("button", { name: "Prompt copiado" }),
    ).toBeInTheDocument();
  });
});
