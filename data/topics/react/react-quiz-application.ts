import type { ReactQuestionCategory } from "./categories";
import type { QuizQuestion } from "@/data/quiz-types";

export const REACT_QUIZ_APPLICATION_QUESTIONS: readonly QuizQuestion<ReactQuestionCategory>[] =
  [
    {
      id: "react-quiz-controlled-input",
      category: "forms",
      question: {
        en: "A search input must always display the query held in component state. How should it be implemented?",
        pt: "Um input de busca deve sempre exibir a query mantida no state do componente. Como ele deve ser implementado?",
      },
      options: [
        {
          en: "Pass value from state and update that state from the input change event",
          pt: "Passar value a partir do state e atualizar esse state pelo evento de mudança do input",
        },
        {
          en: "Set defaultValue once and never handle later input changes",
          pt: "Definir defaultValue uma vez e nunca tratar mudanças posteriores no input",
        },
        {
          en: "Read the input through a ref on every render and assign its DOM value",
          pt: "Ler o input por uma ref em todo render e atribuir seu valor do DOM",
        },
        {
          en: "Put the query in a module variable so every input shares the same value",
          pt: "Colocar a query em uma variável de módulo para que todo input compartilhe o mesmo valor",
        },
      ],
      correctOption: 0,
    },
    {
      id: "react-quiz-uncontrolled-input",
      category: "forms",
      question: {
        en: "A simple form only needs an input's value when it is submitted and does not need to render from that value. Which approach is suitable?",
        pt: "Um formulário simples precisa do valor de um input apenas quando é enviado e não precisa renderizar a partir desse valor. Qual abordagem é adequada?",
      },
      options: [
        {
          en: "Keep every keystroke in state and derive all form values from it",
          pt: "Manter cada tecla digitada no state e derivar todos os valores do formulário dele",
        },
        {
          en: "Use an uncontrolled input and read its value with a ref or FormData on submit",
          pt: "Usar um input não controlado e ler seu valor com uma ref ou FormData no envio",
        },
        {
          en: "Mutate the input's value prop directly from the submit handler",
          pt: "Mutar diretamente a prop value do input a partir do handler de envio",
        },
        {
          en: "Store the input element in Context so it can keep the latest value",
          pt: "Guardar o elemento input em Context para que ele mantenha o valor mais recente",
        },
      ],
      correctOption: 1,
    },
    {
      id: "react-quiz-context-rerenders",
      category: "shared-state",
      question: {
        en: "A frequently changing Context value causes many consumers to rerender. What is a useful response when only some consumers need that changing value?",
        pt: "Um valor de Context que muda frequentemente provoca rerender em muitos consumidores. Qual é uma resposta útil quando apenas alguns consumidores precisam desse valor que muda?",
      },
      options: [
        {
          en: "Put more unrelated values in the same Context to reduce provider nesting",
          pt: "Colocar mais valores não relacionados no mesmo Context para reduzir o aninhamento de providers",
        },
        {
          en: "Mutate the provided object in place so consumers keep its reference",
          pt: "Mutar o objeto fornecido in place para que os consumidores mantenham sua referência",
        },
        {
          en: "Split or scope Context so consumers subscribe only to values they need",
          pt: "Dividir ou delimitar o Context para que consumidores assinem apenas os valores de que precisam",
        },
        {
          en: "Move the Context read into useEffect so it no longer affects rendering",
          pt: "Mover a leitura do Context para useEffect para que ela não afete mais a renderização",
        },
      ],
      correctOption: 2,
    },
    {
      id: "react-quiz-reducer-transitions",
      category: "shared-state",
      question: {
        en: "A checkout flow has related state for items, shipping, and status, updated through named events. Which design best makes state transitions explicit?",
        pt: "Um fluxo de checkout tem state relacionado de itens, envio e status, atualizado por eventos nomeados. Qual design torna as transições de state mais explícitas?",
      },
      options: [
        {
          en: "Keep each event in a module variable and update it outside React",
          pt: "Manter cada evento em uma variável de módulo e atualizá-la fora do React",
        },
        {
          en: "Use one ref for the flow and mutate current for each event",
          pt: "Usar uma ref para o fluxo e mutar current a cada evento",
        },
        {
          en: "Add one Effect per event and synchronize separate state values afterward",
          pt: "Adicionar um Effect por evento e sincronizar valores de state separados depois",
        },
        {
          en: "Use useReducer with actions that describe the allowed transitions",
          pt: "Usar useReducer com actions que descrevem as transições permitidas",
        },
      ],
      correctOption: 3,
    },
    {
      id: "react-quiz-memoization-boundaries",
      category: "performance",
      question: {
        en: "An expensive child is wrapped in React.memo, but its parent recreates an onSelect callback on every render. When can useCallback help the child skip work?",
        pt: "Um filho custoso está envolvido em React.memo, mas seu pai recria um callback onSelect em todo render. Quando useCallback pode ajudar o filho a pular trabalho?",
      },
      options: [
        {
          en: "When its dependencies are stable, it can preserve the callback prop identity for React.memo",
          pt: "Quando suas dependências são estáveis, ele pode preservar a identidade da prop callback para React.memo",
        },
        {
          en: "Whenever the callback is expensive to execute, it makes that execution faster",
          pt: "Sempre que o callback é caro para executar, ele torna essa execução mais rápida",
        },
        {
          en: "It prevents the parent from rerendering whenever any of its state changes",
          pt: "Ele impede que o pai faça rerender sempre que qualquer state dele muda",
        },
        {
          en: "It should wrap every callback, because stable references always improve performance",
          pt: "Ele deve envolver todo callback, porque referências estáveis sempre melhoram performance",
        },
      ],
      correctOption: 0,
    },
    {
      id: "react-quiz-transition-priority",
      category: "performance",
      question: {
        en: "Typing in a search box updates its text and triggers an expensive result list. Which approach keeps typing responsive?",
        pt: "Digitar em uma caixa de busca atualiza seu texto e dispara uma lista de resultados custosa. Qual abordagem mantém a digitação responsiva?",
      },
      options: [
        {
          en: "Put both updates inside a transition so neither is treated as urgent",
          pt: "Colocar ambos os updates dentro de uma transition para que nenhum seja tratado como urgente",
        },
        {
          en: "Update the input urgently and mark the expensive result update as a transition",
          pt: "Atualizar o input como urgente e marcar o update custoso dos resultados como uma transition",
        },
        {
          en: "Move the input value into a ref so typing does not schedule any renders",
          pt: "Mover o valor do input para uma ref para que digitar não agende renders",
        },
        {
          en: "Run the expensive filtering in an Effect after every keystroke",
          pt: "Executar a filtragem custosa em um Effect após cada tecla digitada",
        },
      ],
      correctOption: 1,
    },
    {
      id: "react-quiz-test-visible-behavior",
      category: "testing",
      question: {
        en: "A counter button should update the number a user sees. What should a component test primarily assert?",
        pt: "Um botão de contador deve atualizar o número que o usuário vê. O que um teste de componente deve verificar principalmente?",
      },
      options: [
        {
          en: "The exact order of internal useState calls after the click",
          pt: "A ordem exata das chamadas internas a useState após o clique",
        },
        {
          en: "The component instance's private state object after the click",
          pt: "O objeto de state privado da instância do componente após o clique",
        },
        {
          en: "The visible count after a user clicks the button",
          pt: "O contador visível depois que um usuário clica no botão",
        },
        {
          en: "The number of renders React performed to update the count",
          pt: "O número de renders que o React realizou para atualizar o contador",
        },
      ],
      correctOption: 2,
    },
    {
      id: "react-quiz-test-async-feedback",
      category: "testing",
      question: {
        en: "Submitting a form shows a pending message and later either a success message or an error. How should a test verify this behavior?",
        pt: "Enviar um formulário mostra uma mensagem pendente e depois uma mensagem de sucesso ou erro. Como um teste deve verificar esse comportamento?",
      },
      options: [
        {
          en: "Wait a fixed time, then inspect implementation variables for the final status",
          pt: "Esperar um tempo fixo e então inspecionar variáveis de implementação para o status final",
        },
        {
          en: "Assert only that the submit handler was declared async in the source code",
          pt: "Verificar apenas que o handler de envio foi declarado async no código-fonte",
        },
        {
          en: "Call the component function directly and compare its returned JSX object",
          pt: "Chamar a função do componente diretamente e comparar seu objeto JSX retornado",
        },
        {
          en: "Trigger submission and wait for the expected visible pending and outcome states",
          pt: "Disparar o envio e esperar pelos estados visíveis esperados de pendência e resultado",
        },
      ],
      correctOption: 3,
    },
  ];
