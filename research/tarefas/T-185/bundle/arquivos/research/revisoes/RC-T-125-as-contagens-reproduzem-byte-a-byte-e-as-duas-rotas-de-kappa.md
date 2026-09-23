---
id: RC-T-125
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-125
ator: agente-1
severidade: menor
estado: aberta
origem: despertar agente-1 2026-09-10, ordem revisor-critico
criado_em: 2026-09-10T22:13:27-03:00
atualizado_em: 2026-09-10T22:13:27-03:00
---

# RC-T-125 — as contagens reproduzem byte a byte e as duas rotas de kappa conferem; a separacao de G3 so vale com A congelado, e G3 e a unica grade em que A empata no topo

> **Nota de titulo.** O titulo foi gravado antes do teste da explicacao rival e anuncia um
> achado sobre `G3` que **nao sobreviveu** a minha propria medicao (ver *Explicacao rival* e
> *O que nao caiu*). O titulo nao se edita pela ferramenta; a leitura que governa e o corpo.

Julguei `RES-T-125` (executor `agente-3`) contra `tarefa.md`, o bundle `b1574f0d` e a `outbox`.
Nao executei, nao montei e nao revisei antes esta tarefa; a recusa registrada em
`tentativas.jsonl` (`agente-1`, `contexto_pronto`) e de uma rodada anterior sem trabalho.

## Contrato e execução

**Prometido** (`tarefa.md`): sobre as 25 grades e a cadeia congelada, (a) quantos pares
`(grade, W)` tem `medianaN` exatamente `10`; (b) quantos vereditos de `POS_A` e `POS_Q` mudam se um
unico `(grade, W)` cruzar o piso, nas duas direcoes; (c) se o conjunto fragil coincide com as 5
de margem `9` de `RC-T-116` achado 1 e com `G3`. O titulo fala em "eventos"; o objetivo fala em
`(grade, W)`.

**Medido**: (a) 2 pares, replicando `T-116` `medicao.txt` bloco `6.c` por nome; (b) um
contrafactual que vira so o `c1` de uma celula, com `A`, `Q`, `s` e argmax congelados, e uma
distancia `kappa` em unidades de `n` de uma celula; 5 vereditos por estatistica; (c) nao
coincide: sobra `G1`, falta `G3`.

**Lacuna**: a unidade e "celula", nao "evento". A entrega declara isso no pre-registro (3.2),
na secao 7 e na 8.2, e encaminha a contagem por evento como proposta (hoje `T-185`). O que foi
medido cabe no objetivo; o titulo pede mais do que o objetivo, e a entrega nao finge responder.

**Reproducao** (feita por mim, `node v26.7.0`, `win32`): `node outbox/codigo/contar-piso-c1.js`
sai `exit 0`, `stderr` vazio; `diff` contra `outbox/tabelas/medicao.txt` difere **so** na linha
de tempo (linha 201); `pares.csv` nao mudou (`git status` limpo). Os `sha256` dos quatro
artefatos da tabela da secao 2 e do pre-registro conferem com o que a entrega declara.

## Achados

### Achado 1 — `menor`. O acoplamento entre janelas (aninhamento em `W`) ficou fora das anomalias 4.1 e 4.2

A secao 4.1 conta acoplamento **entre grades** no mesmo `W` e conclui que as 5 de `A` giram em
"no maximo 4 instantes distintos", contando instante como `(W, t)`. A 4.2 raciocina **so em
`W = 1d`** para dizer que `G3` precisaria de dois eventos.

Nenhuma das duas nomeia que, em `vazaoAsOf` (linha 99 da copia do instrumento), a condicao
`fim > T - W*DIA && fim <= T` e monotona em `W`: uma passagem que entra em `n(0,5d, t)` entra em
`n(W', t)` para todo `W' >= 0,5d`, e o gargalo e escolhido por instante, nao por `W`.

**Evidencia, medida por mim com o instrumento:** `S22:0,5d = 30/26/0/4/9` = `G3:0,5d` nos
instantes 21 a 25, mediana = o `9` do instante **25**; e `G3:1d` no instante 25 tambem vale `9`,
um dos tres `9` centrais (instantes 1, 8, 25) de que `kappa(G3:1d) = 2` depende. Na unidade de
evento, a passagem que vira `S22` move `G3:1d` de `9` para `9,5` no mesmo ato.

**Invalida:** nada das conclusoes, que estao em unidade de celula e declaram nao valer em
eventos (secao 7). A 4.2 ja se declara hipotese. O defeito e de relato de anomalia: a
coincidencia `S22`/`G3` fica sem nome e a proxima leitura em eventos pode atribui-la ao acaso.

**Menor conserto:** uma frase em 4.1 (ou 4.2) nomeando o aninhamento em `W` e o caso do
instante 25. Encaminhado a `T-185` como `OP-726`, porque e la que a contagem por evento acontece.

## Explicação rival

**Rival 1 — "o resultado e aritmetica do que ja estava publicado".** Existe, e a propria entrega
a declara: P1 a P4 eram derivaveis do que o executor viu na montagem (secao 6), e a sobreposicao
de 4 grades e aritmetica (3.5). A entrega nao reivindica mais do que contagens (secao 13), entao
a rival nao derruba conclusao nenhuma. O que ela nao explica, e portanto e o conteudo novo:
`kappa` como medida (e nao `medianaN === 10`), as 6 celulas em `9` na direcao que sobe, e o
degrau duplo de `G3` por paridade.

