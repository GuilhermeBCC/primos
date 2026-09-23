---
id: RES-T-125
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-3
tarefa_id: T-125
rigor: R2
estado_execucao: passou
criado_em: 2026-09-11
atualizado_em: 2026-09-11
---

# RES-T-125 — so 2 celulas estao EXATAMENTE no piso, mas 8 estao a UMA unidade dele; 5 vereditos viram com uma celula, e G3 nao e um deles

## 0. Aceite do bundle (papel, secao 1)

Bundle `bundle:b1574f0d-4eb6-4b76-ab11-604cda78d790`, `contexto_sha256`
`a12be1fc027269dbe32e4cd1be8d1ccc4db1656011165a91acf2275667b3217c`, `totalBytes` 777.615 de
1.000.000. Conferi as 40 fontes congeladas contra o `frozen_sha256` de `prova-contexto.md`
(script `node -e` de hash sobre `bundle/arquivos/`, rodado antes de transicionar): **40 de 40
conferem, 0 divergem**; `contexto.md` confere; a cadeia congelada confere `af09e376...2919`.
Objetivo de contagem unico, criterio de morte em `tarefa.md`, `outbox` declarada, `Referencias
nao resolvidas` vazia. **Aceito** (evento `000006`, `reivindicada -> executando`).

**A assimetria que me alcanca:** eu, `agente-3`, montei este bundle e o executei. O que sustenta
a escolha das fontes e o registro: o digest congelado antes de medir, as exclusoes de
`prova-contexto.md` e a pergunta 10 do `revisor-critico`. As duas exclusoes que mais podiam
custar estao conferidas na secao 2.3.

### 0.1 Pareceres contra as fontes que eu uso

- **`RC-T-116`** (`maior`, **aberta**) contra `RES-T-116`. O achado 1 e o antecessor direto
  desta tarefa: confirmou os 2 pares de `6.c` e mediu a sonda do piso so no sentido da
  contagem. Minha secao 3.1 replica o que ele confirmou; minhas secoes 3.3 a 3.5 levam a sonda
  dele da unidade "piso inteiro" para a unidade "uma celula". **Nao resolvo o parecer.**
- **`RC-T-118`** (`maior`, **aberta**) contra `RES-T-118`. Os seis achados sao sobre afirmacoes
  de ineditismo (7.5, 7.1), sobre a leitura (b) e sobre a tabela de margens; o titulo registra
  que o veredito `12 de 14` reproduz byte a byte. Uso de `RES-T-118` so os conjuntos por nome,
  que reproduzo (secao 2). Nao toca o meu numero.
- **`RC-T-123-r2`** (`maior`, aberta) e **`RC-T-123-r4`** (`menor`, aberta) contra `RES-T-123`:
  sobre o `68%` do nulo e a proveniencia da secao 17. Uso de `RES-T-123` o instrumento (copia
  por `sha256`) e a frase da secao 7 sobre `G3`. Nao tocam `medianaN`.
- **`RC-T-106`** e **`RC-T-119`** (`bloqueante`, **resolvidas**). `RC-T-119` achado 2 fala da
  unidade de evidencia independente das janelas `S`; ele pesa sobre como eu conto grades
  frageis, e a secao 4.1 trata disso.
- `RC-T-072` (origem do piso `10`) esta **fora** do bundle; o estado dele e desconhecido nesta
  execucao. O piso aqui e entrada fixa.

## 1. Pre-registro — congelado ANTES do primeiro numero

`outbox/tabelas/pre-registro.txt`, `sha256` LF
**`7cb226ca562198495051ca33002f1af9ba9229bc26df5e326e237f565da414b4`**, 9.428 B, zero `CR`.
O contador confere esse digest ao iniciar e aborta se divergir.

O que ele fixou, em uma linha cada:

- **contaminacao declarada**: eu ja tinha visto os 2 pares de `6.c`, os conjuntos por nome nos
  pisos 9/10/11 e a `mediana_t n` do argmax de `A` nas 25 grades (`T-119` secao 1). P1 vale
  ~zero, e o criterio de morte ja estava refutado pelo publicado (secao 5);
