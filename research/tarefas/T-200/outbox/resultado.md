---
id: RES-T-200
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-200
ator: agente-4
criado_em: 2026-09-24
atualizado_em: 2026-10-06
---

# RES-T-200 — saidas sem ator, quorum nos terminais de merito e falhou por morte no integrador (reentrega de 2026-10-06)

Esta e a reentrega depois do reescopo do diretor `agente-1` (eventos `000011-tarefa-reescopo.md` e `000012-tarefa-transicao.md`, por
`ls research/tarefas/T-200/eventos` na montagem). A
entrega de 2026-09-24 (`codex-ator-b`, sha256 `6e5e3649...` deste arquivo) esta congelada em
`bundle/arquivos/research/tarefas/T-200/outbox/resultado.md` e nao se reaproveita: partiu de
`tarefas.js` `c5e9933e...`, e o vivo congelado neste bundle e `0a58e4cc...`
(bundle `bundle:8c0ef019-4d1e-4c2e-b612-9628c946efd8`).

## 1. Pre-registro (escrito antes de qualquer sonda ou corrida)

**Hipotese.** Se, na copia de `tarefas.js`, (i) `bloqueada` e `cancelada` exigirem `--ator`
antes de qualquer retorno, sem herdar as exclusoes de separacao em `bloqueada`; (ii) `falhou`
e `cancelada` saindo de `em_revisao` ou de `em_conformidade` passarem pela mesma guarda de
executor e de `QUORUM_INSUFICIENTE` que hoje cobre `concluida` e `devolvida`; e (iii)
`REGRA_CRITERIO_MORTE` de `montar-contexto.js` e o comentario de
`NEXT.em_revisao.add("falhou")` atribuirem `falhou --por-criterio-de-morte` ao
`revisor-integrador` a partir de `em_conformidade`, entao nenhuma clausula do criterio de
morte dispara, porque as quatro portas sondadas passam a ler o ator e os juizes de merito
que hoje ignoram, e nenhuma aresta de `NEXT` e tocada.

**Predicoes (congelado -> copia), uma sonda por clausula, em raiz temporaria sob o
scratchpad, cada celula uma chamada:**

| # | sonda | congelado | copia |
|---|---|---|---|
| S1 | `contexto_pendente -> bloqueada --oportunidade`, sem ator, dry-run | ok | ATOR_OBRIGATORIO |
| S2 | `criada -> cancelada --reason`, sem ator, dry-run | ok | ATOR_OBRIGATORIO |
| S3 | `em_revisao -> cancelada`, sem ator, dry-run | ok | ATOR_OBRIGATORIO |
| S4 | `em_revisao -> falhou --por-criterio-de-morte` pelo ator que abriu `em_revisao`, dry-run | ok | QUORUM_INSUFICIENTE |
| S5 | `em_revisao -> cancelada` pelo ator que abriu `em_revisao`, dry-run | ok | QUORUM_INSUFICIENTE |
| S6 | `em_conformidade -> falhou --por-criterio-de-morte` pelo ator que abriu `em_revisao`, dry-run | ok | QUORUM_INSUFICIENTE |
| S7 | idem pelo ator que fechou `em_revisao -> em_conformidade` | ok | QUORUM_INSUFICIENTE |
| S8 | `em_conformidade -> cancelada` pelo ator que abriu `em_revisao`, dry-run | ok ou INVALID_TRANSITION (a medir se a aresta existe) | QUORUM_INSUFICIENTE ou o mesmo INVALID_TRANSITION |
| S9 | idem pelo ator que fechou `em_revisao` | idem S8 | idem S8 |
| S10 | `em_conformidade -> falhou --por-criterio-de-morte` por integrador distinto do executor e dos dois juizes, transicao real | ok, estado final `falhou` | ok, estado final `falhou` |
| S11 | `em_revisao -> bloqueada --oportunidade` pelo critico que abriu, dry-run (forma de OP-081) | ok | ok |
| S12 | `NEXT` serializado (estado -> lista ordenada de destinos) | — | identico ao congelado |
| S13 | `REGRA_CRITERIO_MORTE` extraida por `extrair-declaracao-js.js` | contem "revisor-critico praticar" | nao atribui `falhou` ao `revisor-critico`; atribui ao `revisor-integrador` a partir de `em_conformidade` |
| S14 | testes OP-081, OP-714 e OP-362 da copia de `operacao.test.js`, com as copias instaladas por hook | — | 3/3 verdes |
| S15 | `npm test` com as tres copias por hook x corrida de controle sem hook, mesmo HEAD, mesma arvore | — | nenhum `fail` que o controle nao tenha |

**Criterio de sucesso.** S1-S11 e S13 nas colunas previstas, S12 identico, S14 3/3 e S15 sem
fail novo. **Criterio de morte** (o da tarefa, transcrito): qualquer saida sem ator ainda
passar; o juiz de merito ainda obter ok em `falhou` ou `cancelada` a partir de `em_revisao`
ou `em_conformidade`; o integrador distinto perder `em_conformidade -> falhou
--por-criterio-de-morte`; `REGRA_CRITERIO_MORTE` ou texto de briefing ou papel tocado ainda
mandar o critico praticar `falhou`; OP-081 ou OP-714 vermelhos; `NEXT` mudar; `npm test` com
fail que o controle nao tem. **Rigor pretendido:** R2 (comportamento das guardas em fixture
isolada, por sonda e por suite). Nao e prova de instalacao: `tarefas.js` esta em
`ARQUIVOS_ANCORADOS` e a instalacao passa pelo quorum de nivel 3.

**Ajuste esperado nos testes, declarado antes:** o teste "proposta sem decisao barra a
revisao, e falha sem rastro barra o encerramento" (`T-700`) faz o mesmo `critico-b` que abriu
`em_revisao` fechar `falhou`; com a copia ele deve receber `QUORUM_INSUFICIENTE`. A copia do
teste conserva `FALHA_SEM_RASTRO` e move o `falhou` para um integrador distinto, por
`em_conformidade`. O teste OP-362 passa a pinar o texto novo. Qualquer outro teste que mude de
estado e resultado, nao ajuste.
