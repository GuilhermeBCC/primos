---
id: RES-T-203
tipo_documento: evidencia.resultado_processado
estado_documental: rascunho
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-203
criado_em: 2026-09-25
atualizado_em: 2026-09-25
---

# RES-T-203 — montar-contexto.js: porta para arquivo nascido no repositorio e linha de Arquivos irresolvida derruba o build

Executor: `agente-1`. Bundle `bundle:35942f12-66c7-4627-ba36-a76313c67448`. Estado de execucao:
**passou** (os criterios pre-registrados foram satisfeitos; ver secao 4). Isso nao e
instalacao: a copia corrigida esta so na outbox, e instalar em `research/ferramentas/` e ato de
outro papel.

## 1. Hipotese e criterio (pre-registrados em `tarefa.md`)

- **Hipotese:** se `resolveSources` ganhar uma porta para caminho fora de `research/` e fora das
  raizes legadas, e se linha de `## Arquivos` irresolvida virar erro, entao `build` congela
  `test/run.js`/`AGENTS.md`/`package.json` e deixa de publicar bundle com fonte declarada
  faltando, sem abrir a porta para caminho em migracao.
- **Criterio de morte (tarefa.md):** (a) depois do conserto, `build` com linha para
  `test/run.js` ainda sai 0 sem congelar; (b) `build` congela caminho em migracao sem linha em
  `propriedade.md`; (c) o `build` atual ja recusa a linha de `test/run.js`.
- Rigor pretendido: R2 (reproducao por teste automatizado em raiz sintetica + caso sobre o
  repositorio real; nao ha prova formal).

## 2. A regra que separa "nasceu aqui" de "em migracao sem linha"

`propriedade.md` e ledger da migracao `fontes-legadas/ -> research/`. Medido na copia congelada
do bundle com `node <scratchpad>/agente-1-T-203/prefixos.js <bundle>/arquivos/research`
(usa `parseOwnershipFile` de `propriedade.js`): **635 registros; 635 `destino` sob `research/`;
635 `origem_legada` sob `fontes-legadas/`**. Logo um caminho so pode estar em migracao se estiver
sob uma raiz legada (lado de origem) ou sob `research/` (lado de destino).

Regra implementada em `nascidoNoRepositorio` (copia em `outbox/codigo/montar-contexto.js`):
caminho **nasceu no repositorio** se e somente se (1) nao comeca com `research/`; (2) a primeira
componente nao esta em `RAIZES` de `lib/legado.js` (`legacy`, `obsidian`, `fontes-legadas`);
(3) a primeira componente nao e `.git` nem `node_modules`; (4) nenhuma linha de
`propriedade.md` o nomeia como `destino` ou `origem_legada` (defesa contra o ledger mudar de
forma); (5) o arquivo existe e e arquivo regular. A origem gravada e `repositorio`. A porta e
consultada so depois das quatro portas existentes (dona registrada, norma do arcabouco,
outbox, legado), entao nao muda nada que ja resolvia.

A guarda de `OP-609` continua de pe e fica mais forte: caminho sob `research/` sem linha e sem
`id` igual a entidade continua irresolvido — e agora derruba o build.

## 3. O conserto (diff: +63 / -12 linhas)

`git diff --no-index --numstat bundle/arquivos/research/ferramentas/montar-contexto.js
outbox/codigo/montar-contexto.js` -> `63 12`. Fonte base: `sha256`
`c0b00150502d5113080f4fdd848c130ae8bf08147d6105eb4bd87634da7130a4`, o mesmo do arquivo vivo
em 2026-09-25 (`sha256sum research/ferramentas/montar-contexto.js`, rodado duas vezes na
execucao; nenhuma deriva). Copia corrigida: `sha256`
`d13caca1a112480a2c54fcb30d39c3f91b55955c483f8178c6430edd8e9d9a3a` (LF; `grep -c $'\r'` = 0).

1. **Quarta porta** `nascidoNoRepositorio` (secao 2).
2. **Linha de `## Arquivos` irresolvida e fatal**: `resolveSources` junta as linhas que nao
   resolvem (propriedade nao resolvida, caminho autoritativo ausente, arquivo ausente) e, antes
   da checagem de hash, lanca `CONTEXT_UNRESOLVED` listando `caminho [entidade] motivo` de cada
   uma. O bundle nao e publicado. Linhas que a montagem escreveu a mao em
   `Referencias nao resolvidas` continuam **nao** fatais (teste proprio, secao 4).