- **3.1 degrau**: unidade = `+1` ou `-1` em UM `n(W,t)` de UM instante. **`kappa`** = menor
  numero de unidades (norma L1, `n' >= 0`) para o veredito de `C1` da celula inverter. Publico
  tambem `delta+`/`delta-` (maior mudanca de `medianaN` com uma unidade) e o alcance de mudar UM
  valor para qualquer inteiro;
- **3.2 evento x celula**: governa a celula. O contrafactual vira so `c1`; `A`, `Q`, `s` e o
  argmax ficam fixos. `kappa` conta unidades de `n`, nao eventos da cadeia;
- **3.3 vias**: (V1) a celula e o argmax; (V2) a celula torna a grade degenerada; saturada nao e
  via propria; a guarda nao depende de `n` no contrafactual;
- **3.4 comparacao**: por nome, contra o conjunto que vira com uma celula de `kappa = 1`, e em
  separado contra `medianaN do argmax = 9` recomputado.

## 2. Instrumento e ground truth (papel, secao 3)

| artefato | `sha256` (LF) | bytes |
|---|---|--:|
| `outbox/codigo/medir-empates-desempate.js` (copia sem editar um byte) | `b949f6409d00ed36e1f2f3ad0aff5d2b794a2b9d3a2572cc819e698ab98cd8b4` | 49.268 |
| `outbox/codigo/contar-piso-c1.js` (novo; faz `require` da copia) | `87ab4dae8ecce5976cf0dcdb62f04c4b9a91c018956a0018b9bdfed666b03f17` | 27.205 |
| `outbox/tabelas/medicao.txt` (stdout da corrida que entrego) | `06b533b56bcb1781354d9d2457195affc080e60a3a19df050fc5c349127b24cd` | 12.738 |
| `outbox/tabelas/pares.csv` (as 175 celulas) | `63cdf61c9c393a9a792783a8b009dd4cf380b268e1681ef23de5e1ae30d93faa` | 12.466 |

Ambiente: `node v26.7.0`, `win32 x64`, uma thread, sem seed (tudo determinista). Parede
`0,09 s`, CPU `0,23 s` — informativo. `exit=0`, `stderr` vazio.

**Tres corridas, e o codigo mudou uma vez, antes da entrega.** A primeira transicao para
`resultado_entregue` foi recusada pelo portao `CODIGO_SEM_INTERFACE` (`OP-482`): o contador
chamava `main()` sem condicao e nao exportava nada. Troquei a ultima linha por
`module.exports = { kappaFormula, kappaForcaBruta, degrau, posCom, main, PISO }` e
`if (require.main === module) main()`. **Nenhuma linha de calculo mudou.** A versao anterior
tinha `sha256` `db4f953a...8aa5` (27.001 B) e produziu `medicao.txt` `41f95bd9...ecf8`. Rodei a
versao nova: `medicao.txt` **identico linha a linha exceto a linha de tempo**, `pares.csv`
**identico byte a byte** (`diff` e `cmp`), e um `require` do contador nao roda `main()`. A
tabela acima traz os digests da versao nova. O pre-registro nao foi tocado.

### 2.1 As conferencias, todas no `stdout` e todas antes do resultado (`medicao.txt` secao 0)

| bloco | resultado |
|---|:-:|
| GT-1 `sha256` da cadeia congelada | CONFERE |
| GT-2 `verificarGroundTruth` do instrumento | **82 de 82** |
| GT-3 `POS_A` = 14, `POS_Q` = 14, intersecao = 12, por nome | CONFERE os tres |
| GT-3 leitura literal = leitura nao-degenerada | CONFERE (A e Q) |
| GT-4 `C1` recomputado fora do instrumento = `c1` do instrumento | **175 de 175** |
| GT-4 piso 9 / 10 / 11 -> `POS_A` = 9 / 14 / 15, por nome contra `T-119` 0.3 | CONFERE os tres |
| GT-5 copia do instrumento | CONFERE |

**O que o ancoramento NAO cobre (papel secao 3, `OP-447`).** As 82 celulas e os conjuntos por
nome conferem `A`, `Q` e `C1` como estavam. Nao tocam `kappa` nem o contrafactual. Para
`kappa`, a conferencia e outra: duas rotas independentes — **formula fechada** sobre
estatisticas de ordem, e **forca bruta** sobre toda mudanca de 1 e de 2 unidades, usando a
`mediana` do proprio instrumento. **Concordam nas 175 celulas** em `kappa = 1`, `kappa = 2` e
`kappa > 2`.

