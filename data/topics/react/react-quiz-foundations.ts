import type { ReactQuestionCategory } from "./categories";
import type { QuizQuestion } from "@/data/quiz-types";

export const REACT_QUIZ_FOUNDATIONS_QUESTIONS: readonly QuizQuestion<ReactQuestionCategory>[] =
  [
    {
      id: "react-quiz-declarative-jsx",
      category: "fundamentals",
      question: {
        en: "A status message depends on whether a request is pending. Which approach best follows React's declarative rendering model?",
        pt: "Uma mensagem de status depende de uma request estar pendente. Qual abordagem segue melhor o modelo declarativo de renderização do React?",
      },
      options: [
        {
          en: "Render the message conditionally from the pending state in JSX",
          pt: "Renderizar a mensagem condicionalmente a partir do state de pendência no JSX",
        },
        {
          en: "Find the message element and replace its text after every request",
          pt: "Encontrar o elemento da mensagem e substituir seu texto após cada request",
        },
        {
          en: "Store the rendered HTML string and insert it into the page manually",
          pt: "Guardar a string HTML renderizada e inseri-la manualmente na página",
        },
        {
          en: "Reload the component whenever the request status changes",
          pt: "Recarregar o componente sempre que o status da request mudar",
        },
      ],
      correctOption: 0,
    },
    {
      id: "react-quiz-props-composition",
      category: "fundamentals",
      question: {
        en: "Several pages need the same Card layout but supply different headings, actions, and content. What is the most appropriate design?",
        pt: "Várias páginas precisam do mesmo layout de Card, mas fornecem títulos, ações e conteúdos diferentes. Qual é o design mais apropriado?",
      },
      options: [
        {
          en: "Duplicate the Card markup in every page and customize each copy",
          pt: "Duplicar a marcação do Card em cada página e customizar cada cópia",
        },
        {
          en: "Expose slots through props and children so callers compose the Card content",
          pt: "Expor slots por props e children para que quem chama componha o conteúdo do Card",
        },
        {
          en: "Keep every page's content in the Card component's local state",
          pt: "Manter o conteúdo de todas as páginas no state local do componente Card",
        },
        {
          en: "Use one global variable to select the Card content for each page",
          pt: "Usar uma variável global para selecionar o conteúdo do Card de cada página",
        },
      ],
      correctOption: 1,
    },
    {
      id: "react-quiz-functional-state-update",
      category: "state",
      question: {
        en: "A click handler must increment a counter twice, with each update based on the previous queued value. Which update is correct?",
        pt: "Um handler de clique precisa incrementar um contador duas vezes, com cada update baseado no valor anterior da fila. Qual update está correto?",
      },
      options: [
        {
          en: "Call setCount(count + 1) twice using the captured count value",
          pt: "Chamar setCount(count + 1) duas vezes usando o valor de count capturado",
        },
        {
          en: "Mutate count with count += 2 before calling setCount once",
          pt: "Mutar count com count += 2 antes de chamar setCount uma vez",
        },
        {
          en: "Call setCount(current => current + 1) twice",
          pt: "Chamar setCount(current => current + 1) duas vezes",
        },
        {
          en: "Await the first setCount call before issuing the second update",
          pt: "Fazer await da primeira chamada a setCount antes de emitir o segundo update",
        },
      ],
      correctOption: 2,
    },
    {
      id: "react-quiz-immutable-state-update",
      category: "state",
      question: {
        en: "A component stores an array of todos in state and needs to mark one todo complete. Which approach is correct?",
        pt: "Um componente guarda um array de todos no state e precisa marcar um todo como concluído. Qual abordagem está correta?",
      },
      options: [
        {
          en: "Find the todo, mutate its completed field, and reuse the same array",
          pt: "Encontrar o todo, mutar seu campo completed e reutilizar o mesmo array",
        },
        {
          en: "Sort the existing array in place and pass it back to the setter",
          pt: "Ordenar o array existente in place e passá-lo de volta ao setter",
        },
        {
          en: "Push a changed todo into the existing array and set that array",
          pt: "Fazer push de um todo alterado no array existente e definir esse array",
        },
        {
          en: "Create a new array and replace only the matching todo with a new object",
          pt: "Criar um novo array e substituir apenas o todo correspondente por um novo objeto",
        },
      ],
      correctOption: 3,
    },
    {
      id: "react-quiz-batched-updates",
      category: "state",
      question: {
        en: "A handler calls setCount(count + 1) three times. Why does it usually increase the count by one rather than three?",
        pt: "Um handler chama setCount(count + 1) três vezes. Por que ele normalmente aumenta count em um, e não em três?",
      },
      options: [
        {
          en: "Each call reads the same render snapshot, and React batches the queued updates",
          pt: "Cada chamada lê o mesmo snapshot do render, e o React agrupa os updates enfileirados",
        },
        {
          en: "React ignores the second and third setters whenever an event is batched",
          pt: "O React ignora o segundo e o terceiro setter sempre que um evento é agrupado",
        },
        {
          en: "The setter changes count immediately, so later calls subtract earlier changes",
          pt: "O setter muda count imediatamente, então chamadas posteriores subtraem mudanças anteriores",
        },
        {
          en: "Only the first state update is allowed inside a browser event handler",
          pt: "Apenas o primeiro update de state é permitido dentro de um handler de evento do browser",
        },
      ],
      correctOption: 0,
    },
    {
      id: "react-quiz-effect-dependencies",
      category: "hooks",
      question: {
        en: "A chat component connects to the room identified by roomId. Its Effect must reconnect when roomId changes. Which dependency array is appropriate?",
        pt: "Um componente de chat se conecta à sala identificada por roomId. Seu Effect precisa reconectar quando roomId muda. Qual array de dependências é apropriado?",
      },
      options: [
        {
          en: "An empty array, because the component should connect only once",
          pt: "Um array vazio, porque o componente deve conectar apenas uma vez",
        },
        {
          en: "An array containing roomId, because the connection uses that value",
          pt: "Um array contendo roomId, porque a conexão usa esse valor",
        },
        {
          en: "An array containing only the connection result after it is created",
          pt: "Um array contendo apenas o resultado da conexão depois que ela é criada",
        },
        {
          en: "No dependency array, so React reconnects after every render",
          pt: "Nenhum array de dependências, para o React reconectar após todo render",
        },
      ],
      correctOption: 1,
    },
    {
      id: "react-quiz-effect-cleanup",
      category: "hooks",
      question: {
        en: "An Effect subscribes to notifications for a selected account. What should it do when the account changes or the component unmounts?",
        pt: "Um Effect faz subscription de notificações para uma conta selecionada. O que ele deve fazer quando a conta muda ou o componente desmonta?",
      },
      options: [
        {
          en: "Keep the old subscription because React removes listeners automatically",
          pt: "Manter a subscription antiga porque o React remove listeners automaticamente",
        },
        {
          en: "Reset the account prop to stop the existing notification stream",
          pt: "Resetar a prop account para interromper o stream de notificações existente",
        },
        {
          en: "Return a cleanup function that unsubscribes from the current subscription",
          pt: "Retornar uma função de cleanup que cancela a subscription atual",
        },
        {
          en: "Move the subscription into render so it follows the latest account",
          pt: "Mover a subscription para o render para ela seguir a conta mais recente",
        },
      ],
      correctOption: 2,
    },
    {
      id: "react-quiz-ref-vs-state",
      category: "hooks",
      question: {
        en: "A component needs to keep a timer identifier between renders, but changing it must not update the screen. Which Hook fits this value?",
        pt: "Um componente precisa manter um identificador de timer entre renders, mas mudá-lo não deve atualizar a tela. Qual Hook serve para esse valor?",
      },
      options: [
        {
          en: "useState, because every persistent value should trigger a rerender",
          pt: "useState, porque todo valor persistente deve provocar um rerender",
        },
        {
          en: "useEffect, because Effects retain mutable values between renders",
          pt: "useEffect, porque Effects retêm valores mutáveis entre renders",
        },
        {
          en: "useMemo, because memoized values are intended for timer identifiers",
          pt: "useMemo, porque valores memoizados são destinados a identificadores de timer",
        },
        {
          en: "useRef, because its current value persists without scheduling a rerender",
          pt: "useRef, porque seu valor current persiste sem agendar um rerender",
        },
      ],
      correctOption: 3,
    },
    {
      id: "react-quiz-custom-hook-rules",
      category: "hooks",
      question: {
        en: "A custom Hook uses useState and useEffect. How may a component call this custom Hook?",
        pt: "Um custom Hook usa useState e useEffect. Como um componente pode chamar esse custom Hook?",
      },
      options: [
        {
          en: "At the component's top level so calls occur in the same order on every render",
          pt: "No nível superior do componente para que as chamadas ocorram na mesma ordem em todo render",
        },
        {
          en: "Only inside an if branch when the feature that needs it is enabled",
          pt: "Apenas dentro de um ramo if quando a feature que precisa dele está habilitada",
        },
        {
          en: "Inside a click handler after the user requests the custom behavior",
          pt: "Dentro de um click handler depois que o usuário solicita o comportamento customizado",
        },
        {
          en: "Inside a loop once for every item that needs the custom behavior",
          pt: "Dentro de um loop uma vez para cada item que precisa do comportamento customizado",
        },
      ],
      correctOption: 0,
    },
    {
      id: "react-quiz-list-keys",
      category: "rendering",
      question: {
        en: "A list of editable contacts can be sorted and filtered. Which key should each contact row use?",
        pt: "Uma lista de contatos editáveis pode ser ordenada e filtrada. Qual key cada linha de contato deve usar?",
      },
      options: [
        {
          en: "The item's current array index, because it changes with the displayed order",
          pt: "O índice atual do item no array, porque ele muda com a ordem exibida",
        },
        {
          en: "The contact's stable database id, because it identifies the same contact",
          pt: "O id estável do contato no banco, porque ele identifica o mesmo contato",
        },
        {
          en: "A new random value on every render, because every row should be fresh",
          pt: "Um novo valor aleatório em todo render, porque toda linha deve ser nova",
        },
        {
          en: "The contact name, because names always remain unique in a contact list",
          pt: "O nome do contato, porque nomes sempre permanecem únicos em uma lista de contatos",
        },
      ],
      correctOption: 1,
    },
    {
      id: "react-quiz-reset-state-with-key",
      category: "rendering",
      question: {
        en: "An editor keeps local draft state. Selecting a different customer should intentionally discard the previous draft. What is an appropriate approach?",
        pt: "Um editor mantém state local de rascunho. Selecionar outro cliente deve descartar intencionalmente o rascunho anterior. Qual é uma abordagem apropriada?",
      },
      options: [
        {
          en: "Mutate the existing draft object during render whenever the customer changes",
          pt: "Mutar o objeto de rascunho existente durante o render sempre que o cliente mudar",
        },
        {
          en: "Use the array index of the selected customer as the editor's key",
          pt: "Usar o índice do cliente selecionado no array como key do editor",
        },
        {
          en: "Give the editor a key based on the selected customer's stable id",
          pt: "Dar ao editor uma key baseada no id estável do cliente selecionado",
        },
        {
          en: "Store all customer drafts in one ref and update its current value in render",
          pt: "Guardar todos os rascunhos de clientes em uma ref e atualizar current no render",
        },
      ],
      correctOption: 2,
    },
    {
      id: "react-quiz-derived-rendering",
      category: "rendering",
      question: {
        en: "A filtered list can be calculated from products and the selected filter during rendering. What should the component usually do?",
        pt: "Uma lista filtrada pode ser calculada a partir de products e do filtro selecionado durante o render. O que o componente normalmente deve fazer?",
      },
      options: [
        {
          en: "Store the filtered list in a ref and update it after every render",
          pt: "Guardar a lista filtrada em uma ref e atualizá-la depois de todo render",
        },
        {
          en: "Use an Effect to copy the filtered list into separate state",
          pt: "Usar um Effect para copiar a lista filtrada em um state separado",
        },
        {
          en: "Update the filtered list state directly while the component renders",
          pt: "Atualizar o state da lista filtrada diretamente enquanto o componente renderiza",
        },
        {
          en: "Calculate the list during render and memoize only if a measured cost requires it",
          pt: "Calcular a lista durante o render e memoizar apenas se um custo medido exigir isso",
        },
      ],
      correctOption: 3,
    },
  ];