3. **Excecao preservada, e declarada:** outbox **mutavel** sem `origem_estado` continua virando
   Exclusao + referencia nao resolvida sem derrubar o build. A primeira versao do conserto
   tornava esse caso fatal e a suite viva reprovou (secao 5, item 3); o contrato e fixado por
   teste que nao e meu mudar.
4. Mensagem da irresolucao passou a nomear as cinco portas, em vez de "fora de legacy/ ou
   obsidian/".

## 4. Medicoes antes/depois

### 4.1 Raiz sintetica (12 casos)

`outbox/codigo/montar-contexto-t203.test.js`, rodando o CLI real
(`node research/ferramentas/montar-contexto.js build ...`) em raizes criadas no scratchpad. Em
`depois`, a pre-carga `outbox/codigo/substituir-modulo.js` compila o fonte da copia no lugar
do vivo, sem mover arquivo.

```
T203_VERSAO=antes  T203_TMP=<scratchpad>/agente-1-T-203/fix node --test outbox/codigo/montar-contexto-t203.test.js
T203_VERSAO=depois T203_TMP=<scratchpad>/agente-1-T-203/fix node --test outbox/codigo/montar-contexto-t203.test.js
```

Saidas integrais em `outbox/tabelas/t203-antes.txt` e `t203-depois.txt`: **12 de 12 passam em
cada versao**, e cada versao afirma o seu comportamento:

| caso | antes (vivo) | depois (copia) |
|---|---|---|
| `test/run.js`, `AGENTS.md`, `package.json`, `lib/legado.js`, `artigos/x/preprint.md` | exit 0, arquivo **ausente** de `bundle/arquivos/`, 1 referencia nao resolvida | exit 0, arquivo **congelado**, origem `repositorio`, 0 nao resolvidas |
| `research/notas/fantasma.md` sem linha e sem id | exit 0, nao congelado | exit 1 `CONTEXT_UNRESOLVED`, stderr nomeia o caminho, sem bundle |
| `artigos/migrando.md` registrado como `destino` de outra entidade | exit 0, nao congelado | exit 1, nao congelado |
| `fontes-legadas/nao-existe.md` | exit 0, nao congelado | exit 1, nao congelado |
| `.git/config`, `node_modules/x/index.js` | exit 0, nao congelado | exit 1, nao congelado |
| `test/ausente.js` (nao existe) | exit 0, nao congelado | exit 1, nao congelado |
| so referencia manual em `Referencias nao resolvidas` | exit 0 | exit 0 |

### 4.2 Repositorio real (casos T-186, T-191, OP-176)

`node <scratchpad>/agente-1-T-203/real.js <repo> <scratchpad>/agente-1-T-203/real <versao> <caso>`:
`--project-root` e o repositorio vivo, `propriedade.md` vivo (635 linhas validadas pelo
`validateOwnership`), mas tarefa, manifesto e bundle ficam no scratchpad — nenhum bundle
congelado de tarefa viva foi remontado. A linha de T-186 e a mesma da prova de contexto dela
(`test.run | test/run.js`, lida em `bundle/arquivos/research/tarefas/T-186/bundle/prova-contexto.md`
linhas 102 e 108). Saida integral em `outbox/tabelas/t203-repositorio-real.txt`:

| caso | antes | depois |
|---|---|---|
| T-186 `test/run.js` | exit 0, `test/run.js:ausente`, unresolved `test.run` | exit 0, `test/run.js:congelado`, sha256 `255aa2396cd1...` |
| T-191 `package.json` | exit 0, ausente | exit 0, congelado, `689dadb9e128...` |
| OP-176 `AGENTS.md` | exit 0, ausente | exit 0, congelado, `30ca75a3b7fd...` |

Sobre T-191: `grep -c package.json` na prova de contexto congelada de T-191 da **0** — a
montagem dela nunca declarou `package.json` em `Arquivos`. O conserto torna a linha possivel;
nao reconstitui o que aquela montagem deixou de pedir (isso continua com `OP-766`/diretor).

### 4.3 Criterio de morte

- (c) **nao disparou:** o vivo sai 0 com a linha de `test/run.js` e nao congela (4.1 e 4.2) —
  o defeito medido e o mesmo que T-186 viu.
- (a) **nao disparou:** depois do conserto a linha congela `test/run.js` (4.1, 4.2).
- (b) **nao disparou** nos casos testados: caminho sob `research/` sem linha, caminho nomeado
  como `destino` no ledger e caminho legado nao declarado sao todos recusados (4.1). Limite:
  isto testa os ramos que conheco, nao todo caminho possivel.

