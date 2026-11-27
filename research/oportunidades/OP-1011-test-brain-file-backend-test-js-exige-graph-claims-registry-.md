---
id: OP-1011
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: T-301; integrador-t301
papel_alvo: planejador
criado_em: 2026-11-26
atualizado_em: 2026-11-26
---

# OP-1011 — test/brain-file-backend.test.js exige graph.claims == REGISTRY.claims e reprova no primeiro claim nativo (C-113 desfeito por isso)

## Oportunidade

**Hipótese falseável:** o teste `grafo e projetado do REGISTRY sem banco ou arquivo estatico` de `test/brain-file-backend.test.js` compara `body.claims.length` com o número de claims do `REGISTRY` legado e por isso reprova no primeiro claim nativo; conserto: o teste (ou a projeção) separar `so_research` de legado. Medido em 2026-11-26 por `integrador-t301`: com `C-113` em `research/evidencias/brain/`, `npm run research:project` deu `81 claims` e `npm test` deu `ℹ fail 1` de 530 (`actual: 81`, `expected: 80`); sem `C-113`, `80 claims`, `pass 522`, `fail 0`, e o preflight passou. `claim-nativo.md` §3 já previa a entrada em `graph.json` como `so_research`.

## Por que vale

Sem o conserto, nenhum claim nativo pode existir sem deixar o gate vermelho; o rito de `claim-nativo.md` §6 passo 9 manda desfazer. `C-113` (forma fechada de P-007, candidato aceito de `T-301`, rigor R3) foi criado e desfeito por isso; o dossiê está preservado fora do repositório e é recriável pelo rito, reconferindo as condições.

## Custo estimado

Baixo: um teste e, talvez, um campo de origem na projeção. É mudança de teste do fluxo, que passa por tarefa, parecer de mérito e conformidade.

## Critério de morte

Morre se o teste já aceitar `so_research` (reproduzir com `C-113` recriado e `npm test` verde), ou se a projeção deixar de incluir nativo em `graph.json`.

## Busca de duplicata

`git grep -n -E "so_research" -- test research/ferramentas` (git, GNU grep 3.0): acerta só `research/ferramentas/projetar.js`, nenhum arquivo de `test/`. `git grep -l -E "brain-file-backend" -- research/oportunidades`: `OP-317` e `OP-414`, de outro assunto (caminho da raiz legada). Não rodei varredura exaustiva nem controle positivo de ausência: não afirmo que nenhuma OP cubra este teste.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
