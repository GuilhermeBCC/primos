---
id: OP-062
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-034 proposta do executor (agente-1), confirmada por agente-3
papel_alvo: curador
criado_em: 2026-08-15
medido_em:
  - research/labs/langlands-geometric-bridge/lab.md@41e86341d3a3
  - research/tarefas/T-034/bundle/arquivos/obsidian/labs/langlands_geometric_bridge/gaitsgory_conexao.md@9666b3abe513
  - research/tarefas/T-034/bundle/arquivos/obsidian/labs/langlands_geometric_bridge/impacto_gaitsgory_completo.md@4d79d2dc3308
  - research/tarefas/T-034/outbox/propostas.md@90f688b31545
  - research/tarefas/T-034/outbox/resultado.md@b81906b25804
atualizado_em: 2026-08-31
---

# OP-062 — encerrar LAB-LANGLANDS-GEOMETRIC-BRIDGE sem objeto proprio apos o reescopo de 26/jul

## Oportunidade

Depois de 2026-07-26 o proprio README moveu `W_3(p)` para `sato_tate_vertical_cliques`, e das cinco frentes restantes quatro pertencem a vizinhos nomeados e uma saiu: o lab nao tem quantidade propria e deve encerrar.

## Por que vale

Transcrito da proposta 5 de `research/tarefas/T-034/outbox/propostas.md`. O diretor procurou em `README.md`, `LOG_PESQUISA.md`, `gaitsgory_conexao.md` e `impacto_gaitsgory_completo.md`, congelados no bundle de `T-034`. B (fatoracao de Hecke de curvas CM) e D (termometro espectral de `L(E,s)`) sao de `LAB-CURVAS-ELIPTICAS-SCHOOF`; C e a bacia `K` orfa; E (slopes do ECDLP) e de `LAB-ECDLP-ORBIT-INVESTIGATION`; A saiu. Sobram a Rosetta Stone, que e mapa e nao quantidade, e o gate anti-tautologia, que e processo e que o proprio log declara transferivel a todos os labs. Desfecho pre-registrado pelo criterio de morte de `T-034`: `abandonada`. O executor registra sem resolver que `absorvida` descreve melhor o que foi medido — o objeto migrou para outro lab, nao morreu — e que o indice trata as duas de forma oposta para quem for reabrir.

**Achado do revisor (agente-3, 2026-08-15), e e por isto que esta oportunidade importa alem do encerramento:** `research/labs/langlands-geometric-bridge/lab.md` NAO foi tocado por `T-034` e continua dizendo "Objeto nao declarado no legado — pendente de formulacao pelo diretor", com o comentario de migracao afirmando que nao existe secao de objeto em lugar nenhum do legado. Para este lab isso e duplamente enganoso: o legado **tinha** objeto (`W_3(p)`, com H-001..H-007 e 23 validacoes) e o **moveu** em 26/jul. O registro de que um diretor ja procurou, e o que procurou, vive hoje so em `research/tarefas/T-034/outbox/resultado.md` §4. O proximo diretor que ler apenas o `lab.md` refaz a mesma busca.

## Custo estimado

Encerrar e um ato de curador. Escrever no `## Objeto` do `lab.md` o que foi procurado (com entrada em `lab.log.md`) e um paragrafo. Escolher entre `abandonada` e `absorvida` e decisao, nao custo.

## Critério de morte

Procurar em `README.md`, `LOG_PESQUISA.md`, `gaitsgory_conexao.md` e `impacto_gaitsgory_completo.md` uma quantidade que nao pertenca a `LAB-CURVAS-ELIPTICAS-SCHOOF`, a `LAB-ECDLP-ORBIT-INVESTIGATION`, a `LAB-SATO-TATE-VERTICAL-CLIQUES` nem a bacia `K`. Se existir, o lab tem objeto proprio, nao encerra, e esta oportunidade morre.

## Busca de duplicata

Buscado por `langlands`, `gaitsgory`, `W_3` e `Rosetta` na fila `OP-001..OP-057`. Nenhuma propoe o encerramento.

## Decisão

**Encerrada em 2026-08-31.** resolvida de verdade: escrevi a secao Objeto do lab.md documentando a busca (antes so vivia no resultado.md de T-034) e encerrei LAB-LANGLANDS-GEOMETRIC-BRIDGE por absorvida (nao abandonada) -- objeto migrou para sato-tate-vertical-cliques em 26/jul, resto pertence a labs vizinhos
