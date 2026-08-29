import type { ThemeMeta } from "./types";

export const themes: ThemeMeta[] = [
  {
    slug: "sql",
    name: "SQL e banco de dados",
    icon: "database",
    shortDescription: "Consultas, modelagem, índices e as perguntas que todo entrevistador de dados faz.",
    intro:
      "Entrevistas de SQL testam se você pensa em conjuntos, não em loops. Espere perguntas sobre JOINs, agregações, índices, normalização e otimização de queries lentas — geralmente com uma tabela na tela e um problema real para resolver ao vivo.",
    relatedStacks: ["postgresql"],
  },
  {
    slug: "system-design",
    name: "System design",
    icon: "network",
    shortDescription: "Como desenhar sistemas que escalam, sem afundar em buzzwords.",
    intro:
      "Não existe resposta certa em system design — existe raciocínio explícito. O entrevistador quer ver como você navega trade-offs: consistência vs. disponibilidade, latência vs. custo, simplicidade vs. escala futura. Comece sempre pelos requisitos antes de desenhar caixas.",
    relatedStacks: ["docker"],
  },
  {
    slug: "frontend",
    name: "Frontend",
    icon: "layout",
    shortDescription: "Renderização, estado, performance e o que realmente acontece no navegador.",
    intro:
      "Entrevistas de frontend combinam fundamentos (event loop, DOM, CSS) com as decisões do dia a dia: como estruturar estado, quando otimizar re-renders, como lidar com dados assíncronos. Frameworks mudam; os fundamentos que aparecem aqui não.",
    relatedStacks: ["react", "typescript", "javascript", "nextjs"],
  },
  {
    slug: "backend",
    name: "Backend",
    icon: "server",
    shortDescription: "APIs, concorrência, filas e como um serviço se comporta sob carga.",
    intro:
      "Backend é sobre contratos e comportamento sob estresse: como sua API responde a erros, concorrência e picos de tráfego. Espere perguntas sobre design de API, idempotência, transações e os limites entre camadas.",
    relatedStacks: ["nodejs", "postgresql", "python"],
  },
  {
    slug: "comportamental",
    name: "Comportamental / RH",
    icon: "message-circle",
    shortDescription: "Como contar histórias técnicas de um jeito que se lembrem depois.",
    intro:
      "A parte comportamental não é menos técnica — é a prova de que você sabe comunicar decisões técnicas para humanos. Use estrutura (situação, ação, resultado), seja específico com números e nunca esconda um erro real: entrevistadores confiam mais em quem admite o que deu errado.",
    relatedStacks: [],
  },
  {
    slug: "ingles",
    name: "Inglês para entrevista",
    icon: "languages",
    shortDescription: "Desafios em inglês: explicar decisões técnicas e responder RH numa segunda língua.",
    intro:
      "Entrevista técnica em inglês não cobra gramática — cobra a mesma clareza que você teria em português, sob a fricção extra de traduzir na hora. Os desafios abaixo são prompts em inglês para você responder em voz alta: descreva sistemas, defenda trade-offs e conte histórias de projeto usando as estruturas que entrevistadores anglófonos esperam (STAR, \"trade-off first\", pensar alto).",
    relatedStacks: [],
  },
  {
    slug: "algoritmos",
    name: "Algoritmos e estruturas de dados",
    icon: "binary",
    shortDescription: "Complexidade, as estruturas que resolvem 80% dos problemas e como raciocinar sobre custo.",
    intro:
      "A maioria das entrevistas de algoritmo não quer que você invente algo novo — quer ver se você reconhece o padrão (hash map, dois ponteiros, BFS/DFS) e sabe justificar o custo em tempo e espaço. Antes de codar, diga em voz alta a complexidade da abordagem ingênua e por que dá pra melhorar.",
    relatedStacks: ["javascript", "python"],
  },
  {
    slug: "testes",
    name: "Testes automatizados",
    icon: "flask-conical",
    shortDescription: "Pirâmide de testes, o que é um bom teste unitário e como caçar teste intermitente.",
    intro:
      "Entrevistas sobre testes separam quem escreve teste porque o CI exige de quem usa teste como ferramenta de design. Espere perguntas sobre a pirâmide (unidade x integração x e2e), test doubles, o que faz um teste ser frágil, e por que cobertura alta não significa código bem testado.",
    relatedStacks: ["javascript", "typescript"],
  },
  {
    slug: "seguranca",
    name: "Segurança de aplicação",
    icon: "shield",
    shortDescription: "Injection, XSS, armazenamento de senha e segredo — o mínimo que todo dev precisa saber.",
    intro:
      "Não é vaga de pentester — é o básico de AppSec que entrevistador de backend e full stack cobra: por que prepared statements matam SQL injection, como XSS acontece e o que o previne, como (e por que assim) guardar senha, e onde um token pode e não pode ficar. Respostas fortes citam o mecanismo, não só o nome do ataque.",
    relatedStacks: ["nodejs", "postgresql"],
  },
  {
    slug: "orientacao-objetos",
    name: "Orientação a objetos",
    icon: "boxes",
    shortDescription: "SOLID, herança x composição e o que polimorfismo resolve na prática.",
    intro:
      "Entrevistas de OO cobram menos definição de cor e mais julgamento: quando herança ajuda e quando ela te prende, o que cada letra de SOLID evita na prática, e por que 'programar para a interface' facilita testar e trocar implementação. Respostas fortes usam um exemplo concreto de código que ficou ruim e como o princípio teria evitado.",
    relatedStacks: ["typescript", "java"],
  },
  {
    slug: "cloud-devops",
    name: "Cloud e DevOps",
    icon: "cloud",
    shortDescription: "CI/CD, container em produção, imutabilidade de infra e os três pilares de observabilidade.",
    intro:
      "Não é vaga de SRE, mas todo dev pleno+ precisa saber o que acontece depois do merge: como um pipeline de CI/CD é estruturado, diferença entre deploy e release, por que infra imutável e IaC reduzem 'funciona na minha máquina', e o que logs, métricas e traces respondem cada um.",
    relatedStacks: ["docker", "aws"],
  },
  {
    slug: "debugging",
    name: "Debugging",
    icon: "bug",
    shortDescription: "Método pra caçar bug: reproduzir, isolar, formular hipótese, confirmar antes de corrigir.",
    intro:
      "Entrevistas de debugging não querem que você adivinhe a causa — querem ver o método: como você reproduz de forma confiável, reduz a superfície do problema, lê um stack trace de trás pra frente, e usa git bisect ou binary search pra localizar a regressão. Corrigir sem confirmar a hipótese é o anti-padrão que reprova.",
    relatedStacks: ["javascript", "nodejs"],
  },
  {
    slug: "arquitetura",
    name: "Arquitetura de software",
    icon: "building",
    shortDescription: "Camadas, acoplamento, monólito x microsserviços e as decisões caras de reverter.",
    intro:
      "Arquitetura em entrevista sênior é sobre justificar trade-offs de longo prazo: como separar responsabilidades em camadas ou hexágono, o que acoplamento e coesão significam na prática, quando um monólito modular vence microsserviços, e como reconhecer as decisões que são baratas de adiar e as que são caras de errar.",
    relatedStacks: ["typescript", "docker"],
  },
  {
    slug: "clean-code",
    name: "Código limpo",
    icon: "sparkles",
    shortDescription: "Nomes, funções pequenas, comentários que valem a pena e por que DRY tem limite.",
    intro:
      "Código limpo em entrevista não é sobre gosto — é sobre custo de leitura. Espere discussão sobre nomes que dispensam comentário, funções que fazem uma coisa, quando um comentário ajuda e quando ele é desculpa, e por que aplicar DRY cedo demais acopla coisas que só pareciam iguais.",
    relatedStacks: ["typescript", "javascript"],
  },
  {
    slug: "apis",
    name: "Design de APIs",
    icon: "plug",
    shortDescription: "REST maduro, versionamento, paginação, erros e o contrato como parte do produto.",
    intro:
      "Projetar uma API é projetar um contrato que outros vão depender por anos. Entrevistas cobrem modelagem de recursos e verbos HTTP, status codes corretos, versionamento sem quebrar cliente, paginação e filtros, formato de erro consistente, idempotência e rate limiting — e por que 'REST' na prática é um espectro, não um checklist.",
    relatedStacks: ["nodejs", "graphql"],
  },
];

export function getThemeBySlug(slug: string): ThemeMeta | undefined {
  return themes.find((t) => t.slug === slug);
}