## 5. Regressao

1. `npm test` com o vivo: 378 testes, 370 passam, 0 falham, 8 pulados
   (`outbox/tabelas/npm-test-antes.txt`).
2. `npm test` com a copia, via `NODE_OPTIONS=--require=<outbox>/codigo/substituir-modulo.js`
   `MC_ALVO=<repo>/research/ferramentas/montar-contexto.js MC_SUBSTITUTO=<outbox>/codigo/montar-contexto.js`:
   378 / 370 / 0 / 8 (`outbox/tabelas/npm-test-depois.txt`).
3. A primeira rodada de `depois`, antes da excecao da secao 3 item 3, deu **1 falha**:
   `operacao.test.js:2768`, *"OP-336 OP-445 OP-448 OP-458: outbox mutavel exige estado
   declarado..."*, com `CONTEXT_UNRESOLVED` lancado de `montar-contexto.js:425` — a pilha e
   tambem a prova de que a pre-carga substituiu o fonte vivo dentro da suite.
4. `npm run research:preflight`: `[RESEARCH] PASSOU: 6708 documentos, 6708 IDs` na rodada final (6701 numa rodada anterior da mesma sessao; o acervo cresce por outros atores), com o vivo e
   com a pre-carga.

## 6. O que nao medi, e o limite do que afirmo

- Nao li `operacao.test.js` (fora do bundle pelo teto); sei so o nome e a mensagem do caso que
  falhou. Nao sei se ha outro teste que dependa da mensagem antiga "fora de legacy/ ou
  obsidian/" em caminho nao exercitado — a suite inteira passou, entao nenhum dos 370 depende.
- Nao medi `planContext`: ele tem caminho proprio de irresolucao e nao foi tocado. Um `plan`
  pode continuar produzindo manifesto que o novo `build` recusa; isso e o comportamento
  desejado (falha na hora de congelar), mas nao foi testado.
- Nao conferi se algum consumidor le `origin` da prova de contexto esperando so
  `research|obsidian`. O valor novo `repositorio` passou pelo `validar.js` (preflight) e pela
  suite; fora disso, nao sei.
- Instalar a copia e ato de quem integra. Tarefas vivas com bundle ja congelado nao mudam.
- `.git`/`node_modules` recusados por lista; `.rag/**` e `artigos/**` passam pela regra geral
  (testado `artigos/x/preprint.md`; `.rag/` nao testado).

## 7. Anomalia

Nenhuma no objeto. Registro de conduta: a rodada foi interrompida por limite de API; as duas
leases (claim e rodada) expiraram. A claim foi readquirida por `lease.js acquire --owner agente-1`
com a tarefa ainda `executando` e dono `agente-1`; nenhum outro ator tocou a pasta (eventos
000001–000007 inalterados).

## 8. Transferencia

**Sim**, com baixo custo e risco de falsa analogia pequeno. Estrutura abstrata: *um ledger que
cobre so uma relacao (origem -> destino) define por complemento o que ele nao pode governar;
recusar o complemento como "sem registro" confunde fora-do-escopo com irregular*. Candidatos:
`validar.js`/`propriedade.js` na conferencia de Wikilinks para a raiz (OP-176 menciona o mesmo
vao em outros consumidores) e `planContext` (secao 6). Custo: uma leitura de cada consumidor e um
teste por porta. Transferencia gera hipotese, nao prova.

## 9. Nota de reentrega da interface

A primeira tentativa de `resultado_entregue` foi recusada por `CODIGO_SEM_INTERFACE`
(`montar-contexto-t203.test.js` sem `require.main === module`). Os dois arquivos auxiliares
passaram a exportar interface (`registrarTestes`, `instalar`) com o main protegido, e todas as
medicoes das secoes 4 e 5 foram **rodadas de novo** depois da mudanca, com os mesmos
resultados (12/12, 12/12, seis linhas reais, `npm test` 378/370/0/8). `sha256` finais:
`montar-contexto-t203.test.js` `be12318a939e677de59ab00336fffcdd2fee0ab8e3f58da7bb4c77d3cac09398`,
`substituir-modulo.js` `b047dbceb347bcf1ce76a50ad0d99e1e89efea5c2cbd19927e67e1d9ca787198`,
`montar-contexto.js` inalterado (`d13caca1...`).
