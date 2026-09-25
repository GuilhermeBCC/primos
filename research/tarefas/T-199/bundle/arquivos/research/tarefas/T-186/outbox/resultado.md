---
id: research.tarefas.T-186.outbox.resultado
tipo_documento: evidencia.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-09-23
---

# Resultado — T-186

Executor: `agente-2` (etapa 0 e etapa 1). Bundle `bundle:bee78fce-4235-4e9d-bfc5-de91ba75d6c9`.
Estado de execucao: **passou** — os dois ramos do criterio de morte foram medidos e nenhum
disparou. Isso nao instala nada: a instalacao e proposta (`propostas.md`), e quem julga o merito
e o `revisor-critico`.

## Hipotese

**Hipotese:** se `validateOwnership` trocar a checagem de paridade (`propriedade.js`:134 congelado)
por uma exigencia de presenca das duas colunas em toda fase, entao nenhuma linha real do ledger
reprova e toda linha sem as colunas passa a reprovar, **porque** hoje todas as linhas reais
declaram as duas (a proposta de `T-136` o afirma; aqui se remede) e o resto da funcao nao depende
da ausencia delas.

**Predicao:** (1) contagem refeita: 0 linhas sem alguma das colunas; (2) ledger real: 0 issues com
o corrigido, igual ao congelado; (3) fixtures "sem as duas" em `preparada`/`validada`/`migrada`:
ACEITA no congelado, RECUSA no corrigido; (4) suite: nenhum teste muda de estado.

**Criterio de sucesso:** as quatro predicoes medidas. **Criterio de morte:** o da tarefa
(copiado em Instrucoes secao 5). **Rigor pretendido:** R3 — codigo deterministico, controle e
tratamento na mesma copia, sem estatistica porque nao ha medicao ruidosa.

## Instrumento e ground truth

O "programa se verifica" aqui e o controle: cada medicao roda o `propriedade.js` **congelado** e o
**corrigido** sobre a mesma entrada, e o congelado tem de reproduzir o que `RES-T-136` ja publicou.

- Copia isolada: `git archive HEAD | tar -x` em `<scratchpad>/agente-2-T-186/repo`, HEAD
  `5bae0982788cd5f33d4591e7dee95e5fa9436ce4` (`git rev-parse HEAD` no instante da copia). Os
  `sha256` de `propriedade.js` (`e57af4eb…`), `propriedade.md` (`00803c02…`), `nucleo.test.js`
  (`d23d6814…`), `operacao.test.js` (`97729fb9…`) e `migrar.js` (`aef3a063…`) da copia
  (`sha256sum`) batem com os de `bundle/prova-contexto.md` linhas 37–42. Nenhum teste rodou no
  diretorio real.
- O congelado reproduz `RES-T-136` §2.2 nos casos que ela publicou: "sem as duas" ACEITA em
  `legado`, `preparada`, `validada` e `migrada` (G, H, I, A de la), so uma coluna RECUSA (B, C)
  — `outbox/tabelas/fixtures.json`, coluna `congelado`.

Scripts (todos em `outbox/codigo/`, sha256 LF):

| script | sha256 | o que mede |
|---|---|---|
| `propriedade-corrigido.js` | `9459d71ed9632a566a36eb736f616c29c229667592b70301daf1cfecff787989` | o objeto |
| `medir-t186.js` | `a9f885b99aa21e175461b77d81c8b402373a810bd17686884fd49f1aa45b8b81` | criterios 1, 2, 3 |
| `sonda-fixtures-nucleo.js` | `59c2c749d3a10c50736e334f4c71181df6db0c681c864b92d9663a5e68e72ea8` | criterio 4 (refutar o "nada quebrou") |
| `gerar-nucleo-corrigido.js` | `64a1e5eb52de50c4b383ffa32b625d1b510a8f2cea57492d58e1bf9f4e0df5d5` | gera o `nucleo.test.js` corrigido (fixtures + teste novo); saida sem `--instalar`: sha256 `584175069fec173a28bec67f049f61f34c58430a1c4e3d1166b5c2abf6b69a47`, a mesma usada nas corridas |

