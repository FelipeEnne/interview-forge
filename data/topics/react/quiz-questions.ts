import type { ReactQuestionCategory } from "./categories";
import type { QuizQuestion } from "@/data/quiz-types";
import { REACT_QUIZ_FOUNDATIONS_QUESTIONS } from "./react-quiz-foundations";
import { REACT_QUIZ_APPLICATION_QUESTIONS } from "./react-quiz-application";

export const REACT_QUIZ_QUESTIONS: readonly QuizQuestion<ReactQuestionCategory>[] =
  [...REACT_QUIZ_FOUNDATIONS_QUESTIONS, ...REACT_QUIZ_APPLICATION_QUESTIONS];
