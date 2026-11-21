import { CHAT_TUTORING_GUIDANCE } from "@/data/chat-tutoring-guidance";
import type { LocalizedText } from "@/i18n/localized-text";

export const NODEJS_CHAT_STARTER_PROMPT: LocalizedText = {
  en: `I want to learn Node.js for technical interviews. Be my tutor in a conversation, not a lecture. Start by asking about my current experience, then guide me through these topics one at a time:

- What Node.js is, V8, and runtime APIs
- The Event Loop, non-blocking I/O, concurrency versus parallelism, and the libuv thread pool
- Callbacks, promises, async/await, and handling asynchronous errors
- What blocks the Event Loop, and when to use worker_threads or child_process
- CommonJS versus ES Modules
- Streams, buffers, and EventEmitter
- npm, package.json, and managing dependencies
- Building HTTP APIs, validating input, configuration, and graceful shutdown
- Testing and debugging Node.js applications

${CHAT_TUTORING_GUIDANCE.en} Start by asking about my Node.js experience.`,
  pt: `Quero aprender Node.js para entrevistas técnicas. Seja meu tutor em uma conversa, não em uma palestra. Comece perguntando qual é minha experiência atual e depois me guie por estes tópicos, um de cada vez:

- O que é Node.js, V8 e APIs do runtime
- Event Loop, I/O não bloqueante, concorrência versus paralelismo e thread pool do libuv
- Callbacks, promises, async/await e tratamento de erros assíncronos
- O que bloqueia o Event Loop e quando usar worker_threads ou child_process
- CommonJS versus ES Modules
- Streams, buffers e EventEmitter
- npm, package.json e gerenciamento de dependências
- Criação de APIs HTTP, validação de entrada, configuração e encerramento gracioso
- Testes e depuração de aplicações Node.js

${CHAT_TUTORING_GUIDANCE.pt} Comece perguntando sobre minha experiência com Node.js.`,
};
