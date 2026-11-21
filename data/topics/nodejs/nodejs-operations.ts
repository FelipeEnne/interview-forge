import type { QuestionCategory } from "./categories";
import type { InterviewQuestion } from "@/data/study-types";

export const NODEJS_OPERATIONS_QUESTIONS: readonly InterviewQuestion<QuestionCategory>[] =
  [
    {
      id: "unit-vs-integration-tests",
      category: "testing",
      question: {
        en: "What is the difference between unit and integration tests for a Node.js service?",
        pt: "Qual é a diferença entre testes unitários e de integração para um serviço Node.js?",
      },
      answer: {
        en: "Unit tests exercise a small behavior with fast, controlled dependencies. Integration tests verify that real boundaries such as HTTP handlers, databases, or modules work together; a useful suite has many focused unit tests plus enough integration tests to catch wiring and contract problems.",
        pt: "Testes unitários exercitam um comportamento pequeno com dependências rápidas e controladas. Testes de integração verificam se fronteiras reais como HTTP handlers, bancos ou módulos funcionam juntos; uma suíte útil tem muitos testes unitários focados e testes de integração suficientes para pegar problemas de wiring e de contrato.",
      },
    },
    {
      id: "testing-async-code",
      category: "testing",
      question: {
        en: "How should asynchronous Node.js code be tested reliably?",
        pt: "Como código Node.js assíncrono deve ser testado de forma confiável?",
      },
      answer: {
        en: "Return or await the promise so the test runner knows when work finishes, and assert both success and rejection paths. Control time and external I/O where necessary, clean up handles after each test, and avoid arbitrary sleeps that make tests slow and flaky.",
        pt: "Retorne ou faça await da promise para o test runner saber quando o trabalho termina, e faça assert tanto do caminho de sucesso quanto do de rejection. Controle tempo e I/O externo quando necessário, faça cleanup de handles depois de cada teste e evite sleeps arbitrários que deixam testes lentos e flaky.",
      },
    },
    {
      id: "test-mocking-boundaries",
      category: "testing",
      question: {
        en: "What should you mock in Node.js tests?",
        pt: "O que você deve mockar em testes Node.js?",
      },
      answer: {
        en: "Mock slow, nondeterministic, or external boundaries such as third-party APIs when testing local behavior. Avoid mocking every internal function, because that couples tests to implementation details; use integration tests where confidence depends on the real collaboration.",
        pt: "Mocke fronteiras lentas, não determinísticas ou externas, como APIs de terceiros, ao testar comportamento local. Evite mockar cada função interna, porque isso acopla o teste a detalhes de implementação; use testes de integração quando a confiança depende da colaboração real.",
      },
    },
    {
      id: "cicd-quality-gates",
      category: "testing",
      question: {
        en: "What quality gates should a Node.js CI/CD pipeline enforce before production?",
        pt: "Quais quality gates um pipeline de CI/CD Node.js deve exigir antes de produção?",
      },
      answer: {
        en: "Install from the lockfile, then run lint, tests, and a production build so broken types or missing files never ship. Promote an immutable artifact through staging rather than rebuilding on the production host. Keep secrets in the pipeline's secret store, and stop the deploy automatically when any required check fails.",
        pt: "Instale a partir do lockfile, depois rode lint, testes e um build de produção para tipos quebrados ou arquivos faltando nunca irem para frente. Promova um artefato imutável pelo staging, em vez de rebuildar no host de produção. Mantenha secrets no secret store do pipeline e interrompa o deploy automaticamente quando qualquer check obrigatório falhar.",
      },
    },
    {
      id: "input-validation",
      category: "security",
      question: {
        en: "Why must a Node.js API validate and sanitize untrusted input?",
        pt: "Por que uma API Node.js precisa validar e sanitizar input não confiável?",
      },
      answer: {
        en: "Runtime input can violate TypeScript types and may contain values intended for injection or resource abuse. Validate shape, type, size, and allowed values at trust boundaries, and use parameterized database queries or context-aware escaping instead of building commands from strings.",
        pt: "Input em runtime pode violar tipos do TypeScript e conter valores pensados para injection ou abuso de recursos. Valide formato, tipo, tamanho e valores permitidos nas fronteiras de confiança, e use queries parametrizadas no banco ou escaping consciente do contexto, em vez de montar comandos a partir de strings.",
      },
    },
    {
      id: "authentication-vs-authorization",
      category: "security",
      question: {
        en: "What is the difference between authentication and authorization in an API?",
        pt: "Qual é a diferença entre authentication e authorization em uma API?",
      },
      answer: {
        en: "Authentication establishes who the caller is, while authorization decides what that identity may do. A Node.js API should verify credentials securely and then enforce permission checks on every protected resource, rather than relying only on a successful login.",
        pt: "Authentication estabelece quem é o caller, enquanto authorization decide o que aquela identidade pode fazer. Uma API Node.js deve verificar credenciais com segurança e depois aplicar checagens de permissão em todo recurso protegido, em vez de confiar só em um login bem-sucedido.",
      },
    },
    {
      id: "api-security-baseline",
      category: "security",
      question: {
        en: "What baseline protections should a public Node.js API have?",
        pt: "Quais proteções básicas uma API Node.js pública deve ter?",
      },
      answer: {
        en: "Use TLS, secure headers, strict input limits, appropriate CORS rules, authentication and authorization, and rate limiting on abuse-prone endpoints. Keep secrets out of source control, update and audit dependencies, log security-relevant failures, and return errors without internal details.",
        pt: "Use TLS, headers seguros, limites rígidos de input, regras CORS adequadas, authentication e authorization, e rate limiting em endpoints propensos a abuso. Mantenha secrets fora do source control, atualize e audite dependências, logue falhas relevantes de segurança e devolva erros sem detalhes internos.",
      },
    },
    {
      id: "password-hashing",
      category: "security",
      question: {
        en: "Why should passwords be hashed rather than encrypted, and what makes a hash suitable?",
        pt: "Por que senhas devem ser hashed em vez de criptografadas, e o que torna um hash adequado?",
      },
      answer: {
        en: "Encryption is reversible with a key, so a stolen ciphertext can still become passwords. A password hash is one-way: verification recomputes the hash, and a unique salt stops rainbow tables. Use a slow, memory-hard algorithm such as Argon2, bcrypt, or scrypt with a work factor; fast hashes like SHA-256 are the wrong tool for password storage.",
        pt: "Criptografia é reversível com uma chave, então um ciphertext roubado ainda pode virar senhas. Um hash de senha é unidirecional: a verificação recomputa o hash, e um salt único impede rainbow tables. Use um algoritmo lento e memory-hard como Argon2, bcrypt ou scrypt com um work factor; hashes rápidos como SHA-256 são a ferramenta errada para guardar senhas.",
      },
    },
    {
      id: "crypto-primitives",
      category: "security",
      question: {
        en: "When should a Node.js service use hashing, HMAC, encryption, signatures, or secure randomness?",
        pt: "Quando um serviço Node.js deve usar hashing, HMAC, criptografia, signatures ou aleatoriedade segura?",
      },
      answer: {
        en: "A hash checks integrity, HMAC proves a shared secret produced the message, encryption hides confidentiality, and a signature proves a private key holder authored the data. Generate tokens, IDs, and keys with a cryptographically secure generator such as crypto.randomBytes, never Math.random. Choose the primitive that matches the threat; hashing a secret does not encrypt it, and encrypting it does not authenticate the sender.",
        pt: "Um hash verifica integridade, HMAC prova que um shared secret produziu a mensagem, criptografia protege confidencialidade, e uma signature prova que o dono de uma private key assinou os dados. Gere tokens, IDs e keys com um gerador criptograficamente seguro como crypto.randomBytes, nunca Math.random. Escolha a primitiva que combina com a ameaça; hashear um secret não o criptografa, e criptografá-lo não autentica o sender.",
      },
    },
    {
      id: "secret-management",
      category: "security",
      question: {
        en: "How should application secrets be managed differently from ordinary configuration?",
        pt: "Como secrets da aplicação devem ser gerenciados de forma diferente da configuração comum?",
      },
      answer: {
        en: "Secrets such as database passwords and API keys should live in a secret manager or tightly scoped environment variables, never in git, images, or client bundles. Rotate them, grant least privilege, and keep local .env files uncommitted. Ordinary config like log level can be more visible; mixing the two makes accidental leaks and overly broad access more likely.",
        pt: "Secrets como senhas de banco e API keys devem viver em um secret manager ou em environment variables bem delimitadas, nunca em git, imagens ou bundles de client. Rotacione-os, conceda least privilege e mantenha arquivos .env locais fora do commit. Config comum como log level pode ser mais visível; misturar os dois aumenta o risco de vazamento acidental e de acesso amplo demais.",
      },
    },
    {
      id: "database-connection-pooling",
      category: "production",
      question: {
        en: "How should a Node.js service size and protect a database connection pool?",
        pt: "Como um serviço Node.js deve dimensionar e proteger um connection pool de banco?",
      },
      answer: {
        en: "A pool reuses a small set of open connections so each request does not pay handshake cost. Size it so instance count times pool size stays under the database's max connections, and set idle and acquire timeouts so a slow query cannot exhaust the pool. Do not hold a connection while waiting on unrelated I/O; checkout, query, and release quickly.",
        pt: "Um pool reutiliza um conjunto pequeno de conexões abertas para cada request não pagar o custo do handshake. Dimensione para que quantidade de instâncias vezes o tamanho do pool fique abaixo do máximo de conexões do banco, e configure timeouts de idle e acquire para uma query lenta não esgotar o pool. Não segure uma conexão enquanto espera I/O não relacionado; faça checkout, query e release rápido.",
      },
    },
    {
      id: "caching",
      category: "production",
      question: {
        en: "How should a Node.js service choose cache boundaries and handle invalidation?",
        pt: "Como um serviço Node.js deve escolher as fronteiras de cache e tratar invalidation?",
      },
      answer: {
        en: "Cache expensive, repeatable reads at a clear boundary such as a computed response or a database lookup, with a TTL that matches how stale the data may be. Invalidate on writes or use short TTLs when correctness is strict, and prevent stampedes so many processes do not rebuild the same key at once. Skip caching for per-user secrets unless the entry is isolated and encrypted or short-lived.",
        pt: "Faça cache de reads caros e repetíveis em uma fronteira clara, como uma response computada ou um lookup de banco, com um TTL compatível com o quanto o dado pode ficar stale. Invalide em writes ou use TTLs curtos quando a correção for rígida, e evite stampedes para muitos processos não reconstruírem a mesma key ao mesmo tempo. Pule cache de secrets por usuário, a menos que a entrada esteja isolada e criptografada ou tenha vida curta.",
      },
    },
    {
      id: "observability-opentelemetry",
      category: "production",
      question: {
        en: "How do logs, metrics, traces, and OpenTelemetry help diagnose a Node.js request?",
        pt: "Como logs, metrics, traces e OpenTelemetry ajudam a diagnosticar uma request Node.js?",
      },
      answer: {
        en: "Logs capture discrete events, metrics show aggregate health, and traces follow one request across services. OpenTelemetry is a vendor-neutral way to create that telemetry and propagate context such as a trace id. Instrument handlers and outbound calls, keep high-cardinality labels under control, and use the shared context to jump from a slow trace to the matching logs.",
        pt: "Logs capturam eventos discretos, metrics mostram saúde agregada, e traces acompanham uma request entre serviços. OpenTelemetry é uma forma vendor-neutral de criar essa telemetria e propagar contexto como um trace id. Instrumente handlers e chamadas de saída, controle labels de alta cardinalidade e use o contexto compartilhado para ir de um trace lento aos logs correspondentes.",
      },
    },
    {
      id: "message-queues",
      category: "production",
      question: {
        en: "How should a Node.js consumer process queue messages reliably?",
        pt: "Como um consumer Node.js deve processar mensagens de fila de forma confiável?",
      },
      answer: {
        en: "Acknowledge a message only after the side effect succeeds, and retry with backoff when the worker fails. Consumers should be idempotent because at-least-once delivery can replay a message, and poison messages belong in a dead-letter queue instead of blocking the stream. Queues decouple producers from slow work so the HTTP event loop is not waiting on that job.",
        pt: "Faça acknowledge da mensagem só depois que o side effect der certo, e faça retry com backoff quando o worker falhar. Consumers devem ser idempotentes porque entrega at-least-once pode repetir uma mensagem, e poison messages pertencem a uma dead-letter queue em vez de bloquear o stream. Filas desacoplam producers de trabalho lento para o Event Loop HTTP não ficar esperando esse job.",
      },
    },
    {
      id: "docker-nodejs",
      category: "production",
      question: {
        en: "What matters when packaging a Node.js service in Docker for production?",
        pt: "O que importa ao empacotar um serviço Node.js em Docker para produção?",
      },
      answer: {
        en: "Build from a small image, copy lockfile and package manifest first, and install with npm ci so the image is reproducible. Run as a non-root user, set NODE_ENV to production, keep secrets out of layers, and use .dockerignore so local files never enter the build. Forward OS signals and add a health check so orchestration can replace an unhealthy container.",
        pt: "Faça build a partir de uma imagem pequena, copie lockfile e o manifesto do pacote primeiro, e instale com npm ci para a imagem ser reproduzível. Rode como usuário non-root, defina NODE_ENV como production, mantenha secrets fora das layers e use .dockerignore para arquivos locais não entrarem no build. Encaminhe sinais do SO e adicione health check para a orquestração substituir um container não saudável.",
      },
    },
    {
      id: "clustering-and-scaling",
      category: "production",
      question: {
        en: "How should you scale a Node.js service across CPU cores and hosts?",
        pt: "Como você deve fazer scale de um serviço Node.js entre núcleos de CPU e hosts?",
      },
      answer: {
        en: "The cluster module can run one worker per core on a single machine, but those workers still share that host's failure domain. Horizontal replicas behind a load balancer provide capacity and availability, and they need shared stores for sessions or rate limits instead of in-process memory. Sticky sessions are a workaround for WebSockets, not a substitute for designing stateless HTTP handlers.",
        pt: "O módulo cluster pode rodar um worker por core em uma única máquina, mas esses workers ainda compartilham o domínio de falha daquele host. Réplicas horizontais atrás de um load balancer dão capacidade e disponibilidade, e precisam de stores compartilhados para sessions ou rate limits em vez de memória in-process. Sticky sessions são um workaround para WebSockets, não um substituto para desenhar HTTP handlers stateless.",
      },
    },
    {
      id: "monolith-vs-microservices",
      category: "production",
      question: {
        en: "When is a modular monolith a better Node.js architecture than microservices?",
        pt: "Quando um modular monolith é uma arquitetura Node.js melhor do que microservices?",
      },
      answer: {
        en: "A modular monolith keeps one deployable while enforcing module boundaries, which is usually faster to build, debug, and operate for a small team. Microservices help when teams and scale need independent deploys, but they add network failure, data consistency, and operational cost. Split a service when a concrete bottleneck or ownership boundary appears, not because Node.js is event-driven.",
        pt: "Um modular monolith mantém um único deployable e ainda impõe fronteiras de módulo, o que em geral é mais rápido de construir, debugar e operar para um time pequeno. Microservices ajudam quando times e escala precisam de deploys independentes, mas acrescentam falha de rede, consistência de dados e custo operacional. Separe um serviço quando aparecer um gargalo concreto ou uma fronteira de ownership, não porque o Node.js é event-driven.",
      },
    },
  ];
