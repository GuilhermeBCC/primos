---
id: RES-T-107
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-107
papel: agente-cientifico
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RES-T-107 — pre-registrar uma estatistica de selecao de janela robusta a minimo tendendo a zero

## 0. Aceite do bundle (papel, secao 1)

Montei este bundle eu mesmo, como `agente-3`, na etapa 0 deste papel (evento 000006, entrada
em `montando_contexto`; evento 000007, assinatura de `contexto_pronto`). Registro isso na
primeira linha porque e a assimetria que o papel declara e que a pergunta 10 do
`revisor-critico` existe para auditar: **eu escolhi as proprias fontes**, e o que sustenta a
honestidade dessa escolha e o `prova-contexto.md` congelado antes de qualquer medicao, mais o
que esta escrito na secao 1.7 abaixo sobre contaminacao.

Conferi os oito `sha256` de `bundle/prova-contexto.md` contra as copias em `bundle/arquivos/`:

| entidade | sha256 | bytes |
|---|---|--:|
| `RES-T-106` | `02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30` | 27.801 |
| `RC-T-106` | `ba799723c655f8656dc1ed2dab68b97647c8f595c676adf03d3e2cce172cdde4` | 18.700 |
| `PROP-T-106` | `cb0b6cea2a9d76ebe31669d6c9f858d94fbc4d53394d37aa9cd0e6a3622c40c8` | 6.178 |
| `RES-T-072` | `3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f` | 23.228 |
| `RC-T-072` | `bfb7da09fbbb1de04a2635dcb480d6f082b739030121d075dac5cb96edcd7ddf` | 18.855 |
| `RES-T-047` | `80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155` | 17.016 |
| `research.ferramentas.retrospectiva` | `5a7696111a43f2531a65bfa434fe5aa2a24c564095711bae9c216315c068ca90` | 46.657 |
| `research.papel.agente-cientifico.v1` | `3e7aa07685b9de1f791253e7af6d38dde40dc666c552691bf5dbb7d77562a403` | 16.920 |

Total de origem 242.100 B contra teto de 1.000.000 B. `contexto_sha256`
`a72a301d3408a2b6d2c3f867e4d36fbf4eb9b99955db762f9e2ebf605d89ac30`.

**Objetivo unico**: sim. **Criterio de morte**: presente e **integro** — as instrucoes
registram que eu o conferi campo a campo contra `PROP-T-106`, e ele nao sofre o truncamento de
`OP-138` que cortou o de T-106. **Inputs acessiveis**: sim, com duas referencias irresoluveis
declaradas (`replay.js` e `varredura_w.txt` de T-106), a segunda suprida por transcricao com
`sha256` da fonte. **Outbox declarada**: sim. **Conflito bloqueante aberto**: sim, dois —
`RC-T-106` contra a entrega-mae e `RC-T-072` contra a avo. Nao recuso por eles; a secao 1.7 e
a secao 7 declaram o que isso custa.

## 1. Pre-registro — escrito e congelado ANTES de computar qualquer valor

### 1.1 O defeito, lido do artefato e nao suposto

`RES-T-106` secao 7.2 mede: na grade secundaria de 21 instantes,
`A(0,5d) = 99x` e `A(1d) = A(2d) = A(3d) = 495x`, porque as tres ultimas series compartilham o
mesmo minimo (`0,1h`, em 24/ago 18:00Z) e o mesmo maximo (`49,5h`, em 25/ago 00:00Z). Tres
janelas diferentes com amplitude identica ao decimo.

A causa e estrutural, e nao amostral: `A(W) = max_t s(W,t) / min_t s(W,t)` e funcao de
**exatamente duas** das `m` observacoes da serie, e as duas sao as estatisticas de ordem
extremas. Um estimador cujo valor depende de duas observacoes tem **ponto de ruptura zero**:
basta um instante contaminado para levar o valor a qualquer lugar. E a contaminacao aqui nao e
hipotetica — ela e o regime normal do objeto. `RES-T-106` secao 7.1 mede que o fluxo fecha em
**lote**: `n(0,5d)` percorre dez instantes contiguos com zero e depois salta para 15. Sempre
que a janela pega a borda de um lote, `s(W,t)` cai para decimos de hora. O denominador de `A`
vive, por construcao do fluxo, num regime em que tende a zero, e a razao diverge.

