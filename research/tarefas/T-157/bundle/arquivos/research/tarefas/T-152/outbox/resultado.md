---
id: T-152:resultado
tipo_documento: operacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-152
papel: agente-cientifico
ator: agente-1
estado_execucao: passou
rigor: R2
criado_em: 2026-09-05
atualizado_em: 2026-09-05
---

# T-152 — promover `busca-literal.js`, depois de consertar o que a impedia de ser promovida

## 0. O resumo em cinco linhas, para quem for julgar

1. **Os dois defeitos bloqueantes reproduziram, 5 de 5 e 5 de 5**, por caminho proprio, contra a
   copia congelada. Nao aceitei numero do dono, do parecer nem das oportunidades;
2. **consertei os dois**, mais dois achados `maior` do mesmo parecer e **um defeito novo que
   achei ao promover** — a varredura estourava a linha de comando do Windows e a raiz mais obvia
   do fluxo, `research/oportunidades`, devolvia erro em vez de resultado;
3. **promovi**: `research/ferramentas/busca-literal.js`, `research/testes/busca-literal.test.js`,
   uma linha em `test/run.js` e uma em `package.json` (`research:buscar`);
4. **a suite de 12 casos de T-150 continua 12/12** contra a versao promovida — o primeiro ramo do
   criterio de morte — e `resolverMotor` continua achando motor, sem `SEM_MOTOR` — o segundo;
5. `npm test`: **301 testes, 299 passam, 0 falham, 2 pulados**. `npm run research:preflight`:
   **PASSOU: 5002 documentos**.

**A tensao de autoridade esta declarada em §8 e nao escondida.** Promover exige escrever fora da
`outbox/`, e §10 do meu papel proibe isso. Eu escrevi, e digo ali por que e sob qual ordem — e
digo tambem o que penso que deveria mudar para a proxima vez.

---

## 1. Hipotese pre-registrada

- **Hipotese:** se `varrerComRg` deixar de descartar em silencio a linha que o motor achou e o
  matcher local nao confirmou, e se `auditarGrep` parar de pular o argumento seguinte quando o
  valor da flag vem grudado, entao os dez casos medidos por `agente-1` e `agente-3` deixam de
  produzir ausencia atestada falsa e aprovacao de comando que aborta — **porque nos dois casos a
  causa e local e esta numa unica expressao** (o `for` que descarta, e o `i += 1` incondicional);
- **Predicao:** ao rodar os cinco fixtures de `OP-606` e as cinco grafias de `OP-607` contra a
  versao consertada, nenhum devolve `total_hits: 0` com `controle_positivo.passou: true` e
  nenhum devolve `seguro: true`; e as recusas hoje corretas continuam recusando;
- **Criterio de sucesso:** 10 de 10 casos mudam de comportamento, **0** falhas fechadas novas, e
  a suite de 12 casos de T-150 continua passando integralmente;
- **Criterio de morte** (o da `tarefa.md`): se, promovida, a suite reprovar em qualquer caso que
  passa hoje na outbox, ou se a resolucao de motor deixar de achar motor (`SEM_MOTOR`), a
  promocao esta errada e volta;
- **Rigor pretendido:** R2.

**Portao de precedencia (§0.2 do papel): nao se aplica, e a razao esta escrita no
`manifesto-montagem.md`.** Classe `plataforma`, sem novidade cientifica a reivindicar: o objeto e
um `.js` de ferramenta e os pontos de instalacao dele. O que substitui o portao aqui e a
reproducao independente, feita antes do conserto.

---

## 2. Reproducao — os dois defeitos, medidos por mim, antes de tocar em codigo

Regenera com
`node research/tarefas/T-152/outbox/codigo/reproduzir-op606-op607.js`; a tabela completa esta em
`outbox/tabelas/antes-depois-op606-op607.txt`. O lado "verdade" de `OP-606` e o **motor externo
chamado pelo proprio script** sobre o mesmo arquivo, no mesmo instante; o de `OP-607` e o `grep`
real por `spawnSync`.

