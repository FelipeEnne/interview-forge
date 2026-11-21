import type { QuestionCategory } from "./categories";
import type { InterviewQuestion } from "@/data/study-types";
import { NODEJS_RUNTIME_QUESTIONS } from "./nodejs-runtime";
import { NODEJS_SERVICES_QUESTIONS } from "./nodejs-services";
import { NODEJS_OPERATIONS_QUESTIONS } from "./nodejs-operations";

export const NODEJS_QUESTIONS: readonly InterviewQuestion<QuestionCategory>[] =
  [
    ...NODEJS_RUNTIME_QUESTIONS,
    ...NODEJS_SERVICES_QUESTIONS,
    ...NODEJS_OPERATIONS_QUESTIONS,
  ];
