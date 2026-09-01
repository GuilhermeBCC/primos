---
id: RES-T-146
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-146
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# RES-T-146 — o degrau das bloqueadas de `despertar.js` passa a servir primeiro a tarefa cuja oportunidade ja fechou, e a dizer qual e a causa

Ator: `sub-auditoria-executor` (montou o bundle na etapa 0 e executou a etapa 1, como o papel manda desde 2026-08-25).

## 0. Aceite do bundle (papel, secao 1)

| condicao de recusa | conferido |
|---|---|
| digest do bundle nao confere | `bundle:ad1da1e3-2216-4ade-8379-e9de480ee2d7`, 43 fontes, `841.301 B` (`totalBytes`), limite `1.000.000 B`, 26 exclusoes com motivo, 0 referencias nao resolvidas. A transicao para `contexto_pronto` (evento 000004) rodou `validateBundleReady`: `tarefa_sha256`, `tarefa_contrato_sha256` e `contexto_sha256` conferidos pela ferramenta, nao por mim |
| mais de um objetivo | **um**: o degrau das bloqueadas ordena por causa caida primeiro e nomeia oportunidade e estado na ordem |
| falta criterio de morte | presente em `tarefa.md` (ramos a-e), reproduzido na secao 3 |
| input inacessivel | os dois alvos de edicao (`despertar.js` `05af3c18...`, `operacao.test.js` `77c2b010...`) e as tres leituras (`tarefas.js`, `metadata.js`, `DESPERTAR.md`, `FLUXO.md`, `OP-564`) estao em `bundle/arquivos/` |
| `outbox` nao declara o que pode ser escrito | `bundle/outbox/MANIFESTO.md`: `resultado.md` obrigatoria; `propostas.md`, `codigo/*`, `tabelas/*` opcionais |
| conflito bloqueante aberto | nenhum parecer contra T-146; OP-564 esta `em_tarefa` |

A sentinela `SENTINELA-T-146-INSTRUCOES-COMPLETAS` aparece em `bundle/instrucoes.md` (`10.041 B` de instrucoes): a secao nao foi truncada.

## 1. Pre-registro

- **Hipotese:** se o degrau das bloqueadas ordenar por "OP do ultimo bloqueio em `encerrada`/`recusada` primeiro, depois menor `atualizado_em`, depois menor id" e carregar `oportunidade` + `estado_da_oportunidade` na ordem, entao o diretor recebe primeiro a tarefa cujo bloqueio ja caiu e sabe disso sem reler a OP, porque a informacao que faltava (o estado da OP) ja existe no disco e `tarefas.js` ja sabe le-la (`oportunidadeDoUltimoBloqueio`).
- **Predicao:** com tres bloqueadas de fixture (OP `aberta` mais antiga, OP `encerrada`, OP `recusada` mais nova), o despertar serve a de OP `encerrada`; sobre a copia da fila real (21 bloqueadas), serve `T-077` (OP-383 encerrada, `atualizado_em` mais antigo entre as 14 de OP fechada), e nao `T-066` (a primeira por ordem de diretorio, que o codigo anterior servia). Predicao registrada em `bundle/instrucoes.md` (linha de base) ANTES de editar.
- **Criterio de sucesso:** os cinco ramos do criterio de morte nao disparam e a suite inteira mais `validar.js` nao regridem.
- **Criterio de morte:** ramos a-e de `tarefa.md`.
- **Rigor:** R1 — mudanca de ferramenta com teste de regressao deterministico; nao ha grandeza estatistica.

## 2. O que mudou, arquivo por arquivo

Commit do codigo: `827567cf` ("T-146: degrau das bloqueadas serve OP fechada primeiro e nomeia a causa (OP-564)"), `git diff --stat 1e48e8a6 827567cf`: `despertar.js | 59 +/-`, `operacao.test.js | 80 +`, `134 insertions(+), 5 deletions(-)`. Digest LF dos arquivos editados (`sha256` sobre bytes com `CRLF -> LF`, arquivos ja em LF): `despertar.js` `02cd07819e0fdbdc87009df90bddba002c666e42665afa9ee0aa0e56ae0fa827` (`77.668 B`), `operacao.test.js` `9f4b0b7931560abdba260701f09d5a4e21c36025a3cc6dd8b487baeb1b1a5db7` (`326.669 B`).

### 2.1 `research/ferramentas/despertar.js`