(sha256 por `tr -d '\r' < f | sha256sum`.)

Nota de reentrega na mesma execucao: o portao `CODIGO_SEM_INTERFACE` recusou duas tentativas de
entrega. `sonda-fixtures-nucleo.js` passou a exportar `tstProva`/`c999` com a execucao sob
`require.main`, e regenerou saida identica a `sonda-nucleo-corrigido.json` (`diff`). Um arquivo de
teste nao cabe no portao (chama `test()` no topo), entao a copia `nucleo-corrigido.test.js` saiu da
outbox e deu lugar a `gerar-nucleo-corrigido.js`, que aplica as mesmas trocas ao `nucleo.test.js`
congelado. A saida do gerador e **byte a byte** a versao usada nas corridas (`diff` contra ela, sem
as linhas de export acrescentadas entre as tentativas: sem diferenca; sha256
`584175069fec…`). Com essa versao, `node --test` do nucleo e do gate corrigido deu 24 tests, 23
pass, 1 fail (`OP-755`). Onde o texto abaixo diz `nucleo-corrigido.test.js`, leia "a saida de
`gerar-nucleo-corrigido.js`". Pelo mesmo portao, `propriedade-corrigido.js` ganhou no fim um bloco
`if (require.main === module)` (CLI `<propriedade.md> <raiz>` que imprime ok/issues), que nao muda a
interface importada; quem instala pode manter ou retirar. Com esses bytes finais (`9459d71e…`),
`medir-t186.js fixtures` saiu identico ao `fixtures.json` anterior, `ledger` deu 0/0 issues e
0 novas, e a suite completa repetiu o tratamento 2 (370 tests, 359 pass, 3 fail, 8 skipped; um
unico estado novo, o teste `T-186`) — secao "final" de `outbox/tabelas/suite.txt`. A execucao
tambem foi interrompida por limite de uso da API: a claim lease expirou e foi readquirida por
`lease.js acquire` depois de o `despertar` servir a mesma ordem como execucao abandonada.

## O que mudou no codigo

`git diff --no-index bundle/arquivos/research/ferramentas/propriedade.js outbox/codigo/propriedade-corrigido.js`:
fora do cabecalho e do bloco `require.main` final (nota acima), **um bloco**. A paridade

```js
if (Boolean(record.origem_legada) !== Boolean(record.hash_legado)) { issues.push(`... devem ser declarados juntos`); }
```

vira presenca obrigatoria em toda fase:

```js
const faltando = ["origem_legada", "hash_legado"].filter((campo) => !record[campo]);
if (faltando.length) {
  issues.push(`${prefix}: ${faltando.join(" e ")} ausente(s); origem_legada e hash_legado sao obrigatorios em toda fase (fase ${record.fase})`);
}
```

A nova regra contem a antiga (so uma coluna continua reprovando), entao a paridade saiu em vez de
ficar redundante. A conferencia de existencia e hash (linha 137 congelada) nao mudou, nem o
tratamento de `legado` como aviso de deriva. O cabecalho da copia tem `id` proprio
(`research.tarefas.T-186.codigo.propriedade-corrigido`) e tres linhas que dizem o que reverter ao
instalar — para nao existirem dois arquivos com o mesmo `id` no repositorio enquanto a copia
estiver so na outbox.

## Criterios

### 1. Contagem refeita

`node outbox/codigo/medir-t186.js contar` → `outbox/tabelas/contar.json`, sobre o `propriedade.md`
congelado (`ledger_sha256` `00803c02…`):

| medida | valor |
|---|--:|
| linhas de dados | 635 |
| com `origem_legada` e `hash_legado` | 635 |
| com so uma | 0 |
| sem nenhuma das duas | 0 |
| fase `preparada` (todas com as duas) | 261 |
| fase `validada` (todas com as duas) | 374 |
| fase `legado` | 0 (fase ausente do `por_fase`) |
| fase `migrada` | 0 (fase ausente do `por_fase`) |