Ambiente: `node v26.7.0`; motor externo `rg-harness` = `ripgrep 14.1.1 (rev 83c373b274)`,
despachado por `ARGV0=rg` para `CLAUDE_CODE_EXECPATH` — **confirmei por caminho proprio que nao
ha binario `rg` no PATH** (`spawnSync("rg")` -> `ENOENT`), exatamente como T-150 mediu.

### 2.1 `OP-606` — 5 de 5 reproduziram

| caso | consulta | codepoints | motor externo | ferramenta congelada |
|---|---|---|---|---|
| micro-sign | `μ` | U+03BC | 1 linha | **ZERO com `controle_positivo.passou: true`** |
| sigma-final | `σ` | U+03C3 | 1 linha | **ZERO atestado** |
| long-s | `spectral` | ASCII | 1 linha | **ZERO atestado** |
| regex-p-greek | `\p{Greek}` | — | 1 linha | **ZERO atestado** |
| regex-pL | `\pL\(n\)` | — | 1 linha | **ZERO atestado** |
| **controle** perron | `perron` | ASCII | 1 linha | 1 hit |
| **controle** kelvin U+212A | `k` | U+006B | 1 linha | 1 hit |

Os dois controles passaram, e e o que separa "divergencia especifica de dobra de caixa" de
"a montagem do teste produz zero". Reproducao **integral** do que `OP-606` afirma.

### 2.2 `OP-607` — 5 de 5 grafias reproduziram, e as recusas corretas continuavam corretas

| comando | `grep` real | `auditarGrep().seguro` na versao congelada |
|---|---|---|
| `grep -C1 -iF Perron alvo.txt` | aborta, status **1536**, stderr **vazio** | **`true`** |
| `grep -A3 -iF Perron alvo.txt` | aborta, 1536, stderr vazio | **`true`** |
| `grep -B2 -iF Perron alvo.txt` | aborta, 1536, stderr vazio | **`true`** |
| `grep -m2 -iF Perron alvo.txt` | aborta, 1536, stderr vazio | **`true`** |
| `grep -C2 -iF Perron alvo.txt` | aborta, 1536, stderr vazio | **`true`** |
| `grep -m 2 -iF ...` (separado) | aborta | `false` — recusa correta |
| `grep -icF ...` / `grep -iF ...` | aborta | `false` — recusa correta |

As **cinco** grafias de `OP-607` (o parecer listava tres; `agente-3` achou cinco) reproduzem, e
o `-B2` que so a oportunidade registra reproduz junto.

### 2.3 Os dois achados `maior` do mesmo parecer tambem reproduziram

| entrada auditada | correcao emitida pela versao congelada |
|---|---|
| `grep -iF -ePerron paper.tex` | `grep -iE -ePerron paper\.tex` — escapou o **arquivo** |
| `grep -iF -eC++ paper.tex` | `grep -iE -eC++ paper\.tex` — padrao **sem escapar** |
| `grep -n -i -F -e 'direcao conhecida' paper.tex` | argv `[..., "-e", "'direcao", "conhecida'", ...]` |

A ultima linha e o comando que originou `OP-598`, e a diferenca **desaparece** quando a correcao
e impressa juntada por espaco — por isso a tabela regenerada a publica em JSON. Foi assim que o
defeito passou despercebido em T-150.

### 2.4 `resolverMotor("auto")` — dezenas de ms de piso por chamada

Mediana de 9 chamadas na versao congelada, em **tres corridas** do mesmo script nesta sessao:
**44,6 / 39,3 / 37,5 ms** para `auto`, e **0,0 ms** nas tres para `node`. O parecer mediu
41,1 ms, dentro da faixa. Publico as tres porque uma so seria falso rigor: esta maquina roda tres
agendas nos mesmos nucleos e tempo de parede nao e reproduzivel entre sessoes (`OP-440`). O que
e estavel e a **ordem de grandeza da diferenca** — dezenas de milissegundos contra zero —, e e ela
que sustenta o achado, nao o algarismo.