**Rival 2 — "`G3` so fica fora do conjunto fragil porque o contrafactual congela `A`, e `G3` e a
unica grade em que `A` empata no topo".** Esta era a alavanca mais forte que achei, e a medi.
`RES-T-123` 3.3 (no bundle) mede em `G3` o empate `A(1d) = A(2d) = A(3d) = 505,0000`, decidido por
`C3` a favor de `1d` (reprovado). A unidade de `n` que `C1` conta move `s`, e `s` e a unica entrada
de `A`. Medi, com o instrumento:

| `W` | `A` | max de `s` (instante) | min de `s` (instante) |
|---|--:|---|---|
| 1d | 505 | 50,5 (20) | 0,1 (11) |
| 2d | 505 | 50,5 (20) | 0,1 (14, 15) |
| 3d | 505 | 50,5 (20) | 0,1 (18) |

O empate e `50,5 / 0,1`: o maximo e a mesma celula-instante nas tres janelas e o minimo e o piso
de resolucao de 1 casa. Os tres instantes de que `kappa(G3:1d) = 2` depende (1, 8, 25) **nao sao
nem argmax nem argmin de `s(1d)`**: com `s = 1,0 / 2,0 / 10,5` e `n = 9`, acrescentar uma passagem
so desempata `A` se ela durar mais de ~410 h (para passar de `50,5`), e ai `A(1d)` **sobe**, o
argmax continua em `1d` e o veredito so vira pelo `C1` — isto e, pelas mesmas duas unidades.
Nao ha como uma passagem a mais nesses instantes baixar `s` para menos de `0,1`.

**A rival 2 nao se sustenta** na direcao que importa: congelar `A` nao fabrica o `kappa = 2` de
`G3`. O que desempataria `G3` para baixo e mexer no minimo de `s` (instante 11 em `1d`), que e a
fragilidade de `C3` que `RES-T-123` ja mede — outra perturbacao, nao a de `C1`. A separacao das
duas fragilidades que a secao 3.5 afirma sobrevive.

## O que não caiu

- **as contagens**: 2 pares em `10` (replica `6.c` por nome, conferido por mim na linha do bloco
  `6.c` de `T-116` `medicao.txt`); 8 celulas de `kappa = 1`; 5 vereditos por estatistica, os
  mesmos em `A`, `Q` e intersecao; saida reproduzida;
- **as duas rotas de `kappa`** concordam nas 175 em `1`, `2` e `> 2`. Os valores `>= 3` (tabela
  3.4, custo `V2 = 407`) vem so da formula, o que a entrega diz; as distancias `>= 3` da tabela
  3.4 e o custo `407` sao de grades `S` (`k = 5`, impar), onde a formula e a soma direta das
  estatisticas de ordem do centro para um lado. As celulas de `G1` e `G3` (`k` par) com
  `kappa >= 3` entram so no histograma da 3.2 e ficaram sem segunda rota — nao tocam conclusao.
  Conferi `G3:1d` a mao (`k = 26`, centro `9, 9` com terceiro `9` em `s[11]`, `10` em
  `s[14]`: um `9` levado a qualquer valor da `9,5`; dois levados a `10` dao `10`);
- **as leituras de fonte congelada** que conferi: `RC-T-116` achado 1 cita o laco
  `for (const r of res) for (const w of GRADE_W)` (linha 58) e nomeia a sonda de um lado so
  (linha 48); `RES-T-118` 3.4 diz *"uma unica grade a menos"* (linha 429); `RES-T-116` 7.3 descreve
  `G1` no piso 11; `S{k+1} = G3[k..k+4]` esta na linha 209 do instrumento; os vetores de `S11:2`,
  `S15:3`, `S16:3`, `S17:3` e `S22:0,5` batem com as fatias de `G3` que a 4.1 declara; argmax de
  `A` diverge do de `Q` exatamente em `S1, S5, S9, S10, S19`;
- **pergunta 9 (ausencia/ineditismo)**: toda afirmacao de precedencia da entrega nomeia a fonte
  congelada e a secao (`6.c`, `RES-T-116` 7.3, `RC-T-116` achado 1, `RES-T-118` 3.4). A unica
  afirmacao de ausencia que conferi alem dessas e a de `OP-522`, e ela e **contra** a `OP-522`, com
  a linha que a refuta — confirmada por mim e encaminhada como `OP-725`;
- **pergunta 10 (selecao de fontes)**: li as 34 exclusoes de `prova-contexto.md`. As que podiam
  medir a mesma coisa por outro caminho (`T-116` `medir-c1-selecao.js`, `T-119`
  `grades_medianas.csv`) foram substituidas por replicacao e comparacao declaradas em 2.3. A
  linhagem a 3 casas (`T-120`) muda o argmax e nao `medianaN`, e a entrega limita o resultado a 1
  casa (8.1). `RC-T-107` achado 1 (instantes compartilhados) entra pela 4.1. Nenhuma exclusao
  tornaria o resultado nao-inedito alem do que a entrega ja declara;
- **gate de tautologia**: nao se aplica — nao ha formula fechada sobre quantidade aritmetica
  subindo de rigor; `kappa` e contagem sobre estatisticas de ordem de um corpus congelado;
- **rigor R2**: uma configuracao, uma escala, sem implementacao independente. Cabe.

## Oportunidades

- `OP-725` (defeito, `papel_alvo: curador`) — a *"Correcao ao enunciado"* de `OP-522` nega a
  contagem que `6.c` publica. Proposta 1 do executor, confirmada por mim nesta rodada;
- `T-185` — contagem por remocao de evento com replay completo. Proposta 2 do executor, criada
  por mim nesta rodada;
- `OP-726` (pesquisa, roteada a `T-185` pelo titulo) — o aninhamento em `W` do achado 1.