Bate com `RES-T-136` §1 linha a linha, inclusive 547 origens distintas e 537 hashes distintos.
Nao ha diferenca a explicar pela `propriedade.log.md`.

### 2. Ramo 1 do criterio de morte — as linhas reais

`node outbox/codigo/medir-t186.js ledger <copia>` → `outbox/tabelas/ledger-real.json`:

| gate | linhas | issues | warnings |
|---|--:|--:|--:|
| congelado | 635 | 0 | 0 |
| corrigido | 635 | 0 | 0 |

`issues_novas_no_corrigido`: 0. **O ramo 1 nao disparou.** O resultado nao depende so da contagem:
o corrigido tambem refaz a conferencia de existencia e `sha256` das 635 origens contra
`fontes-legadas/` da copia, e as 635 passam.

### 3. Ramo 2 do criterio de morte — o teste exercita o portao

`node outbox/codigo/medir-t186.js fixtures` → `outbox/tabelas/fixtures.json`. Uma linha por caso,
numa raiz temporaria com destino e origem reais:

| fase | colunas | congelado | corrigido |
|---|---|---|---|
| legado | as duas (controle positivo) | ACEITA | ACEITA |
| legado | sem as duas | ACEITA | **RECUSA** |
| legado | so `origem_legada` | RECUSA | RECUSA |
| legado | so `hash_legado` | RECUSA | RECUSA |
| preparada | as duas (controle positivo) | ACEITA | ACEITA |
| preparada | sem as duas | ACEITA | **RECUSA** |
| preparada | so `origem_legada` | RECUSA | RECUSA |
| preparada | so `hash_legado` | RECUSA | RECUSA |
| validada | as duas (controle positivo) | ACEITA | ACEITA |
| validada | sem as duas | ACEITA | **RECUSA** |
| validada | so `origem_legada` | RECUSA | RECUSA |
| validada | so `hash_legado` | RECUSA | RECUSA |
| migrada | as duas (controle positivo) | ACEITA | ACEITA |
| migrada | sem as duas | ACEITA | **RECUSA** |
| migrada | so `origem_legada` | RECUSA | RECUSA |
| migrada | so `hash_legado` | RECUSA | RECUSA |

`ramo2`: 3 casos-alvo, 3 aceitos pelo congelado, 3 recusados pelo corrigido,
`teste_exercita_o_portao: true`. Controles positivos aceitos nos dois gates. **O ramo 2 nao
disparou.** A unica mudanca de veredito e "sem as duas", nas quatro fases — exatamente o buraco
de `RES-T-136` §2.2, e nada alem dele.

O mesmo teste existe como teste da suite, em `nucleo-corrigido.test.js` (`T-186: origem_legada e
hash_legado sao obrigatorios em toda fase`), e reprova com o congelado:
`Missing expected exception: legado com origem='' hash='' tinha de reprovar` (`outbox/tabelas/suite.txt`,
secao do nucleo isolado, corrida (a)).

### 4. Suite

`node test/run.js` na copia, tres corridas (`outbox/tabelas/suite.txt`, extraido da saida integral):

| corrida | `propriedade.js` | `nucleo.test.js` | tests | pass | fail | skipped |
|---|---|---|--:|--:|--:|--:|
| controle | congelado | congelado | 369 | 358 | 3 | 8 |
| tratamento | corrigido | congelado | 369 | 358 | 3 | 8 |
| tratamento 2 | corrigido | corrigido | 370 | 359 | 3 | 8 |

Estado por teste (linhas `✔/✖/﹣` sem o tempo, ordenadas, comparadas por `diff`): controle e
tratamento **identicos**; controle e tratamento 2 diferem em **uma** linha, o teste novo
`✔ T-186: ...`. As 3 reprovacoes sao as mesmas nas tres corridas (`T-174 E3.7`, `T-174 E3.8`,
`OP-755`) e nao dependem desta mudanca — ver Anomalias.