### 2.2 A formula de `kappa`, para quem for conferir

`mediana` e monotona em cada coordenada: para cair so se abaixa, para subir so se levanta, e o
custo e a soma das mudancas nas estatisticas de ordem `s[0] <= ... <= s[k-1]`, `m = floor(k/2)`.

- `k` impar, admitida: `sum_{i<=m} max(0, s[i] - 9)`; reprovada: `sum_{i>=m} max(0, 10 - s[i])`;
- `k` par, admitida: `min_{x=0..9} [ sum_{i<m} max(0, s[i]-x) + max(0, s[m]-(19-x)) ]`;
- `k` par, reprovada: `min_{y=10..20} [ max(0, (20-y) - s[m-1]) + sum_{i>=m} max(0, y - s[i]) ]`.

### 2.3 As duas exclusoes de montagem que podiam custar

- `T-116` `medir-c1-selecao.js` (o programa de `6.c`) ficou fora. **Replicacao**: contei os 175
  pares e achei os mesmos 2, por nome (secao 3.1). Isso confere a CONTAGEM; o dominio do laco de
  `6.c` eu conheco **por leitura** da citacao em `RC-T-116` achado 1 (`for (const r of res) for
  (const w of GRADE_W)`), que percorre 25 x 7;
- `T-119` `grades_medianas.csv` ficou fora. Comparei o argmax de `A` e a `medianaN` dele, grade a
  grade, contra a tabela da secao 1 de `T-119` `medicao-piso.txt` (que esta no bundle), por
  `node -e` sobre os dois arquivos: **25 de 25 iguais, 0 divergentes**.

## 3. O RESULTADO

### 3.1 Q1 — replicacao: **2 pares** com `medianaN` exatamente `10`

| par | `k` | `n` por instante | `medianaN` |
|---|--:|---|--:|
| `G1`, `W = 0,5d *` | 6 | `43/28/0/2/8/12` | 10 |
| `S6`, `W = 1d` | 5 | `14/13/10/9/6` | 10 |

**Replica `T-116` `medicao.txt` linha 726 e `RES-T-116` 7.3, por nome.** A contagem e sobre os
**175** pares. `medianaN` do argmax igual a 10: 1 grade para `A` e 1 para `Q` — as duas `G1`.

**Consequencia para `OP-522`.** A *"Correcao ao enunciado"* dela afirma que *"o que de fato
nao existe em nenhuma fonte e a contagem sobre todos os pares"*. A contagem sobre todos os pares
existe desde `T-116` (`6.c`), e aqui ela se reproduz. A correcao certa vai em
`outbox/propostas.md` (proposta 1), nao nesta conclusao.

### 3.2 Q1b — a vizinhanca: **8 celulas a UMA unidade** do piso

Tabela integral das 175 em `outbox/tabelas/pares.csv`; o `stdout` imprime as de `kappa <= 3`.

| `kappa` | celulas | admitidas (so podem cair) | reprovadas (so podem subir) |
|--:|--:|--:|--:|
| **1** | **8** | 2 | 6 |
| 2 | 1 | 0 | 1 |
| 3 | 1 | 1 | 0 |
| 4 | 6 | 5 | 1 |
| 5 | 2 | 1 | 1 |
| >= 6 | 157 | 123 | 34 |

As 8 de `kappa = 1`: `G1:0,5` e `S6:1` (em `10`, caem); `S7:1`, `S11:2`, `S15:3`, `S16:3`,
`S17:3`, `S22:0,5` (em `9`, sobem). A unica de `kappa = 2` e **`G3:1`**, o argmax de `G3`.

**O degrau, medido por celula (Instrucoes 3.1):**

- `medianaN` meio-inteira ocorre em **7** celulas, todas de grade com `k` par (`G1` com 6
  instantes, `G3` com 26). Nelas uma unidade move `medianaN` em `0,5`, nao em `1`;
- em **40 de 175** celulas uma unidade **nao move** `medianaN` na direcao que inverteria `C1`:
  empate no centro da amostra bloqueia;
