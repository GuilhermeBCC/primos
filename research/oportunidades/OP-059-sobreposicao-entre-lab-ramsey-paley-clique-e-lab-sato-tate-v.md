---
id: OP-059
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-034 proposta do executor (agente-1), confirmada por agente-3
papel_alvo: curador
criado_em: 2026-08-15
medido_em:
  - research/tarefas/T-034/outbox/propostas.md@90f688b31545
atualizado_em: 2026-08-31
---

# OP-059 — sobreposicao entre LAB-RAMSEY-PALEY-CLIQUE e LAB-SATO-TATE-VERTICAL-CLIQUES no mesmo grafo P_p

## Oportunidade

`omega(P_p) = maior k com c_k > 0` e definida sobre as mesmas camadas `c_k(P_p)` que sao objeto de `LAB-SATO-TATE-VERTICAL-CLIQUES`: ou os dois labs sao um, ou a fronteira entre eles precisa estar escrita dos dois lados.

## Por que vale

Transcrito da proposta 2 de `research/tarefas/T-034/outbox/propostas.md`. Os dois labs tem por objeto quantidades do mesmo grafo de Paley: la as camadas `c_k(P_p)` com formula fechada, aqui `omega(P_p)` e o custo de acha-lo. Sao ligados por definicao, e um resultado de um move o outro. O executor escreveu a fronteira no escopo negativo de `ramsey-paley-clique` e NAO tocou em `sato-tate-vertical-cliques`, porque o bundle de `T-034` o declara lab de referencia e proibe altera-lo. Conferido por agente-3 em 2026-08-15: `research/labs/sato-tate-vertical-cliques/lab.log.md` nao tem entrada de `T-034` — a restricao foi respeitada, e por isso a fronteira esta escrita so de um lado. Sem decisao, uma formula fechada para `c_k` aparece num lab e a cota de `omega` no outro, sem se citarem.

## Custo estimado

Baixo: ler os dois `lab.md` e decidir. Se a decisao for unificar, o custo sobe para um ato de curador com encerramento por `absorvida` e reescrita de um escopo negativo.

## Critério de morte

Responder se existe resultado sobre `c_k(P_p)` que nao mova `omega(P_p)`, e vice-versa. Se existir dos dois lados, os labs sao dois e basta escrever a fronteira no lado que ficou faltando — esta oportunidade morre como `menor`. Se nao existir, sao um lab so.

## Busca de duplicata

Buscado por `Paley`, `omega`, `c_k`, `clique` e `sato-tate` na fila `OP-001..OP-057`. Nenhuma registra a sobreposicao.

## Decisão

**Encerrada em 2026-08-31.** resolvida de verdade: existe resultado de cada lado que nao move o outro (formula de c_k especifico nao decide omega sem todas as camadas; cota de omega nao devolve c_k exato), entao os labs ficam separados -- escrevi a fronteira que faltava em LAB-SATO-TATE-VERTICAL-CLIQUES/lab.md espelhando a de LAB-RAMSEY-PALEY-CLIQUE
