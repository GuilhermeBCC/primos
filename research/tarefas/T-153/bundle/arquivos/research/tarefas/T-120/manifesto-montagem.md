---
id: montagem:T-120:1856f4e5-2a2a-44aa-add3-64c3fc44e2a5
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-27
atualizado_em: 2026-08-27
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-120
papel: agente-cientifico
tarefa_sha256: 1401cefaa3b8f649b9b6fe6c0a727cc20c3ebddeab66656736740cbab5fb1abc
tarefa_contrato_sha256: cfb8233e5b906f6942c7a9a0ac9ae3b6e8adf7ce4e1f2d1884408e4fb7399efd
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-120

## Instrucoes

Proposta pelo executor de T-118 (proposta 1 de `outbox/propostas.md` de T-118), confirmada por
`agente-3`. Montagem (etapa 0 do papel `agente-cientifico`) por `agente-2` em 2026-08-27.

ESTA TAREFA E UM REPLAY, E O REPLAY E TODO O SEU CUSTO. `RES-T-118` mediu `POS_A = 14`,
`POS_Q = 14` e `INTERSECAO = 12` sobre 25 grades pre-registradas, uma cadeia congelada e o
filtro `C1` com piso `10`. O que muda em relacao a T-118 e **UMA coisa e so uma**: a
**resolucao de `horas()`**, de 1 casa decimal (`Math.round(ms/HORA * 10) / 10`) para 3
(`... * 1000) / 1000`). As 25 grades, os instantes, a cadeia, `C1`, o piso `10`, as duas
estatisticas (`A` e `Q`), o desempate e as convencoes de borda sao os MESMOS e ficam fixos.

### 1. CONTEXTO