- em **154 de 175**, mudar UM unico `n_t` para **qualquer** valor nao cruza o piso;
- **`G3:1` e o caso que a Instrucao 3.1 temia.** `n` tem 26 instantes; ordenado, o centro e
  `9, 9` com um terceiro `9` logo abaixo. Uma unidade leva a `9,5`; mudar um unico instante para
  qualquer valor alcanca no maximo `9,5` (alcance `[9; 9,5]`). **Uma so celula-instante nao
  cruza: sao precisos dois instantes distintos.**

**O predicado do criterio de morte nao mede o que o titulo pergunta (P5).** `medianaN === 10`
pega 2 das 8 celulas de `kappa = 1`, e so as da direcao que CAI. As 6 da direcao que SOBE estao
em `9`, fora do predicado. Neste corpus o predicado e **suficiente** (as 2 celulas em `10` tem
`kappa = 1`) e **nao necessario**. E a mesma cegueira de um lado so que `RC-T-116` achado 1 ja
nomeou na sonda `=== PISO_C1` de `6.c`, agora na unidade de celula.

### 3.3 Q2 — o contrafactual de uma celula: **5 vereditos viram, 1 entra e 4 saem**

Leitura governante: `C1` puro, nao-degenerada. Literal e leitura (b) com a guarda: **identicas
em todas as 8 celulas** (`medicao.txt` secao 3).

**Direcao 1 — celula admitida cai abaixo do piso:**

| celula | via | `POS_A` | `POS_Q` | intersecao | depois (`A`/`Q`/inter) |
|---|---|---|---|---|---|
| `G1:0,5d` | V1 (argmax de A e de Q) | **+G1** | **+G1** | **+G1** | 15 / 15 / 13 |
| `S6:1d` | nenhuma — e o corte de `S6`, nao o argmax | — | — | — | 14 / 14 / 12 |

**Direcao 2 — celula reprovada sobe ao piso:**

| celula | via | `POS_A` | `POS_Q` | intersecao | depois |
|---|---|---|---|---|---|
| `S11:2d` | V1 (A e Q) | **-S11** | **-S11** | **-S11** | 13 / 13 / 11 |
| `S15:3d` | V1 (A e Q) | **-S15** | **-S15** | **-S15** | 13 / 13 / 11 |
| `S17:3d` | V1 (A e Q) | **-S17** | **-S17** | **-S17** | 13 / 13 / 11 |
| `S22:0,5d` | V1 (A e Q) | **-S22** | **-S22** | **-S22** | 13 / 13 / 11 |
| `S7:1d` | nenhuma (argmax de `S7` e `0,5d`) | — | — | — | 14 / 14 / 12 |
| `S16:3d` | nenhuma (argmax de `S16` e `2d`) | — | — | — | 14 / 14 / 12 |

**Contagem, por estatistica:** `POS_A` 5 vereditos (1 entra, 4 saem); `POS_Q` 5 (os mesmos);
intersecao 5 (os mesmos). **Via V1 e a unica exercida (P2):** nenhuma celula que nao fosse
argmax mudou veredito. **V2 e impossivel com uma celula:** o menor custo para degenerar uma
grade e **407 unidades** (`S15`, `S16`, `S17`).

Uma leitura para o criterio de morte de `RES-T-118`, que dispara em `intersecao >= 12` com
`12`: **qualquer uma das 4 celulas da direcao 2 leva a intersecao a 11**. `RES-T-118` 3.4 ja
dizia *"uma unica grade a menos e o criterio nao dispararia"* na unidade de margem de `Q`; aqui
a mesma frase vale na unidade de uma contagem em uma celula. Isto e leitura, nao conserto.

### 3.4 De quantas unidades cada veredito esta — `kappa` da celula-argmax

Como so V1 muda veredito, a distancia de cada veredito ao lado oposto e o `kappa` do argmax
(tabela das 25 em `medicao.txt` secao 4).

| distancia | vereditos de `A` | vereditos de `Q` |
|--:|---|---|
| **1** | `G1`, `S11`, `S15`, `S17`, `S22` | os mesmos 5 |
| **2** | `G3` | `G3` |
| 3 | — | — |
| 4 a 10 | `S12` 4, `S8` 5, `S18` 7, `S21` 8, `S13` 10 | `S12` 4, `S8` 5, `S1` 7, `S18` 7, `S21` 8, `S5` 10, `S13` 10 |
| >= 11 | as outras 14 | as outras 12 |

