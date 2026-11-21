import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ConversationPage from "./page";

describe("ConversationPage", () => {
  it.each([
    { topic: "nodejs", name: "Node.js", concept: /Event Loop/i },
    { topic: "react", name: "React", concept: /Hooks/i },
    { topic: "angular", name: "Angular", concept: /signals/i },
  ])(
    "provides a ChatGPT starter for $name",
    async ({ topic, name, concept }) => {
      render(await ConversationPage({ params: Promise.resolve({ topic }) }));

      expect(
        screen.getByRole("heading", { name: `Learn ${name} with ChatGPT` }),
      ).toBeInTheDocument();
      expect(screen.getByText(concept)).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Open ChatGPT" }),
      ).toHaveAttribute("href", "https://chatgpt.com/");
      expect(
        screen.getByRole("link", { name: `Back to ${name}` }),
      ).toHaveAttribute("href", `/topics/${topic}`);
    },
  );
});