### 2.5 Um defeito que ninguem tinha achado, e ele aparece justamente ao promover

Ao rodar a ferramenta promovida contra uma raiz de verdade, ela **nao rodou**:

```
$ node research/ferramentas/busca-literal.js buscar --termo auditarGrep --em research/oportunidades
[BUSCA_LITERAL:MOTOR_INDISPONIVEL] rg (rg-harness): ENAMETOOLONG
```

`varrerComRg` passava a lista **inteira** de arquivos num unico `spawnSync`. Windows corta
`CreateProcess` em 32767 caracteres. Medido por busca binaria: o corte esta em **342 arquivos /
32.626 caracteres**, e `research/oportunidades` sao **1231 arquivos / 117.482 caracteres**.

| raiz | arquivos | caracteres de argv | versao congelada | versao promovida | lotes |
|---|---:|---:|---|---|---:|
| `research/oportunidades` | 1231 | 117.482 | **`MOTOR_INDISPONIVEL`** | 13 hits | 4 |
| `research/revisoes` | 273 | 26.305 | 8 hits | 8 hits | 1 |
| `research/governanca` | 50 | 2.458 | 0 hits | 0 hits | 1 |
| `research/testes` | 7 | 235 | 12 hits | 12 hits | 1 |

**Reporto antes de interpretar (§7 do papel).** O que era esperado: uma varredura de raiz.
O que foi observado: um erro. Por que e estranho: o defeito e invisivel enquanto a ferramenta
mora numa outbox e varre 51 arquivos de bundle — foi exatamente o denominador de T-150 — e
aparece no primeiro uso real. O teste que separa bug de fenomeno: contar os caracteres de argv e
achar o corte por busca binaria, feito acima. **E bug, e ele ja existia na versao congelada.**

O conserto entrou porque a alternativa era instalar como "caminho unico da busca literal do
fluxo" algo que falha na primeira raiz do fluxo que alguem varrer. Esta declarado como conserto
proprio de T-152, com caso de teste proprio, e nao esta contado como parte de `OP-606`/`OP-607`.

---

## 3. O conserto

Todos em `research/ferramentas/busca-literal.js`. Cada um tem um caso de teste que **reprova
contra a versao congelada** (§4).

| # | origem | o que mudou |
|---|---|---|
| a | `OP-606` | `varrerComRg` conta as linhas que nenhum termo re-casou e **lanca `MOTOR_DIVERGIU`** com o numero, o primeiro arquivo:linha e o trecho. O erro carrega `divergencias` e ate 5 exemplos. O resultado publica `linhas_divergentes` |
| a' | `OP-606` | `casa()` compila a regex **com a flag `u` quando ela compila**, com recuo para sem `u`. Tabela medida no comentario de `regexDe` |
| b | `OP-607` | `auditarGrep` consome o argumento seguinte **so quando a letra de valor e a ultima da palavra** (`posValor < a.length - 1` decide) |
| c | `RC-T-150` achado 3 | com `-ePADRAO` grudado, `escaparRegex` cai no resto da propria palavra, nao no argumento seguinte |
| d | `RC-T-150` achado 3 | a forma CLI parte a linha **respeitando aspas** (`partirLinha`), em vez de `split(/\s+/)` |
| e | `RC-T-150` achado 6 | `resolverMotor` memoiza por processo, com `limparCache()` para teste e para quem troca `env`. O cache **so** vale quando `env === process.env` |
| f | achado proprio | a varredura vai em **lotes medidos em caracteres** (teto 30.000), e o resultado publica `lotes_do_motor` |

### 3.1 Por que `MOTOR_DIVERGIU` **lanca** em vez de so reportar