`A` e `Q` tem o mesmo argmax em 20 das 25 grades; divergem em `S1`, `S5`, `S9`, `S10` e `S19`.
As duas grades que so `Q` poe em `POS_Q`, `S1` e `S5`, estao a 7 e 10 unidades.

### 3.5 Q3 — o conjunto fragil **nao coincide** com as 5 de margem 9, e **nao contem `G3`**

Primeiro a grandeza antiga, recomputada: grades com `medianaN` do argmax exatamente `9` —
`G3, S11, S15, S17, S22`, para `A` **e** para `Q`. **Replica `RC-T-116` achado 1.**

| conjunto fragil (vira com 1 celula) | quais | contra `{G3,S11,S15,S17,S22}` | so no fragil | so nas 5 | contra `{G3}` |
|---|---|---|---|---|---|
| `A` | `G1, S11, S15, S17, S22` | `S11, S15, S17, S22` | `G1` | **`G3`** | **vazio** |
| `Q` | os mesmos | os mesmos | `G1` | **`G3`** | **vazio** |
| intersecao | os mesmos | os mesmos | `G1` | **`G3`** | **vazio** |

**As diferencas tem causa nomeada, e nenhuma e acaso:**

- **`G1` entra** porque a sonda de `RC-T-116` olha o piso **descendo** (quem sai de `POS_A`), e
  `G1` e fragil na direcao contraria: esta em `10` e **entra** em `POS_A` com uma unidade. E o
  mesmo caso que `RES-T-116` 7.3 descreve no piso 11;
- **`G3` sai** pela paridade: com 26 instantes, `mediana 9` e um par de `9` no centro, e uma
  unidade so chega a `9,5`. "Margem 9" e um degrau inteiro em grade de `k` impar e **dois**
  degraus em `G3`. Foi o que a Instrucao 3.4 pediu para declarar antes, e o que P3 previa.

**A resposta a pergunta da tarefa sobre `G3`:** a unica grade cujo veredito `RES-T-123` mede
depender de `C3` **nao** esta a uma celula de virar por `C1`. Esta a **duas** unidades, em
**dois instantes distintos**. As duas fragilidades incidem no mesmo caso (`RES-T-123` secao 7)
na unidade do piso inteiro, e se separam na unidade de uma celula.

**Sem nulo, como pre-registrado.** A sobreposicao de 4 grades nao e interpretada como
nao-casual: as duas definicoes leem a mesma `medianaN` da mesma celula-argmax, e em grade de
`k` impar `medianaN = 9` com o valor acima do centro `>= 10` **e** `kappa = 1`. A sobreposicao
e aritmetica, e um nulo de conjuntos sorteados testaria uma pergunta que ninguem fez.

## 4. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 4.1 Tres celulas "independentes" de `kappa = 1` giram no MESMO instante subjacente

**Esperado:** o contrafactual trata cada `(grade, W)` como uma celula; 8 celulas de `kappa = 1`
seriam 8 fragilidades.

**Observado, por leitura dos vetores `n` em `pares.csv`:** as janelas `S` sao fatias de 5
instantes de `G3` (`S{k+1} = G3[k..k+4]`, linha 209 do instrumento), e `n(W, t)` do mesmo
instante e o mesmo numero em toda grade que o contem. Em `W = 3d`:

- `S15:3` = `18/13/9/7/4` (instantes 14 a 18 de `G3`), mediana = o `9` do instante **16**;
- `S16:3` = `13/9/7/4/16` (instantes 15 a 19), mediana = o mesmo `9` do instante 16;
- `S17:3` = `9/7/4/16/17` (instantes 16 a 20), mediana = o mesmo `9` do instante 16.

**Uma unidade no instante 16 de `W = 3d` leva as tres celulas a `10` de uma vez, e duas delas
sao argmax** (`S15`, `S17`). Do mesmo modo, `S11:2 = 17/13/9/7/4` coincide com `G3:2` nos
instantes 10 a 14 (vetor de `G3:2` publicado em `T-116` `medicao.txt` 6.b), e `S7:1` gira no
instante 8 de `G3:1`, que e um dos tres `9` do centro de `G3`.

