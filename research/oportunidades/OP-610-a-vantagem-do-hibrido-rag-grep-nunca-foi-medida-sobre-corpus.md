---
id: OP-610
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
classe_defeito: nao-classificada
estado: recusada
origem: T-151 (proposta 5, confirmada por agente-2)
papel_alvo: agente-cientifico
criado_em: 2026-09-05
atualizado_em: 2026-09-23
---

# OP-610 — a vantagem do hibrido RAG+grep nunca foi medida sobre corpus cientifico, e o indice de 18.624 chunks agora permite medir

## Oportunidade

`.rag/benchmark-contexto-ponta-a-ponta.md` elege `RAG + grep local` (6/6 tarefas, 13/13 fatos-oraculo) contra RAG puro (1/6, 4/13), e o proprio relatorio declara o limite: *"casos cobrem governanca e ferramentas, nao bundles cientificos"*. A vantagem do hibrido sobre corpus **cientifico** nunca foi medida.

## Por que vale

`T-150` e `T-151` foram desenhadas como um sistema so **sobre esse resultado**, e `hibrido.js` o cita como justificativa de desenho. Enquanto a medicao nao existir, o encaixe de dois estagios e **hipotese herdada** de um corpus 24x menor e de outro assunto. Agora ha indice de 18.624 chunks cobrindo o corpus de precedencia e ha `hibrido.js` ligando os dois estagios: os dois ingredientes que faltavam.

## Custo estimado

Media: exige escrever casos-oraculo cientificos (fato + arquivo + linha) e adaptar `benchmark-rag-complexo.js`, que hoje so sabe rodar contra `.rag/index.json`. O embedding das consultas e barato (~230 ms cada, medido em `T-151`).

## Critério de morte

Falha se o hibrido **nao** superar `rg` guiado em fatos-oraculo recuperados sobre >= 10 casos cientificos, ou se a vantagem medida em governanca (6/6 contra 1/6) nao se reproduzir em nenhuma direcao sobre o corpus novo — nesse caso o desenho de dois estagios nao esta sustentado neste corpus e deve ser dito.

## Busca de duplicata

Proposta 5 da outbox de `T-151`, confirmada por `agente-2` em 2026-09-05. Objeto distinto de `OP-602` (cobertura) e de `OP-598` (bug da busca literal); e a medicao que `T-151` declara em `## 8` nao ter feito.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: pesquisa sobre ferramenta sem consumidor no fluxo.** A vantagem do híbrido RAG+grep sobre corpus científico é pergunta de engenharia de busca, e nenhum portão nem tarefa viva depende do índice RAG (mesma razão das recusas de `OP-608` e `OP-737` nesta rodada). A montagem de contexto do fluxo usa `montar-contexto.js`, não o índice. Reabrir se o fluxo passar a montar bundle pelo RAG.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