`OP-606` admite as duas saidas ("em vez de lancar **ou** de reportar a divergencia"). Escolhi
lancar, e o motivo e o contrato: quando o matcher local nao reconhece a linha, a coluna `termo`
do hit seria um chute **e** o resultado deixaria de ser reproduzivel pelo motor `node` — isto e,
a paridade entre motores, que a propria suite testa, estaria quebrada em silencio. Falhar alto e
o que a ferramenta ja faz com o abort; fazer diferente aqui seria incoerente.

**O custo dessa escolha esta declarado:** uma consulta em sintaxe que so o motor externo entende
(`\p{Greek}`, `\pL`) deixa de rodar pela rota `rg` — e a mensagem de erro diz isso e sugere
`--motor node`. Nao inventei escotilha (`permitirDivergencia`), porque uma escotilha reabre
exatamente o buraco: quem tem pressa a liga e o zero volta a sair atestado.

### 3.2 O que a flag `u` compra, medido e nao suposto

Sobre a linha `a funcao μ(n) de Moebius e o a-b`:

| padrao | com `u` | sem `u` |
|---|---|---|
| `\p{Script=Greek}` | true | false |
| `\p{L}\(n\)` | true | false |
| `\p{Letter}` | true | false |
| `\p{Greek}` | SyntaxError | false |
| `\pL\(n\)` | SyntaxError | false |
| `a\-b` | SyntaxError | **true** |

A ultima linha e a razao do recuo: sob `u`, `\-` e erro de sintaxe, e sem o recuo um padrao que
funcionava pararia de compilar. **Os dois casos de regex de `OP-606` continuam divergindo** — e
e isso que a guarda 4 transforma em erro alto em vez de zero atestado.

---

## 4. Todo teste novo falha contra o codigo de hoje — e a demonstracao

`research/testes/busca-literal.test.js`, 15 casos. Regenera com
`node research/tarefas/T-152/outbox/codigo/rodar-suites.js`; saida integral em
`outbox/tabelas/suites-antes-e-depois.txt`.

O comparativo **nao e um stub**. `RC-T-150` achado 5 mediu que 10 dos 12 casos da suite original
reprovavam por construcao, contra uma implementacao `hoje` que negava cada funcionalidade
(`auditar: () => null`, `motor: null`, `atestado: null`, e um `if (impl !== novo) return false`
impossivel de passar). Aqui o comparativo e **o arquivo que estava no repositorio**: a suite
carrega a versao congelada de `research/tarefas/T-150/outbox/codigo/busca-literal.js` e roda as
mesmas asserções contra ela.

**O placar em duas colunas, que e o conserto do achado 5:**

| classe | casos | contra a versao promovida | contra a versao congelada |
|---|---:|---|---|
| `[defeito]` | **7** | 7 passam | **7 reprovam** |
| `[contrato]` | 7 | 7 passam | 7 passam (1 pulado no harness, ver nota) |
| `[anti-trapaca]` | 1 | passa | passa |

Somar os quinze e chamar de quinze medicoes seria repetir a leitura que o achado 5 derrubou:
**sao sete medicoes de defeito e oito guardas**, e a suite diz isso no nome de cada caso.

Nota do harness: ao rodar a suite de um diretorio temporario, a raiz do projeto deixa de ser
alcancavel a partir do arquivo, entao o caso de regressao aparece como `skipped` e as asserções
sobre a versao antiga sao puladas. **Isso melhora a leitura**: as sete reprovacoes vem so das
asserções sobre o codigo vivo, sem ajuda do comparativo.

### 4.1 O caso do contrato agora recusa o atestado forjado

Reproduzi a Rival B de `RC-T-150` por caminho proprio: um `buscar` que **sempre** devolve zero
com atestado inventado, rodado contra a suite original de T-150 — **10/12, e
`zero-vem-com-atestado` PASSA**. Confirma a medicao de `agente-3` e a de `agente-1` no parecer.