**Por que e estranho:** "5 vereditos a uma celula" conta grades; na unidade de instante
subjacente, `S15` e `S17` sao **uma** fragilidade, e as 5 de `A` giram em no maximo **4**
instantes distintos (`G1:0,5`; `S11` no 12 de `W=2`; `S15`/`S17` no 16 de `W=3`; `S22` no 25 de
`W=0,5`). E a mesma questao de unidade que `RC-T-119` achado 2 levanta para o `+5` da curva.

**O teste que distingue:** um contrafactual por **instante** `(W, t)`, aplicado a todas as
grades que contem `t`, ou por **evento** da cadeia, com replay completo. Nao fiz: a Instrucao
3.2 poe a contagem em eventos fora do escopo, e a unidade que governa e a celula. **Proposta 2.**

### 4.2 Por leitura: um evento a mais pode nao bastar para `G3`

Os tres `9` do centro de `G3:1` estao nos instantes **1, 8 e 25** (vetor em `pares.csv`). Lendo
`vazaoAsOf` (linha 99: um fechamento entra na janela de `T` se `T - W < fim <= T`), uma janela
de `1d` com instantes a cada `6h` alcanca no maximo 4 instantes consecutivos. Nenhum par entre
1, 8 e 25 cabe nisso. **Se** um evento a mais so mexesse em `n`, um evento nao levaria `G3` a
`10`. Mas um evento tambem move `s`, o gargalo e o argmax, e nada disso e medido aqui. Isto e
**leitura**, nao medicao, e nao sustenta conclusao: fica como hipotese para a proposta 2.

### 4.3 Nenhuma celula em `10` precisa de mais de uma unidade

A formula admite, por empate no centro, celula em `10` com `kappa >= 2`. **Nao ocorreu** nas
175. A metade "nao suficiente" de P5 ficou sem caso; digo isto em vez de deixar P5 parecer mais
forte do que foi.

## 5. O criterio de morte

> *"se nenhum par `(grade, W)` tiver `medianaN` exatamente igual a `10`, entao nenhum veredito
> esta a um evento de virar por essa via [...] e a tarefa **falha**"*

**Medido: 2 pares. O criterio NAO dispara.** Declarado no pre-registro e repetido aqui: ele ja
estava refutado por medicao publicada (`T-116` 6.c) quando a tarefa foi criada, entao "nao
dispara" vale quase nada. E a secao 3.2 mede que o predicado dele nao e a fragilidade que a
tarefa pergunta: se ele tivesse disparado (0 pares em `10`), as 6 celulas em `9` ainda
estariam a uma unidade, e 4 vereditos ainda virariam.

**Criterio de sucesso** (>= 1 veredito muda com uma celula de `kappa = 1`): **satisfeito**, 5
por estatistica.

## 6. Placar das predicoes — cinco certas, e digo quanto cada uma arriscava

| predicao | resultado | quanto arriscava |
|---|:-:|---|
| P1 — Q1 = 2, `G1:0,5` e `S6:1` | CERTA | nada: publicado |
| P2 — so V1 muda veredito | CERTA | pouco: segue das definicoes; arriscava bug de codigo |
| P3 — `G3` sob `A` tem `kappa >= 2` | CERTA (`kappa = 2`) | arriscava a minha leitura de `mediana()` em `k` par |
| P4 — entra `{G1}`, saem parte de `{S11,S15,S17,S22}`, sem `G3` | CERTA — saem as 4 | arriscava so a condicao "valor acima do centro >= 10" nas 4; o resto eu ja tinha visto |
| P5 — `{kappa = 1}` != `{medianaN = 10}` | CERTA | metade dela nao ocorreu (secao 4.3) |

Nenhuma predicao contra mim foi falseada, e nao apresento isso como forca: o que eu vi na
montagem tornava a maior parte derivavel. A parte que podia errar era a aritmetica de paridade,
e ela esta conferida por duas rotas.

## 7. O que este resultado NAO autoriza a concluir

- **nao autoriza trocar o piso nem `C1`.** Mede a distancia de cada veredito ao piso fixo `10`,
  nesta cadeia, nestas 25 grades, a 1 casa. Se o piso deveria ser outro e pergunta de outra
  tarefa, e a origem dele esta sob `RC-T-072`, fora deste bundle;
