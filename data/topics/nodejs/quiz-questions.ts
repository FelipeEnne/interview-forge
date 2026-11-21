import type { QuestionCategory } from "./categories";
import type { QuizQuestion } from "@/data/quiz-types";
import { NODEJS_QUIZ_RUNTIME_QUESTIONS } from "./nodejs-quiz-runtime";
import { NODEJS_QUIZ_SERVICES_QUESTIONS } from "./nodejs-quiz-services";
import { NODEJS_QUIZ_ASSESSMENT_QUESTIONS } from "./nodejs-quiz-assessment";

export const NODEJS_QUIZ_QUESTIONS: readonly QuizQuestion<QuestionCategory>[] =
  [
    ...NODEJS_QUIZ_RUNTIME_QUESTIONS,
    ...NODEJS_QUIZ_SERVICES_QUESTIONS,
    ...NODEJS_QUIZ_ASSESSMENT_QUESTIONS,
  ];
