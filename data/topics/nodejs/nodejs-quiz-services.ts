import type { QuestionCategory } from "./categories";
import type { QuizQuestion } from "@/data/quiz-types";

export const NODEJS_QUIZ_SERVICES_QUESTIONS: readonly QuizQuestion<QuestionCategory>[] =
  [
    {
      id: "quiz-http-handler",
      category: "http",
      question: {
        en: "In a basic Node.js HTTP server, what does the request handler receive for each request?",
        pt: "Em um servidor HTTP básico de Node.js, o que o request handler recebe em cada request?",
      },
      options: [
        {
          en: "Only a numeric status code used to inspect the request and send a response",
          pt: "Só um status code numérico usado para inspecionar a request e enviar uma response",
        },
        {
          en: "A raw TCP socket pair used to inspect the request and send a response",
          pt: "Um par de sockets TCP crus usado para inspecionar a request e enviar uma response",
        },
        {
          en: "Request and response objects used to inspect the request and send a response",
          pt: "Objetos request e response usados para inspecionar a request e enviar uma response",
        },
        {
          en: "A single IncomingMessage used to inspect the request and send a response",
          pt: "Um único IncomingMessage usado para inspecionar a request e enviar uma response",
        },
      ],
      correctOption: 2,
    },
    {
      id: "quiz-http-idempotency",
      category: "http",
      question: {
        en: "Which statement about HTTP idempotency is correct?",
        pt: "Qual afirmação sobre idempotência HTTP está correta?",
      },
      options: [
        {
          en: "Repeating POST should have the same intended effect; repeating GET should not",
          pt: "Repetir POST deve ter o mesmo efeito pretendido; repetir GET não deve",
        },
        {
          en: "Repeating GET, PUT, or DELETE is allowed only when the response body is empty",
          pt: "Repetir GET, PUT ou DELETE só é permitido quando o body da response está vazio",
        },
        {
          en: "Repeating GET, PUT, or DELETE applies only to WebSocket upgrade requests",
          pt: "Repetir GET, PUT ou DELETE vale só para requests de upgrade WebSocket",
        },
        {
          en: "Repeating GET, PUT, or DELETE should have the same intended effect as one request",
          pt: "Repetir GET, PUT ou DELETE deve ter o mesmo efeito pretendido de uma request",
        },
      ],
      correctOption: 3,
    },
    {
      id: "quiz-http-status-errors",
      category: "http",
      question: {
        en: "Which status-code family should a Node.js API use for unexpected server failures?",
        pt: "Qual família de status code uma API Node.js deve usar para falhas inesperadas do servidor?",
      },
      options: [
        { en: "2xx", pt: "2xx" },
        { en: "3xx", pt: "3xx" },
        { en: "4xx", pt: "4xx" },
        { en: "5xx", pt: "5xx" },
      ],
      correctOption: 3,
    },
    {
      id: "quiz-express-middleware",
      category: "express",
      question: {
        en: "What is Express middleware?",
        pt: "O que é middleware do Express?",
      },
      options: [
        {
          en: "A function with access to request, response, and next in the request pipeline",
          pt: "Uma função com acesso a request, response e next no pipeline da request",
        },
        {
          en: "A four-argument function used only for errors, with err before request and response",
          pt: "Uma função de quatro argumentos usada só para erros, com err antes de request e response",
        },
        {
          en: "A route handler with request and response only, and no next callback to call",
          pt: "Um route handler só com request e response, e sem callback next para chamar",
        },
        {
          en: "A replacement for http.createServer that skips the request pipeline entirely",
          pt: "Um substituto de http.createServer que ignora o pipeline da request por completo",
        },
      ],
      correctOption: 0,
    },
    {
      id: "quiz-express-error-middleware",
      category: "express",
      question: {
        en: "How should unexpected errors be handled in Express?",
        pt: "Como erros inesperados devem ser tratados no Express?",
      },
      options: [
        {
          en: "Swallow them in each route and return 200 without telling the client what failed",
          pt: "Engoli-los em cada rota e devolver 200 sem dizer ao client o que falhou",
        },
        {
          en: "Convert them in each route to a 301 redirect that hides the original error",
          pt: "Convertê-los em cada rota em um redirect 301 que esconde o erro original",
        },
        {
          en: "Send the full stack trace on every 200 response so clients can debug the failure",
          pt: "Enviar o stack trace completo em toda response 200 para clients debugarem a falha",
        },
        {
          en: "Propagate them to centralized error-handling middleware without leaking stack traces",
          pt: "Propagá-los para um middleware centralizado de error handling sem vazar stack traces",
        },
      ],
      correctOption: 3,
    },
    {
      id: "quiz-stream-types",
      category: "streams",
      question: {
        en: "Which description of Node.js stream types is accurate?",
        pt: "Qual descrição dos tipos de stream do Node.js está correta?",
      },
      options: [
        {
          en: "Readable produces data, writable consumes it, duplex does both, and transform modifies data in transit",
          pt: "Readable produz dados, writable consome, duplex faz os dois, e transform modifica dados em trânsito",
        },
        {
          en: "Readable consumes data, writable produces it, duplex only writes, and transform only reads",
          pt: "Readable consome dados, writable produz, duplex só escreve, e transform só lê",
        },
        {
          en: "Readable buffers everything first, writable never pauses, duplex only reads, and transform only writes",
          pt: "Readable bufferiza tudo primeiro, writable nunca pausa, duplex só lê, e transform só escreve",
        },
        {
          en: "Readable and writable only move UTF-32 text, duplex only writes, and transform only reads",
          pt: "Readable e writable só movem texto UTF-32, duplex só escreve, e transform só lê",
        },
      ],
      correctOption: 0,
    },
    {
      id: "quiz-stream-pipeline",
      category: "streams",
      question: {
        en: "Why prefer stream.pipeline() when connecting streams?",
        pt: "Por que preferir stream.pipeline() ao conectar streams?",
      },
      options: [
        {
          en: "It disables backpressure, swallows errors, and keeps streams open after a failure",
          pt: "Ele desativa backpressure, engole erros e mantém streams abertos depois de uma falha",
        },
        {
          en: "It coordinates backpressure, forwards errors, and cleans up streams when one fails",
          pt: "Ele coordena backpressure, encaminha erros e faz cleanup dos streams quando um falha",
        },
        {
          en: "It ignores backpressure, converts errors into empty chunks, and never destroys streams",
          pt: "Ele ignora backpressure, converte erros em chunks vazios e nunca destrói streams",
        },
        {
          en: "It only works for TCP sockets, skips error forwarding, and leaves failed files open",
          pt: "Ele só funciona para sockets TCP, pula o encaminhamento de erros e deixa arquivos falhos abertos",
        },
      ],
      correctOption: 1,
    },
  ];
