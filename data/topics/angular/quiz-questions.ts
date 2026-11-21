import type { AngularQuestionCategory } from "./categories";
import type { QuizQuestion } from "@/data/quiz-types";
import { ANGULAR_QUIZ_COMPONENTS_QUESTIONS } from "./angular-quiz-components";
import { ANGULAR_QUIZ_APPLICATION_QUESTIONS } from "./angular-quiz-application";

export const ANGULAR_QUIZ_QUESTIONS: readonly QuizQuestion<AngularQuestionCategory>[] =
  [...ANGULAR_QUIZ_COMPONENTS_QUESTIONS, ...ANGULAR_QUIZ_APPLICATION_QUESTIONS];
