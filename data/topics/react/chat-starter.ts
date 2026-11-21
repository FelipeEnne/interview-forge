import { CHAT_TUTORING_GUIDANCE } from "@/data/chat-tutoring-guidance";
import type { LocalizedText } from "@/i18n/localized-text";

export const REACT_CHAT_STARTER_PROMPT: LocalizedText = {
  en: `I want to learn React for technical interviews. Be my tutor in a conversation, not a lecture. Start by asking about my experience, then guide me through these topics one at a time:

- The component model, JSX, props, composition, and declarative rendering
- State, immutable updates, event handling, and one-way data flow
- Hooks, including useState, useReducer, useEffect, and when an Effect is actually needed
- Rendering, reconciliation, keys, component identity, and preserving or resetting state
- Sharing state with context and choosing where state should live
- Forms, controlled inputs, loading states, and handling asynchronous work
- Performance tools such as memo, useMemo, and useCallback, and when measurement should come first
- Error handling, accessibility, and testing user-visible behavior
- How to verify version-specific guidance against the current official React documentation

${CHAT_TUTORING_GUIDANCE.en} Start by asking about my React experience.`,
  pt: `Quero aprender React para entrevistas técnicas. Seja meu tutor em uma conversa, não em uma palestra. Comece perguntando sobre minha experiência e depois me guie por estes tópicos, um de cada vez:

- Modelo de componentes, JSX, props, composição e renderização declarativa
- State, atualizações imutáveis, tratamento de eventos e fluxo de dados em uma direção
- Hooks, incluindo useState, useReducer, useEffect e quando um Effect é realmente necessário
- Renderização, reconciliação, keys, identidade de componentes e preservação ou reinicialização de state
- Compartilhamento de state com context e como decidir onde ele deve ficar
- Formulários, entradas controladas, estados de carregamento e trabalho assíncrono
- Ferramentas de performance como memo, useMemo e useCallback, e por que medir deve vir primeiro
- Tratamento de erros, acessibilidade e testes do comportamento visível para o usuário
- Como conferir orientações específicas de versão na documentação oficial atual do React

${CHAT_TUTORING_GUIDANCE.pt} Comece perguntando sobre minha experiência com React.`,
};