Use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede.
**Nao leia a cadeia de eventos viva**: ela esta congelada em
`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 1.296 linhas, 57.505 B,
114 tarefas, e ela e a UNICA entrada autorizada do replay. Ela guarda timestamps em
milissegundos: e por isso que a resolucao fina NAO precisa de dado novo. Se faltar fonte,
devolva com ponto-alvo (papel, secao 9) — a falta e falha desta montagem, nao sua.

### 2. EDICAO AUTORIZADA

NENHUMA fora da `outbox/`. Esta tarefa **mede**. Ela nao edita o instrumento de T-118 no lugar
de origem, nao toca `research/ferramentas/`, nao toca `research/governanca/`, nao altera
oportunidade nem parecer preexistente, e **nao corrige `RES-T-118` nem `RES-T-116`**: se o
resultado desta medicao alcancar a secao 7.1 de qualquer uma das duas, o caminho e parecer ou
oportunidade, nunca edicao. **Trocar a resolucao no codigo VIVO de `retrospectiva.js` e
implementacao, de outra tarefa e de outro papel** — aqui a troca acontece so na sua copia de
trabalho, dentro de `outbox/codigo/`. O piso `10` de `C1` fica como esta: varre-lo e `T-119`.

### 3. EXECUCAO

- **o instrumento nao roda de dentro de `bundle/arquivos/`**, e isso e do caminho e nao do
  codigo: a linha 35 de `medir-c1-q-selecao.js` e
  `const BUNDLE = path.resolve(__dirname, "..", "..", "bundle")`, que so resolve se o arquivo
  estiver em `<pasta da tarefa>/outbox/codigo/`. Copie-o para
  `research/tarefas/T-120/outbox/codigo/` e ele resolve para `research/tarefas/T-120/bundle/`,
  que e o seu. Ele **nao escreve arquivo nenhum — so `stdout`** e confere o `sha256` da cadeia
  antes de qualquer conta;
- **o que ele ja faz e voce nao precisa reescrever:** `vazaoAsOf`, `quantil7`, `calcularQ`,
  `calcularA`, `ordenarPor` (desempate por `W` menor), `medirGrade` (que ja computa `A` e `Q`
  por `W`, alem de `minS`, `maxS` e `Qround`), `n1Q`, `posQNuloDeUmSeed`,
  `verificarGroundTruth` (82 celulas), e as constantes `G1`, `G2`, `G3`, `S`, `GRADES`,
  `DEFINIDOR`, `POS_A_PUBLICADO`, `COM_PISO_RESOLUCAO`, `SATURADAS_PUBLICADO`. O `main` dele ja
  imprime `POS_A`, `POS_Q`, a intersecao e as duas diferencas;
- **`PISO_C1 = 10` (linha 38) NAO SE TOCA.** `C1` admite `W` sse `mediana_t n(W,t) >= 10`, com
  a mediana sobre **todos** os instantes da grade, inclusive os de `n = 0`;
- **nao rode `research/ferramentas/retrospectiva.js`** — ele nao esta neste bundle (ver
  Exclusoes) e grava projecao no fim de `main()`.

### 3.1 A MUDANCA AUTORIZADA NO INSTRUMENTO, E ELA E MAIOR DO QUE A PROPOSTA DIZ

A proposta descreve a mudanca como *"muda uma linha do instrumento congelado"*. **Ela nao e uma
linha, e a diferenca importa** — declaro isso aqui, na montagem, em vez de deixar voce
descobrir depois de medir.

`horas` (linha 47 do instrumento congelado) e chamada em **oito** pontos de `vazaoAsOf`, e
apenas UM deles produz a serie `s` que as estatisticas leem:

| linha | chamada | quem le |
|--:|---|---|
| 92 | `paradas.push({..., horas: horas(aberto) })` | so `paradas`, que nada mede |
| 101 | `horas: horas(x.total_ms)` | **a CHAVE DE ORDENACAO de `espera`, e portanto quem escolhe `gargalo`** |
| 103 | `media_horas` | ninguem |
| 105 | `aberto_horas` | ninguem |
| 106 | `media_horas_fechadas` | ninguem |
| 114 | `media_recente_horas` | **`s` — a serie que `calcularA` e `calcularQ` consomem** |
| 115 | `mediana_recente_horas` | ninguem |
| 116 | `max_recente_horas` | ninguem |

Confira voce mesmo por `grep -n "horas("` no arquivo congelado e por
`grep -n "media_recente_horas"`; nao aceite esta tabela sem conferir, ela e minha leitura e nao
um dado.

**A linha 101 e o ponto que a proposta nao viu.** `espera` e ordenada por `b.horas - a.horas` e
`gargalo = espera[0]`. Arredondar e monotono nao-decrescente, entao a resolucao **nao pode
inverter** duas medias distintas: ela so pode **desempatar** duas que a 1 casa colidiam. Mas
`Array.prototype.sort` e estavel, entao um empate a 1 casa e resolvido pela ordem de insercao
do `Map`, e a 3 casas passa a ser resolvido pela magnitude real. **Se os dois estados no topo
empatarem a 1 casa em alguma grade e instante, a resolucao fina troca o `gargalo`** — e trocar
o gargalo troca `n`, troca `cobertura`, troca `C1` e troca a serie inteira.

Isso e um **confundimento entre dois mecanismos**, e a entrega tem de separa-los:

- **M1 — o piso sobre `s`.** E o mecanismo que a tarefa foi criada para medir;
- **M2 — a troca de gargalo pela chave de ordenacao.** E um efeito colateral da mesma
  constante, e nao e o objeto da tarefa.

**Por isso voce parametriza em vez de trocar a constante.** Torne o fator um argumento, com
DOIS fatores independentes, e rode TRES passagens:

| passagem | `fatorS` (linha 114) | `fatorOrdem` (linhas 92, 101, 103, 105, 106, 115, 116) | para que serve |
|---|--:|--:|---|
| **P1** | 10 | 10 | reproduzir o estado de T-118. **Ground truth 82 de 82 obrigatorio aqui, e so aqui** |
| **P2** | 1000 | 1000 | **a passagem que o `objetivo` pede** — a troca integral da constante |
| **P3** | 1000 | 10 | isola M1: `s` fino, gargalo escolhido como em T-118 |

O default de ambos e `10`, e com o default o programa tem de ser **funcionalmente identico** ao
congelado. **P1 e a conferencia de que a sua parametrizacao nao quebrou nada**: se P1 nao
reproduzir 82 de 82 e nao reproduzir `POS_A`, `POS_Q` e a intersecao **por nome**, nenhum numero
das outras duas passagens vale (papel, secao 3), e a causa e a sua refatoracao, nao a resolucao.

**GOVERNA a P2**, porque e a troca que o `objetivo` e o `criterio_de_morte` enunciam. P3 entra
como decomposicao, e a entrega diz explicitamente se P2 e P3 coincidem. Se coincidirem, M2 nao
ocorreu e a leitura e limpa; **se divergirem, o numero de P2 mistura os dois mecanismos e
dize-lo vem ANTES do veredito** (papel, secao 7).

**Conferencia direta de M2, obrigatoria e barata:** para cada uma das 25 grades e cada instante,
compare o `gargalo` (o `estado` de `espera[0]`) entre P1 e P2 e publique a contagem de instantes
em que ele difere — `0` e o resultado esperado e dize-lo por extenso e obrigatorio, porque
`RES-T-118` secao 7.4 ja mediu que o gargalo TROCA dentro de grades desta familia ao longo do
tempo (o que e outro fenomeno: troca entre instantes, nao entre resolucoes).

**A copia de trabalho tem cabecalho de proveniencia.** Declare no topo do seu `.js`: o `sha256`
do congelado (`4218c32dba2b18e199553404f55d1313e7a3620fab283ecf5b4be77adc885397`), que as demais
linhas sao copia verbatim, e EXATAMENTE quais linhas voce mudou. `RES-T-118` secao 2.1 registra
que a primeira versao daquele programa falhou o ground truth (21 de 82) porque o executor
**reescreveu** `vazaoAsOf` em vez de copia-lo. Nao reescreva nada: parametrize e mais nada.

### 3.2 O QUE, DENTRO DAS 82 CELULAS, PODE SE MOVER — E O QUE NAO PODE

`verificarGroundTruth` confere 82 celulas: `estados` (5), `n` (7 x 5 = 35), `cov` (7), `A` (7),
`Q` (7), `m` (7), `medN` (7), `C1` (7).

Lendo o codigo congelado, **68 dessas 82 nao dependem de `horas()` de forma nenhuma**:

- `n` e `cobertura` sao contagens (`v.length`, `v.length / x.passagens`) — 42 celulas;
- `medN` e a mediana dessas contagens, e `C1` e o teste dela contra `PISO_C1` — 14 celulas;
- `m` de `calcularQ` conta os `s` nao nulos, e `media_recente_horas` e nula **sse `v.length`
  e zero**, o que nao depende do arredondamento — 7 celulas;
- `estados` e o `gargalo`, que depende da linha 101 e **so muda se M2 ocorrer** — 5 celulas.

**Sao 14 as celulas que podem legitimamente se mover: os 7 `A` e os 7 `Q`.** Portanto, em P2, o
programa imprime a tabela do ground truth **como DIFERENCA e nao como aprovacao**, e a leitura
pre-registrada e: **68 identicas, 14 livres**. Se alguma das 68 se mover, isso e **anomalia** e
vem antes de qualquer resultado — a suspeita nomeada e M2, e P3 e o teste que a distingue.

**Isto e deducao a partir do codigo congelado, feita na montagem, e nao e previsao nem
resultado.** Ela pode estar errada; o seu programa a CONFERE, e se a conferencia falhar quem
errou fui eu e voce reporta isso.

### 3.3 A BORDA DE `Q` INFINITO INVERTE DE DIRECAO, E A PROPOSTA 3 DE T-118 AFIRMA O CONTRARIO

`calcularQ` devolve `Infinity` quando `p25` e exatamente zero, e `ordenarPor` filtra por
`Number.isFinite` — um `W` com `Q` infinito e **silenciosamente removido** da ordenacao e nunca
pode ser argmax.

A proposta 3 de `outbox/propostas.md` de T-118 (`c25af2ce...`, no bundle) afirma, literalmente,
que *"uma resolucao mais fina torna `p25 = 0` MAIS provavel, nao menos"*. **A aritmetica de
`Math.round` parece dizer o oposto:** a 1 casa, `horas()` devolve `0` para toda media abaixo de
`0,05 h` (3 min); a 3 casas, devolve `0` so abaixo de `0,0005 h` (1,8 s). O intervalo que
colapsa em zero encolhe cem vezes, entao `p25 = 0` deveria ficar MENOS provavel.

**Eu nao resolvo isso na montagem, e nao devo:** decidir aqui seria formular conclusao enquanto
monto (papel, secao 0.6). Registro que as duas leituras existem, que uma delas esta escrita numa
fonte deste bundle, e **mando voce MEDIR**: publique, em P1 e em P2, quantos pares (grade, `W`)
tem `Q = Infinity` e quantos tem `Q = null`. `RES-T-114` secao 7.4 e `RES-T-118` secao 7.2
registram que `Infinity` **nunca ocorreu** em 25 grades a 1 casa; `RES-T-118` secao 7.2 registra
que `null` ocorreu em 5 grades e 8 pares. Se os numeros de P2 baterem com a minha leitura, diga
que a proposta 3 esta errada e proponha a correcao; se baterem com a dela, diga que eu estava
errado. **Nos dois casos o numero vai publicado**, e nenhum dos dois lados e achado seu: o
achado e a medicao.

Cuidado com a assimetria que `RES-T-118` secao 7.2 ja nomeou: `p25 = 0` **descarta** o `W`,
`p25 = 0,1` da `Q` entre `48` e `88` e o **elege** argmax. As duas situacoes distam um decimo de
hora. A resolucao fina move essa fronteira, e mover uma descontinuidade nao e o mesmo que
suavizar uma curva.

### 4. SAIDA

`outbox/resultado.md` (obrigatoria); `outbox/propostas.md`, `outbox/codigo/*.js` e
`outbox/tabelas/*.txt`, `*.csv`, `*.json` (opcionais e autorizadas). O caminho valido da
entrega e `research/tarefas/T-120/outbox/`, e NAO `bundle/outbox/`, que contem apenas o
`MANIFESTO.md` da allowlist — `OP-179` mede que as duas ferramentas do fluxo ensinam caminhos
diferentes, e o executor de T-072 caiu nisso.

### 5. A CONTAMINACAO DO PRE-REGISTRO E ESTRUTURAL, E EU A DECLARO AQUI

**O lado esquerdo da resposta esta publicado num arquivo deste bundle.** `RES-T-118` secao 3
publica `POS_A`, `POS_Q` e a intersecao **por nome de grade** a 1 casa, e a secao 7.1 publica,
para as 12 grades da intersecao, a serie `s` do argmax, o `p25`, o `p75` e **quantos valores
estao em `0,1`**. Quem le a secao 7.1 sabe, antes de medir, quais grades tem valores no piso e
portanto quais sao candidatas a mudar sob resolucao fina.

Nao posso excluir `RES-T-118`: ela e a definicao do objeto, e os numeros `14`, `14` e `12` do
`objetivo` e do `criterio_de_morte` vem dela. Entao declaro o custo em vez de esconde-lo.

**Consequencias, e voce tem de carregar as tres:**

1. **o seu pre-registro nao e cego, e a entrega tem de dizer isso** — na forma da secao 1.1 de
   `RES-T-118`, que declarou contaminacao equivalente. Escreva a hipotese e a predicao mesmo
   assim: uma predicao registrada depois de ver a fonte vale menos, e vale zero se nao for
   registrada;
2. **a secao 7.1 de `RES-T-118` e um cross-check, nunca a medicao.** A medicao e o replay a
   partir da cadeia congelada, com o ground truth no output (papel, secao 3). Se o replay
   divergir dela, isso e **anomalia** (papel, secao 7) e vem ANTES de qualquer resultado;
3. **nada disto e achado seu.** Que `Q` divide pelo piso em `S12`, `S13` e `S14` e fato de
   `RES-T-118` secao 7.1; que `A` divide pelo piso em 11 de 14 e fato de `RES-T-116` secao 7.1.
   O que e novo e **o que acontece quando o piso sai** — e so isso.

### 6. O CRITERIO DE MORTE, E AS DUAS AMBIGUIDADES QUE EU RESOLVO ANTES DE VOCE MEDIR

O criterio, integral de `tarefa.md`:

> *se POS_A, POS_Q e a intersecao ficarem os tres a no maximo uma grade de distancia dos valores
> de resolucao 1 casa (isto e, POS_A entre 13 e 15, POS_Q entre 13 e 15, intersecao entre 11 e
> 13), entao o piso de `0,1 h` nao decide nenhum veredito desta linhagem, a secao 7.1 de
> RES-T-116 e a de RES-T-118 medem uma coincidencia sem consequencia, e a tarefa **falha** por
> medir uma sensibilidade que nao existe.*

**Ambiguidade A — o que e "a intersecao".** Duas leituras:

- **(i)** `POS_A_fino` interseccao `POS_Q_fino` — o paralelo direto do `12` de `RES-T-118`,
  que era `POS_A_1casa` interseccao `POS_Q_1casa`;
- **(ii)** `POS_A_1casa` interseccao `POS_Q_fino` — sugerida pelo titulo (*"quantas das 14
  sobrevivem"*).

**GOVERNA a leitura (i)**, por dois motivos: e a unica que mantem os tres numeros na mesma
resolucao, que e o que torna a comparacao com `14 / 14 / 12` uma comparacao; e e a que o
`objetivo` enuncia (*"reportar POS_A, POS_Q e a intersecao sob a resolucao fina"* — os tres sob
a resolucao fina).

**Ambiguidade B — o criterio e conjuncao ou disjuncao.** *"se ... ficarem os tres a no maximo
uma grade"* e **CONJUNCAO**: o criterio dispara sse os TRES estiverem dentro das faixas. Basta
UM fora para nao disparar. Isto e a leitura literal e e a que **menos** dispara, isto e, a que
**menos** protege quem propos a tarefa — o executor de T-118 propos isto acreditando que a
resolucao importa, e nao disparar e o resultado que **confirma** essa crenca. Escolho a leitura
literal e nao a conveniente, e registro que ela corre a favor da hipotese, para que o
`revisor-critico` possa medir essa escolha contra mim.

**Publique os numeros todos, sempre, dispare ou nao — e sao mais que tres:**

| quantidade | referencia a 1 casa |
|---|--:|
| `POS_A_fino`, com os nomes | 14 |
| `POS_Q_fino`, com os nomes | 14 |
| `POS_A_fino` interseccao `POS_Q_fino` **(GOVERNANTE)**, com os nomes | 12 |
| `POS_A_1casa` interseccao `POS_A_fino` — quantas das 14 sobrevivem **sob `A`** | 14 |
| `POS_A_1casa` interseccao `POS_Q_fino` — quantas das 14 sobrevivem **sob `Q`** | 12 |
| `POS_A_fino` menos `POS_A_1casa`, e o inverso | — |
| `POS_Q_fino` menos `POS_Q_1casa`, e o inverso | — |

As duas ultimas linhas da tabela existem porque **omitir as grades que a resolucao fina ACHA e
que a grossa nao achava seria silenciar** — o `objetivo` nao as pede, elas existem ou nao
independentemente disso.

**Isto nao altera o `criterio_de_morte`**, que fica valendo integral e literal. As duas leituras
so resolvem ambiguidades de clausula, e as resolvo antes de voce ver numero.

### 6.1 O TITULO DE `tarefa.md` ESTA TRUNCADO, E EU MEDI ONDE

Conferencia de igualdade de string entre a proposta 1 de `PROP-T-118` e `tarefa.md` de T-120
(`OP-138`), feita na montagem:

| campo | resultado | proposta | tarefa.md |
|---|---|--:|--:|
| `objetivo` | **IGUAL**, byte a byte | 586 B | 586 B |
| `criterio_de_morte` | **IGUAL**, byte a byte | 406 B | 406 B |
| titulo | **DIVERGE — truncado** | 129 B | 119 B |

O titulo da proposta termina em *"...quantas das 14 sobrevivem sob A e sob Q"*; o de `tarefa.md`
termina em *"...quantas das 14 sobrevivem sob"*. Faltam os 10 bytes finais. A causa esta em
`research/ferramentas/propor.js` linha 195, `title: p.titulo.slice(0, 120)`, e o corte de 120
caiu no meio de *"sob A e sob Q"*.

**Consequencia para voce, e ela e pequena mas real:** o titulo truncado perde *"sob A e sob Q"*,
que e a metade do enunciado que pede as DUAS estatisticas. O `objetivo`, que esta integro, pede
`POS_A`, `POS_Q` e a intersecao — as duas estatisticas estao la. **A montagem nao esta
bloqueada** e a tarefa e executavel: o que decide o escopo e o `objetivo` e o
`criterio_de_morte`, e os dois estao integros por igualdade de string. Registrado aqui para que
ninguem leia o titulo truncado como escopo. **Isto e material de proposta na sua `outbox`**, nao
de conserto seu: voce nao edita `propor.js` e nao edita `tarefa.md`.

### 7. PRE-REGISTRO OBRIGATORIO, E ELE E DE VOCE

O bundle fixa as GRADES, o FILTRO, o PISO, as ESTATISTICAS, os CONTROLES, o GROUND TRUTH e as
tres passagens. O que ainda e seu, e que tem de estar escrito e congelado por `sha256` ANTES do
primeiro numero derivado da cadeia:

- a hipotese na forma do papel secao 2, a predicao, o criterio de sucesso e o rigor pretendido
  — mais a declaracao de contaminacao da secao 5 acima;
- **a predicao NUMERICA para `POS_A_fino`, `POS_Q_fino` e a intersecao**, os tres, antes de
  medir. Voce ja viu a secao 7.1 de `RES-T-118` (11 de 14 sob `A` com `min_t s = 0,1`; 3 de 12
  sob `Q` com `p25 = 0,1`) e a secao 7.1 de `RES-T-116`. Preveja com esses numeros na mao e
  diga que os tinha;
- **o que voce fara se `A` ou `Q` mudarem de argmax sem que nenhum valor estivesse no piso.**
  A resolucao fina move TODOS os `s`, nao so os que estavam em `0,1`: um `s` de `2,7` a 1 casa
  vira `2,716` ou `2,684`, e razoes proximas de 1 podem trocar de lado por isso. `RES-T-118`
  secao 3.3 mede `S5` decidida por `1,4%` e a secao 3.4 mede `S8`, a grade critica, por `3,3%`.
  **Declare ANTES qual e a sua leitura de uma troca dessas** — ela e o mesmo mecanismo do piso
  ou e outro? — e depois meca quantas trocas caem em cada caso;
- **a decisao sobre o ARREDONDAMENTO das estatisticas, e ela NAO se re-decide.** `Q` cheia
  governa e `Qround` (2 casas) vai reportada ao lado; `A` cheia governa e `Around` (1 casa) vai
  ao lado. **Sao as decisoes de `RES-T-118` pre-registro 1.4 e de `RES-T-116` secao 1.5, e
  mante-las e o que faz desta tarefa uma variacao de UMA variavel.** Mudar tambem o
  arredondamento das estatisticas confundiria a medicao com a de T-118. Note a assimetria
  desconfortavel e diga-a: voce esta tornando `s` mais fino enquanto mantem `Around` a uma casa;
- **o desempate.** `ordenarPor` resolve empate pelo `W` **MENOR** (`C3`, `RES-T-106` secao 1.4).
  **A resolucao fina destroi empates**, que e precisamente onde o desempate agia: publique em
  quantos pares (grade, estatistica) havia empate a 1 casa e nao ha a 3, porque cada um desses e
  um lugar onde a regra de desempate **deixou de decidir** e a magnitude passou a decidir. Isso
  nao e o mesmo que o piso e nao pode ser somado a ele;
- **os denominadores de `m` divergem entre as duas estatisticas, e voce declara qual usa.**
  `calcularQ` conta `m` sobre os `s` nao nulos; `calcularA` filtra `s > 0`. Sao dois
  denominadores diferentes sobre a mesma serie, e **a resolucao fina pode mover o segundo**: um
  `s` que era `0` a 1 casa deixa de ser descartado por `calcularA` a 3 casas. Reporte, em P1 e
  P2, `nValidos` e `descartadas` por grade e por `W`. A guarda de `RES-T-106` secao 1.4
  (`m < 3`) e definida sobre o `m` de `calcularQ`. Reporte as DUAS leituras — **(a)** `C1` puro,
  que e o que o criterio de morte enuncia e portanto **GOVERNA**; **(b)** `C1` mais a guarda —,
  e se divergirem, a divergencia vai dita e nao escolhida. `RES-T-118` secao 3 mede que a 1 casa
  as duas COINCIDIRAM grade a grade; **isso e sobre a 1 casa e nao transfere**;
- **o que fara se `C1` reprovar TODOS os sete `W` de alguma grade** e **o que fara se admitir os
  sete**. `RES-T-118` secao 7.3 mede que a primeira borda **nao ocorreu** e que a segunda
  ocorreu em 5 grades — `G1`, `S18`, `S19`, `S20`, `S21`. **`C1` le so contagens, entao essas 5
  devem reaparecer identicas em P2** — a menos que M2 ocorra. **Se nao reaparecerem, isso e
  anomalia, e o suspeito nomeado e M2.**

### 8. AS GRADES — PRE-REGISTRADAS E FECHADAS

"As MESMAS 25 grades", no `objetivo`, significa exatamente as 25 de `RES-T-114`, e nenhuma
outra. **Voce nao acrescenta grade depois de ver numero, e nao remove nenhuma.** Elas estao
definidas EM CODIGO no instrumento congelado (constantes `G1`, `G2`, `G3`, `S`, `GRADES`) e por
extenso em `RES-T-114` secao 2.2. (`medicao.txt` de T-114 **nao esta neste bundle** — ver
Exclusoes; as duas formas acima bastam e a conferencia contra o `DEFINIDOR` e impressa pelo
proprio programa.)

- **G1** — extensao temporal, 6 instantes de `2026-08-25T06:00:00Z` a `2026-08-26T12:00:00Z`;
- **G2** — fase deslocada, 5 instantes, `15:00Z` de 20 a 24/ago;
- **G3** — varredura densa, 26 instantes, `03/09/15/21:00Z` de `2026-08-20T03:00Z` a
  `2026-08-26T09:00Z`. **G2 esta contido em G3**;
- **S1..S22** — familia deslizante, `S_k` = os instantes de indice `k` a `k+4` de G3. **As 22
  janelas se sobrepoem e NAO sao independentes** — 4 dos 5 instantes sao comuns a janelas
  vizinhas. Reporte-as como uma FAMILIA, com o numero de janelas DISTINTAS e o numero de
  EPISODIOS distintos, e nunca como 22 medicoes independentes (`RC-T-107` achado 1). Isto vale
  igual para `POS_A_fino`, `POS_Q_fino` e a intersecao: **uma intersecao de 12 janelas pode ser
  um episodio so**, e dize-lo e obrigatorio. `RES-T-118` secao 3.5 conta **2 episodios** nas 12
  a 1 casa; a contagem de episodios da resolucao fina e sua e tem de ser refeita, nao herdada.

O conjunto DEFINIDOR — os instantes que participaram da definicao de `A` ou de `Q`, e por isso
proibidos aqui — esta em codigo na constante `DEFINIDOR` do instrumento congelado, e `RES-T-114`
secao 2.2 registra que a intersecao com as 25 e VAZIA, com **colisoes: NENHUMA**. O seu programa
**repete** essa conferencia — a funcao ja esta no instrumento e a secao 1 do `main()` ja a
imprime. `RES-T-047`, a fonte por extenso dos oito pontos da primeira metade do definidor, **nao
esta neste bundle** (ver Exclusoes): a conferencia e verificavel pelo codigo congelado, e nao
pela prosa da origem.

Para cada grade: `s = media_recente_horas` sobre o estado que e `vazao.gargalo` NAQUELE instante
(leitura "top-1 movel" de `RES-T-106` secao 1.6); `Q(W) = P75/P25` sobre os instantes com `s`
nao nulo, com quantil tipo 7 (`RES-T-107` secao 1.3); `A(W) = max_t s / min_t s` sobre os `s`
estritamente positivos; `C1` admite `W` sse `mediana_t n(W,t) >= 10`. Marque `W = 0,5d` em toda
tabela em que ele aparecer (`RC-T-106` achado 3 obriga).

### 9. GROUND TRUTH, OBRIGATORIO E NO OUTPUT (papel, secao 3)

Seu programa **comeca** reproduzindo, em **P1**, a partir da cadeia congelada e de mais nada, a
grade primaria ja publicada (`12:00Z` de 20 a 24/ago), e imprime a comparacao celula a celula.
Sao as **82 celulas** que `verificarGroundTruth` ja confere:

- **de `RES-T-107` secao 3.2, o ground truth de `Q`:** `Q(W)` =
  **`1,71 / 1,74 / 3,75 / 3,13 / 1,07 / 1,60 / 2,15`** para `W = 0,5 / 1 / 2 / 3 / 5 / 7 / 10`,
  e `m` = `2 / 3 / 4 / 5 / 5 / 5 / 5`;
- **de `RES-T-106` secao 3, o ground truth de `C1`:** `mediana_t n(W,t)` =
  `0 / 6 / 18 / 28 / 44 / 56 / 77` e o veredito `ABAIXO / ABAIXO / ok / ok / ok / ok / ok`. O
  admissivel por `C1` na grade primaria e `{2, 3, 5, 7, 10}`;
- **de `RES-T-106` secao 4:** `A(W)` = `3,2 / 2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5` e a cobertura
  mediana `0,000 / 0,059 / 0,198 / 0,287 / 0,450 / 0,554 / 0,871`.

**O `objetivo` obriga a ordem, e ela nao e negociavel:** *"a tarefa tem de reproduzir 82 de 82
na resolucao de 1 casa PRIMEIRO, e so entao trocar a constante, senao nao ha como distinguir
efeito de bug."* Falhou P1, **nenhum resultado deste programa vale** (papel, secao 3). Em P2 a
mesma tabela sai como DIFERENCA, com a leitura pre-registrada da secao 3.2 acima (68 identicas,
14 livres).

**Declaro, para que voce nao leia um sucesso de P1 como confirmacao independente:** estas
celulas ja foram reproduzidas quatro vezes — pelo executor de T-114 (68 de 68), pelo critico de
`RC-T-114` por implementacao independente (68 de 68), pelo executor de T-116 (82 de 82) e pelo
executor de T-118 (82 de 82). Reproduzir de novo **nao e resultado**; falhar em reproduzir e que
seria.

**Cross-check obrigatorio:** `POS_A`, `POS_Q` e a intersecao de P1 tem de bater, **por nome de
grade**, com `RES-T-118` secao 3: `POS_A` = `G3, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15,
S16, S17, S22`; `POS_Q` = `G3, S1, S5, S6, S7, S8, S11, S12, S13, S14, S15, S16, S17, S22`;
intersecao = `G3, S6, S7, S8, S11, S12, S13, S14, S15, S16, S17, S22`. Cada divergencia e
anomalia e vem antes de qualquer numero de P2.

### 10. OS CONTROLES, PRE-REGISTRADOS

- **N0 — controle de estrutura, dedutivo e sem seed.** Em cada uma das 25 grades e em cada
  passagem, reporte, no eixo `W` ordenado `0,5 < 1 < 2 < 3 < 5 < 7 < 10`: o indice do argmax de
  `Q`; o indice do argmax de `A`; o indice do CORTE de `C1` (o menor `W` admissivel); e se o
  corte esta a esquerda ou a direita de cada um dos dois argmax. **Atencao a `RC-T-116` achado
  3**, que mede que a linha *"corte a esquerda do argmax"* do instrumento conta `11` onde
  estritamente a esquerda sao `9`, porque o teste e `<=` e nao `<`. Se voce reusar essa linha,
  conserte-a ou reporte as duas contagens separadas; herda-la sem dizer seria repetir um defeito
  ja medido;
- **N0-fino — e este e o controle proprio desta tarefa, e ele e o mais importante.** A pergunta
  *"a resolucao decide?"* tem um controle dedutivo obvio: **quantos dos `s` mudam de valor entre
  P1 e P2, e quanto.** Publique, sobre todas as 25 grades x 7 `W` x todos os instantes: quantas
  celulas `s` sao identicas nas duas resolucoes; a distribuicao do desvio relativo das que
  mudam; quantas estavam exatamente em `0,1` a 1 casa e o que viraram (minimo, mediana, maximo);
  e quantas estavam em `0`. **Sem isto, um resultado nulo e ambiguo** entre *"a resolucao nao
  importa"* e *"a resolucao mal mudou os dados"* — e distinguir os dois e barato e obrigatorio;
- **N1 — modelo nulo por permutacao de rotulo, com PODER medido (papel, secao 4; `OP-118`).**
  Em cada grade, embaralhe os sete valores `s(W,t)` ENTRE os `W`, dentro de cada instante `t`
  separadamente. **Mantenha `n` — e portanto `C1` — REAL, nao permutado.** Recompute o argmax.
  `theta` = fracao de seeds em que o argmax cai num `W` que `C1` reprova. **Essa fracao E O
  PODER do teste**: se sob o nulo o argmax quase nunca cai num `W` reprovado, entao "cair" no
  dado real diz pouco. **20 seeds no minimo** (papel, secao 4); o instrumento congelado usa
  `SEEDS = 200` e reusar esse valor e legitimo. Rode N1 em P1 **e** em P2 e compare: **se
  `theta` mudar com a resolucao, o proprio nulo e sensivel a regua**, e isso e resultado sobre o
  instrumento e nao sobre a fila. Declare ANTES de rodar qual `theta` voce considera poder
  suficiente; o piso de 20 seeds resolve no maximo o percentil 95, e se o seu limiar exigir p99
  voce sobe o numero ANTES de rodar, nao depois;
- **`RC-T-116` achado 2 e VINCULANTE contra a leitura de qualquer `delta`.** Ele mede que o
  `delta` de `RES-T-116` nao discrimina entre *"`C1` interage com a selecao"* e *"a regua quebra
  justamente onde `C1` corta"*, porque N1 destroi a associacao entre `W` e `s` que a secao 7.1
  identifica como artefato de `horas()` — logo um `delta` positivo e **predito** pela explicacao
  rival. Se voce computar um `delta` analogo, o mesmo recuo vale. **Nesta tarefa, porem, o que
  separa as duas leituras E a variavel manipulada:** a resolucao fina remove o artefato de
  `horas()` diretamente, sem passar pelo nulo. Diga isso, e diga que e a primeira tarefa desta
  linhagem em que o recuo de `RC-T-116` achado 2 tem uma resposta em vez de so um limite;
- **`RC-T-114` achado 2** obriga que, se o seu criterio de sucesso tiver a forma *"existe pelo
  menos uma grade em que ..."*, voce publique ao lado do carimbo a probabilidade de satisfaze-lo
  sob N1 — com a ressalva de que as 25 grades nao sao independentes e que por isso o numero e
  indicativo e nao um teste;
- **os controles de dependencia do papel secao 4** (shuffle, jitter `sigma = 0,1`, sensibilidade
  a binning) **nao se aplicam**: nao ha medicao de dependencia aqui — nem correlacao, nem
  informacao mutua, nem `R2`, nem qui-quadrado. Diga isso na entrega em vez de omitir.
  **Cuidado com uma leitura falsa que esta perto:** "sensibilidade a binning" do papel e sobre
  histograma de uma medicao de dependencia; a resolucao de `horas()` e quantizacao da variavel
  medida. Sao coisas diferentes e chamar uma de outra seria confundir o leitor.

### 11. O QUE JA E SABIDO, E QUE VOCE NAO PODE APRESENTAR COMO ACHADO NOVO

- **que `A` divide pelo piso e de `RES-T-116` secao 7.1** — 11 dos 14 argmax de `A` com
  `min_t s = 0,1`, nomeadas: `G3`, `S8`, `S9`, `S10`, `S11`, `S12`, `S13`, `S14`, `S15`, `S16`,
  `S17`. As outras tres — `S6`, `S7`, `S22` — tem `min_t s` de `1,0`, `1,0` e `8,0`;
- **que `Q` TAMBEM divide pelo piso e de `RES-T-118` secao 7.1** — `S12`, `S13` e `S14` tem
  `p25 = 0,1000` exato, e `Q` vale `88`, `79,25` e `48`. A regra e aritmetica e ja esta provada
  la: com quantil tipo 7 sobre `m` pontos, `p25` cai na posicao `h = (m-1)/4`, logo `h <= 1`
  para `m <= 5`, e `p25` pousa no piso sempre que ao menos DOIS dos `m` validos estao em `0,1`.
  `S16` escapa com 1 de 2 porque com `m = 2` o quantil interpola. **Voce nao esta descobrindo
  isto: e a premissa desta tarefa desde a montagem**;
- **a leitura `9 de 14`** — `RES-T-118` secao 7.1 ja publicou que, das 12 da intersecao, 3
  sobrevivem sob um `Q` que e ele proprio divisao pelo piso, e que a leitura limpa seria `9`.
  Ela esta marcada la como **POST-HOC** e como proposta, nunca como veredito. **Se a sua medicao
  de P2 der 9, isso NAO e "confirmar o 9 de 14"**: aquele numero foi construido depois de ver o
  resultado e por uma regra diferente (contar grades sem piso), enquanto o seu vem de recomputar
  sem o piso. Coincidencia numerica entre uma contagem post-hoc e uma medicao pre-registrada e
  coincidencia ate que se meca que as grades sao as MESMAS — entao compare por NOME, nao por
  contagem, e diga qual dos dois casos e;
- **`A` esta declaradamente quebrada como regua** — `RES-T-106` secao 7.2 contra o proprio
  autor, `RC-T-106` achado 3, e a decisao de `RC-T-106` sobre a proposta 2, que registra
  `A(1d) = A(2d) = A(3d) = 495x` na grade secundaria com a frase *"tres janelas diferentes com
  amplitude identica ao decimo nao e medida de janela"*. **Foi por isso que T-107 existiu e `Q`
  foi criada**;
- **perturbar `s` na escala do arredondamento JA FOI FEITO, e por duas tarefas — e as duas
  estao FORA deste bundle (ver Exclusoes), entao o que segue voce cita como DESENHO e nunca
  como numero.** `RES-T-115` e
  o registro canonico e pre-registrado da perturbacao de `0,05 h` — *"exatamente meio passo do
  arredondamento"*, palavras do `objetivo` de T-115 — sobre o argmax de `Q` em `S19` e `S20`, e
  `T-117` estendeu a escada ate localizar a travessia de `0,50`. **A diferenca entre aquilo e
  isto e conceitual e voce tem de escreve-la:** T-115 e T-117 ADICIONAM ruido aleatorio em torno
  do valor arredondado; T-120 REMOVE o arredondamento e revela o valor verdadeiro. Ruido nao e
  desquantizacao — o primeiro e simetrico e aleatorio, o segundo e deterministico e enviesado
  para onde o `Math.round` empurrou. Alem disso T-115 e T-117 medem sob `C2`, e esta tarefa mede
  sob `C1`. **Nao apresente a sensibilidade a escala de `0,1 h` como achado novo**; o que e novo
  e o efeito da desquantizacao sobre `POS_A`, `POS_Q` e a intersecao;
- **`RC-T-115` (`maior`, ABERTA), tambem fora do bundle, julga que o resultado governante de
  `0,05 h` e deterministico
  por aritmetica**, o que limita quanto a robustez medida de `Q` pode ser lida como robustez em
  geral, e portanto quanto dela voce pode invocar;
- **`RC-T-106` achado 5** mede que em T-106 `C1` era *"inalcancavel por construcao"*. Em T-116,
  T-118 e T-120 esse acoplamento nao existe. Isso e o que torna a medicao possivel; **nao e
  resultado**;
- **o regime esta caracterizado e a caracterizacao esta CORRIGIDA.** `RES-T-114` secao 7.5
  chamou `S17` a `S20` de *"uma inundacao da fila"*; `RC-T-114` achado 1 (`maior`, ABERTO) mede
  sobre a mesma cadeia que **nao houve inundacao**: maior lacuna de `64,04 h` (de
  `2026-08-22T00:27:46,386Z` a `2026-08-24T16:30:10,873Z`), `3,03x` a segunda (`21,15 h`);
  `2026-08-23` com ZERO eventos. Os 374 eventos da janela sao backlog **drenando** — um
  **transiente de retomada de uma parada**. **Use a caracterizacao do parecer, nao a da
  entrega.** Se algum resultado seu cair nos indices 17 a 24 de G3, ele vive nesse transiente e
  dizer isso e obrigatorio;
- **`RC-T-113` achado 1** mede que filtrar-e-maximizar e maximizar-no-restrito sao a MESMA
  operacao para regra binaria — vale identico para `C1` mais `C3`, com `Q` ou com `A`. O parecer
  nao esta neste bundle (ver Exclusoes) e o que ele obriga esta escrito aqui.

### 12. OS NUMEROS DE REFERENCIA SAO ELES PROPRIOS INSTAVEIS, E OS PARECERES QUE MEDEM ISSO ESTAO ABERTOS

`RC-T-116` achado 1 (`maior`, **ABERTO**) mede, sobre a mesma cadeia congelada e o mesmo
`medirGrade`, que a contagem de grades positivas sob `A` varia com o piso de `C1`:

| piso | grades positivas | quais |
|--:|--:|---|
| 9 | **9** | S6, S7, S8, S9, S10, S12, S13, S14, S16 |
| **10** | **14** | G3, S6 a S17, S22 |
| 11 | 15 | G1, G3, S6 a S17, S22 |

**5 das 14 tem `mediana_t n` do argmax exatamente `9`** — `G3`, `S11`, `S15`, `S17`, `S22`.

O que isto obriga: **o `14` do seu `objetivo` e do seu criterio de morte e um numero medido no
piso `10`, e ele nao e robusto a um degrau.** Voce **nao varre o piso** — isso e `T-119`, hoje
em `contexto_pronto`, e varrer aqui seria alargar o escopo depois de aceitar (papel, secao 10).
Voce fixa o piso em `10`, mede, e **declara na entrega, antes do veredito, que os tres numeros
de referencia herdam uma fragilidade medida e aberta**. Se o seu resultado depender de uma das
cinco grades de margem `9`, isso vai dito com o nome da grade.

E ha uma segunda fragilidade, mais perto: **`RES-T-118` secao 3.4 mede que a intersecao de `12`
tem margem de `3,3%` em `S8`** — uma unica grade a menos e o criterio de morte de T-118 nao
teria disparado. O seu `12` de referencia e, portanto, um numero de margem fina, e a resolucao
fina e exatamente o tipo de perturbacao que uma margem de `3,3%` nao suporta. **Isto nao e
predicao minha e nao decide nada** — e um fato publicado que voce tem de citar quando comparar
contra o `12`.

### 13. FONTES MUTAVEIS, DECLARADAS (`OP-336`)

Cada uma esta congelada por `sha256` neste bundle, com `origem_estado` declarado na linha de
`## Arquivos`. **CITE SECAO E VALOR em todo numero que vier delas.**

| fonte | tarefa produtora | estado na montagem | parecer aberto contra ela |
|---|---|---|---|
| `RES-T-118`, instrumento, `PROP-T-118` | T-118 | **`falhou` (MUTAVEL)** | `RC-T-118` |
| `RES-T-116` | T-116 | `concluida` (imutavel) | `RC-T-116`, `maior`, aberta |
| `RES-T-114`, cadeia congelada | T-114 | `concluida` (imutavel) | `RC-T-114`, `maior`, aberta |
| `RES-T-107` | T-107 | `concluida` (imutavel) | `RC-T-107`, `maior`, aberta |
| `RES-T-106` | T-106 | `bloqueada` (MUTAVEL) | `RC-T-106`, **bloqueante**, aberta |
| `RES-T-072` | T-072 | `bloqueada` (MUTAVEL) | `RC-T-072`, **bloqueante**, aberta |

**T-118 esta `falhou`, e `falhou` NAO e imutavel** para `montar-contexto.js` (so `concluida` e
`cancelada` sao). Declaro que congelei conscientemente uma fotografia mutavel de 2026-08-27, que
e o que a porta da ferramenta exige. **E declaro o que `falhou` significa aqui, porque a leitura
errada e facil e cara:** T-118 falhou **por criterio de morte pre-registrado**, isto e, a
medicao foi valida e o resultado negou a hipotese do executor. Nao e `erro` (papel, secao 8) e a
medicao **nao** esta invalidada. Tratar `RES-T-118` como entrega descartada seria erro de
leitura seu.

**T-116 mudou de estado desde a montagem de T-118**, de `em_conformidade` para `concluida`, e o
`sha256` de `RES-T-116` **nao mudou** (`6b24110a...` nas duas montagens): a entrega estabilizou.

**Nao ha parecer bloqueante aberto contra T-120.** Os dois bloqueantes (`RC-T-106`, `RC-T-072`)
sao contra ancestrais. `C1`, o filtro desta tarefa, e definido em `RES-T-106` secao 1.4, isto e,
numa entrega cujo veredito esta sob parecer bloqueante aberto, e o piso `10` vem de `RES-T-072`,
idem: **se `RC-T-106` ou `RC-T-072` derrubarem as suas origens, o filtro que T-120 aplica muda
de definicao e este resultado cai junto.** A secao 1 da entrega tem de dizer o que isso custa,
ANTES de qualquer numero, e nao enterrar o custo nas limitacoes.

### 14. PORTAO DE PRECEDENCIA (papel, secao 0.2) — o que a montagem olhou e o que achou

Busca por **constante e termo tecnico exato**, nao por tema, sobre
`fontes-legadas/brain/REGISTRY.md` (285 linhas), `fontes-legadas/brain/.research/STATE.md` (70)
e `fontes-legadas/brain/.research/RETRACTIONS.md` (21), os tres congelados neste bundle.

Termos buscados um a um com `grep -icF`, **todos com ZERO ocorrencias nos tres arquivos**:
`P75/P25`, `P75`, `P25`, `quantil`, `quantile`, `Q(W)`, `A(W)`, `mediana_t`, `n(W,t)`,
`media_recente_horas`, `vazao.gargalo`, `argmax`, `interquartil`, `IQR`, `horas()`,
`Math.round`, `arredond`, `0,1 h`, `0.1 h`, `resolucao`, `resolução`, `piso`.

Termos buscados com `grep -icE`, com as grafias LaTeX incluidas por causa de `OP-093`:
`janela|window` 0, `filtro` 0, `retrospectiv` 0, `fila|gargalo` 0, `amplitude` 0,
`granularidade` 0, `sensibilidade` 0, `precis[aã]o num[eé]rica` 0,
`P_\{?75|P_\{?25|Q_\{?3|Q_\{?1` **0** (as formas LaTeX dos quantis — e o corpus TEM ambiente
matematico, `C-109` usa `\text{}` e `\sum`, entao o negativo aqui nao e artefato de o corpus nao
ter LaTeX). Nao-zero: `selecao|seleção` **2**, `criterio|critério` **1**,
`discretiza|discretiz` **2**, `round|floor|ceil` **4**, `milissegundo|millisecond|ms\b` **27**.

**As nao-zero foram lidas uma a uma:**

- os **27** de `ms\b` sao **falso positivo integral**: sao a palavra `Claims` nos cabecalhos do
  `REGISTRY.md`. Registro o numero bruto e a leitura, porque uma lista de termos que casa por
  substring e tao artefatual quanto uma que perde a grafia (`OP-074`, `OP-093`);
- `criterio` e `REGISTRY.md` linha 166, claim `C-043` sobre o resto do crivo, na frase
  *"critério prévio"*;
- `selecao` e `discretiza` sao as retratacoes `R-01` (`REGISTRY.md` linha 221 e
  `RETRACTIONS.md` linha 4) e `R-05` (`REGISTRY.md` linha 225 e `RETRACTIONS.md` linha 8);
- `round|floor|ceil` sao `floor()` em `R-01` e `R-02`, e nada mais.

**Tema nao aparece: registrado que a montagem olhou.** `C1`, `C3`, `A`, `Q` e `W` sao objetos da
plataforma de pesquisa, criados em `research/` a partir de T-072; `R-01`, `R-02` e `R-05` sao
objetos de teoria dos numeros — `delta` de Cramer, coordenadas multiplicativas, informacao mutua
sobre gaps de primos. **Nenhuma constante e nenhum termo tecnico coincide, e a rota de
precedencia esta limpa.** Ausencia de precedente **nao** prova originalidade (papel, secao 0.2)
— e esta tarefa nao afirma originalidade nenhuma: ela replica um instrumento publicado sobre um
filtro publicado, trocando a resolucao.

**MAS declaro um achado do portao que nao e precedencia e que seria desonesto omitir.** A
retratacao **`R-05`** — *"Coord. Multiplicativas I.M. 67x"*, retratada em mai/2026 com o motivo
*"99.8% artefato de discretizacao"* — e um **precedente METODOLOGICO exato desta tarefa**: um
resultado deste mesmo projeto ja morreu por ser artefato de discretizacao, e T-120 e literalmente
a pergunta *"este e artefato de discretizacao?"* feita a tempo. `R-01` e `R-02` sao da mesma
familia (*"vies e `floor()` + p impar"*, *"convergencia trivial de `floor`"*). **Isto nao e
precedente sobre o OBJETO** — o objeto de `R-05` sao coordenadas multiplicativas de gaps de
primos e o desta tarefa e a fila de tarefas — e portanto **nao** dispara nenhuma das tres regras
da secao 0.2. Vai registrado porque o papel manda registrar o que a montagem olhou, e porque um
executor que nao souber que este projeto ja perdeu tres claims para artefato de arredondamento
vai calibrar mal a propria cautela. **Nao o cite como evidencia sobre `A`, `Q` ou `C1`: ele nao
mede nada disto.**

No lado `research/`, a montagem conferiu que T-120 **nao e duplicata**: `T-115` (`concluida`) e
`T-117` (`em_conformidade`) perturbam `s` com ruido na escala do arredondamento, sob `C2` e so
em `S19`/`S20`; `T-119` (`contexto_pronto`) varre o piso de `C1` com a resolucao FIXA. **Nenhuma
remove o arredondamento.** A variavel que T-120 move — a resolucao do instrumento, com o piso e
a estatistica fixos — e ortogonal a que T-119 move e diferente em especie da que T-115 e T-117
movem (secao 11).

### 15. NUNCA

Escrever em `legacy/`, `obsidian/` ou `fontes-legadas/` (a raiz legada; `montar-contexto.js`
aceita os tres prefixos e `fontes-legadas/` e o atual); promover claim; integrar a propria
entrega; confirmar as proprias propostas; criar tarefa ou oportunidade direto — voce **PROPOE**,
em `outbox/propostas.md` (papel, secao 9.5), e quem cria e o revisor.

### 16. LEASE

A claim lease nasce com 5 min e a transicao para `executando` a renova por 4 h no mesmo token.
`OP-446` mede que ela expirava no meio de tarefa longa. Renove antes de escrever a entrega se a
execucao passar da janela; a expiracao nao invalida a medicao (que e determinista sobre a cadeia
congelada), mas invalida a transicao.

### SE O CRITERIO DE MORTE DISPARAR

Se os TRES numeros de P2 caírem nas faixas (`POS_A` entre 13 e 15, `POS_Q` entre 13 e 15,
intersecao entre 11 e 13, leitura (i) governante — secao 6): entregue em `resultado_entregue`,
declare que a medicao disparou, **nao** acrescente grade, **nao** troque de leitura para
escapar, **nao** troque para P3 porque o numero dela e mais conveniente, e **nao** tire a
conclusao de arquitetura que o enunciado oferece — decidir sobre `C1`, sobre `horas()` ou sobre
a linhagem e de outro papel. Registre a medicao e pare ali; a transicao terminal com
`--por-criterio-de-morte` e do `revisor-critico`.

E o simetrico, que e igualmente vinculante: **se o criterio NAO disparar, isso nao promove
nada.** `passou` significa apenas que a execucao satisfez o criterio pre-registrado (papel,
secao 8) — nao que o piso de `0,1 h` explica a linhagem, nao que `RES-T-116` ou `RES-T-118` estao
erradas, e nao que `C1` deve mudar.

SENTINELA-T-120-INSTRUCOES-COMPLETAS

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| T-114.outbox.cadeia-congelada | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | A UNICA ENTRADA DO REPLAY. 1.296 linhas, 57.505 B, 114 tarefas; primeira linha `T-001,2026-08-11T20:57:50.063Z,`, ultima `T-114,2026-08-26T14:05:36.457Z,montando_contexto`. Guarda os timestamps em MILISSEGUNDOS, que e o que torna a resolucao fina possivel sem dado novo. Confira o `sha256` antes de medir e aborte se divergir |  |
| T-118.outbox.instrumento | research/tarefas/T-118/outbox/codigo/medir-c1-q-selecao.js | 4218c32dba2b18e199553404f55d1313e7a3620fab283ecf5b4be77adc885397 | O INSTRUMENTO, e ele ja contem tudo: `horas` (linha 47, **a constante que esta tarefa varia**), `vazaoAsOf` (linha 58, com a chave de ordenacao de `gargalo` na linha 101 e `s` na linha 114), `mediana`, `GRADE_W`, `quantil7`, `calcularQ` (com `Q` infinito quando `p25` e zero), `calcularA` (com `A` cheia e `Around`), `ordenarPor` (desempate por `W` menor), `mulberry32`, `embaralhar`, `medirGrade` (computa `A` e `Q` por `W`, mais `minS`, `maxS`, `Qround`), `n1Q`, `posQNuloDeUmSeed`, `verificarGroundTruth` (82 celulas), e as constantes `G1`, `G2`, `G3`, `S`, `GRADES`, `DEFINIDOR`, `POS_A_PUBLICADO`, `COM_PISO_RESOLUCAO`, `SATURADAS_PUBLICADO`. `PISO_C1 = 10` na linha 38, `SEEDS = 200` na linha 39. Escreve so em `stdout`. NAO roda de dentro de `bundle/arquivos/`: a linha 35 resolve `BUNDLE` a partir de `__dirname/../../bundle` — copie para `outbox/codigo/` de T-120. MUTAVEL | falhou |
| RES-T-118 | research/tarefas/T-118/outbox/resultado.md | f807fdf14629888e7495fd921d24bfb8c8c741805bc14f36361710addceaf55f | a entrega-mae e a fonte dos tres numeros de referencia. Secao 1.4 a decisao de arredondamento de `Q`; 1.5 as bordas; 2.1 A ANOMALIA DE PROCESSO em que a primeira versao do programa falhou o ground truth (21 de 82) por reescrever em vez de copiar — leia antes de tocar no instrumento; 2.2 o ground truth de 82 celulas; **secao 3 publica `POS_A = 14`, `POS_Q = 14` e a INTERSECAO = 12 por nome de grade** — cross-check obrigatorio de P1; 3.2 as duas que caem e por que; 3.3 as duas que entram e a margem de `1,4%` de `S5`; 3.4 a margem de `3,3%` de `S8`, a grade critica; 3.5 os 2 episodios; 4 o N0; 5 o N1, o poder e o recuo do `delta`; **7.1 e a razao de esta tarefa existir** — `S12`, `S13` e `S14` com `p25 = 0,1000` e a regra aritmetica `h = (m-1)/4`; 7.2 as bordas `Infinity` e `null` medidas; 7.3 as 5 saturadas; 7.4 a troca de gargalo entre instantes. MUTAVEL (`falhou` por criterio de morte, NAO por erro) | falhou |
| RC-T-118 | research/revisoes/RC-T-118-o-veredito-12-de-14-reproduz-byte-a-byte-e-sobrevive-a-guard.md | 3bf21b25f5b1fa8f78a71ea133223684ea4b5135a2d128a4104dad086300430d | o parecer contra a entrega-mae. Entra porque `RES-T-118` e a fonte dos tres numeros que esta tarefa compara, e parecer sem alvo — ou alvo sem parecer — fica nao-avaliavel por construcao (`OP-133`). Leia-o antes de tratar qualquer numero de `RES-T-118` como firme |  |
| PROP-T-118 | research/tarefas/T-118/outbox/propostas.md | c25af2ce00cdb02ebcc7b3c99c1f824cc4486fa4ad281ddc5ba332c520c2c6b5 | o texto integral da proposta 1 que virou T-120, escrita pelo executor de T-118 e confirmada por `agente-3`. Serve a tres conferencias: (a) que `objetivo` e `criterio_de_morte` de `tarefa.md` sao identicos por igualdade de string ao bloco da proposta e que **o TITULO nao e** (Instrucoes secao 6.1, `OP-138`); (b) que a proposta descreve a mudanca como *"uma linha"*, e as Instrucoes secao 3.1 medem que sao duas com efeitos distintos; (c) **a proposta 3 afirma que resolucao mais fina torna `p25 = 0` MAIS provavel** — Instrucoes secao 3.3 registra a leitura oposta e manda medir. MUTAVEL | falhou |
| RES-T-116 | research/tarefas/T-116/outbox/resultado.md | 6b24110ac6f29773b5c38e61f662ab35cc9e11e2480203e55a3aa99d953d8037 | a avo e a fonte de `POS_A`. Secao 1.5 a decisao de arredondamento de `A`; 2.1 o ground truth de 82 celulas; secao 3 a tabela das 25 grades com a coluna `admissiveis` de `C1`; 3.1 nomeia as 14 grades de `POS_A`; 4 o N0 ja medido (contiguo e sufixo 25 de 25); **7.1 e a origem de toda a linhagem do piso** — 11 de 14 argmax de `A` com `min_t s = 0,1`, e a proposta de `Q` como remedio que `RES-T-118` 7.1 mediu ser parcial; 7.4 o argmax cheio contra o arredondado de `A`; 7.5 que `min_t s = 0` nao ocorreu; 7.6 que `S19` e `S20` sao saturadas sob `C1` |  |
| RC-T-116 | research/revisoes/RC-T-116-a-fragilidade-do-piso-10-foi-instrumentada-so-no-sentido-que.md | c643e0ed638caf7aaa722bc3db5605958f26efe12cfe32b8d6c8ad73d5b163a9 | parecer `maior` ABERTO contra a avo. **Achado 1** mede a curva do piso — 9 grades no piso 9, 14 no 10, 15 no 11 — e nomeia as 5 de margem `9` (`G3`, `S11`, `S15`, `S17`, `S22`), o que torna o proprio `14` instavel (Instrucoes secao 12); **achado 2** e vinculante contra a leitura de qualquer `delta`; achado 3 mede o `<=` da linha *"corte a esquerda"*; achado 4 mede que o gargalo troca dentro de 5 das 14 |  |
| RES-T-114 | research/tarefas/T-114/outbox/resultado.md | 85e57edee21c448d0ba4608185f8462cacf06d7c31c8425c3e7c875c68f09bfc | a bisavo, e a fonte das 25 grades. Secao 1.3 a ordenacao e o desempate; 1.4 os casos de borda; 2.1 o ground truth de 68 celulas; **2.2 as 25 grades por extenso e a conferencia contra o definidor (colisoes: NENHUMA)**; secao 3 o argmax de `Q` e o segundo nas 25 grades; 3.1 que `S19` e `S20` sao as positivas sob `C2`; 7.3 que `A` explode onde `Q` nao se move; 7.4 que `Q` nunca foi infinito |  |
| RC-T-114 | research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md | f73a0769fb879875fe54164c9036630ca19532cfa6a2a9ab25858c67dd798159 | parecer `maior` ABERTO contra a bisavo. Achado 1 corrige a caracterizacao do regime — parada de `64,04 h`, `3,03x` a segunda, backlog drenando e nao fila inundando —, e e a caracterizacao que voce tem de usar; achado 2 obriga a publicar a probabilidade do criterio de sucesso sob o nulo quando ele tem a forma *"existe pelo menos uma grade"*; achado 3 mede a rival do arredondamento caindo 1000 de 1000 sobre `Q` |  |
| RES-T-107 | research/tarefas/T-107/outbox/resultado.md | 18d20c673d84d3e65ccf0f4b448152ab630007c00ef13f95b8b03b668c5d6c19 | **a FONTE NORMATIVA de `Q`.** Secao 1.3 define `Q = P75/P25` e o quantil tipo 7 com a formula fechada — a formula que a regra `h = (m-1)/4` de `RES-T-118` 7.1 usa; secao 3.2 publica `Q(W)` e `m` da grade primaria, que sao celulas do ground truth obrigatorio; a tarefa inteira existiu porque `A` foi medida instavel |  |
| RC-T-107 | research/revisoes/RC-T-107-a-diferenca-de-ordenacao-da-grade-primaria-vem-inteira-do-re.md | ef6d7d246fc7de16a4260b3c50406e68ec2a4976f8f6c8cac401c9a44b32e50b | parecer `maior` ABERTO contra a fonte normativa de `Q`. Achado 1 mede que grades que compartilham instantes nao sao corroboracao independente — e a regra que obriga a reportar `S1` a `S22` como familia e a contar EPISODIOS, e que alcanca tambem a contagem da intersecao |  |
| RES-T-106 | research/tarefas/T-106/outbox/resultado.md | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | a FONTE NORMATIVA de `C1`, `C2`, `C3`, do desempate por `W` menor e da guarda de 3 instantes (secao 1.4); 1.3.1 a 1.3.3 a grade de `W` e as duas grades definidoras; 1.6 a leitura top-1 movel, que e a definicao de `s`; **secao 3 publica a mediana de `n` por `W` e o veredito de `C1` na grade primaria — o ground truth de `C1`**; secao 4 a cobertura mediana e `A(W)`; 7.2 registra a instabilidade de `A` contra o proprio autor. MUTAVEL | bloqueada |
| RC-T-106 | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | ba799723c655f8656dc1ed2dab68b97647c8f595c676adf03d3e2cce172cdde4 | parecer **BLOQUEANTE** e ABERTO contra a fonte normativa de `C1`. Achado 5 mede que em T-106 `C1` era inalcancavel por construcao; achado 3 obriga a marca da guarda em `W = 0,5d` em toda tabela; a decisao sobre a proposta 2 registra tres janelas com amplitude identica ao decimo na grade secundaria, que e a razao de `Q` ter sido criada |  |
| RES-T-072 | research/tarefas/T-072/outbox/resultado.md | 3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f | a entrega de onde vem o piso de 10 que `RES-T-106` secao 1.4 adota para `C1`, e o piso fica fixo nesta tarefa; secao 5 e a unica fonte de `n` e de `passagens` nos oito pontos; 9.1 data a troca de gargalo em `2026-08-22T16:00Z`, que atravessa G2 e G3 e alcanca `RC-T-116` achado 4. Entra tambem porque `RC-T-072` esta no bundle e parecer sem o alvo fica nao-avaliavel por construcao (`OP-133`). MUTAVEL | bloqueada |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | bfb7da09fbbb1de04a2635dcb480d6f082b739030121d075dac5cb96edcd7ddf | parecer **BLOQUEANTE** e ABERTO contra `RES-T-072`, a entrega de onde vem o piso de 10 que esta tarefa aplica sem varrer. Entra porque omitir bloqueante aberto contra fonte usada seria a omissao que `OP-367` mediu |  |
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 4dabc19036e25dd9a1642ea0e80d9a88577c61b8850e1729c4777e4a551b8d33 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 1880b834c16dd5e5a304c9cbaae614aade0cf47beed9b0eed39a833f7873c739 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 91eb30e9a11b39a1191fb231a07c2f8c266dc4edfd6b53dc13fe213656d3bbfa | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | e453065be7f816f1f63116059e76e1647b14c6aa81d86a4d69e77bd94c7d5309 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | cb3b4fc9c5a5dd1465aa53712e209b99f72bc20efa561ee3eb6ef45dbe49f27d | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | e6b7c219f8fe63518706e3c2a08d814f11d41e3f36edf808346758da50e260c0 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | f5085811192b5bda4d2e40514c531c13740c44cb913ebb417f9e08527f4205ce | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 61e461af0d8269320e974579fa79b14c6ea0f4f4fd70541bf321f98abf5d111e | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | ca9aac3ac3e2ec06afa5bf17e96f9ca579c27dcbdc3ea029a7579d41ef6a6c52 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | 1c4640832a488206936677416ae0c1f382d6094d5a50e5d7b36576cbeb314864 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | b558037fe0f217a127ddd88168cafdfe7465f99c4d35347f34429936028d5aac | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-115/outbox/resultado.md e research/revisoes/RC-T-115-o-resultado-governante-de-0-05-h-e-deterministico-por-aritme.md | 53.049 B somados, e **esta e a exclusao que mais me custa argumentar, porque `RES-T-115` e o precedente MAIS PROXIMO desta tarefa dentro de `research/`**: ela perturba `s` por `0,05 h`, *"exatamente meio passo do arredondamento que `horas()` aplica"* (palavras do `objetivo` de T-115), e mede a fracao de seeds em que o argmax de `Q` permanece inadmissivel. Sai por orcamento — as duas juntas custam 5,3% do teto — e o que elas obrigam esta escrito por extenso nas Instrucoes secao 11: que perturbar `s` na escala do arredondamento JA FOI FEITO por T-115 e estendido por T-117; que aquilo e ruido aleatorio e isto e desquantizacao deterministica, que sao coisas de especie diferente; que aquilo mede sob `C2` e so em `S19`/`S20`, e isto mede sob `C1` nas 25; e que `RC-T-115` (`maior`, ABERTA) julga o resultado governante de `0,05 h` deterministico por aritmetica, o que limita quanto da robustez de `Q` pode ser invocada. **E o mesmo tratamento que T-118 deu a `RC-T-113`: parecer fora do bundle, obrigacao escrita no manifesto. O que se perde e real** — o executor nao pode conferir contra a prosa da origem os numeros de T-115 que cite, e por isso **nao deve citar numero nenhum de `RES-T-115`**: pode citar a EXISTENCIA e o DESENHO dos dois testes, que e o que a secao 11 exige, e nada alem. Se precisar de um numero de T-115 para concluir, a montagem esta errada e o caminho e devolver com ponto-alvo (papel, secao 9) |
| research/tarefas/T-114/outbox/tabelas/medicao.txt | 36.708 B, a saida bruta de T-114: uma tabela por grade com os instantes por extenso, `n` por instante, `s`, `m`, cobertura, `C2`, guarda, `Q` e `A`, tudo a 1 casa. Sai pela mesma razao que a `medicao.txt` de T-118 e com o mesmo custo declarado: a passagem P1 (Instrucoes secao 3.1) **recomputa** esse conteudo a partir da cadeia congelada e o confere contra o ground truth de 82 celulas e contra os conjuntos nomeados de `RES-T-118` secao 3. As 25 grades continuam definidas de duas formas dentro do bundle — EM CODIGO nas constantes `G1`, `G2`, `G3`, `S`, `GRADES` do instrumento congelado, e POR EXTENSO em `RES-T-114` secao 2.2 —, e a conferencia contra o conjunto `DEFINIDOR` e impressa pelo proprio programa. **O que se perde:** com esta e a exclusao anterior, **o bundle nao contem NENHUMA tabela congelada de `s` por instante**, e portanto a P1 do executor e conferida por 82 celulas mais os conjuntos por nome, e nao valor a valor nas 25 grades. Declaro isso como um limite da montagem, nao como equivalencia: se o `revisor-critico` julgar que o N0-fino das Instrucoes secao 10 precisa de uma referencia congelada externa a P1, a resposta certa e que esta montagem economizou no lugar errado |
| research/tarefas/*/eventos/ (cadeia viva) | congelada em `cadeia_congelada.csv` (`af09e376...`), que e a UNICA entrada autorizada do replay. Ler a cadeia viva daria um corpus diferente do que T-114, T-116 e T-118 mediram e destruiria a comparabilidade celula a celula — que aqui e o objeto inteiro, porque a tarefa compara duas resolucoes sobre a MESMA cadeia |
| research/tarefas/T-118/outbox/tabelas/medicao.txt | 60.116 B, a saida bruta de T-118: `s` por instante por `W` para as 25 grades a 1 casa. **Esta e a exclusao mais cara deste bundle e eu a declaro por inteiro.** Ela sai porque a passagem P1 (Instrucoes secao 3.1) **recomputa** exatamente esse conteudo dentro do proprio programa do executor, a partir da cadeia congelada, e o compara contra o ground truth de 82 celulas e contra `POS_A`/`POS_Q`/intersecao por nome de `RES-T-118` secao 3 — isto e, a referencia de 1 casa e GERADA e CONFERIDA, nao lida de tabela. Alem disso `RES-T-118` secao 7.1 republica a serie `s` do argmax, `p25`, `p75` e a contagem de valores em `0,1` para as 12 grades da intersecao, que sao as que decidem o veredito. **O que se perde, e nao e nada:** o executor nao tem uma tabela congelada e independente contra a qual conferir a sua propria P1 **nas 13 grades que `RES-T-118` nao republica por extenso** — para essas, a conferencia de P1 e o ground truth de 82 celulas mais o cross-check por nome dos conjuntos, e nao a igualdade valor a valor. Se essa conferencia for julgada insuficiente, a montagem esta errada e o caminho e devolver com ponto-alvo (papel, secao 9), nao alargar o bundle. Excluida por orcamento: mante-la custaria 6,0% do teto |
| research/tarefas/T-116/outbox/tabelas/medicao.txt e research/tarefas/T-116/outbox/codigo/medir-c1-selecao.js | 78.094 B somados. O instrumento de T-116 e o ANCESTRAL direto do congelado aqui: o cabecalho de `medir-c1-q-selecao.js` (linhas 10 a 26) declara que as linhas 1 a 214 dele sao copia verbatim byte a byte de `medir-c1-selecao.js` (`sha256` `4999e06e...`) e lista o que mudou. Manter os dois seria duas copias da mesma funcao no mesmo bundle. `medicao.txt` de T-116 e a saida bruta do lado `C1` por `W` por grade, ja republicada por grade em `RES-T-116` secao 3. **Nao muda nenhuma conclusao:** o descendente e o superconjunto, a proveniencia esta declarada no proprio codigo congelado, e nenhum numero desta tarefa vem dos dois |
| research/ferramentas/retrospectiva.js | 51.523 B. E o codigo VIVO onde `horas()` e `media_recente_horas` nascem. Entrou em T-116 como LEITURA para dizer o que eles significam. Aqui a semantica de `s` esta congelada em `vazaoAsOf` dentro do instrumento e definida em `RES-T-106` secao 1.6, ambos no bundle, e a constante que a tarefa varia esta na linha 47 do instrumento congelado. Alem disso `OP-394` mede que o congelamento nao fecha os cinco `require` relativos dele, e ele grava projecao no fim de `main()`, entao nunca poderia ser executado. **Nao muda nenhuma conclusao:** nenhum numero desta tarefa vem dele, e **trocar a resolucao NELE seria implementacao, de outra tarefa e de outro papel** (Instrucoes secao 2) |
| research/tarefas/T-113/outbox/resultado.md e research/revisoes/RC-T-113-a-unica-conclusao-positiva-contra-o-objetivo-secao-8-1-e-ofe.md | 49.647 B somados. `RES-T-113` mede a monotonia da COBERTURA em `W` e a forma do admissivel por `C2`; T-120 nao mede `C2` e nao mede a forma do admissivel por `C1` — ela ja esta medida (contiguo e sufixo 25 de 25, `RES-T-116` secao 4) e entra como ENTRADA fixa. O que `RC-T-113` achado 1 obriga (filtrar-e-maximizar e maximizar-no-restrito sao a mesma operacao para regra binaria) esta escrito por extenso nas Instrucoes secao 11. Os dois saem JUNTOS, para que nao fique parecer sem alvo (`OP-133`). **Nao muda nenhuma conclusao:** nenhuma medicao de T-120 depende de `C2` |
| research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js | 21.352 B. E o avo do instrumento congelado, e a proveniencia dele esta declarada em cadeia dentro do proprio codigo que ESTA no bundle (`sha256` `1a4f5859...`, e `vazaoAsOf` de `replay.js` de T-106, `sha256` `dd7b0433...`). **Nao muda nenhuma conclusao:** e a mesma funcao, duas geracoes atras |
| research/tarefas/T-106/outbox/codigo/replay.js e research/tarefas/T-106/outbox/tabelas/varredura_w.txt | 12.516 B somados. `replay.js` entrava por proveniencia de `vazaoAsOf`, que o cabecalho do instrumento ja declara, e nao podia ser executado (`main()` varre `research/tarefas/` vivo). `varredura_w.txt` e a saida bruta de onde saem as colunas que `RES-T-106` secoes 3 e 4 publicam, e sao essas colunas — nao a saida bruta — que compoem o ground truth. **Nao muda nenhuma conclusao:** nenhum numero de T-120 vem de qualquer um dos dois |
| research/tarefas/T-047/outbox/resultado.md | 17.016 B. E a fonte por extenso dos oito pontos da primeira metade do conjunto DEFINIDOR. O conjunto esta em codigo na constante `DEFINIDOR` do instrumento congelado, a conferencia contra as 25 grades e feita e impressa pelo proprio programa (`main()`, secao 1), e `RES-T-114` secao 2.2 registra o resultado (colisoes: NENHUMA). **Nao muda nenhuma conclusao:** a conferencia e verificavel dentro do bundle pelo codigo, e o que se perde e a rastreabilidade dos oito pontos ate a prosa da origem — que nenhuma medicao de T-120 usa |
| research/tarefas/T-107/outbox/codigo/estatistica.js | o instrumento original de `Q`. A definicao normativa esta em `RES-T-107` secao 1.3 e a implementacao esta em `quantil7` e `calcularQ` dentro do instrumento congelado, ja conferida contra o ground truth de `Q` em quatro replays |
| research/tarefas/T-115/outbox/codigo/perturbar-argmax.js, research/tarefas/T-115/outbox/tabelas/medicao.txt e research/tarefas/T-117/ (bundle e outbox) | instrumento e saidas da perturbacao por RUIDO na escala do arredondamento, sob `C2`. Saem junto com `RES-T-115` e `RC-T-115` (linha acima), e o que os quatro obrigam esta escrito nas Instrucoes secao 11: T-120 nao refaz nem estende esse teste, e a diferenca de especie entre ruido e desquantizacao vai dita. `T-117` esta `em_conformidade` e o veredito dela ainda pode mudar; o que ela mede — a amplitude de travessia de `0,50` para `S19` sob `C2` — nao alcanca nenhuma medicao de T-120 |
| research/tarefas/T-119/ (bundle e tarefa) | `T-119` esta `contexto_pronto` e varre o piso de `C1` com a resolucao FIXA. Nao ha resultado, e resultado parcial de tarefa viva nao e fonte. A variavel dela e ortogonal a desta (Instrucoes secao 14) |
| research/oportunidades/OP-*.md | as oportunidades citadas nestas Instrucoes (`OP-074`, `OP-093`, `OP-118`, `OP-133`, `OP-138`, `OP-179`, `OP-336`, `OP-367`, `OP-394`, `OP-446`) entram por ID e pelo que este manifesto declara delas, nao pelo arquivo. Sao 10 arquivos que nao acrescentam medicao; o que cada uma obriga esta escrito acima em prosa |
| research/ferramentas/propor.js | a linha 195 dele (`title: p.titulo.slice(0, 120)`) e a causa medida do truncamento do titulo (Instrucoes secao 6.1). Ela esta citada por extenso ali, e o arquivo nao entra porque **o executor nao conserta ferramenta** — ele PROPOE (papel, secao 9.5). **Nao muda nenhuma conclusao:** o escopo da tarefa vem do `objetivo` e do `criterio_de_morte`, que estao integros |
| research/tarefas/T-120/eventos/ e research/tarefas/T-120/lease/ | historico operacional da propria tarefa. Nao e insumo cientifico, e le-lo durante a etapa 1 nao muda nenhuma medicao |
| research/tarefas/T-116/bundle/, research/tarefas/T-114/bundle/ e research/tarefas/T-118/bundle/ | os bundles das tres ancestrais contem copias dos mesmos artefatos ja congelados aqui. Incluir os dois lados duplicaria centenas de kB e criaria duas copias da mesma fonte no mesmo bundle |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