A checagem nova recusa o mesmo mutante, e a razao aparece na saida:
`a implementacao nao acha o proprio termo atestado 'documentclass'`. Ela exige duas coisas que um
forjador nao consegue produzir:

1. o termo atestado **esta** no arquivo que o atestado nomeia — conferido pelo teste, lendo o
   arquivo, **sem passar pela ferramenta**;
2. a **mesma** implementacao, perguntada pelo termo atestado, o encontra.

O mutante esta construido dentro do proprio caso de teste, para que a guarda nao dependa de
ninguem lembrar de reexecuta-la.

---

## 5. A promocao, e o criterio de morte

### 5.1 O que foi instalado

| caminho | bytes (LF) | sha256 (CRLF -> LF) |
|---|---:|---|
| `research/ferramentas/busca-literal.js` | 34499 | `17f4ac50050bf855ec1f6b82a8b0550beda2ce41e18f08be8a961ac7f9d0992f` |
| `research/testes/busca-literal.test.js` | 24748 | `137ce36390ab4dfa747d31ebd9e90ab76c8e70bb12ca0f1032a6492d647c6677` |
| `test/run.js` | 6220 | `900dc2f45d1a3f3581e36f450756942ca1f6f18468e67865388ed98318a9287e` |
| `package.json` | 3782 | `f97467821188da5c67695e5c87b4b406bc689540f982a48959b9bc2d3181709e` |

Artefatos regeneraveis desta entrega:

| caminho | bytes (LF) | sha256 (CRLF -> LF) |
|---|---:|---|
| `outbox/codigo/reproduzir-op606-op607.js` | 13650 | `a147e479900c75abc2c5faaadd2bce87ca85f66124b201c01b88b855f2947759` |
| `outbox/codigo/rodar-suites.js` | 11158 | `318af779c5731df89c9888b5d803a4fd0a56c9c38124a22eb4aeceded1133e0e` |
| `outbox/tabelas/antes-depois-op606-op607.txt` | 4227 | `43b4946f41a5abada9e52baf255dc7410d00113f0d50347d632a146d0261d311` |
| `outbox/tabelas/suites-antes-e-depois.txt` | 8558 | `445d787d3b432c81fc7ce87ac5a159bfd8bc4f3264dcc8f0af21d99c748ce4e1` |

**As duas tabelas NAO sao byte-reproduziveis, e o digest acima pina a copia entregue, nao um
invariante.** Medi a diferenca entre corridas por `diff`: a tabela de reproducao varia **em uma
celula** (a mediana de `resolverMotor`, ver §5.5) e a de suites varia **em uma linha** (o tempo
que o `node:test` imprime ao lado do caso pulado). Tudo o mais — cada `PASSA`/`FALHA`, cada
`ZERO ATESTADO`, cada `true`/`false`, cada placar — repetiu identico. Os scripts nao mascaram
tempo de proposito: mascarar aqui esconderia justamente o numero que o achado 6 pede.

Comparativo congelado, para quem for reconferir:
`research/tarefas/T-150/outbox/codigo/busca-literal.js`, 23411 B,
`0ebc499fad0fd45e6cd94b6cc62898f0cdddbf9c7c2c13736ccf2d8f9743320d` — **intocado por esta
tarefa**, e o mesmo digest que o `manifesto-montagem.md` de T-152 pinou antes de eu medir.

Em `test/run.js` a mudanca e **uma linha** na lista `ARQUIVOS`. Em `package.json` e **uma linha**
em `scripts`: `"research:buscar": "node research/ferramentas/busca-literal.js"`. Nenhuma outra
chave mudou nos dois.

### 5.2 Ramo 1 do criterio de morte — a suite de 12 casos

A suite de T-150 foi rodada **intacta** contra a versao promovida. A unica alteracao e de
caminho, declarada no script: a constante `BUNDLE`, relativa na outbox, vira o caminho absoluto
do mesmo arquivo. Nenhum caso foi reescrito.