**Tentando refutar o "nada quebrou".** As fixtures de `nucleo.test.js`:258 (`TST-PROVA`) e :316
(`C-999`) usam as duas colunas vazias e **nao** reprovaram com o corrigido. Isso nao significa que
elas nao precisem de ajuste. `sonda-fixtures-nucleo.js` reproduz o manifesto das duas e roda o
`validateResearch` da copia (`outbox/tabelas/sonda-nucleo-congelado.json` e `-corrigido.json`):

| fixture | fase | issues de propriedade, congelado | issues de propriedade, corrigido |
|---|---|--:|--:|
| `TST-PROVA` (:258) | preparada | 0 | 1 |
| `TST-PROVA` (:258) | validada | 0 | 1 |
| `TST-PROVA` (:258) | migrada | 0 | 1 |
| `C-999` (:316) | validada | 0 | 1 |
| `C-999` (:316) | migrada | 0 | 1 |

A issue nova e sempre `propriedade.md:12: origem_legada e hash_legado ausente(s); ... (fase X)`.
Os dois testes continuam passando porque **filtram** as issues por texto: o de :258 olha so as que
contem `TST-prova` (o caminho do destino), o de :316 so as que contem `parecer bloqueante aberto`.
Com o gate corrigido, portanto, os dois passam a exercitar a regra deles sobre um ledger que o
proprio portao reprova — o teste continua verde por um motivo que nao e o que ele descreve. Por
isso `nucleo-corrigido.test.js` da a cada uma dessas fixtures uma origem legada real
(`fontes-legadas/fixture-origem.md` na raiz temporaria, com o `sha256` declarado), por um helper
`origemLegadaDeFixture(root)`. Limite da sonda: para `C-999` ela nao reproduz o parecer nem o
dossie da fixture, entao a coluna "filtro do teste" que ela tambem imprime nao e comparavel ao
teste original; ela so mede as issues de propriedade.

Os outros casos da suite que tocam o gate passaram sem ajuste, pela suite: a fixture de montagem
de `operacao.test.js` (~258) ja declara as duas colunas nas duas linhas, e o caso `OP-417` (~4481)
passa um registro com colunas vazias **e** fase desconhecida, cuja asercao procura
`fase desconhecida '...'` na mensagem agregada — o corrigido acrescenta uma issue e a asercao
continua valendo.

### 5. Caminhos de escrita no `migrar.js` congelado

Lendo **somente** o `migrar.js` congelado (`grep -n "ownershipPath\|const row\|celulas\["`), ha tres caminhos de escrita em `propriedade.md` **nesse arquivo**:

- `:128` (`prepare-claim`) e `:253` (`prepare-retraction`) inserem linha com
  `${registryRel} | ${registryHash}`, onde `registryRel` vem de `relativoLegado` (:108, :225) e
  `registryHash` de `sha256File` (:115, :240). Os dois caminhos sempre gravam as duas colunas
  preenchidas.
- `:346–350` (`promote`) reescreve so `fase`, `origem_atual` e `atualizado_em`, e `:357` restaura o
  arquivo anterior (`atomicWrite(ownershipPath, antes)`). As colunas de proveniencia atravessam a
  promocao intactas.

Nenhum desses caminhos do `migrar.js` congelado grava coluna vazia. Isto nao e inventario de todos os escritores do ledger. `preparar-linhagem.js` e `recertificar.js` nao entraram no bundle e nao foram conferidos nesta execucao; OP-774 registra a checagem pendente para a instalacao. Uma consequencia a registrar, de leitura:
`prepare-claim` (:111) e `prepare-retraction` (:233) chamam `validateOwnership` sobre o ledger
**inteiro** antes de escrever. Com a regra nova, uma unica linha sem as colunas em qualquer lugar do
ledger faz toda preparacao recusar. Isso ja valia para qualquer outra issue do portao; hoje o ledger
tem 0 linhas assim (criterio 1).

### 6. Fase `legado`