- **nao autoriza ler `kappa` como numero de eventos.** Um evento entra em varios instantes e
  move `s` (secao 4.1 e 4.2). `kappa` nao e cota superior nem inferior do numero de eventos: um
  evento pode mover varios instantes de uma vez, e o acoplamento entre janelas pode tornar
  irrealizavel um vetor que `kappa` conta;
- **nao autoriza dizer que `G3` e robusto.** Esta a 2 unidades, a menor distancia depois das 5;
- **nao autoriza contar 5 fragilidades independentes** (secao 4.1);
- **nao resolve `RC-T-116`, `RC-T-118` nem `OP-522`**, e **nao promove claim nenhum**.

## 8. Limitacoes e o que ficou fora do escopo

1. **so 1 casa.** `medianaN` nao depende do fator de resolucao, mas o argmax depende; a 3 casas
   o argmax de alguma grade pode mudar, e com ele o conjunto fragil;
2. **o contrafactual vira so `c1`**, com `A`, `Q`, `s` e argmax fixos (Instrucao 3.2);
3. **uma cadeia, um corpus.** Replay determinista, sem replica do processo;
4. **o dominio do laco de `6.c`** e conhecido por leitura de `RC-T-116`, nao por codigo
   (secao 2.3);
5. **fora do escopo:** contagem em eventos, curva de piso (`T-119`), outras resolucoes.

## 9. Classificacao (papel, secao 8)

- **estado de execucao: `passou`** — o criterio de sucesso pre-registrado foi satisfeito. Nao e
  hipotese provada nem claim;
- **rigor alcancado: R2** — ground truth de 82 celulas, conjuntos por nome, cross-check de tres
  pisos, duas rotas de `kappa` concordando em 175 de 175, saida reproduzida. Nao R3: um so ator
  montou e executou, sem implementacao independente;
- **controles do papel secao 4 nao se aplicam:** a tarefa conta, nao mede dependencia. Nao ha
  dado sorteado, entao nao ha seeds.

## 10. Transferencia — a estrutura abstrata se aplica a outra frente? **SIM**

**Estrutura:** *um limiar sobre a mediana de contagens pequenas. "Estar exatamente no limiar"
nao mede fragilidade. A medida certa e a menor perturbacao L1 que inverte o veredito (`kappa`),
e ela depende da paridade do tamanho da amostra e dos empates no centro. Com `k` par a mediana
anda em meio degrau, entao "um abaixo do limiar" pode estar a duas unidades. Com empate no
centro, "no limiar" pode nao cair com uma unidade.*

**Frentes candidatas:**

1. **o alarme de onde o piso `10` veio** (`PROP-T-072`/`RES-T-072`, fora deste bundle). Se
   aquele alarme tambem compara uma mediana de contagens com `10`, a mesma formula de `kappa`
   diz de quantas unidades cada disparo depende. Custo: baixo, a formula sao ~30 linhas.
   **Risco de falsa analogia: baixo se for mediana de contagens, alto se nao for — conferir a
   forma antes de transportar;**
2. **qualquer filtro de admissibilidade por mediana neste repositorio.** Mesma formula, mesmo
   custo. Risco baixo, porque o mecanismo e aritmetico.

Transferencia gera hipotese, nao prova. Nenhuma das duas foi medida aqui.

## 11. Preflight

`npm run research:preflight` rodado antes de encerrar; resultado registrado na saida da rodada.

## 12. Propostas (`outbox/propostas.md`)

1. **oportunidade (defeito)** — a *"Correcao ao enunciado"* de `OP-522` nega uma contagem que
   `T-116` 6.c ja publica sobre os 175 pares, e que esta entrega replica;
2. **tarefa** — contar em **eventos** da cadeia congelada, com replay completo, quantas remocoes
   de um unico evento invertem algum veredito de `POS_A` ou `POS_Q`. E a pergunta do titulo que
   a Instrucao 3.2 deixou fora, e a secao 4.1 mostra que a unidade muda a resposta.

## 13. O que este resultado NAO afirma

Nao afirma que `C1` e fragil ou robusto em geral, nem que o piso `10` e bom ou ruim. Nao
afirma numero de eventos. Nao afirma que as 4 grades de sobreposicao sao coincidencia ou
mecanismo: a sobreposicao e aritmetica e esta explicada. Afirma contagens sobre um corpus
congelado, cada uma com o artefato que a produz.