| antes (fonte congelado `05af3c18...`) | depois |
|---|---|
| import de `./tarefas` sem `oportunidadeDoUltimoBloqueio` | importa `oportunidadeDoUltimoBloqueio` |
| — | `ESTADOS_DE_BLOQUEIO_CAIDO = {encerrada, recusada}`; `causaDoBloqueio(root, id)` le a OP do ultimo bloqueio via `oportunidadeDoUltimoBloqueio(path.resolve(PROJECT_ROOT, root), eventos)` — a MESMA convencao de raiz de `congelamentoPesquisaAtivo` — e devolve `{ oportunidade, estado, caiu }` (`estado: null` quando a pasta ou o arquivo da OP nao existe) |
| — | `compararBloqueadas`: caida primeiro; depois menor `atualizado_em` (`Date.parse`, invalido vai para o fim); depois menor id |
| — | `porqueDaBloqueada(causa)`: quatro textos — caida ("OP-NNN esta encerrada: o bloqueio caiu. Reabrir com `tarefas.js transition --status contexto_pendente`... ou cancelar/decompor se a premissa mudou"), `aberta` ("segue aberta: decompor ou reescopar; sair para contexto_pendente exige --superar-bloqueio true com --ator e --reason"), `aceita`/`em_tarefa` (a causa nao caiu; o portao de OP-418 so barra `aberta`, entao a saida nao exige `--superar-bloqueio`, mas reabrir reencontra o obstaculo) e OP nao localizada (trate como vigente) |
| degrau: `filter` (ator do bloqueio -> `recusadas`; OP-378 -> `recusadas`) e depois `bloqueadas[0]` | o MESMO `filter`, byte a byte, seguido de `.map(causaDoBloqueio).sort(compararBloqueadas)`; serve `bloqueadas[0]` da lista ordenada |
| ordem: `titulo` "decompor ou reescopar T-NNN, bloqueada"; `porque` generico | ordem ganha `oportunidade`, `estado_da_oportunidade`, `bloqueio_caiu`; `titulo` "reabrir, cancelar ou decompor T-NNN, bloqueada por OP-NNN ja encerrada" ou "decompor ou reescopar T-NNN, bloqueada por OP-NNN (aberta)"; `porque` de `porqueDaBloqueada` |

Os dois filtros (4 do escopo) nao foram reescritos: o trecho `filter` e identico ao anterior; a ordenacao age sobre o que sobra dele. Nada fora deste degrau foi tocado — a posicao do degrau na escada e os degraus vizinhos ficaram como estavam.

Um detalhe do `porque` diverge de proposito da redacao sugerida no escopo ("OP-NNN segue aberta/aceita/em_tarefa: ... sair exige `--superar-bloqueio true`"): lido `tarefas.js:1047-1073` (congelado), `bloqueiosAbertos` so conta OP com `estado === "aberta"`, entao em `aceita`/`em_tarefa` a saida para `contexto_pendente` NAO exige `--superar-bloqueio`. O texto servido diz isso em vez de prometer ao diretor um portao que nao existe; o caso `aberta` diz exatamente o que o escopo pede.

### 2.2 `research/testes/operacao.test.js`

Dois testes novos, inseridos entre o teste "OP-418" e o teste "OP-378", com dois auxiliares (`bloquearParaTeste`, `escreverOportunidade`) e raiz temporaria (`temporaryRoot`) com `research/tarefas` e `research/oportunidades` irmas — o padrao de OP-418:

1. `OP-564: o degrau das bloqueadas serve primeiro a tarefa cuja oportunidade ja fechou e nomeia a causa` — `T-560` (OP-5641 `aberta`, bloqueada `10:00`, a mais antiga), `T-569` (OP-5642 `encerrada`, `11:00`), `T-565` (OP-5643 `recusada`, `12:00`). `at` explicito nos bloqueios, para que "parada ha mais tempo" seja `atualizado_em` e nao ordem de diretorio (T-569 e bloqueada antes de T-565 e tem id posterior). Asserta: servida `T-569`, `papel: diretor`, `oportunidade: OP-5642`, `estado_da_oportunidade: encerrada`, `bloqueio_caiu: true`, `porque` com "OP-5642 esta encerrada" e "contexto_pendente", `titulo` com "bloqueada por OP-5642 ja encerrada". Depois, com o ator que bloqueou T-569 (`montador-564z`): servida `T-565` (mesmo grupo caido), `T-569` em `recusadas` com "produziu o bloqueio vigente". Depois de reabrir T-569 (`contexto_pendente`, sem `--superar-bloqueio`, porque OP-5642 esta encerrada), cancelar T-565 e bloquear T-569 de novo por OP-5641 as `13:00`: servida `T-560` (OP aberta, mais antiga), `estado_da_oportunidade: aberta`, `bloqueio_caiu: false`, `porque` com "OP-5641 segue aberta" e "--superar-bloqueio true", `titulo` "decompor ou reescopar T-560, bloqueada por OP-5641 (aberta)".
2. `OP-564: bloqueada por OP-378 continua fora do degrau, mesmo com a ordenacao nova` — OP-378 `aberta` na fixture, `T-378` bloqueada por ela; asserta que a ordem, se houver, nao e `T-378` e que `recusadas` a nomeia com "congelada por OP-378".

