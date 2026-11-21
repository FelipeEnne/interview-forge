import { CHAT_TUTORING_GUIDANCE } from "@/data/chat-tutoring-guidance";
import type { LocalizedText } from "@/i18n/localized-text";

export const ANGULAR_CHAT_STARTER_PROMPT: LocalizedText = {
  en: `I want to learn Angular for technical interviews. Be my tutor in a conversation, not a lecture. Start by asking about my experience, then guide me through these topics one at a time:

- Standalone components, templates, control flow, inputs, outputs, and component composition
- Dependency injection, services, providers, and choosing the right provider scope
- Signals, computed values, effects, and how signal-based state relates to change detection
- Observables and RxJS, including the async pipe, error handling, and cleaning up subscriptions
- Template-driven and reactive forms, validation, and user feedback
- Routing, lazy loading, route parameters, and guards
- HttpClient, request errors, interceptors, and keeping side effects out of components
- Component lifecycle, change detection strategies, and performance
- Testing components and services, accessibility, and how to verify version-specific guidance against the current official Angular documentation

${CHAT_TUTORING_GUIDANCE.en} Start by asking about my Angular experience.`,
  pt: `Quero aprender Angular para entrevistas técnicas. Seja meu tutor em uma conversa, não em uma palestra. Comece perguntando sobre minha experiência e depois me guie por estes tópicos, um de cada vez:

- Standalone components, templates, fluxo de controle, inputs, outputs e composição de componentes
- Injeção de dependências, services, providers e como escolher o escopo correto de cada provider
- Signals, computed values, effects e como o state com signals se relaciona com change detection
- Observables e RxJS, incluindo async pipe, tratamento de erros e encerramento de subscriptions
- Formulários template-driven e reativos, validação e feedback para o usuário
- Roteamento, lazy loading, parâmetros de rota e guards
- HttpClient, erros de requisição, interceptors e como manter efeitos colaterais fora dos componentes
- Ciclo de vida dos componentes, estratégias de change detection e performance
- Testes de componentes e services, acessibilidade e como conferir orientações específicas de versão na documentação oficial atual do Angular

${CHAT_TUTORING_GUIDANCE.pt} Comece perguntando sobre minha experiência com Angular.`,
};