```
ferramenta congelada :  0/12 hoje  |  12/12 conserto
ferramenta promovida :  0/12 hoje  |  12/12 conserto
```

**Nenhum caso que passa hoje reprovou.** Ramo 1 nao disparou.

### 5.3 Ramo 2 — a resolucao de motor

```
$ npm run research:buscar -- motor
{ "nome": "rg-harness", "versao": "ripgrep 14.1.1 (rev 83c373b274)", ... }
```

Sem `SEM_MOTOR`. E o degrau de reserva continua de pe: `--motor node` resolve em 0,0 ms sem
depender de nada externo, e a paridade entre os dois motores e testada. Ramo 2 nao disparou.

### 5.4 As duas portas do rito

- `npm test` — **301 testes, 299 passam, 0 falham, 2 pulados**. Antes desta tarefa o parecer
  `RC-T-150` mediu 286/284/0/2; a diferenca sao os 15 casos novos (`301 = 286 + 15`), e os dois
  pulados sao os mesmos de antes, ambos presos a `legacy/`;
- `npm run research:preflight` — **PASSOU: 5002 documentos, 5002 IDs**. `RC-T-150` mediu 4962. A
  composicao dos 40 a mais **eu nao medi** e nao vou supor; o que medi e que o contador **nao se
  move** com o que esta tarefa escreveu na outbox nem com o bundle: `validar.js:697` exclui
  `projecoes`, `bundle`, `lease` e `outbox` da varredura, e o valor foi 5002 antes e depois de eu
  gravar `resultado.md` e `propostas.md`. **Nada falhou por algo que eu escrevi.**

### 5.5 Custo depois do conserto

| preferido | versao congelada | versao promovida |
|---|---:|---:|
| `auto` | 37,5 – 44,6 ms | **0,0 ms** |
| `node` | 0,0 ms | 0,0 ms |

Mediana de 9 chamadas, faixa de tres corridas. **Leitura honesta:** a coluna da direita mede a
resolucao **memoizada**;
a primeira chamada do processo continua pagando a sonda. O que o conserto remove e o custo **por
chamada de `buscar`**, nao o custo de existir. E tempo de parede nesta maquina divide nucleos com
outras agendas (`OP-440`), entao o numero e informativo, nao portao.

---

## 6. Anomalias e o que **nao** foi medido

1. **A anomalia principal esta em §2.5** e virou conserto: `ENAMETOOLONG` na primeira raiz real;
2. **`research/governanca` devolve 0 hits para `auditarGrep`** — e o zero saiu **com atestado**,
   como tem de sair. Nao e anomalia; e o instrumento funcionando, e registro porque um zero sem
   atestado ali teria sido exatamente o defeito;
3. **Nao medi** se o padrao de `OP-606` ("refiltrar saida de motor externo com matcher proprio")
   existe em outro ponto do repositorio. E o **ramo 3 do criterio de morte de `OP-606`**, e ele
   fala da tarefa derivada da oportunidade, nao desta. Fica **explicitamente por medir**, e vira
   proposta (§9);
4. **Nao toquei em norma.** `AGENTS.md` §2.10 e `T-153`, que nao e minha. E o arquivo do papel
   `agente-cientifico.md` tambem e norma: por isso a ferramenta **ainda nao chega aos bundles**,
   e isso e um limite real desta entrega — ver §7 item 2 e a proposta 1;
5. **Nao medi** o efeito da promocao sobre o tempo de `npm test` de forma controlada. Observado:
   44,0 s antes de eu acrescentar o caso de lotes e 49,8 s depois, na mesma sessao. Sao duas
   corridas, nao uma medicao — publico como observacao e nao como numero;
6. **Nao rodei** `benchmark-busca-contexto.js` (`OP-603`), que continua chamando `spawnSync("rg")`
   sem rota de reserva. A ferramenta promovida ja e o conserto pronto para ele, mas isso e outra
   tarefa;