## 3. Criterio de morte, ramo a ramo

| ramo | o que faria a tarefa falhar | medido por | resultado |
|---|---|---|---|
| (a) | com uma bloqueada por OP `aberta` e outra por OP `encerrada`, servir a de OP aberta primeiro | teste 1, primeira asercao (`T-560` aberta e mais antiga; `T-569` encerrada e mais nova) | **nao disparou**: servida `T-569` |
| (b) | a ordem nao carregar id e estado da OP | teste 1: `ordem.oportunidade === "OP-5642"`, `ordem.estado_da_oportunidade === "encerrada"`; copia da fila real (secao 5): `OP-383` / `encerrada` | **nao disparou** |
| (c) | bloqueada por OP-378 passar a ser servida | teste 2 | **nao disparou**: `T-378` fora da ordem e em `recusadas` |
| (d) | `npm test` ou `validar.js` regredirem | secao 4 | **nao disparou**: `267 pass / 0 fail / 2 skipped` (os 2 ja eram `skipped` antes: sao os testes de `legacy/index.html` e `scripts/validate_registry.js`, marcados no proprio arquivo como "sai com a pasta"); `validar.js` PASSOU |
| (e) | o filtro de ator deixar de valer | teste 1, segunda rodada: `montador-564z` nao recebe `T-569`; `recusadas` a nomeia | **nao disparou** |

Comando dos testes novos, isolados: `node --test --test-name-pattern="OP-564" research/testes/operacao.test.js` -> `ℹ pass 2`, `ℹ fail 0` (540 ms e 587 ms).

## 4. Suite inteira e validador (comandos ao lado)

`npm test` (= `node test/run.js`), 2026-09-01, arvore no commit `827567cf`:

```
ℹ tests 269
ℹ suites 0
ℹ pass 267
ℹ fail 0
ℹ cancelled 0
ℹ skipped 2
ℹ todo 0
ℹ duration_ms 77035.1583
```

`node research/ferramentas/validar.js`, mesma arvore:

```
[RESEARCH] PASSOU: 4747 documentos, 4747 IDs
```

Tempo de parede (`77,0 s`) e informativo, nao criterio (papel, secao 0.4): a maquina roda tres agendas concorrentes e nao medi `%CPU` nem nucleos efetivos.

## 5. Copia da fila real: a ordem que o diretor passaria a receber

A fila real NAO foi despertada nem transicionada (`despertar` grava `tentativas.jsonl` na pasta servida). Script de 30 linhas no scratchpad (nao congelado; regeneravel a partir da descricao) copiou, de cada `T-NNN` em `research/tarefas`, so `tarefa.md`, `eventos/` e `tentativas.jsonl`, e os `.md` de `research/oportunidades`, para uma raiz descartavel, e chamou `selecionar(root, "sub-auditoria-executor")` — ator que nao produziu nenhum dos 21 bloqueios:

| rodada | conteudo da copia | ordem servida |
|---|---|---|
| 1 | as 146 tarefas (21 `bloqueada`) | `T-131`, `revisor-integrador`, `em_conformidade` — o degrau das bloqueadas nao foi alcancado; onze degraus vem antes, como a OP-564 mede |
| 2 | so as 21 `bloqueada` | `T-077`, `diretor`, `oportunidade: OP-383`, `estado_da_oportunidade: encerrada`, `bloqueio_caiu: true`, titulo "reabrir, cancelar ou decompor T-077, bloqueada por OP-383 ja encerrada"; 0 recusadas por ator ou OP-378 |

