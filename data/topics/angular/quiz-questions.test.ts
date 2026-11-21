/** @vitest-environment node */

import { describe, expect, it } from "vitest";

import {
  expectCategoryDefinitionsMatchIds,
  expectEvenCorrectOptionSpread,
  expectNoCorrectOptionLengthOutliers,
  expectQuizQuestionBankShape,
  expectUniqueIds,
} from "@/data/topic-content-test-helpers";
import { ANGULAR_CATEGORIES, ANGULAR_QUESTION_CATEGORIES } from "./categories";
import { ANGULAR_QUIZ_QUESTIONS } from "./quiz-questions";

const ORIGINAL_ANGULAR_QUIZ_IDS = [
  "angular-quiz-standalone-imports",
  "angular-quiz-onpush-input-reference",
  "angular-quiz-lifecycle-cleanup",
  "angular-quiz-property-event-binding",
  "angular-quiz-for-track-identity",
  "angular-quiz-pipe-presentation",
  "angular-quiz-service-injection",
  "angular-quiz-provider-scope",
  "angular-quiz-provider-resolution",
  "angular-quiz-switchmap-search",
  "angular-quiz-subject-multicast",
  "angular-quiz-async-pipe",
  "angular-quiz-reactive-validation",
  "angular-quiz-form-approach",
  "angular-quiz-route-parameters",
  "angular-quiz-route-guard-boundary",
  "angular-quiz-http-error-handling",
  "angular-quiz-http-interceptor",
  "angular-quiz-component-testing",
  "angular-quiz-http-service-testing",
] as const;

describe("ANGULAR_QUIZ_QUESTIONS", () => {
  it("preserves the approved quiz question order", () => {
    expect(ANGULAR_QUIZ_QUESTIONS.map((question) => question.id)).toEqual([
      ...ORIGINAL_ANGULAR_QUIZ_IDS,
    ]);
  });

  it("has the approved eight categories and 20 questions", () => {
    expect(ANGULAR_QUESTION_CATEGORIES).toEqual([
      "components",
      "templates",
      "services-di",
      "observables",
      "forms",
      "routing",
      "http",
      "testing",
    ]);
    expect(ANGULAR_CATEGORIES).toHaveLength(8);
    expectCategoryDefinitionsMatchIds(
      ANGULAR_CATEGORIES,
      ANGULAR_QUESTION_CATEGORIES,
    );
    expect(ANGULAR_QUIZ_QUESTIONS).toHaveLength(20);
  });

  it("has at least two questions in every category with the approved distribution", () => {
    for (const category of ANGULAR_QUESTION_CATEGORIES) {
      const categoryQuestions = ANGULAR_QUIZ_QUESTIONS.filter(
        (question) => question.category === category,
      );

      expect(categoryQuestions.length).toBeGreaterThanOrEqual(2);
      expect(categoryQuestions).toHaveLength(
        category === "components" ||
          category === "templates" ||
          category === "services-di" ||
          category === "observables"
          ? 3
          : 2,
      );
    }
  });

  it("has unique Angular-prefixed question ids", () => {
    const ids = ANGULAR_QUIZ_QUESTIONS.map(({ id }) => id);

    expect(ids.every((id) => id.startsWith("angular-quiz-"))).toBe(true);
    expectUniqueIds(ids);
  });

  it("has bilingual content, four bilingual options, valid categories, and valid correct options", () => {
    expectQuizQuestionBankShape(
      ANGULAR_QUIZ_QUESTIONS,
      ANGULAR_QUESTION_CATEGORIES,
    );
  });

  it("spreads correct options evenly across the four indices", () => {
    expectEvenCorrectOptionSpread(ANGULAR_QUIZ_QUESTIONS);
  });

  it("does not make a correct option a clear length outlier in either language", () => {
    expectNoCorrectOptionLengthOutliers(ANGULAR_QUIZ_QUESTIONS);
  });
});
