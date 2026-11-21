import type { QuestionCategory } from "./categories";
import type { InterviewQuestion } from "@/data/study-types";

export const NODEJS_RUNTIME_QUESTIONS: readonly InterviewQuestion<QuestionCategory>[] =
  [
    {
      id: "nodejs-fundamentals",
      category: "fundamentals",
      question: {
        en: "What is Node.js, and what is it commonly used for in backend development?",
        pt: "O que é o Node.js, e para que ele costuma ser usado no desenvolvimento backend?",
      },
      answer: {
        en: "Node.js is a JavaScript runtime built on Chrome's V8 engine. It runs JavaScript outside the browser and is commonly used to build APIs, web servers, CLIs, and real-time services using a non-blocking, event-driven model.",
        pt: "Node.js é um runtime de JavaScript construído sobre o motor V8 do Chrome. Ele executa JavaScript fora do browser e costuma ser usado para APIs, servidores web, CLIs e serviços em tempo real, com um modelo event-driven e non-blocking.",
      },
    },
    {
      id: "v8-and-libuv",
      category: "fundamentals",
      question: {
        en: "What roles do V8 and libuv play in Node.js?",
        pt: "Qual é o papel do V8 e do libuv no Node.js?",
      },
      answer: {
        en: "V8 compiles and executes JavaScript and manages its memory and garbage collection. Libuv provides the event loop and cross-platform asynchronous I/O, using operating-system facilities and a worker pool for operations that cannot be handled asynchronously by the OS.",
        pt: "O V8 compila e executa JavaScript e gerencia memória e garbage collection. O libuv fornece o Event Loop e I/O assíncrono multiplataforma, usando recursos do sistema operacional e um worker pool para operações que o SO não consegue tratar de forma assíncrona.",
      },
    },
    {
      id: "single-threaded-nodejs",
      category: "fundamentals",
      question: {
        en: "What does it mean to say that Node.js is single-threaded?",
        pt: "O que significa dizer que o Node.js é single-threaded?",
      },
      answer: {
        en: "JavaScript for a Node.js process normally runs on one main thread, so only one JavaScript callback executes there at a time. Node can still handle concurrent work because the OS, libuv worker pool, and optional worker threads perform or wait for work outside that main JavaScript thread.",
        pt: "O JavaScript de um processo Node.js normalmente roda em uma thread principal, então só um callback JavaScript executa ali por vez. O Node ainda lida com trabalho concorrente porque o SO, o worker pool do libuv e, opcionalmente, worker threads executam ou esperam trabalho fora dessa thread principal de JavaScript.",
      },
    },
    {
      id: "graceful-shutdown",
      category: "fundamentals",
      question: {
        en: "How should a Node.js service perform a graceful shutdown?",
        pt: "Como um serviço Node.js deve fazer um graceful shutdown?",
      },
      answer: {
        en: "It should listen for termination signals, stop accepting new requests, allow in-flight work to finish within a deadline, and close resources such as database connections. It should then exit cleanly, while retaining a forced-exit timeout so shutdown cannot hang forever.",
        pt: "Ele deve escutar sinais de término, parar de aceitar novas requisições, deixar o trabalho em andamento terminar dentro de um prazo e fechar recursos como conexões de banco. Depois encerra de forma limpa, mantendo um timeout de saída forçada para o shutdown não ficar pendurado para sempre.",
      },
    },
    {
      id: "v8-optimization-and-gc",
      category: "fundamentals",
      question: {
        en: "How can V8 optimization and garbage collection affect Node.js latency?",
        pt: "Como a otimização do V8 e o garbage collection podem afetar a latência no Node.js?",
      },
      answer: {
        en: "V8 speeds up hot functions with just-in-time compilation, but sudden type changes can deoptimize that code and make the same request path slower. Garbage collection pauses also compete with JavaScript on the main thread, so large object graphs and short-lived allocations can create latency spikes even when the application is not doing obvious CPU work. Keeping data shapes stable and avoiding huge temporary objects helps keep both optimized code and GC pauses predictable.",
        pt: "O V8 acelera funções quentes com compilação just-in-time, mas mudanças bruscas de tipo podem desotimizar esse código e deixar o mesmo caminho de request mais lento. Pausas de garbage collection também competem com o JavaScript na thread principal, então grafos grandes de objetos e alocações de curta duração podem gerar picos de latência mesmo sem trabalho óbvio de CPU. Manter o formato dos dados estável e evitar objetos temporários enormes ajuda a deixar o código otimizado e as pausas de GC mais previsíveis.",
      },
    },
    {
      id: "environment-configuration",
      category: "fundamentals",
      question: {
        en: "How should a Node.js service validate environment-based configuration at startup?",
        pt: "Como um serviço Node.js deve validar a configuração baseada em environment no startup?",
      },
      answer: {
        en: "Read configuration from the environment once at boot, then validate required keys, types, and allowed values before accepting traffic. Fail fast on missing ports, URLs, or feature flags rather than discovering them on the first request. Keep ordinary settings separate from secrets, and avoid silent defaults that hide a misconfigured production environment.",
        pt: "Leia a configuração do environment uma vez no boot, depois valide chaves obrigatórias, tipos e valores permitidos antes de aceitar tráfego. Falhe cedo se faltar porta, URL ou feature flag, em vez de descobrir isso na primeira request. Separe settings comuns de secrets e evite defaults silenciosos que escondem um ambiente de produção mal configurado.",
      },
    },
    {
      id: "event-loop",
      category: "async",
      question: {
        en: "What is the event loop in Node.js, and why does it matter?",
        pt: "O que é o Event Loop no Node.js, e por que ele importa?",
      },
      answer: {
        en: "The event loop is the mechanism that lets Node.js handle many concurrent operations on a single thread. It polls the callback queue and runs callbacks when the call stack is empty, which enables non-blocking I/O instead of waiting on slow operations like network or disk.",
        pt: "O Event Loop é o mecanismo que permite ao Node.js lidar com muitas operações concorrentes em uma única thread. Ele consulta a fila de callbacks e os executa quando a call stack está vazia, o que habilita I/O non-blocking em vez de esperar operações lentas de rede ou disco.",
      },
    },
    {
      id: "sync-vs-async",
      category: "async",
      question: {
        en: "What is the difference between synchronous and asynchronous code in Node.js?",
        pt: "Qual é a diferença entre código síncrono e assíncrono no Node.js?",
      },
      answer: {
        en: "Synchronous code blocks the current thread until it finishes, which can hurt throughput under load. Asynchronous code schedules work and continues; when the operation completes, its callback or promise handler runs later via the event loop, keeping the server responsive.",
        pt: "Código síncrono bloqueia a thread atual até terminar, o que prejudica throughput sob carga. Código assíncrono agenda o trabalho e segue; quando a operação termina, o callback ou o handler da promise roda depois pelo Event Loop, mantendo o servidor responsivo.",
      },
    },
    {
      id: "promises-and-async-await",
      category: "async",
      question: {
        en: "How do promises and async/await help manage asynchronous work in Node.js?",
        pt: "Como promises e async/await ajudam a gerenciar trabalho assíncrono no Node.js?",
      },
      answer: {
        en: "Promises represent a future result and allow success and failure to be composed without deeply nested callbacks. Async/await is syntax over promises that makes sequential asynchronous code easier to read; rejected promises should still be handled with try/catch or an explicit rejection handler.",
        pt: "Promises representam um resultado futuro e permitem compor sucesso e falha sem callbacks profundamente aninhados. Async/await é sintaxe sobre promises que deixa código assíncrono sequencial mais fácil de ler; promises rejeitadas ainda precisam de try/catch ou de um handler explícito de rejection.",
      },
    },
    {
      id: "microtasks-and-nexttick",
      category: "async",
      question: {
        en: "How do promise microtasks and process.nextTick affect the Node.js event loop?",
        pt: "Como as microtasks de promise e o process.nextTick afetam o Event Loop do Node.js?",
      },
      answer: {
        en: "After the current JavaScript operation, Node drains the nextTick queue and then promise microtasks before continuing to later event-loop work such as timers and I/O callbacks. Recursively scheduling either can starve I/O, so they should be used for short, bounded work.",
        pt: "Depois da operação JavaScript atual, o Node esvazia a fila de nextTick e em seguida as microtasks de promise antes de seguir para trabalho posterior do Event Loop, como timers e callbacks de I/O. Agendar qualquer uma das duas de forma recursiva pode famintar I/O, então elas devem ser usadas para trabalho curto e limitado.",
      },
    },
    {
      id: "blocking-the-event-loop",
      category: "async",
      question: {
        en: "What kinds of work block the Node.js event loop, and why is that a problem?",
        pt: "Que tipos de trabalho bloqueiam o Event Loop do Node.js, e por que isso é um problema?",
      },
      answer: {
        en: "Long CPU calculations, synchronous I/O, very large JSON operations, and poorly bounded loops keep the main thread busy. While blocked, the process cannot run other request callbacks, which increases latency and reduces throughput for every client sharing that event loop.",
        pt: "Cálculos longos de CPU, I/O síncrono, operações JSON muito grandes e loops mal limitados mantêm a thread principal ocupada. Enquanto está bloqueado, o processo não consegue rodar outros callbacks de request, o que aumenta latência e reduz throughput para todo cliente que compartilha aquele Event Loop.",
      },
    },
    {
      id: "worker-threads",
      category: "async",
      question: {
        en: "When should you use worker threads in Node.js?",
        pt: "Quando você deve usar worker threads no Node.js?",
      },
      answer: {
        en: "Worker threads are useful for CPU-intensive JavaScript that would otherwise block the event loop, such as heavy computation or data transformation. They do not usually improve ordinary I/O-bound work, which Node already handles efficiently through asynchronous APIs.",
        pt: "Worker threads são úteis para JavaScript intensivo de CPU que bloquearia o Event Loop, como computação pesada ou transformação de dados. Em geral elas não melhoram trabalho I/O-bound comum, que o Node já trata bem com APIs assíncronas.",
      },
    },
    {
      id: "event-emitter",
      category: "async",
      question: {
        en: "How should EventEmitter listeners be used, including error events and cleanup?",
        pt: "Como listeners de EventEmitter devem ser usados, incluindo eventos de error e cleanup?",
      },
      answer: {
        en: "EventEmitter lets objects publish named events and let callers subscribe with on() or once(). An error event with no listener can crash the process, so long-lived emitters should handle errors explicitly. Remove listeners when the subscriber is done; otherwise retained callbacks keep objects alive and can duplicate work on later events.",
        pt: "EventEmitter permite que objetos publiquem eventos nomeados e que callers se inscrevam com on() ou once(). Um evento error sem listener pode derrubar o processo, então emitters de longa duração devem tratar erros de forma explícita. Remova listeners quando o subscriber terminar; senão callbacks retidos mantêm objetos vivos e podem duplicar trabalho em eventos posteriores.",
      },
    },
    {
      id: "event-loop-phases",
      category: "async",
      question: {
        en: "What are the main phases of the Node.js event loop, and where do timers, I/O, and immediates run?",
        pt: "Quais são as fases principais do Event Loop do Node.js, e onde rodam timers, I/O e immediates?",
      },
      answer: {
        en: "Each loop iteration walks timers, pending callbacks, poll, check, and close callbacks. setTimeout and setInterval callbacks become due in the timers phase, most completed I/O callbacks run in poll, and setImmediate runs in check. process.nextTick and promise microtasks drain between phases, so they are not a substitute for those queues.",
        pt: "Cada iteração do loop percorre timers, pending callbacks, poll, check e close callbacks. Callbacks de setTimeout e setInterval ficam prontos na fase de timers, a maior parte dos callbacks de I/O concluído roda em poll, e setImmediate roda em check. process.nextTick e microtasks de promise esvaziam entre as fases, então não substituem essas filas.",
      },
    },
    {
      id: "nexttick-vs-setimmediate",
      category: "async",
      question: {
        en: "When should you use process.nextTick() instead of setImmediate()?",
        pt: "Quando você deve usar process.nextTick() em vez de setImmediate()?",
      },
      answer: {
        en: "process.nextTick() runs after the current JavaScript turn and before the event loop continues, which is useful for finishing local cleanup or emitting errors before other listeners run. setImmediate() waits until the check phase, so it yields back to I/O more readily. Recursively scheduling nextTick can starve timers and I/O, so it should stay short and bounded.",
        pt: "process.nextTick() roda depois do turno atual de JavaScript e antes de o Event Loop continuar, o que é útil para terminar cleanup local ou emitir erros antes de outros listeners. setImmediate() espera a fase check, então devolve o controle para I/O com mais facilidade. Agendar nextTick de forma recursiva pode famintar timers e I/O, então o uso deve ser curto e limitado.",
      },
    },
    {
      id: "libuv-thread-pool",
      category: "async",
      question: {
        en: "Which Node.js operations use the libuv thread pool, and what happens when that pool saturates?",
        pt: "Quais operações do Node.js usam o thread pool do libuv, e o que acontece quando esse pool satura?",
      },
      answer: {
        en: "Libuv's thread pool handles work that is not truly asynchronous in the OS, such as most file-system calls, dns.lookup(), and some crypto and compression operations. Network sockets generally do not use it. The default pool is small, so a burst of heavy fs or crypto work can delay unrelated pooled operations even while JavaScript looks idle; size the pool and avoid doing that work on every request.",
        pt: "O thread pool do libuv trata trabalho que não é realmente assíncrono no SO, como a maior parte das chamadas de file system, dns.lookup() e algumas operações de crypto e compressão. Sockets de rede em geral não o usam. O pool padrão é pequeno, então um pico de fs ou crypto pesado pode atrasar outras operações do pool mesmo com o JavaScript aparentemente ocioso; dimensione o pool e evite esse trabalho em toda request.",
      },
    },
    {
      id: "workers-vs-child-processes",
      category: "async",
      question: {
        en: "When should you choose worker threads instead of child processes?",
        pt: "Quando você deve escolher worker threads em vez de child processes?",
      },
      answer: {
        en: "Worker threads are a good fit for CPU-heavy JavaScript that should stay in-process and can share memory through SharedArrayBuffer or a message channel. Child processes provide stronger isolation, can run non-Node binaries, and survive a worker crash without taking down the parent. fork() is the Node-specific child-process helper with an IPC channel; spawn() is the general way to launch another program.",
        pt: "Worker threads combinam bem com JavaScript pesado de CPU que deve permanecer in-process e pode compartilhar memória via SharedArrayBuffer ou um canal de mensagens. Child processes oferecem isolamento mais forte, conseguem rodar binários que não são Node e sobrevivem à queda de um worker sem derrubar o parent. fork() é o helper específico do Node com canal IPC; spawn() é a forma geral de lançar outro programa.",
      },
    },
    {
      id: "bounded-concurrency",
      category: "async",
      question: {
        en: "Why should large asynchronous workloads use bounded concurrency instead of unbounded Promise.all()?",
        pt: "Por que workloads assíncronos grandes devem usar concorrência limitada em vez de Promise.all() sem limite?",
      },
      answer: {
        en: "Promise.all() starts every task immediately, which can open too many sockets, exhaust a database pool, or allocate more memory than the process can hold. A queue or pool with a fixed concurrency limit keeps throughput high without collapsing dependencies. Prefer allSettled when you need every outcome, and still cap how many operations run at once.",
        pt: "Promise.all() dispara toda tarefa imediatamente, o que pode abrir sockets demais, esgotar um pool de banco ou alocar mais memória do que o processo aguenta. Uma fila ou pool com limite fixo de concorrência mantém throughput alto sem derrubar as dependências. Prefira allSettled quando você precisa de todos os resultados, e mesmo assim limite quantas operações rodam ao mesmo tempo.",
      },
    },
    {
      id: "cjs-vs-esm",
      category: "modules",
      question: {
        en: "How do CommonJS and ES Modules differ in Node.js?",
        pt: "Como CommonJS e ES Modules diferem no Node.js?",
      },
      answer: {
        en: 'CommonJS uses require() and module.exports, loads modules synchronously, and has been the historical default. ES Modules use import/export, support static analysis and tree shaking, and are the standard ECMAScript module system; in Node you enable them via .mjs files or "type": "module" in package.json.',
        pt: 'CommonJS usa require() e module.exports, carrega módulos de forma síncrona e foi o default histórico. ES Modules usam import/export, suportam análise estática e tree shaking, e são o sistema padrão de módulos do ECMAScript; no Node você habilita isso com arquivos .mjs ou "type": "module" no package.json.',
      },
    },
    {
      id: "module-caching",
      category: "modules",
      question: {
        en: "How does module caching work in Node.js?",
        pt: "Como funciona o cache de módulos no Node.js?",
      },
      answer: {
        en: "After a module is loaded, Node normally caches it by its resolved location, so later imports or requires reuse the same module instance. This improves performance but also means module-level mutable state can be shared across consumers and can complicate tests.",
        pt: "Depois que um módulo é carregado, o Node normalmente o coloca em cache pelo caminho resolvido, então imports ou requires posteriores reutilizam a mesma instância. Isso melhora performance, mas também significa que estado mutável no nível do módulo pode ser compartilhado entre consumidores e complicar testes.",
      },
    },
    {
      id: "package-json-role",
      category: "modules",
      question: {
        en: "What important roles does package.json have in a Node.js project?",
        pt: "Quais papéis importantes o package.json tem em um projeto Node.js?",
      },
      answer: {
        en: "It describes the package and defines scripts, dependencies, entry points, and module behavior such as the type field or exports map. Keeping runtime and development dependencies accurate also makes installs, publishing, and production deployments more predictable.",
        pt: "Ele descreve o pacote e define scripts, dependências, entry points e o comportamento de módulos, como o campo type ou o exports map. Manter dependências de runtime e de desenvolvimento precisas também deixa installs, publish e deploys de produção mais previsíveis.",
      },
    },
    {
      id: "npm-lockfiles",
      category: "modules",
      question: {
        en: "How do lockfiles and npm ci keep Node.js installs reproducible?",
        pt: "Como lockfiles e npm ci mantêm installs de Node.js reproduzíveis?",
      },
      answer: {
        en: "A lockfile records the exact resolved dependency tree, not just the ranges in package.json. npm ci installs from that lockfile, fails if it is missing or out of date, and is the usual choice in CI because it will not silently rewrite the tree. Production and local installs should commit the lockfile so every environment gets the same packages.",
        pt: "Um lockfile registra a árvore exata de dependências resolvidas, não só os ranges do package.json. npm ci instala a partir desse lockfile, falha se ele estiver ausente ou desatualizado, e é a escolha usual em CI porque não reescreve a árvore em silêncio. Installs locais e de produção devem commitar o lockfile para todo ambiente receber os mesmos pacotes.",
      },
    },
    {
      id: "semver-ranges",
      category: "modules",
      question: {
        en: "How do SemVer ranges affect Node.js dependency upgrades?",
        pt: "Como ranges de SemVer afetam upgrades de dependências no Node.js?",
      },
      answer: {
        en: "Caret and tilde ranges let compatible minor or patch releases install automatically, while an exact version pins a package until you choose to move. That flexibility speeds routine fixes but can still pull in unexpected behavior, so lockfiles and reviewed upgrades matter before production. Treat major bumps as breaking and verify tests rather than relying on range syntax alone.",
        pt: "Ranges com caret e tilde deixam releases compatíveis de minor ou patch instalarem automaticamente, enquanto uma versão exata fixa o pacote até você decidir mudar. Essa flexibilidade acelera correções rotineiras, mas ainda pode puxar comportamento inesperado, então lockfiles e upgrades revisados importam antes de produção. Trate bumps major como breaking e verifique os testes em vez de confiar só na sintaxe do range.",
      },
    },
  ];
