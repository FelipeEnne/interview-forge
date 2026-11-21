import type { AngularQuestionCategory } from "./categories";
import type { QuizQuestion } from "@/data/quiz-types";

export const ANGULAR_QUIZ_COMPONENTS_QUESTIONS: readonly QuizQuestion<AngularQuestionCategory>[] =
  [
    {
      id: "angular-quiz-standalone-imports",
      category: "components",
      question: {
        en: "A standalone UserProfile component renders the standalone AvatarComponent in its template. How should UserProfile declare this template dependency?",
        pt: "Um UserProfile standalone renderiza o AvatarComponent standalone em seu template. Como UserProfile deve declarar essa dependência do template?",
      },
      options: [
        {
          en: "Add AvatarComponent to the providers array of UserProfile",
          pt: "Adicionar AvatarComponent ao array providers de UserProfile",
        },
        {
          en: "Add AvatarComponent to the imports array of UserProfile metadata",
          pt: "Adicionar AvatarComponent ao array imports dos metadados de UserProfile",
        },
        {
          en: "Inject AvatarComponent through the UserProfile constructor",
          pt: "Injetar AvatarComponent pelo construtor de UserProfile",
        },
        {
          en: "Register AvatarComponent as a global application provider",
          pt: "Registrar AvatarComponent como provider global da aplicação",
        },
      ],
      correctOption: 1,
    },
    {
      id: "angular-quiz-onpush-input-reference",
      category: "components",
      question: {
        en: "An OnPush child receives a settings object through an input. The parent mutates settings.theme but keeps the same object reference. What should the parent do to reliably update the child from that input change?",
        pt: "Um filho OnPush recebe um objeto settings por input. O pai muta settings.theme, mas mantém a mesma referência de objeto. O que o pai deve fazer para atualizar o filho de modo confiável por essa mudança de input?",
      },
      options: [
        {
          en: "Call detectChanges on every child after mutating the object",
          pt: "Chamar detectChanges em todo filho depois de mutar o objeto",
        },
        {
          en: "Change the input decorator to an output so the child receives events",
          pt: "Trocar o decorator input por output para que o filho receba eventos",
        },
        {
          en: "Create and pass a new settings object with the changed theme",
          pt: "Criar e passar um novo objeto settings com o theme alterado",
        },
        {
          en: "Remove OnPush so Angular always checks every component",
          pt: "Remover OnPush para que o Angular sempre verifique todo componente",
        },
      ],
      correctOption: 2,
    },
    {
      id: "angular-quiz-lifecycle-cleanup",
      category: "components",
      question: {
        en: "A component starts a notification subscription from a click handler, outside an injection context. Which modern approach automatically cleans it up when the component is destroyed without maintaining a destroy Subject?",
        pt: "Um componente inicia uma subscription de notificações a partir de um click handler, fora de um injection context. Qual abordagem moderna faz cleanup automaticamente quando o componente é destruído, sem manter um Subject de destruição?",
      },
      options: [
        {
          en: "Use async pipe in the click handler to own the subscription",
          pt: "Usar async pipe no click handler para possuir a subscription",
        },
        {
          en: "Store every Subscription in an array and loop over it on each render",
          pt: "Guardar toda Subscription em um array e percorrê-lo em todo render",
        },
        {
          en: "Create a Subject and emit from every route navigation event",
          pt: "Criar um Subject e emitir a partir de todo evento de navegação de rota",
        },
        {
          en: "Inject DestroyRef and pipe the stream through takeUntilDestroyed(destroyRef)",
          pt: "Injetar DestroyRef e passar o stream por takeUntilDestroyed(destroyRef)",
        },
      ],
      correctOption: 3,
    },
    {
      id: "angular-quiz-property-event-binding",
      category: "templates",
      question: {
        en: "A component must display a photo URL from avatarUrl and notify saveProfile when a button is clicked. Which binding combination is correct?",
        pt: "Um componente precisa exibir uma URL de foto vinda de avatarUrl e notificar saveProfile quando um botão é clicado. Qual combinação de bindings está correta?",
      },
      options: [
        {
          en: 'Use [src]="avatarUrl" and (click)="saveProfile()"',
          pt: 'Usar [src]="avatarUrl" e (click)="saveProfile()"',
        },
        {
          en: 'Use (src)="avatarUrl" and [click]="saveProfile()"',
          pt: 'Usar (src)="avatarUrl" e [click]="saveProfile()"',
        },
        {
          en: 'Use {{ src }}="avatarUrl" and {{ click }}="saveProfile()"',
          pt: 'Usar {{ src }}="avatarUrl" e {{ click }}="saveProfile()"',
        },
        {
          en: 'Use #src="avatarUrl" and #click="saveProfile()"',
          pt: 'Usar #src="avatarUrl" e #click="saveProfile()"',
        },
      ],
      correctOption: 0,
    },
    {
      id: "angular-quiz-for-track-identity",
      category: "templates",
      question: {
        en: "A dynamic @for list of editable orders can be sorted and filtered. Which track expression best preserves each order's identity?",
        pt: "Uma lista dinâmica @for de pedidos editáveis pode ser ordenada e filtrada. Qual expressão track preserva melhor a identidade de cada pedido?",
      },
      options: [
        {
          en: "track $index, because it follows the order currently displayed",
          pt: "track $index, porque ele segue a ordem exibida atualmente",
        },
        {
          en: "track order.id, because it is stable for the same order",
          pt: "track order.id, porque ele é estável para o mesmo pedido",
        },
        {
          en: "track Math.random(), because each row should get a fresh identity",
          pt: "track Math.random(), porque cada linha deve receber uma identidade nova",
        },
        {
          en: "track order.status, because orders in the same state look alike",
          pt: "track order.status, porque pedidos no mesmo estado se parecem",
        },
      ],
      correctOption: 1,
    },
    {
      id: "angular-quiz-pipe-presentation",
      category: "templates",
      question: {
        en: "A report stores prices as numbers and only needs currency formatting in the template. What is the appropriate choice?",
        pt: "Um relatório guarda preços como números e precisa apenas de formatação monetária no template. Qual é a escolha apropriada?",
      },
      options: [
        {
          en: "Mutate every price in the service into a formatted string",
          pt: "Mutar todo preço no service para uma string formatada",
        },
        {
          en: "Format the price inside a click handler before each render",
          pt: "Formatar o preço dentro de um click handler antes de cada render",
        },
        {
          en: "Apply the currency pipe where the price is displayed",
          pt: "Aplicar o currency pipe onde o preço é exibido",
        },
        {
          en: "Replace the numeric price with a DOM attribute after rendering",
          pt: "Substituir o preço numérico por um atributo do DOM depois de renderizar",
        },
      ],
      correctOption: 2,
    },
    {
      id: "angular-quiz-service-injection",
      category: "services-di",
      question: {
        en: "Two unrelated components need the same API access and caching behavior. Which design best shares that responsibility?",
        pt: "Dois componentes não relacionados precisam do mesmo acesso à API e comportamento de cache. Qual design compartilha melhor essa responsabilidade?",
      },
      options: [
        {
          en: "Duplicate the HTTP calls in both components to keep them independent",
          pt: "Duplicar as chamadas HTTP nos dois componentes para mantê-los independentes",
        },
        {
          en: "Put the cache in a global variable and read it directly from both templates",
          pt: "Colocar o cache em uma variável global e lê-lo diretamente de ambos os templates",
        },
        {
          en: "Pass one component instance to the other through an input",
          pt: "Passar uma instância de componente para o outro por meio de um input",
        },
        {
          en: "Provide an API service and inject it into both components",
          pt: "Fornecer um API service e injetá-lo nos dois componentes",
        },
      ],
      correctOption: 3,
    },
    {
      id: "angular-quiz-provider-scope",
      category: "services-di",
      question: {
        en: "Every instance of an editable dashboard needs its own DraftService state, shared only by descendants of that dashboard. Where should the provider be declared?",
        pt: "Cada instância de um dashboard editável precisa de seu próprio state de DraftService, compartilhado apenas pelos descendentes daquele dashboard. Onde o provider deve ser declarado?",
      },
      options: [
        {
          en: "In the dashboard component's providers so each dashboard subtree gets an instance",
          pt: "Nos providers do componente dashboard para que cada subárvore de dashboard receba uma instância",
        },
        {
          en: "With providedIn: 'root' so the entire application shares one instance",
          pt: "Com providedIn: 'root' para que toda a aplicação compartilhe uma instância",
        },
        {
          en: "In every descendant template so each view can create the service",
          pt: "Em todo template descendente para que cada view possa criar o service",
        },
        {
          en: "In a route parameter so Angular recreates the service on navigation",
          pt: "Em um parâmetro de rota para que o Angular recrie o service na navegação",
        },
      ],
      correctOption: 0,
    },
    {
      id: "angular-quiz-provider-resolution",
      category: "services-di",
      question: {
        en: "The same token is provided by a child component and by an ancestor. When the child requests that token, which provider is used first?",
        pt: "O mesmo token é fornecido por um componente filho e por um ancestral. Quando o filho solicita esse token, qual provider é usado primeiro?",
      },
      options: [
        {
          en: "The root provider always wins because it was created at bootstrap",
          pt: "O provider raiz sempre vence porque foi criado no bootstrap",
        },
        {
          en: "The closest matching provider in the injector hierarchy is used",
          pt: "O provider correspondente mais próximo na hierarquia de injectors é usado",
        },
        {
          en: "Angular combines both providers into one shared service instance",
          pt: "O Angular combina ambos os providers em uma instância de service compartilhada",
        },
        {
          en: "The provider declared last in source code is always used",
          pt: "O provider declarado por último no código-fonte é sempre usado",
        },
      ],
      correctOption: 1,
    },
  ];
