---
id: OP-920
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-244 (propostas.md, confirmada por RC-T-244)
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# OP-920 — T-244 grava papel revisor-integrador em tarefa.md mas o executor e agente-cientifico (papel.md do bundle e allowlist da outbox nao batem)

## Oportunidade

Tarefas "aplicar nota" propostas por T-240 deveriam ser criadas com papel `agente-cientifico` (quem produz o texto na outbox), e a aplicação em `artigos/` ser ato posterior do integrador; hoje T-244 grava `papel: revisor-integrador` e o bundle congelou o `papel.md` errado.

## Por que vale

`montar-contexto.js plan` toma o papel de `tarefa.md`; a allowlist da outbox veio sem `nota-datada.md` e foi ampliada à mão. Sem corrigir, a próxima proposta aplicar-nota repete o desencontro.

## Custo estimado

Pequeno: uma regra/guarda na criação de tarefa a partir de proposta, ou convenção documentada.

## Critério de morte

Morre se tarefa aplicar-nota com papel integrador já for a convenção: `grep -n -E "^papel:" research/tarefas/T-24*/tarefa.md` (T-240 a T-243 dizem agente-cientifico, T-244 diz revisor-integrador) mostrar outras exceções aceitas.

## Busca de duplicata

Não feita pelo crítico; registrada a partir de `propostas.md` de T-244 (confirmada em RC-T-244). Triagem a cargo do planejador.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
