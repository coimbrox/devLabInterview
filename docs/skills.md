# Skills do projeto

Este projeto tem seis skills instaladas em `.claude/skills/`. Elas não são documentação passiva —
são ferramentas que o agente (Claude Code / Cowork) deve carregar **automaticamente**, sempre que a
tarefa em mãos casar com o gatilho descrito em cada `SKILL.md`. Ninguém deveria precisar pedir "usa a
skill X" — o `description` de cada uma foi escrito pra disparar sozinho.

> Estado atual: cada `.claude/skills/<nome>/SKILL.md` já existe com o frontmatter (gatilho) correto
> e um corpo enxuto adaptado a este repo. O material de referência mais longo de algumas
> (`revenue-centric-design/references/`, listas completas de `marclou-review` e `grill-me`) ainda
> precisa ser trazido dos repos de origem citados abaixo — cada `SKILL.md` aponta onde.

| Skill | Path | Quando dispara |
| --- | --- | --- |
| **frontend-design** | `.claude/skills/frontend-design/` | Sempre que for criar ou redesenhar UI — qualquer página nova, componente visual, ou revisão de layout. Fonte: [anthropics/skills](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md). |
| **animate** | `.claude/skills/animate/` | Ao implementar qualquer animação/transição/microinteração nova. Constrói a animação já dentro do padrão de qualidade do `review-animations`. Fonte: [emilkowalski/skills](https://github.com/emilkowalski/skills). |
| **review-animations** | `.claude/skills/review-animations/` | Depois de qualquer PR/diff que toque animação — roda como code review especializado, não escreve código. Use em sequência com `animate`: constrói, depois revisa. |
| **revenue-centric-design** | `.claude/skills/revenue-centric-design/` | Ao trabalhar em qualquer coisa que afete conversão, onboarding, pricing, retenção ou posicionamento — landing page, copy, pricing page, fluxo de ativação. **Restrição do autor: nunca aplicar a produtos de apostas/cassino.** |
| **marclou-review** | `.claude/skills/marclou-review/` | Ao revisar uma landing page ou página de produto pronta, pra auditoria rápida contra 32 princípios de conversão/viralidade. Complementar ao `revenue-centric-design` (mais tático, mais rápido de rodar). |
| **grill-me** | `.claude/skills/grill-me/` | Quando o usuário pede pra "estressar" um plano ou design antes de implementar — interview relentless até fechar todas as decisões em aberto. Use antes de comprometer uma decisão de arquitetura difícil de reverter. |

## Ordem sugerida de uso por tipo de tarefa

- **Nova página/fluxo de UI** → `frontend-design` (design) → `animate` (se tiver motion) →
  `review-animations` (revisão) → `marclou-review` (auditoria de conversão antes de publicar).
- **Decisão de produto/pricing/onboarding** → `revenue-centric-design` primeiro (framework), depois
  `marclou-review` como checklist tático.
- **Plano de arquitetura complexo ou decisão difícil de reverter** → `grill-me` antes de implementar.

## Por que skills de projeto, e não do usuário

Essas skills vivem em `.claude/skills/` **dentro do repositório**, não na conta pessoal do usuário —
qualquer pessoa (ou agente) que clonar este projeto herda o mesmo conjunto de ferramentas
automaticamente, sem setup manual. `revenue-centric-design` inclui os arquivos de referência
completos em `references/` (101 princípios, ~123KB) para consulta progressiva.
