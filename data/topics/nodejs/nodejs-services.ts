import type { QuestionCategory } from "./categories";
import type { InterviewQuestion } from "@/data/study-types";

export const NODEJS_SERVICES_QUESTIONS: readonly InterviewQuestion<QuestionCategory>[] =
  [
    {
      id: "node-http-server",
      category: "http",
      question: {
        en: "How does a basic HTTP server handle requests and responses in Node.js?",
        pt: "Como um servidor HTTP básico trata requests e responses no Node.js?",
      },
      answer: {
        en: "A server registers a request handler that receives request and response objects for each incoming request. The handler inspects method, URL, headers, and body, then sets a status and headers and ends or streams the response; both request and response are stream-based.",
        pt: "O servidor registra um request handler que recebe os objetos request e response para cada requisição. O handler inspeciona method, URL, headers e body, depois define status e headers e encerra ou faz stream da response; tanto request quanto response são baseados em stream.",
      },
    },
    {
      id: "http-methods-idempotency",
      category: "http",
      question: {
        en: "What is HTTP idempotency, and which common methods should be idempotent?",
        pt: "O que é idempotência HTTP, e quais métodos comuns devem ser idempotentes?",
      },
      answer: {
        en: "An operation is idempotent when repeating the same request has the same intended effect as sending it once. GET, PUT, and DELETE should be idempotent, while POST usually is not; APIs can add idempotency keys when retries of non-idempotent operations must be safe.",
        pt: "Uma operação é idempotente quando repetir a mesma request tem o mesmo efeito pretendido de enviá-la uma vez. GET, PUT e DELETE devem ser idempotentes, enquanto POST em geral não é; APIs podem adicionar idempotency keys quando retries de operações não idempotentes precisam ser seguros.",
      },
    },
    {
      id: "api-status-codes",
      category: "http",
      question: {
        en: "How should a Node.js API choose HTTP status codes?",
        pt: "Como uma API Node.js deve escolher HTTP status codes?",
      },
      answer: {
        en: "Use 2xx for successful outcomes, 4xx when the client's request is invalid or unauthorized, and 5xx for unexpected server failures. Choose the most specific useful code, keep the response body consistent, and do not expose sensitive internal error details.",
        pt: "Use 2xx para sucesso, 4xx quando a request do client é inválida ou não autorizada, e 5xx para falhas inesperadas do servidor. Escolha o código específico mais útil, mantenha o body da response consistente e não exponha detalhes internos sensíveis de erro.",
      },
    },
    {
      id: "http-keep-alive",
      category: "http",
      question: {
        en: "Why do HTTP keep-alive and connection pooling matter in Node.js services?",
        pt: "Por que HTTP keep-alive e connection pooling importam em serviços Node.js?",
      },
      answer: {
        en: "Reusing connections avoids repeated TCP and TLS setup, reducing latency and resource usage for outgoing requests. Pools still need sensible limits and timeouts so idle or slow connections do not exhaust sockets or keep a process alive unexpectedly.",
        pt: "Reutilizar conexões evita o setup repetido de TCP e TLS, reduzindo latência e uso de recursos em requests de saída. Pools ainda precisam de limites e timeouts razoáveis para conexões ociosas ou lentas não esgotarem sockets nem manterem um processo vivo sem necessidade.",
      },
    },
    {
      id: "cors",
      category: "http",
      question: {
        en: "How should CORS and preflight requests be configured for a Node.js API?",
        pt: "Como CORS e preflight requests devem ser configurados em uma API Node.js?",
      },
      answer: {
        en: "CORS is enforced by browsers, not by Node itself, so it does not protect the API from non-browser clients. Allow only the origins, methods, and headers the frontend actually needs, and answer OPTIONS preflights for requests that are not simple. Never combine Access-Control-Allow-Origin: * with credentials; echo a specific origin when cookies or client certificates are involved.",
        pt: "CORS é imposto pelos browsers, não pelo Node em si, então não protege a API de clients que não são browser. Permita só origins, methods e headers que o frontend realmente precisa, e responda preflights OPTIONS para requests que não são simple. Nunca combine Access-Control-Allow-Origin: * com credentials; devolva um origin específico quando cookies ou certificados de client estiverem envolvidos.",
      },
    },
    {
      id: "websockets",
      category: "http",
      question: {
        en: "When are WebSockets a better fit than ordinary HTTP request-response?",
        pt: "Quando WebSockets combinam melhor do que o request-response HTTP comum?",
      },
      answer: {
        en: "WebSockets keep a full-duplex connection, which suits chat, live dashboards, and other flows that push many small updates in both directions. HTTP remains better for cacheable reads, file downloads, and one-off commands. Production WebSocket services still need heartbeats, reconnection, and a shared pub/sub or sticky routing story behind more than one instance.",
        pt: "WebSockets mantêm uma conexão full-duplex, o que combina com chat, dashboards ao vivo e outros fluxos que empurram muitas atualizações pequenas nos dois sentidos. HTTP continua melhor para reads cacheáveis, download de arquivos e comandos pontuais. Serviços WebSocket em produção ainda precisam de heartbeats, reconexão e uma história compartilhada de pub/sub ou sticky routing atrás de mais de uma instância.",
      },
    },
    {
      id: "rest-vs-graphql",
      category: "http",
      question: {
        en: "How should you choose between REST and GraphQL for a Node.js API?",
        pt: "Como você deve escolher entre REST e GraphQL para uma API Node.js?",
      },
      answer: {
        en: "REST maps resources to HTTP methods and status codes, which makes caching, authorization, and debugging straightforward. GraphQL lets clients ask for exactly the fields they need, which can reduce over-fetching, but it complicates caching, authorization per field, and N+1 data loading. Choose GraphQL when many clients need different shapes of the same graph; otherwise a well-designed REST API is often simpler to operate.",
        pt: "REST mapeia recursos para HTTP methods e status codes, o que deixa cache, authorization e debugging mais diretos. GraphQL deixa o client pedir exatamente os campos de que precisa, o que pode reduzir over-fetching, mas complica cache, authorization por campo e carregamento N+1. Escolha GraphQL quando muitos clients precisam de formatos diferentes do mesmo grafo; caso contrário, uma API REST bem desenhada costuma ser mais simples de operar.",
      },
    },
    {
      id: "api-performance",
      category: "http",
      question: {
        en: "How would you diagnose and improve a high-traffic Node.js API?",
        pt: "Como você diagnosticaria e melhoraria uma API Node.js de alto tráfego?",
      },
      answer: {
        en: "Start with measurements: p95 latency, event-loop delay, garbage collection, and slow dependency calls. Remove synchronous or CPU-heavy work from the request path, add caching and pagination for hot reads, and keep database and HTTP pools sized with timeouts. Scale out only after a single instance is healthy; more processes will not hide a blocking handler or an N+1 query.",
        pt: "Comece pelas medições: latência p95, delay do Event Loop, garbage collection e chamadas lentas de dependência. Tire trabalho síncrono ou pesado de CPU do caminho da request, adicione cache e paginação para reads quentes, e mantenha pools de banco e HTTP dimensionados com timeouts. Faça scale out só depois que uma instância estiver saudável; mais processos não escondem um handler bloqueante nem uma query N+1.",
      },
    },
    {
      id: "sessions-vs-tokens",
      category: "http",
      question: {
        en: "When should a Node.js API use server-side sessions instead of signed access tokens?",
        pt: "Quando uma API Node.js deve usar sessions no servidor em vez de access tokens assinados?",
      },
      answer: {
        en: "Server-side sessions are easier to revoke and keep less sensitive data on the client, but they need a shared store once you run more than one process. Signed tokens avoid that lookup and travel well across services, yet revocation, secret rotation, and oversized payloads become your problem. Pick sessions when logout and short-lived server control matter most; pick tokens when independent services must authenticate without a shared session database.",
        pt: "Sessions no servidor são mais fáceis de revogar e deixam menos dados sensíveis no client, mas precisam de um store compartilhado quando há mais de um processo. Tokens assinados evitam essa consulta e viajam bem entre serviços, porém revogação, rotação de secret e payloads grandes viram o seu problema. Escolha sessions quando logout e controle de curta duração no servidor importam mais; escolha tokens quando serviços independentes precisam autenticar sem um banco compartilhado de session.",
      },
    },
    {
      id: "rate-limiting",
      category: "http",
      question: {
        en: "How should rate limiting work across multiple Node.js instances?",
        pt: "Como o rate limiting deve funcionar entre várias instâncias Node.js?",
      },
      answer: {
        en: "Limit by a trusted identity such as an authenticated user or API key before falling back to IP address, because NAT can share one address among many clients. In-memory counters fail as soon as you have more than one process, so the limit state belongs in a shared store. Apply stricter limits to expensive endpoints and fail closed with a clear 429 rather than letting one client starve everyone else.",
        pt: "Limite por uma identidade confiável, como um usuário autenticado ou API key, antes de cair para o IP, porque NAT pode compartilhar um endereço entre muitos clients. Contadores em memória falham assim que existe mais de um processo, então o estado do limite pertence a um store compartilhado. Aplique limites mais rígidos em endpoints caros e falhe fechado com um 429 claro, em vez de deixar um client famintar os demais.",
      },
    },
    {
      id: "middleware",
      category: "express",
      question: {
        en: "What is middleware in a Node.js web framework such as Express?",
        pt: "O que é middleware em um framework web Node.js como o Express?",
      },
      answer: {
        en: "Middleware is a function with access to the request, response, and next callback. It runs in order in the request pipeline to parse bodies, log, authenticate, or handle routes; calling next() passes control to the next middleware, or you end the response.",
        pt: "Middleware é uma função com acesso a request, response e ao callback next. Ele roda em ordem no pipeline da request para parsear bodies, logar, autenticar ou tratar rotas; chamar next() passa o controle para o próximo middleware, ou você encerra a response.",
      },
    },
    {
      id: "express-routers",
      category: "express",
      question: {
        en: "Why use Express routers in a larger application?",
        pt: "Por que usar Express routers em uma aplicação maior?",
      },
      answer: {
        en: "Routers group related routes and middleware behind a common path, keeping the main application setup small. They make ownership and testing clearer, but route handlers should still delegate substantial business logic to focused modules rather than becoming large controllers.",
        pt: "Routers agrupam rotas e middleware relacionados atrás de um path comum, mantendo o setup principal da aplicação pequeno. Eles deixam ownership e testes mais claros, mas os route handlers ainda devem delegar lógica de negócio relevante para módulos focados, em vez de virarem controllers grandes.",
      },
    },
    {
      id: "express-error-middleware",
      category: "express",
      question: {
        en: "How should errors be handled in an Express application?",
        pt: "Como erros devem ser tratados em uma aplicação Express?",
      },
      answer: {
        en: "Expected failures should be propagated to centralized error-handling middleware, which maps them to consistent HTTP responses. Async rejections must reach that middleware, and unexpected errors should be logged with useful context without leaking stack traces or sensitive details to clients.",
        pt: "Falhas esperadas devem ser propagadas para um middleware centralizado de error handling, que as mapeia para HTTP responses consistentes. Rejections assíncronas precisam chegar nesse middleware, e erros inesperados devem ser logados com contexto útil, sem vazar stack traces ou detalhes sensíveis para os clients.",
      },
    },
    {
      id: "stream-types",
      category: "streams",
      question: {
        en: "What are the main types of streams in Node.js?",
        pt: "Quais são os principais tipos de stream no Node.js?",
      },
      answer: {
        en: "Readable streams produce data, writable streams consume it, duplex streams do both independently, and transform streams modify data as it passes through. Streams process data incrementally, which is useful for files, network traffic, compression, and other large payloads.",
        pt: "Readable streams produzem dados, writable streams os consomem, duplex streams fazem os dois de forma independente, e transform streams modificam os dados no caminho. Streams processam dados de forma incremental, o que é útil para arquivos, tráfego de rede, compressão e outros payloads grandes.",
      },
    },
    {
      id: "stream-backpressure",
      category: "streams",
      question: {
        en: "What is backpressure in Node.js streams?",
        pt: "O que é backpressure em streams do Node.js?",
      },
      answer: {
        en: "Backpressure occurs when a producer sends data faster than a consumer can process it. Stream APIs signal when the producer should pause and resume, preventing unbounded buffering, excessive memory use, and unstable performance under load.",
        pt: "Backpressure acontece quando um producer envia dados mais rápido do que o consumer consegue processar. As APIs de stream sinalizam quando o producer deve pausar e retomar, evitando buffer ilimitado, uso excessivo de memória e performance instável sob carga.",
      },
    },
    {
      id: "stream-pipeline",
      category: "streams",
      question: {
        en: "Why prefer stream.pipeline() when connecting streams?",
        pt: "Por que preferir stream.pipeline() ao conectar streams?",
      },
      answer: {
        en: "Pipeline connects streams while coordinating backpressure and forwarding errors across the chain. It also cleans up the participating streams when one fails, avoiding much of the manual error handling and resource leakage that can occur with simple pipe chains.",
        pt: "Pipeline conecta streams coordenando backpressure e encaminhando erros pela cadeia. Também faz cleanup dos streams participantes quando um falha, evitando boa parte do error handling manual e do vazamento de recursos que pode ocorrer com encadeamentos simples de pipe.",
      },
    },
    {
      id: "buffers",
      category: "streams",
      question: {
        en: "What is a Buffer in Node.js, and when is it used?",
        pt: "O que é um Buffer no Node.js, e quando ele é usado?",
      },
      answer: {
        en: "A Buffer represents a fixed-size sequence of bytes outside normal JavaScript string storage. It is used for binary data from files, sockets, cryptography, and protocols, and requires an explicit character encoding when converting to or from text.",
        pt: "Um Buffer representa uma sequência de bytes de tamanho fixo fora do armazenamento normal de string do JavaScript. Ele é usado para dados binários de arquivos, sockets, criptografia e protocolos, e exige um encoding explícito ao converter para texto ou a partir dele.",
      },
    },
    {
      id: "fs-sync-async-streams",
      category: "streams",
      question: {
        en: "When should you use synchronous fs APIs, asynchronous fs APIs, or streams?",
        pt: "Quando você deve usar APIs síncronas de fs, APIs assíncronas de fs ou streams?",
      },
      answer: {
        en: "Synchronous fs calls block the event loop and belong in short startup or CLI paths, not in request handlers. Asynchronous fs APIs are the default for modest files that fit comfortably in memory. Streams are the right tool for large files or unbounded uploads because they process chunks under backpressure instead of buffering the whole payload.",
        pt: "Chamadas síncronas de fs bloqueiam o Event Loop e cabem em caminhos curtos de startup ou CLI, não em request handlers. APIs assíncronas de fs são o default para arquivos modestos que cabem confortavelmente na memória. Streams são a ferramenta certa para arquivos grandes ou uploads sem limite, porque processam chunks sob backpressure em vez de bufferizar o payload inteiro.",
      },
    },
    {
      id: "buffer-encodings",
      category: "streams",
      question: {
        en: "What should you watch for when converting Buffers and allocating binary data in Node.js?",
        pt: "O que você deve observar ao converter Buffers e alocar dados binários no Node.js?",
      },
      answer: {
        en: "UTF-8 byte length is not the same as JavaScript string length, so slicing or limiting by characters can cut a multibyte character in half. Convert with an explicit encoding, and prefer Buffer.alloc() over allocUnsafe() unless you immediately fill every byte. Never concatenate untrusted chunks without a size cap, because a Buffer is a real memory allocation.",
        pt: "O comprimento em bytes UTF-8 não é o mesmo que o length de uma string JavaScript, então fatiar ou limitar por caracteres pode cortar um caractere multibyte no meio. Converta com um encoding explícito e prefira Buffer.alloc() a allocUnsafe(), a menos que você preencha imediatamente cada byte. Nunca concatene chunks não confiáveis sem um limite de tamanho, porque um Buffer é uma alocação real de memória.",
      },
    },
    {
      id: "streaming-uploads",
      category: "streams",
      question: {
        en: "How should a Node.js service accept large file uploads safely?",
        pt: "Como um serviço Node.js deve aceitar uploads grandes de arquivo com segurança?",
      },
      answer: {
        en: "Parse the upload as a stream, enforce size and content-type limits before the body is fully buffered, and use pipeline so failed transfers close file handles. Reject or pause extra data as soon as the limit is crossed rather than writing an unbounded temp file. Store the result outside the request process when possible, and treat the raw bytes as untrusted until validated.",
        pt: "Faça parse do upload como stream, aplique limites de tamanho e content-type antes de o body ser totalmente bufferizado, e use pipeline para transfers com falha fecharem file handles. Rejeite ou pause dados extras assim que o limite for cruzado, em vez de escrever um arquivo temporário sem limite. Guarde o resultado fora do processo da request quando possível, e trate os bytes crus como não confiáveis até validar.",
      },
    },
  ];