### 1.2 Que propriedade a candidata tem de ter

Tres, e nesta ordem:

1. **Ponto de ruptura estritamente positivo em cada cauda.** A estatistica nao pode ser funcao
   so dos extremos. Esta e a propriedade que ataca o defeito medido;
2. **Invariancia de escala.** Tem de ser razao adimensional, para ser lida na mesma unidade que
   `A` e comparada com ela sem reescalonamento. Uma diferenca (`max - min`) nao serve: mudaria
   com a unidade de tempo e nao seria comparavel a `A`;
3. **Formula fechada, sem constante ajustada aos dados.** Estatistica com parametro escolhido
   depois de ver a ordenacao desejada e o vicio que este pre-registro existe para impedir. O
   precedente esta no registro legado: `R-08` foi retratado em 16/mai de 2026 por *"Drift ln(x)
   + confirmation bias"* — escolher a medida de dispersao que confirma a hipotese de quem a
   escolheu. E a mesma anatomia num objeto aritmetico.

### 1.3 A candidata

**Razao interquartil**, `Q(W) = P75(s(W,·)) / P25(s(W,·))`, sobre os instantes com `n >= 1`,
com `s = media_recente_horas`, exatamente a mesma serie e o mesmo conjunto de instantes sobre
os quais `A(W)` e computada.

`P25` e `P75` sao os quantis por **interpolacao linear, tipo 7** — o default de R e de
`numpy.percentile`: ordenados os `m` valores validos `s_(1) <= ... <= s_(m)`, o quantil `p` fica
no indice real `h = (m-1)p`, e vale `s_(floor(h)+1) + (h - floor(h)) * (s_(floor(h)+2) -
s_(floor(h)+1))`. Nenhuma constante, nenhum parametro livre, nenhuma escolha minha alem do par
`(25, 75)`, que e o par canonico da razao interquartil e nao um par que eu tenha varrido.

Por que ela satisfaz as tres propriedades: (1) ponto de ruptura 25% em cada cauda — o minimo e
o maximo podem ir a zero ou ao infinito sem mover `Q`, desde que menos de um quarto dos
instantes o faca; (2) e razao de dois valores da mesma serie, logo adimensional e invariante a
escala, como `A`; (3) formula fechada e tabelada.

**A alternativa que descartei, e por que.** `max/mediana` tambem tem denominador robusto, mas
mantem o numerador extremo: ponto de ruptura zero na cauda alta. Como `RES-T-106` secao 7.2
mede que o **maximo** tambem e compartilhado entre `W = 1d`, `2d` e `3d` (`49,5h`), consertar so
o denominador nao remove a colisao. `Q` conserta as duas caudas.

### 1.4 Predicao

- **P1.** Nos oito pontos de `RES-T-047` secao 4, `A` tem argmax em `W = 1d` (29,9x). Esse
  valor e produzido pelo minimo `1,5h` do oitavo ponto. Predigo que `Q` **muda o argmax**, e que
  ele sai de `1d`;
- **P2.** Na grade primaria de `RES-T-106`, `A` tem argmax em `W = 3d` (9,1x), produzido pelo
  minimo `1,5h`. Predigo que `Q` **muda a permutacao completa** dos `W` admissiveis;
- **P3.** Na grade secundaria de 21 instantes — que **nao** faz parte do criterio de morte e vai
  reportada so como sensibilidade — predigo que `Q` **quebra o empate** `A(1d) = A(2d) = A(3d) =
  495x`, dando tres valores distintos;
- **P4, contra mim.** Predigo que `Q` **degenera para `A`** quando o numero de instantes validos
  e pequeno. Com `m = 3`, `P25` e `P75` interpolam entre vizinhos e ainda carregam parte dos
  extremos; com `m = 2` a guarda de `RES-T-106` secao 1.4 ja reprova o `W`. Isso e limitacao da
  candidata em grade curta, e vai reportado mesmo se nada mais falhar.

### 1.5 Criterio de sucesso e criterio de morte

- **Sucesso:** `Q` produz ordenacao diferente de `A` em **pelo menos uma** das duas grades do
  criterio de morte, e a diferenca e atribuivel, com numero, a insensibilidade de `Q` ao minimo;