Medido: 0 linhas `legado` no ledger (criterio 1). No `propriedade.js` congelado, `legado` se distingue por
(a) `destino` opcional (:128–133) e (b) deriva de hash vira aviso (:143–144). Nenhuma das duas
conflita **no codigo testado** com exigir as colunas: a fixture de `operacao.test.js` que usa `legado` ja declara as duas. A tabela do
criterio 3 mostra que a linha `legado` com as duas continua ACEITA e sem destino. Entidade
**ausente** do ledger continua legada por ausencia — a regra nova so alcanca linha declarada.

Ha, porem, uma divergencia com a **regra escrita** da copia congelada de `research/migracao/propriedade.md`, secao `## Regras da tabela`, linha 712: *"`Hash legado` usa SHA-256 hexadecimal quando `Origem legada` for informada"*. A condicao admite uma linha declarada sem `Origem legada`, enquanto o gate proposto a recusa em toda fase. O comando `Select-String -Path research/tarefas/T-186/bundle/arquivos/research/migracao/propriedade.md -Pattern 'Hash legado.*quando'` localiza essa frase; as fixtures `sem as duas` em `outbox/tabelas/fixtures.json` demonstram o veredito contrario do gate corrigido. Esta execucao nao resolveu a divergencia normativa: OP-772 a encaminha para a instalacao T-199, que precisa alinhar a regra escrita e o portao. A conclusao acima sobre ausencia de conflito se limita aos dois ramos do codigo congelado, nao a tabela de propriedade nem ao escopo de sua alteracao.

### 7. Limite declarado

- **Nada foi instalado.** `research/ferramentas/propriedade.js` e `research/testes/nucleo.test.js`
  do repositorio nao foram tocados; toda corrida foi na copia isolada. A instalacao esta proposta
  em `propostas.md`.
- **`test/run.js` nao entrou no bundle.** A linha `test.run` de `## Arquivos` foi para
  `Referencias nao resolvidas` com "propriedade nao resolvida" (`bundle/prova-contexto.md` linhas
  102 e 108), e o `build` congelou assim mesmo. O runner foi so executado na copia, nunca lido,
  entao nenhuma conclusao dependeu do texto dele. Falha de montagem minha, registrada em
  `propostas.md` como oportunidade sobre a ferramenta.
- **As tres linhas de cabecalho** das copias corrigidas (`id` e comentario de instalacao) sao para
  a copia na outbox, e saem ao instalar.

## Anomalias

- **A suite reprova 3 testes numa copia limpa de HEAD, sem esta mudanca.** `T-174 E3.7`, `T-174
  E3.8` e `OP-755` reprovam no controle. O de `OP-755` espera que wikilink quebrado em evento e em
  `.log.md` nao seja acusado e recebe as tres acusacoes (`actual: [ '[[nao-existe-comum]]',
  '[[nao-existe-evento]]', '[[nao-existe-log]]' ]` na saida do controle). O teste foi acrescentado a
  `nucleo.test.js` entre o `plan` e o `build` desta montagem (Instrucoes secao 3), aparentemente sem
  o codigo que ele testa. Nao investiguei: o codigo testado nao esta no bundle. Proposto como
  oportunidade.

## Transferencia

**A estrutura abstrata deste resultado se aplica a outra frente?** Sim. A estrutura: *um portao
que exige paridade ("as duas ou nenhuma") deixa passar a ausencia conjunta; se a populacao real ja
satisfaz a presenca, endurecer para presenca nao custa linha nenhuma, e o teste que o prova e o par
"ACEITA no antigo, RECUSA no novo" para o caso ausente*. Frentes candidatas: outros ledgers de
proveniencia do fluxo com pares de campos declarados juntos (por exemplo pares caminho/digest em
bundle ou dossie). Custo real: uma contagem e um par de fixtures por portao. Risco de falsa
analogia: medio — em outro ledger a ausencia conjunta pode ser estado legitimo (entidade que nunca
teve origem), e ali a contagem do criterio 1 pode nao dar zero; a transferencia gera a pergunta,
nao a resposta.