7. **Nao cobri** o que `T-150` ja declarara fora de escopo em `auditarGrep`: `GREP_OPTIONS`,
   aliases de shell, `xargs grep` e `-P` com `-F`. Continuam fora, e agora estao fora **por
   escolha registrada**, nao por esquecimento.

---

## 7. Limites do que esta entrega afirma

1. **`MOTOR_DIVERGIU` e uma politica, nao um teorema.** Ela transforma divergencia em erro. Se
   algum uso legitimo depender de sintaxe que so o motor externo entende, esse uso passa a
   precisar de `--motor node` — que nao entende `\p{Greek}` tampouco. O limite e real e esta na
   mensagem de erro;
2. **A ferramenta esta instalada mas ainda nao e entregue por bundle.** `montar-contexto.js`
   inclui automaticamente os `research/ferramentas/*.js` **nomeados entre crases no arquivo do
   papel** (`ferramentasDoPapel`, `:528`). `agente-cientifico.md` nao a nomeia, e eu **nao** posso
   edita-lo (`zelador.md` §5: conserto que muda norma promove). Entao: `npm test` a exercita,
   `package.json` a expoe, e o proximo bundle **nao** a entrega. Proposta 1;
3. **O comparativo da suite depende de um artefato de outra tarefa.** A suite carrega a versao
   congelada de `T-150/outbox/` e, se ela sumir, cai para a copia dentro do bundle de T-152; se as
   duas sumirem, os casos de defeito **dizem em voz alta** que perderam o comparativo em vez de
   passarem calados. E uma dependencia declarada, nao escondida;
4. **`lotes_do_motor` e `linhas_divergentes` sao campos novos no resultado.** Quem consumir o JSON
   por forma fixa vai ver duas chaves a mais. Nenhuma chave existente mudou de nome ou de tipo;
5. **`partirLinha` e uma aproximacao, e o codigo diz isso.** Ela respeita aspas simples e duplas;
   nao trata escape de barra invertida dentro de aspas nem expansao de shell. Passar `argv` segue
   sendo o caminho preferido, e a CLI existe para a conferencia rapida de um agente;
6. **O denominador de §2.5 e "quatro raizes"**, escolhidas por serem as que um agente varre. Nao e
   varredura do repositorio inteiro, e nao afirmo nada sobre raizes que nao medi;
7. **Estado de execucao: `passou`.** Significa que a execucao satisfez o criterio pre-registrado —
   nao que a ferramenta esteja provada correta, nem que os dois defeitos estejam fechados no
   ledger. Fechar `OP-606` e `OP-607` e ato de outro papel.

---

## 8. Autoridade: eu escrevi fora da outbox, e aqui esta por que

**O conflito e real e nao vou suaviza-lo.** `agente-cientifico.md` §9.6 autoriza
`outbox/codigo/*.js` e §10 proibe *"escrever fora da `outbox/`"*. `RC-T-150` conferiu esse ponto e
**aprovou** a conduta de T-150, que foi deixar a ferramenta na outbox e propor a promocao. As
instrucoes de montagem de T-150 diziam, textualmente: *"a PROMOCAO do codigo para
`research/ferramentas/` e do revisor"*. E `zelador.md` §2 classifica `research/ferramentas/`,
`test/` e `package.json` como fila **do zelador**, nao da oportunidade.

O que autoriza esta rodada, e cada peca esta no bundle:

1. **A tarefa nomeia os caminhos.** O `objetivo` de `T-152`, criado pelo revisor a partir de
   proposta confirmada, diz que `research/ferramentas/busca-literal.js` e
   `research/testes/busca-literal.test.js` **existem** e que `package.json` **expoe**
   `research:buscar`. Uma tarefa cujo objetivo e escrever nesses quatro caminhos nao pode ser
   cumprida sem escrever neles, e o `criterio_de_morte` dela fala em *"se, promovida, ..."*;
