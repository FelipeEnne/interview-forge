import type { QuestionCategory } from "./categories";
import type { QuizQuestion } from "@/data/quiz-types";

export const NODEJS_QUIZ_ASSESSMENT_QUESTIONS: readonly QuizQuestion<QuestionCategory>[] =
  [
    {
      id: "quiz-unit-vs-integration",
      category: "testing",
      question: {
        en: "What is the main difference between unit and integration tests for a Node.js service?",
        pt: "Qual é a principal diferença entre testes unitários e de integração para um serviço Node.js?",
      },
      options: [
        {
          en: "Unit tests always hit a live production database; integration tests never use real boundaries",
          pt: "Testes unitários sempre batem em um banco de produção ao vivo; testes de integração nunca usam fronteiras reais",
        },
        {
          en: "Unit tests cover one behavior with controlled dependencies; integration tests check real boundaries together",
          pt: "Testes unitários cobrem um comportamento com dependências controladas; testes de integração checam fronteiras reais juntas",
        },
        {
          en: "Unit tests must sleep for a fixed timeout; integration tests cannot assert HTTP status codes",
          pt: "Testes unitários precisam dormir um timeout fixo; testes de integração não conseguem fazer assert de HTTP status codes",
        },
        {
          en: "Unit tests replace the whole process with mocks; integration tests avoid any real boundaries",
          pt: "Testes unitários substituem o processo inteiro por mocks; testes de integração evitam qualquer fronteira real",
        },
      ],
      correctOption: 1,
    },
    {
      id: "quiz-testing-async",
      category: "testing",
      question: {
        en: "How should asynchronous Node.js code be tested reliably?",
        pt: "Como código Node.js assíncrono deve ser testado de forma confiável?",
      },
      options: [
        {
          en: "Return or await the promise so the runner knows when work finishes, and assert success and rejection paths",
          pt: "Retorne ou faça await da promise para o runner saber quando o trabalho termina, e faça assert dos caminhos de sucesso e rejection",
        },
        {
          en: "Use arbitrary sleeps instead of awaiting completion, and skip assertions on rejected promises",
          pt: "Use sleeps arbitrários em vez de await da conclusão, e pule asserts em promises rejeitadas",
        },
        {
          en: "Assert immediately after calling the function, and never wait for the returned promise to settle",
          pt: "Faça assert imediatamente depois de chamar a função, e nunca espere a promise retornada settled",
        },
        {
          en: "Mock Date.now in every async test, and ignore rejected promises that fail after the test returns",
          pt: "Mocke Date.now em todo teste async, e ignore promises rejeitadas que falham depois do teste retornar",
        },
      ],
      correctOption: 0,
    },
    {
      id: "quiz-input-validation",
      category: "security",
      question: {
        en: "Why must a Node.js API validate untrusted input?",
        pt: "Por que uma API Node.js precisa validar input não confiável?",
      },
      options: [
        {
          en: "TypeScript types already enforce request bodies at runtime, so shape and size checks are redundant at trust boundaries",
          pt: "Tipos do TypeScript já impõem bodies de request em runtime, então checagens de formato e tamanho são redundantes nas fronteiras de confiança",
        },
        {
          en: "Runtime input can be malformed or malicious, so shape, type, size, and allowed values must be checked at trust boundaries",
          pt: "Input em runtime pode vir malformado ou malicioso, então formato, tipo, tamanho e valores permitidos precisam ser checados nas fronteiras de confiança",
        },
        {
          en: "Validation is only needed for GET query strings, so JSON bodies can skip shape, type, and size checks at trust boundaries",
          pt: "Validação só é necessária para query strings de GET, então bodies JSON podem pular checagens de formato, tipo e tamanho nas fronteiras de confiança",
        },
        {
          en: "Validating input makes HTTPS unnecessary, so type, size, and allowed values can skip checks at trust boundaries",
          pt: "Validar input torna HTTPS desnecessário, então tipo, tamanho e valores permitidos podem pular checagens nas fronteiras de confiança",
        },
      ],
      correctOption: 1,
    },
    {
      id: "quiz-authn-authz",
      category: "security",
      question: {
        en: "What is the difference between authentication and authorization?",
        pt: "Qual é a diferença entre authentication e authorization?",
      },
      options: [
        {
          en: "Authentication decides what the caller may do; authorization establishes who that identity is",
          pt: "Authentication decide o que o caller pode fazer; authorization estabelece quem é aquela identidade",
        },
        {
          en: "Authentication establishes who the caller is; authorization decides what that identity may do",
          pt: "Authentication estabelece quem é o caller; authorization decide o que aquela identidade pode fazer",
        },
        {
          en: "Authentication assigns HTTP status codes; authorization proves identity with a TLS certificate",
          pt: "Authentication atribui HTTP status codes; authorization prova identidade com um certificado TLS",
        },
        {
          en: "Authentication and authorization both mean encryption, so JSON APIs can skip identity checks",
          pt: "Authentication e authorization significam criptografia, então APIs JSON podem pular checagens de identidade",
        },
      ],
      correctOption: 1,
    },
    {
      id: "quiz-api-security-baseline",
      category: "security",
      question: {
        en: "Which set is a reasonable baseline for a public Node.js API?",
        pt: "Qual conjunto é uma baseline razoável para uma API Node.js pública?",
      },
      options: [
        {
          en: "Plain HTTP, unlimited request bodies, optional authn, and errors that include stack traces",
          pt: "HTTP puro, bodies de request ilimitados, authn opcional e erros que incluem stack traces",
        },
        {
          en: "TLS, input limits, authn/authz, rate limiting, and errors that omit internal details",
          pt: "TLS, limites de input, authn/authz, rate limiting e erros que omitem detalhes internos",
        },
        {
          en: "TLS without authn/authz, unlimited bodies, no rate limiting, and detailed internal errors",
          pt: "TLS sem authn/authz, bodies ilimitados, sem rate limiting e erros internos detalhados",
        },
        {
          en: "TLS and input limits only, trusting every Origin header, and errors that include stack traces",
          pt: "Só TLS e limites de input, confiando em todo header Origin, e erros que incluem stack traces",
        },
      ],
      correctOption: 1,
    },
  ];
