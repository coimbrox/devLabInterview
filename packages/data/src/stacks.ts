import type { StackMeta } from "./types";

export const stacks: StackMeta[] = [
  {
    slug: "react",
    name: "React",
    category: "frontend",
    icon: "atom",
    shortDescription: "A biblioteca mais cobrada em entrevistas de frontend — e a mais mal compreendida.",
    intro:
      "Entrevistadores de React raramente perguntam sintaxe. Eles querem saber se você entende o modelo mental: por que componentes re-renderizam, quando usar useEffect (e quando não usar), como o reconciliador decide o que atualizar no DOM.",
    relatedThemes: ["frontend"],
  },
  {
    slug: "nodejs",
    name: "Node.js",
    category: "backend",
    icon: "hexagon",
    shortDescription: "Event loop, streams e como um runtime single-thread lida com I/O concorrente.",
    intro:
      "A pergunta que separa quem só usa Express de quem entende Node é: 'o que acontece quando uma operação bloqueia o event loop?'. Espere perguntas sobre callbacks vs. promises vs. async/await, streams e como escalar um processo single-thread.",
    relatedThemes: ["backend"],
  },
  {
    slug: "typescript",
    name: "TypeScript",
    category: "linguagem",
    icon: "code",
    shortDescription: "Tipos como ferramenta de design de API, não só de correção de bugs.",
    intro:
      "TypeScript em entrevista testa se você usa o sistema de tipos para modelar o domínio ou só para calar o compilador. Union types, generics e narrowing aparecem o tempo todo — geralmente aplicados a um problema real de modelagem.",
    relatedThemes: ["frontend", "backend"],
  },
  {
    slug: "postgresql",
    name: "PostgreSQL",
    category: "banco-de-dados",
    icon: "database",
    shortDescription: "O banco relacional mais cobrado — índices, transações e planos de execução.",
    intro:
      "Além de SQL puro, PostgreSQL específico entra em índices (B-tree vs. GIN), isolamento de transações, EXPLAIN ANALYZE e quando um relacional deixa de ser a escolha certa.",
    relatedThemes: ["sql", "backend"],
  },
  {
    slug: "docker",
    name: "Docker",
    category: "infra",
    icon: "box",
    shortDescription: "Containers, camadas de imagem e o que muda entre 'roda na minha máquina' e produção.",
    intro:
      "Docker em entrevista costuma testar entendimento prático: diferença entre imagem e container, como camadas afetam o tamanho e cache de build, e como orquestrar múltiplos serviços localmente.",
    relatedThemes: ["backend", "system-design"],
  },
  {
    slug: "javascript",
    name: "JavaScript",
    category: "linguagem",
    icon: "braces",
    shortDescription: "A linguagem que todo mundo acha que sabe — até a pergunta sobre hoisting, this ou o event loop.",
    intro:
      "JavaScript em entrevista raramente é sobre framework. É sobre os cantos da linguagem que quebram código em produção: hoisting e a temporal dead zone, o valor de `this`, coerção de tipo, closures e a ordem exata entre callback, microtask e macrotask no event loop.",
    relatedThemes: ["frontend", "algoritmos"],
  },
  {
    slug: "python",
    name: "Python",
    category: "linguagem",
    icon: "code",
    shortDescription: "GIL, generators e as pegadinhas de mutabilidade que aparecem em toda entrevista de Python.",
    intro:
      "Entrevista de Python gosta de testar entendimento de modelo de execução: o que o GIL impede (e o que não impede), diferença entre lista e generator em memória, o clássico argumento default mutável, e quando list comprehension ajuda ou atrapalha a legibilidade.",
    relatedThemes: ["backend", "algoritmos"],
  },
  {
    slug: "nextjs",
    name: "Next.js",
    category: "frontend",
    icon: "triangle",
    shortDescription: "SSR, SSG, ISR e a fronteira entre Server e Client Components — onde a maioria erra.",
    intro:
      "Next.js em entrevista testa se você entende as estratégias de renderização (SSR, SSG, ISR) e escolhe a certa por rota, além da linha entre Server e Client Components no App Router: o que roda onde, o que pode virar bundle do cliente, e como o cache de fetch se comporta.",
    relatedThemes: ["frontend", "system-design"],
  },
  {
    slug: "java",
    name: "Java",
    category: "linguagem",
    icon: "coffee",
    shortDescription: "JVM, garbage collector, `equals`/`hashCode` e os contratos que quebram HashMap.",
    intro:
      "Entrevista de Java gosta de contratos e do runtime: por que sobrescrever `equals` sem `hashCode` quebra coleções baseadas em hash, o que o garbage collector faz e o que é uma pausa de GC, `checked` vs `unchecked exception`, e onde `final`, imutabilidade e `Optional` mudam o design.",
    relatedThemes: ["orientacao-objetos", "backend"],
  },
  {
    slug: "go",
    name: "Go",
    category: "linguagem",
    icon: "gopher",
    shortDescription: "Goroutines, channels, o modelo de concorrência CSP e o tratamento explícito de erro.",
    intro:
      "Go em entrevista testa o modelo de concorrência: o que é uma goroutine e como ela difere de uma thread do SO, como channels coordenam sem lock compartilhado ('não comunique compartilhando memória; compartilhe memória comunicando'), quando usar `sync.Mutex` mesmo assim, e por que o erro é um valor de retorno e não uma exceção.",
    relatedThemes: ["backend", "system-design"],
  },
  {
    slug: "aws",
    name: "AWS",
    category: "infra",
    icon: "cloud",
    shortDescription: "EC2 x Lambda x ECS, S3, o modelo de responsabilidade compartilhada e IAM sem estrela.",
    intro:
      "AWS em entrevista não cobra decorar 200 serviços — cobra escolher a computação certa (EC2, ECS/Fargate, Lambda) pelo perfil de carga, entender o modelo de responsabilidade compartilhada, saber o básico de S3 (consistência, classes de storage) e por que políticas IAM devem ser de menor privilégio em vez de `Action: \"*\"`.",
    relatedThemes: ["cloud-devops", "system-design"],
  },
  {
    slug: "angular",
    name: "Angular",
    category: "frontend",
    icon: "shield-half",
    shortDescription: "Change detection, RxJS, injeção de dependência e o peso de um framework opinativo.",
    intro:
      "Angular em entrevista testa o modelo do framework: como a change detection funciona (Zone.js vs OnPush vs signals), por que RxJS está em todo lugar e como evitar memory leak de subscription, o sistema de injeção de dependência hierárquico, e o trade-off de adotar um framework que já decide quase tudo por você.",
    relatedThemes: ["frontend"],
  },
  {
    slug: "vue",
    name: "Vue",
    category: "frontend",
    icon: "mountain",
    shortDescription: "Reatividade por proxy, Composition API x Options API e ref x reactive.",
    intro:
      "Vue em entrevista gira em torno da reatividade: como o Vue 3 rastreia dependências com Proxy, a diferença entre `ref` e `reactive` (e por que `.value`), quando `computed` vence `watch`, e o que a Composition API resolve que a Options API deixava espalhado.",
    relatedThemes: ["frontend"],
  },
  {
    slug: "svelte",
    name: "Svelte",
    category: "frontend",
    icon: "flame",
    shortDescription: "Compilador em vez de runtime, reatividade por atribuição e o custo quase zero de bundle.",
    intro:
      "Svelte em entrevista testa se você entende a proposta: ele é um compilador, não um runtime que faz diff de virtual DOM — a reatividade vira código imperativo em build time. Espere perguntas sobre o modelo de reatividade (atribuição, runes no Svelte 5), stores, e quando 'menos JS enviado' realmente importa.",
    relatedThemes: ["frontend"],
  },
  {
    slug: "csharp",
    name: "C# / .NET",
    category: "linguagem",
    icon: "hash",
    shortDescription: "async/await e o SynchronizationContext, value x reference types, LINQ e IDisposable.",
    intro:
      "C#/.NET em entrevista cobra o modelo de execução assíncrona (Task, `async/await`, deadlock por `.Result`, `ConfigureAwait`), a diferença entre struct e class (stack x heap, semântica de cópia), avaliação preguiçosa do LINQ, e o padrão `IDisposable`/`using` para recursos não gerenciados.",
    relatedThemes: ["orientacao-objetos", "backend"],
  },
  {
    slug: "kotlin",
    name: "Kotlin",
    category: "linguagem",
    icon: "chevrons-right",
    shortDescription: "Null safety no sistema de tipos, coroutines, data classes e funções de extensão.",
    intro:
      "Kotlin em entrevista destaca o que ele conserta de Java: nulabilidade no tipo (`String` vs `String?`) e o custo de `!!`, coroutines para assincronia estruturada, `data class` com `equals`/`hashCode`/`copy` de graça, e funções de extensão para estender tipos sem herança.",
    relatedThemes: ["orientacao-objetos", "backend"],
  },
  {
    slug: "rust",
    name: "Rust",
    category: "linguagem",
    icon: "cog",
    shortDescription: "Ownership, borrow checker, `Result`/`Option` e segurança de memória sem garbage collector.",
    intro:
      "Rust em entrevista é quase sempre sobre ownership: as regras de borrow (uma referência mutável XOR várias imutáveis), lifetimes, por que isso dá 'fearless concurrency' sem GC, e como `Result` e `Option` forçam tratar erro e ausência em vez de null e exceção.",
    relatedThemes: ["backend", "system-design"],
  },
  {
    slug: "flutter",
    name: "Flutter / Dart",
    category: "frontend",
    icon: "smartphone",
    shortDescription: "Widget tree, StatelessWidget x StatefulWidget, BuildContext e gerência de estado.",
    intro:
      "Flutter em entrevista testa o modelo de UI declarativa: tudo é widget, a diferença entre Stateless e Stateful, o que `setState` realmente faz (reconstrói a subárvore), o papel do `BuildContext`, e o espectro de gerência de estado (setState → Provider/Riverpod → BLoC) e quando cada um.",
    relatedThemes: ["frontend"],
  },
  {
    slug: "express",
    name: "Express",
    category: "backend",
    icon: "route",
    shortDescription: "Middleware em cadeia, tratamento de erro assíncrono e o que o framework não te dá.",
    intro:
      "Express em entrevista cobra o modelo de middleware: a cadeia `(req, res, next)`, a ordem importa, como um error handler tem 4 argumentos, e a pegadinha clássica de erro em código assíncrono que não chega no handler sem `next(err)` (ou um wrapper). Também: o que você precisa adicionar por conta própria (validação, auth, segurança de headers).",
    relatedThemes: ["backend", "apis"],
  },
  {
    slug: "graphql",
    name: "GraphQL",
    category: "backend",
    icon: "share-2",
    shortDescription: "Schema e resolvers, o problema N+1, overfetching e por que caching é mais difícil que REST.",
    intro:
      "GraphQL em entrevista testa os trade-offs contra REST: o cliente pede exatamente os campos que quer (acaba com overfetching), mas o servidor herda o problema N+1 nos resolvers (resolvido com DataLoader), caching HTTP deixa de ser trivial, e o rate limiting precisa virar análise de custo de query em vez de contagem de requisições.",
    relatedThemes: ["apis", "backend"],
  },
  {
    slug: "kubernetes",
    name: "Kubernetes",
    category: "infra",
    icon: "ship-wheel",
    shortDescription: "Pod x Deployment x Service, o loop de reconciliação, probes e requests/limits.",
    intro:
      "Kubernetes em entrevista cobra os objetos básicos e o modelo declarativo: a diferença entre Pod, ReplicaSet, Deployment e Service, como o control plane reconcilia o estado desejado com o real, o papel de liveness/readiness probes, e por que definir requests e limits de recurso evita o vizinho barulhento e o OOMKill.",
    relatedThemes: ["cloud-devops", "system-design"],
  },
  {
    slug: "mongodb",
    name: "MongoDB",
    category: "banco-de-dados",
    icon: "leaf",
    shortDescription: "Modelagem por documento, embed x reference, índices e quando um relacional seria melhor.",
    intro:
      "MongoDB em entrevista testa se você modela pelo padrão de acesso, não por reflexo relacional: quando embutir um subdocumento e quando referenciar, o limite de 16 MB por documento, como índices e o aggregation pipeline funcionam, e reconhecer os casos (transações multi-documento complexas, relatórios ad-hoc com muitos joins) em que um relacional seria a escolha certa.",
    relatedThemes: ["backend", "system-design"],
  },
  {
    slug: "mysql",
    name: "MySQL",
    category: "banco-de-dados",
    icon: "database",
    shortDescription: "InnoDB, índices clustered, isolamento de transação e diferenças práticas para o Postgres.",
    intro:
      "MySQL em entrevista cobra especificidades da engine: InnoDB e o índice clustered pela primary key (e por que a escolha da PK afeta o layout físico), o nível de isolamento padrão REPEATABLE READ e como difere do Postgres, replicação, e onde MySQL e PostgreSQL divergem em prática (tipos, DDL transacional, JSON).",
    relatedThemes: ["sql", "backend"],
  },
  {
    slug: "redis",
    name: "Redis",
    category: "banco-de-dados",
    icon: "zap",
    shortDescription: "Estruturas de dados na memória, cache com TTL, invalidação e persistência (RDB x AOF).",
    intro:
      "Redis em entrevista testa uso além de 'cache de chave-valor': as estruturas (hash, sorted set para ranking e rate limiting, listas para fila), estratégias de cache (cache-aside, write-through) e a parte difícil — invalidação, thundering herd, e o que acontece quando a memória enche (políticas de eviction). Persistência RDB x AOF e o trade-off de durabilidade.",
    relatedThemes: ["backend", "system-design"],
  },
];

export function getStackBySlug(slug: string): StackMeta | undefined {
  return stacks.find((s) => s.slug === slug);
}