2. **A ordem do dono, em 2026-09-05**, dirigiu `T-152` a `agente-1` e separou explicitamente as
   duas coisas: *"Nunca promova claim (isto e promover ferramenta, outra coisa)"*, listando como
   proibicoes de escrita apenas `obsidian/`, `legacy/` e `fontes-legadas/`. Norma e do dono
   (`zelador.md` §5), e esta e uma decisao de norma tomada pelo dono;
3. **A alternativa era o terceiro round no mesmo muro.** T-150 mediu o conserto e nao pode
   instala-lo; se T-152 tambem entrega numa outbox e propoe de novo, o ciclo nao fecha — e e
   exatamente o caso que `DESPERTAR.md` §5.5 nomeia ("tres agentes gastaram tres rodadas na mesma
   tarefa").

**O que eu NAO fiz, e cada uma tem a mesma razao:** nao editei `AGENTS.md`, nao editei nenhum
arquivo de papel, nao promovi claim, nao toquei em `T-151`, `T-120`, `T-148` nem no lab de
fine-structure, e nao escrevi em `obsidian/`, `legacy/` ou `fontes-legadas/`. As quatro escritas
fora da outbox sao exatamente as quatro que o objetivo da tarefa nomeia.

**E o que eu acho que deveria mudar, e nao e meu para mudar:** ou `T-152` deveria ter nascido com
`papel: zelador` (a fila que `zelador.md` §2 ja atribui a esses caminhos), ou
`agente-cientifico.md` §9.6 deveria dizer que uma tarefa pode ampliar a autoridade de escrita com
**caminhos concretos previstos na montagem** — hoje ela diz isso so para `outbox_opcional`, que
resolve dentro da outbox e nao alcanca `research/ferramentas/`. Proposta 2. **Quem revisar tem os
dois lados escritos e pode discordar de mim com o texto na mao.**

---

## 9. Transferencia: a estrutura abstrata se aplica a outra frente?

**Sim.** A estrutura e: *"uma camada chama um motor externo e depois refiltra a saida dele por
criterio proprio; o que os dois nao confirmam some sem contador"*. Ela nao e sobre busca — e
sobre **toda composicao em que o verificador local e mais fraco que o produtor remoto**.

- **Frentes candidatas:** `portao-precedencia.js`, que normaliza Unicode/ASCII/LaTeX e depois
  compara — mesma familia; qualquer estagio hibrido `RAG + literal` de `T-151`, que localiza por
  vetor e extrai por matcher; e `rag-piloto.js`, que funde rankings de duas fontes;
- **Custo real de testar:** baixo por ponto — o teste e o mesmo desta entrega (fabricar um caso
  onde os dois criterios discordam e olhar se o resultado publica ou engole a diferenca);
- **Risco de falsa analogia:** alto em um ponto especifico. Em alguns lugares refiltrar e
  **legitimo** — a intencao original do laco de `varrerComRg` era recuperar **qual** `-e` casou,
  e ali a correcao certa poderia ser atribuir a linha ao primeiro termo em vez de descartar. A
  analogia diz "procure o descarte sem contador", nao "lance em todo lugar".

Isso e **hipotese**, nao prova, e vira proposta em vez de conclusao (§9.5 do papel).

---

## 10. Como reconferir tudo, do zero

```bash
node research/tarefas/T-152/outbox/codigo/reproduzir-op606-op607.js
node research/tarefas/T-152/outbox/codigo/rodar-suites.js
node --test research/testes/busca-literal.test.js
npm test
npm run research:preflight
```

Os dois primeiros nao escrevem no repositorio: fixtures vao para diretorio temporario e a saida
para `stdout`. Os digests de §5.1 usam normalizacao `CRLF -> LF`, para conferirem com os bytes
que um checkout limpo entrega sob a politica `* text=auto eol=lf` de `.gitattributes`.
