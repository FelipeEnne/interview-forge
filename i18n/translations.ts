import type { RecallRating } from "@/domain/recall-rating";

import type { Locale } from "./locale";

const englishMessages = {
  appName: "InterviewForge",
  languageSelector: "Language",
  homeTagline: "Practice technical interview questions one topic at a time.",
  technicalInterviewPreparation: "Technical Interview Preparation",
  studyDueQuestions: "Study due questions",
  learnTopicWithChatGPT: "Learn {topic} with ChatGPT",
  chatIntroduction:
    "Copy the starter prompt into ChatGPT, then ask questions in your own words. ChatGPT will explain each concept and respond to your follow-ups.",
  starterPrompt: "Starter prompt",
  copyStarterPrompt: "Copy starter prompt",
  promptCopied: "Prompt copied",
  promptCopyFailed: "Copy it manually from the prompt below",
  openChatGPT: "Open ChatGPT",
  chatLocationNote:
    "The conversation and its history will be in ChatGPT. This page only gives you a starting point.",
  takeProficiencyQuiz: "Take proficiency quiz",
  practiceCodingChallenges: "Practice coding challenges",
  categories: "Categories",
  progress: "Progress",
  studyProgressMemorized: "{memorized} / {total} memorized",
  studyProgressNeedsAttention: "Needs attention",
  studyProgressMemorizedGroup: "Memorized",
  studyProgressUnreviewed: "Unreviewed",
  performance: "Performance",
  studyCategory: "Study {label}",
  correctCount: "{correct} / {total} correct",
  preparingStudySession: "Preparing study session...",
  sessionComplete: "Session complete",
  studyAgain: "Study again",
  allCaughtUp: "You're all caught up",
  noQuestionsDue: "No questions are due for review right now.",
  studyAllQuestions: "Study all questions",
  showAnswer: "Show answer",
  topicCategoryTitle: "{topic} — {category}",
  backToTopic: "Back to {topic}",
  backToChallenges: "Back to challenges",
  quizTitle: "{topic} Proficiency Quiz",
  quizQuestionCount: "{count} questions",
  quizDuration: "{minutes} minutes",
  startQuiz: "Start quiz",
  timeRemaining: "Time remaining: {time}",
  questionProgress: "Question {current} of {total}",
  chooseAnswer: "Choose an answer",
  next: "Next",
  finishQuiz: "Finish quiz",
  tryAgain: "Try again",
  challengesTitle: "{topic} Coding Challenges",
  requirements: "Requirements",
  starterCode: "Starter code",
  reviewChecklist: "Review checklist",
  revealSolution: "Reveal solution",
  referenceSolution: "Reference solution",
} as const;

type MessageKey = keyof typeof englishMessages;
type Messages = Record<MessageKey, string>;

const portugueseMessages: Messages = {
  appName: "InterviewForge",
  languageSelector: "Idioma",
  homeTagline:
    "Pratique perguntas de entrevista técnica um tópico de cada vez.",
  technicalInterviewPreparation: "Preparação para Entrevistas Técnicas",
  studyDueQuestions: "Estudar perguntas pendentes",
  learnTopicWithChatGPT: "Aprenda {topic} com o ChatGPT",
  chatIntroduction:
    "Copie o prompt inicial para o ChatGPT e faça perguntas com suas próprias palavras. O ChatGPT vai explicar cada conceito e responder às suas dúvidas.",
  starterPrompt: "Prompt inicial",
  copyStarterPrompt: "Copiar prompt inicial",
  promptCopied: "Prompt copiado",
  promptCopyFailed: "Copie manualmente o prompt abaixo",
  openChatGPT: "Abrir ChatGPT",
  chatLocationNote:
    "A conversa e o histórico ficam no ChatGPT. Esta página fornece apenas o ponto de partida.",
  takeProficiencyQuiz: "Fazer quiz de proficiência",
  practiceCodingChallenges: "Praticar desafios de código",
  categories: "Categorias",
  progress: "Progresso",
  studyProgressMemorized: "{memorized} / {total} decoradas",
  studyProgressNeedsAttention: "Precisa de atenção",
  studyProgressMemorizedGroup: "Decoradas",
  studyProgressUnreviewed: "Não estudadas",
  performance: "Desempenho",
  studyCategory: "Estudar {label}",
  correctCount: "{correct} / {total} corretas",
  preparingStudySession: "Preparando sessão de estudo...",
  sessionComplete: "Sessão concluída",
  studyAgain: "Estudar novamente",
  allCaughtUp: "Você está em dia",
  noQuestionsDue: "Nenhuma pergunta está pendente de revisão agora.",
  studyAllQuestions: "Estudar todas as perguntas",
  showAnswer: "Mostrar resposta",
  topicCategoryTitle: "{topic} — {category}",
  backToTopic: "Voltar para {topic}",
  backToChallenges: "Voltar para os desafios",
  quizTitle: "Quiz de Proficiência em {topic}",
  quizQuestionCount: "{count} perguntas",
  quizDuration: "{minutes} minutos",
  startQuiz: "Começar quiz",
  timeRemaining: "Tempo restante: {time}",
  questionProgress: "Pergunta {current} de {total}",
  chooseAnswer: "Escolha uma resposta",
  next: "Próxima",
  finishQuiz: "Finalizar quiz",
  tryAgain: "Tentar novamente",
  challengesTitle: "Desafios de Código em {topic}",
  requirements: "Requisitos",
  starterCode: "Código inicial",
  reviewChecklist: "Checklist de revisão",
  revealSolution: "Revelar solução",
  referenceSolution: "Solução de referência",
};

const messages: Record<Locale, Messages> = {
  en: englishMessages,
  pt: portugueseMessages,
};

const ratingLabels: Record<Locale, Record<RecallRating, string>> = {
  en: {
    again: "Again",
    hard: "Hard",
    good: "Good",
    easy: "Easy",
  },
  pt: {
    again: "Novamente",
    hard: "Difícil",
    good: "Bom",
    easy: "Fácil",
  },
};

export type { MessageKey };

export function translate(
  locale: Locale,
  key: MessageKey,
  vars?: Record<string, string | number>,
): string {
  const template = messages[locale][key];

  if (!vars) {
    return template;
  }

  return template.replace(/\{(\w+)\}/g, (placeholder, name: string) => {
    const value = vars[name];
    return value === undefined ? placeholder : String(value);
  });
}

export function getRatingLabel(locale: Locale, rating: RecallRating): string {
  return ratingLabels[locale][rating];
}

export function formatQuestionsReviewed(locale: Locale, count: number): string {
  if (locale === "pt") {
    return count === 1 ? "1 pergunta revisada" : `${count} perguntas revisadas`;
  }

  return count === 1 ? "1 question reviewed" : `${count} questions reviewed`;
}

export function formatStudyQuestionsRemaining(
  locale: Locale,
  count: number,
): string {
  if (locale === "pt") {
    return count === 1 ? "1 pergunta faltando" : `${count} perguntas faltando`;
  }

  return count === 1 ? "1 question remaining" : `${count} questions remaining`;
}