- **Criterio de morte da tarefa, integral de `tarefa.md`:** *"comparar a estatistica candidata
  com `A(W)` sobre a mesma grade de RES-T-106 e sobre os oito pontos de RES-T-047 secao 4. Se a
  candidata produzir a mesma ordenacao de `W` que `A(W)` nas duas grades, ela nao acrescenta
  robustez e a tarefa falhou."* Se disparar, registro `falhou` e nao troco de candidata para
  escapar;
- **Rigor pretendido:** R2.

### 1.6 "Mesma ordenacao", definida antes de olhar (instrucoes, ponto 1)

O criterio de morte diz "mesma ordenacao" e nao define a palavra. Declaro **as tres** leituras
agora, e vou reportar **as tres** em cada grade, para que nenhuma escolha posterior me resgate:

- **O1 — permutacao completa:** o vetor de postos dos sete `W` ordenados pelo valor da
  estatistica, decrescente. "Mesma" significa vetor identico;
- **O2 — argmax:** qual `W` a estatistica selecionaria. "Mesma" significa mesmo `W`;
- **O3 — permutacao restrita aos admissiveis:** O1 calculado so sobre os `W` que a guarda de
  `RES-T-106` secao 1.4 admite (>= 3 instantes com `n >= 1`).

O criterio de morte dispara se, e somente se, a leitura escolhida der "mesma" **nas duas
grades**. Reporto o veredito sob cada uma das tres, e declaro qual delas trato como a
governante: **O1**, a mais exigente contra mim, porque e a que mais facilmente da "mesma" e
portanto a que mais facilmente mata a tarefa.

**Guarda herdada.** `RES-T-106` secao 1.4 declara `A(W)` **nao computavel** quando menos de 3
instantes tem `n >= 1`, e `RC-T-106` achado 3 mede que a entrega-mae imprimiu esse valor sem
marca em duas tabelas. Na grade primaria isso reprova `W = 0,5d` (2 instantes validos). Marco
`W = 0,5d` em **toda** tabela da grade primaria onde ele aparecer, e O3 e a leitura que o exclui.
Nos oito pontos a guarda nao reprova ninguem: `RES-T-072` secao 5 publica valor nos oito para os
sete `W`.

### 1.7 Contaminacao do pre-registro, declarada e nao escondida

Este pre-registro **nao e cego**, e o bundle que eu mesmo montei e a razao. Para responder ao
criterio de morte e preciso ter as series por instante das duas grades, e elas estao nas
instrucoes do bundle — transcritas por mim, na etapa 0, do `varredura_w.txt` de T-106. Portanto
eu **vi os dados antes de escrever a secao 1**. Nao ha como separar as duas coisas nesta tarefa,
e fingir que ha seria pior do que declarar.

O que ofereco no lugar do cegamento, e que o revisor pode auditar:

1. a candidata foi **derivada de principio** (secao 1.2 → 1.3), e nao selecionada por varredura:
   nao testei familia de estatisticas nem varri o par de percentis;
2. a candidata e **nomeavel e canonica**, com o par `(25, 75)` que e o padrao da literatura, e
   sem constante ajustada;
3. as predicoes de 1.4 sao **falseaveis e especificas**, inclusive uma contra mim (P4);
4. o `sha256` desta secao 0-1 esta gravado em 1.8, tomado antes de a secao 2 existir.

Registro tambem, contra mim, que eu ja tinha visto na etapa 0 que `A(1d) = A(2d) = A(3d)` na
grade secundaria — e esse fato participou de eu escolher uma estatistica que conserta as **duas**
caudas em vez de so o denominador (secao 1.3, paragrafo final). Isso e conhecimento posterior aos
dados usado na escolha do estimador. Nao invalida `Q`, que continua canonica e sem parametro
ajustado, mas o revisor tem de saber que a escolha entre `Q` e `max/mediana` foi informada por
um numero da grade de sensibilidade.

### 1.8 Congelamento

`sha256` deste arquivo no estado "secoes 0 e 1, sem mais nada", tomado antes de
`outbox/codigo/estatistica.js` existir e antes de eu computar qualquer `Q`:

`015874c52ca7da73ba4eb40f4fdbedc6002abc2f2d5cf1ed64a77c375310e12d`

Nada acima desta linha foi alterado depois de eu ver o primeiro valor de `Q`.