`T-077` e a predicao da secao 1: `atualizado_em 2026-08-25T05:11:31Z`, o mais antigo entre os 14 bloqueios por OP `encerrada`. O codigo anterior servia `T-066` (primeira por ordem de diretorio; OP-405 tambem encerrada — a diferenca aqui e so a antiguidade). Linha de base completa das 21 (OP, estado, ator, `atualizado_em`) em `bundle/instrucoes.md`; leitura: 14 esperam OP `encerrada`, 7 esperam OP `aceita`, 0 esperam OP `aberta`, 0 tem OP-378 como ultimo bloqueio.

## 6. O que NAO foi medido, e o limite do que afirmo

- **Nao afirmo que as 14 tarefas saem de `bloqueada`.** O conserto muda a ORDEM e o TEXTO servidos ao diretor; nao move tarefa nenhuma. Na fila inteira o degrau nao foi alcancado (rodada 1). Se a ordenacao basta ou se a posicao do degrau (norma, `FLUXO.md`, fora de escopo por declaracao) precisa mudar e pergunta da OP e do planejador — proposta de medicao em `outbox/propostas.md`.
- **`atualizado_em` nao e "quando foi bloqueada".** E o `at` do ultimo evento; para tarefa em `bloqueada` costuma coincidir com o bloqueio, mas um evento posterior sem mudanca de estado (nao existe hoje na maquina, mas o campo nao promete) moveria a tarefa para o fim do grupo. O escopo pediu exatamente `atualizado_em` ou id; usei os dois, nessa ordem.
- **Estado `recusada` na fila real: 0 casos hoje.** So o teste 1 (`T-565`) exercita esse ramo do conjunto `ESTADOS_DE_BLOQUEIO_CAIDO`.
- **OP ausente do disco: nao ha caso real.** O ramo "nao localizada" de `porqueDaBloqueada` e coberto so por leitura do codigo (`estado: null` de `oportunidadeDoUltimoBloqueio`), nao por teste; o comportamento e "trate como vigente", o conservador.
- **Ordem servida a `--reservar`:** a ordem de bloqueada tem `proximo_estado: null` e nao transiciona; nao medi o caminho `despertar --reservar` sobre ela porque o degrau nao mudou nesse ponto.
- A suite inteira rodou sobre a arvore de trabalho no instante do commit `827567cf`; `research/ferramentas/planejar.js` tinha modificacao nao commitada de outro agente (Z-033) durante a montagem e ja nao a tinha na hora da suite.

## 7. Anomalias

Nenhuma no objeto. Duas observacoes de vizinhanca, nao investigadas: (i) `tarefas.js` resolve `research/oportunidades` relativo ao cwd e `despertar.js` relativo a `PROJECT_ROOT` — coincidem no uso real, e o conserto passou a raiz ja absoluta para nao herdar a divergencia; registrada como proposta de oportunidade em `outbox/propostas.md`; (ii) a OP-564 atribuiu quatro tarefas a OPs erradas e omitiu duas, o que o planejador ja corrigiu (13 -> 14) e a linha de base desta montagem reconfirmou com a mesma definicao (`oportunidadeDoUltimoBloqueio`); sem proposta, porque ja esta corrigido na OP.

## 8. Classificacao

**Estado de execucao: `passou`** — a execucao satisfez o criterio pre-registrado (cinco ramos sem disparo, suite e validador sem regressao). Nao e afirmacao de que o gargalo de `bloqueada` cai. **Rigor: R1.**

## 9. Transferencia

A estrutura abstrata deste resultado se aplica a outra frente? **Sim**, com custo baixo e risco de falsa analogia baixo. Estrutura: "um degrau da escada serve `[0]` de uma lista filtrada sem olhar se a condicao que pos o item ali ainda vale". Candidatas: o degrau de `falhasNaoAbsorvidas` (`f = naoAbsorvidas[0]`, logo abaixo do degrau consertado no fonte congelado — `[0]` de `listTasks`, que ordena por nome de diretorio) e qualquer outro degrau de `selecionar` que sirva `[0]` de uma lista de `listTasks` sem ordenar (nao inventariei os demais: fora do escopo). Custo de testar: ler os dois blocos em `selecionar` (minutos) e, se `[0]` for por diretorio, um teste de regressao do mesmo tamanho deste. Risco: nesses degraus talvez nao exista uma "causa que cai" analoga ao estado da OP — ai a transferencia vale so para a antiguidade, nao para o primeiro criterio. Transferencia gera hipotese, nao prova.
