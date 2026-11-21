import type { QuestionCategory } from "./categories";
import type { QuizQuestion } from "@/data/quiz-types";

export const NODEJS_QUIZ_RUNTIME_QUESTIONS: readonly QuizQuestion<QuestionCategory>[] =
  [
    {
      id: "quiz-nodejs-runtime",
      category: "fundamentals",
      question: {
        en: "What is Node.js primarily used as?",
        pt: "O Node.js é usado principalmente como o quê?",
      },
      options: [
        {
          en: "A JavaScript runtime for running JavaScript outside the browser",
          pt: "Um runtime de JavaScript para executar JavaScript fora do browser",
        },
        {
          en: "A JavaScript engine used only to render pages inside a browser",
          pt: "Um engine de JavaScript usado só para renderizar páginas dentro de um browser",
        },
        {
          en: "A JavaScript package manager for installing libraries from a registry",
          pt: "Um gerenciador de pacotes JavaScript para instalar bibliotecas de um registry",
        },
        {
          en: "A JavaScript compiler that turns TypeScript into browser bundles",
          pt: "Um compilador JavaScript que transforma TypeScript em bundles de browser",
        },
      ],
      correctOption: 0,
    },
    {
      id: "quiz-v8-libuv",
      category: "fundamentals",
      question: {
        en: "Which pair best describes the roles of V8 and libuv in Node.js?",
        pt: "Qual par descreve melhor os papéis do V8 e do libuv no Node.js?",
      },
      options: [
        {
          en: "V8 compiles JavaScript; libuv executes it on a dedicated thread",
          pt: "V8 compila JavaScript; libuv executa em uma thread dedicada",
        },
        {
          en: "V8 manages worker threads; libuv executes JavaScript on the main thread",
          pt: "V8 gerencia worker threads; libuv executa JavaScript na thread principal",
        },
        {
          en: "V8 executes JavaScript; libuv provides the event loop and async I/O",
          pt: "V8 executa JavaScript; libuv fornece o Event Loop e I/O assíncrono",
        },
        {
          en: "V8 provides the event loop; libuv executes JavaScript on worker threads",
          pt: "V8 fornece o Event Loop; libuv executa JavaScript em worker threads",
        },
      ],
      correctOption: 2,
    },
    {
      id: "quiz-event-loop-purpose",
      category: "async",
      question: {
        en: "Why does the Node.js event loop matter for servers?",
        pt: "Por que o Event Loop do Node.js importa para servidores?",
      },
      options: [
        {
          en: "It starts a new operating-system process for every incoming request",
          pt: "Ele inicia um novo processo do sistema operacional para cada request que chega",
        },
        {
          en: "It runs each callback on a dedicated worker thread to isolate failures",
          pt: "Ele roda cada callback em uma worker thread dedicada para isolar falhas",
        },
        {
          en: "It lets one thread schedule I/O callbacks without blocking other work",
          pt: "Ele permite que uma thread agende callbacks de I/O sem bloquear outro trabalho",
        },
        {
          en: "It waits until every request finishes before accepting another connection",
          pt: "Ele espera cada request terminar antes de aceitar outra conexão",
        },
      ],
      correctOption: 2,
    },
    {
      id: "quiz-blocking-work",
      category: "async",
      question: {
        en: "Which kind of work is most likely to block the Node.js event loop?",
        pt: "Que tipo de trabalho tem mais chance de bloquear o Event Loop do Node.js?",
      },
      options: [
        {
          en: "Awaiting a network response with an async HTTP client",
          pt: "Esperar uma response de rede com um HTTP client assíncrono",
        },
        {
          en: "Listening for a timer with setTimeout",
          pt: "Escutar um timer com setTimeout",
        },
        {
          en: "A long synchronous CPU loop on the main thread",
          pt: "Um loop síncrono longo de CPU na thread principal",
        },
        {
          en: "Reading a file with fs.promises.readFile",
          pt: "Ler um arquivo com fs.promises.readFile",
        },
      ],
      correctOption: 2,
    },
    {
      id: "quiz-async-await-errors",
      category: "async",
      question: {
        en: "How should a rejected promise from an async function be handled?",
        pt: "Como uma promise rejeitada de uma função async deve ser tratada?",
      },
      options: [
        {
          en: "Leave it unhandled so Node converts the rejection into a successful result",
          pt: "Deixe sem tratamento para o Node converter a rejection em um resultado de sucesso",
        },
        {
          en: "Attach only a then() fulfillment handler and skip any catch() path",
          pt: "Anexe só um handler then() de fulfillment e pule qualquer caminho catch()",
        },
        {
          en: "Replace the rejection with process.nextTick so the error is deferred forever",
          pt: "Troque a rejection por process.nextTick para o erro ficar adiado para sempre",
        },
        {
          en: "Catch it with try/catch or attach a rejection handler so the failure is observed",
          pt: "Capture com try/catch ou anexe um handler de rejection para a falha ser observada",
        },
      ],
      correctOption: 3,
    },
    {
      id: "quiz-nexttick-microtasks",
      category: "async",
      question: {
        en: "What can happen if process.nextTick or promise microtasks are scheduled recursively without bound?",
        pt: "O que pode acontecer se process.nextTick ou microtasks de promise forem agendados de forma recursiva sem limite?",
      },
      options: [
        {
          en: "I/O callbacks can be starved because those queues run before later event-loop phases",
          pt: "Callbacks de I/O podem ser famintos porque essas filas rodam antes das fases posteriores do Event Loop",
        },
        {
          en: "Timer callbacks run first, so nextTick work is delayed until after all I/O",
          pt: "Callbacks de timer rodam primeiro, então nextTick só ocorre depois de todo I/O",
        },
        {
          en: "Worker threads drain the queue, so the main thread skips I/O until shutdown",
          pt: "Worker threads drenam a fila, então a thread principal pula I/O até o shutdown",
        },
        {
          en: "setImmediate callbacks run first and prevent microtasks from running at all",
          pt: "Callbacks de setImmediate rodam primeiro e impedem microtasks de rodarem",
        },
      ],
      correctOption: 0,
    },
    {
      id: "quiz-cjs-esm",
      category: "modules",
      question: {
        en: "How do CommonJS and ES Modules typically load in Node.js?",
        pt: "Como CommonJS e ES Modules costumam carregar no Node.js?",
      },
      options: [
        {
          en: "CommonJS uses import/export asynchronously; ES Modules use require synchronously",
          pt: "CommonJS usa import/export de forma assíncrona; ES Modules usam require de forma síncrona",
        },
        {
          en: "CommonJS uses require over HTTP; ES Modules use import only from JSON files",
          pt: "CommonJS usa require via HTTP; ES Modules usam import só a partir de arquivos JSON",
        },
        {
          en: "CommonJS uses require and loads synchronously; ES Modules use import/export",
          pt: "CommonJS usa require e carrega de forma síncrona; ES Modules usam import/export",
        },
        {
          en: "CommonJS uses import only; ES Modules use require and never cache after load",
          pt: "CommonJS usa só import; ES Modules usam require e nunca colocam em cache depois do load",
        },
      ],
      correctOption: 2,
    },
    {
      id: "quiz-module-cache",
      category: "modules",
      question: {
        en: "What is a practical consequence of Node.js module caching?",
        pt: "Qual é uma consequência prática do cache de módulos no Node.js?",
      },
      options: [
        {
          en: "Every later import re-executes the module from disk and isolates its state",
          pt: "Todo import posterior reexecuta o módulo a partir do disco e isola o estado",
        },
        {
          en: "Cached modules reuse the file path but create a new instance on every import",
          pt: "Módulos em cache reutilizam o caminho do arquivo, mas criam uma instância nova em cada import",
        },
        {
          en: "Caching applies only to JSON, so JavaScript modules reload and isolate state",
          pt: "O cache vale só para JSON, então módulos JavaScript recarregam e isolam o estado",
        },
        {
          en: "Later imports of the same resolved module reuse one instance, sharing its state",
          pt: "Imports posteriores do mesmo módulo resolvido reutilizam uma instância, compartilhando o estado",
        },
      ],
      correctOption: 3,
    },
  ];
