import type { QuestionProgressState } from "./question-progress";

const QUESTION_REVIEW_PRIORITY = {
  again: 0,
  hard: 1,
  unreviewed: 2,
  good: 3,
  easy: 4,
} as const;

export function orderQuestionsForStudy<Question extends { id: string }>(
  questions: readonly Question[],
  progress: QuestionProgressState,
): Question[] {
  return questions
    .map((question, originalIndex) => ({
      question,
      originalIndex,
      priority:
        progress[question.id] === undefined
          ? QUESTION_REVIEW_PRIORITY.unreviewed
          : QUESTION_REVIEW_PRIORITY[progress[question.id].lastRating],
    }))
    .sort(
      (left, right) =>
        left.priority - right.priority ||
        left.originalIndex - right.originalIndex,
    )
    .map(({ question }) => question);
}
