import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { TopicOverview } from "./TopicOverview";
import { renderWithLocale } from "@/i18n/render-with-locale";

describe("TopicOverview", () => {
  it.each([
    { topic: "nodejs", name: "Node.js" },
    { topic: "react", name: "React" },
    { topic: "angular", name: "Angular" },
  ])("offers a ChatGPT learning starter for $name", ({ topic, name }) => {
    renderWithLocale(
      <TopicOverview
        topic={{
          id: topic as "nodejs" | "react" | "angular",
          displayName: { en: name, pt: name },
        }}
      />,
    );

    expect(
      screen.getByRole("link", { name: `Learn ${name} with ChatGPT` }),
    ).toHaveAttribute("href", `/topics/${topic}/conversation`);
  });

  it("omits links for capabilities that are not provided", () => {
    render(
      <TopicOverview
        topic={{
          id: "react",
          displayName: { en: "React", pt: "React" },
        }}
      />,
    );

    expect(screen.getByRole("heading", { name: "React" })).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Study due questions" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Take proficiency quiz" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Practice coding challenges" }),
    ).not.toBeInTheDocument();
  });
});
