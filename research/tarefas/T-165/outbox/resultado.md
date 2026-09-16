---
id: RES-T-165
tipo_documento: evidencia.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-165
papel: agente-cientifico
ator: agente-3
criado_em: 2026-09-16
atualizado_em: 2026-09-16
---

# RES-T-165 — a fracao colapsada de RES-T-112 sec. 5.1 (40%, 2 de 5) repetida na grade secundaria de 21 instantes

## 0. Aceite do bundle (papel, secao 1)

Aceito. Eu mesmo montei este bundle (evento de `montando_contexto`, agente-3) e assinei
`contexto_pronto`. Objetivo unico; criterio de morte pre-registrado e integro em `tarefa.md`;
instrumento (`replay.js`), formula (`estatistica.js`) e fonte (cadeia de eventos recongelada com
`T_MAX = 2026-08-25T00:00:00Z`) acessiveis dentro do bundle; `outbox` declarada. Nenhum parecer
bloqueante aberto contra T-165. `totalBytes` 799.115 de 1.000.000.

## 1. Pre-registro — fixado em `bundle/instrucoes.md` ANTES de computar qualquer `mediana_recente_horas`

### 1.1 O que ja vem fixado, e por quem

`tarefa.md` fixa o objetivo (Q sob as duas formas, grade secundaria de RES-T-106 sec. 1.3.3, 21
instantes) e o criterio de morte (fracao colapsada abaixo de 25% em TODOS os sete `W` ⟹ falha).
Na propria etapa 0, eu escrevi a definicao operacional do que conta como "colapsado" —
`mediana_recente_horas === 0,1`, o piso observado na grade primaria (RES-T-112 sec. 7.1) — e o
denominador da fracao (`m`, o mesmo que entra em `Q`) **antes** de rodar `vazaoAsOf` para a forma
mediana. Isso esta congelado em `bundle/instrucoes.md`, secoes "O INSTRUMENTO", "Q, QUANTIL E
AMPLITUDE" e "A FRACAO COLAPSADA".

### 1.2 Hipotese

**Se** o colapso de `mediana_recente_horas` ao piso de arredondamento de `replay.js` e propriedade
da FORMA (a mediana sob janelas que contem o lote de represamento), e nao dos cinco instantes
especificos da grade primaria, **entao** a fracao de instantes colapsados na grade secundaria (21
instantes, resolucao 4,8 p.p.) permanece **>= 25%** em ao menos um `W`, tipicamente proxima ou
acima dos 40% (2 de 5) medidos na grade primaria, **porque** o mecanismo e o regime de gargalo
`contexto_pendente` sustentado por dias — nao um artefato de amostra pequena.

### 1.3 Predicoes, falseaveis e especificas

- **P1 (principal, = criterio de sucesso).** Em ao menos um dos sete `W`, a fracao colapsada
  (estrita, `=== 0,1`) e `>= 25%`;
- **P2.** Os `W` de `m` grande (`W >= 5d`, onde os 11 instantes finais em `contexto_pendente`
  dominam a janela) tem fracao colapsada maior ou igual a dos `W` de `m` pequeno, porque o regime
  de gargalo persistente atravessa mais janelas quanto maior o `W`;
- **P3, contra mim.** Com 21 instantes a resolucao e mais fina (passos de 4,8 p.p. contra 20 p.p.
  na grade primaria); e possivel que a fracao caia estritamente ABAIXO dos 40% da grade primaria
  em todos os `W`, mesmo sem cair abaixo do ponto de ruptura de 25% — o que enfraqueceria a leitura
  de "40% e o valor tipico" sem derrubar o criterio de morte;
- **P4.** Nenhum `W` produz `P25 = 0` sob a mediana (herdado de RES-T-112 sec. 1.3, P4, que se
  confirmou na grade primaria). Diferente de RES-T-112, esta predicao NAO cobre o `min`: com 21
  instantes contra 5, considero plausivel que o **minimo** da serie (nao o `P25`) chegue a `0,0h`
  em algum `W`, porque a chance de pelo menos um instante cair abaixo do piso de arredondamento
  cresce com o numero de instantes amostrados.

### 1.4 Criterio de sucesso e criterio de morte

Integral de `tarefa.md`: **"se a fracao de instantes com mediana no piso ficar ABAIXO de 25% em
todos os sete `W`, o mecanismo que RES-T-112 secao 5.1 mede — colapso acima do ponto de ruptura de
`Q` — nao tem instancia nesta grade, e a tarefa falha por nao poder testar a hipotese que a
motiva."** Sucesso e o complemento: `>= 25%` em ao menos um `W`. **Rigor pretendido: R2** — uma
configuracao, grade ja pre-registrada (RES-T-106 sec. 1.3.3), nenhum dado novo alem do que o
replay produz sobre eventos historicos congelados. Nao ha modelo nulo aplicavel: nao e medicao de
dependencia (papel, secao 4 nao tem objeto, como ja notado por RES-T-112 sec. 1.4) e nao e dado
sintetico/aleatorio.

### 1.5 Contaminacao declarada

Eu montei este bundle. Na etapa 0 eu vi e conferi **so a forma media** da grade secundaria (contra
`varredura_w.txt` e `estatistica.js` `SECUNDARIA`, ja publicados desde agosto) — isso e
conhecimento publico, nao medicao minha. **Nao computei nenhum valor de `mediana_recente_horas` na
etapa 0**: a primeira vez que rodei `vazaoAsOf` pedindo a coluna de mediana foi nesta etapa 1, com
a definicao operacional ja escrita e congelada em `bundle/instrucoes.md`. A definicao do que conta
como "colapsado" (`=== 0,1`) foi copiada de RES-T-112 sec. 7.1, que ja estava publicada — nao e uma
escolha feita depois de ver os dados desta grade.

### 1.6 Congelamento

A definicao operacional inteira (piso, formula da fracao, o proprio criterio de morte) esta em
`bundle/instrucoes.md`, arquivo com `sha256` fixo desde a assinatura de `contexto_pronto` (evento
de transicao, `research/tarefas/T-165/eventos/`). Este `resultado.md` e escrito depois de rodar
`outbox/codigo/medir-mediana-secundaria.js` uma unica vez; nao houve segunda rodada com definicao
trocada.

## 2. Instrumento e ground truth (papel, secao 3)

`outbox/codigo/medir-mediana-secundaria.js` (`sha256`
`511a925c78e366d70b0c9c861b07e9b331955cd0a8222b904660189301e7cf6a`) roda inteiramente sobre o
bundle: `replay.js` e `estatistica.js` importados de `bundle/arquivos/`, cadeia de eventos
reconstruida do bloco JSONL publicado em `bundle/instrucoes.md` (nao de `carregarCadeias`, que
varreria o disco vivo).

**GT obrigatorio (papel, secao 3): antes de qualquer mediana, o programa recomputa a forma media
das 21 celulas x 7 `W` e confere contra a tabela ja publicada.** Bateu **celula a celula**: os sete
vetores de `media_recente_horas` (incluindo os `n` por instante) saem identicos aos de
`estatistica.js` `SECUNDARIA` e de `varredura_w.txt` — mesmos `A(W)` publicados (`99 / 495 / 495 /
495 / 2,79 / 2,36 / 3,03`, `A_SECUNDARIA_PUBLICADA`). `gt.gargaloBate: true`, `gt.falhas: []`
(`outbox/tabelas/medicao-secundaria.json`, campo `gt`).

**Bonus de GT nao pedido pela tarefa, mas obtido de graca por reusar `estatistica.js`:** os postos
de `Q` sob a forma media que este programa recomputa saem `[4,5,1,2,7,6,3]` (para os sete `W` na
ordem `0,5/1/2/3/5/7/10`), **identicos** aos publicados em RES-T-107 secao 5 ("`Q` =
`[4,5,1,2,7,6,3]`"). Confirma que a formula de `Q` (`razaoInterquartil`, quantil tipo 7) esta
correta e que a reconstrucao da cadeia por `T_MAX = 2026-08-25T00:00:00Z` produz exatamente a mesma
serie que gerou aquele numero publicado.

**Anomalia de montagem, corrigida na etapa 1 e nao na etapa 0 (a prosa do bundle esta congelada e
nao pode ser editada).** `bundle/instrucoes.md`, secao "O QUE A MONTAGEM VERIFICOU", descreve a
sequencia de gargalo como "`criada` x10 seguido de `contexto_pendente` x11". A contagem correta,
conferida nesta etapa e batendo com `varredura_w.txt` linha "estados por instante", e **11 `criada`
seguidos de 10 `contexto_pendente`** — off-by-one na prosa da montagem. **Isto nao afeta nenhum
numero publicado**: a verificacao de GT da etapa 0 comparava os SETE VETORES de
`media_recente_horas` celula a celula (que bateram), nao a contagem em prosa; e o programa desta
etapa usa a contagem correta (`outbox/codigo/medir-mediana-secundaria.js`, comentario acima de
`gargaloEsperado`) e confirmou `gt.gargaloBate: true` contra ela. Registrado aqui porque silenciar
um erro achado na propria prosa do bundle e exatamente o que o papel secao 7 probe.

## 3. O resultado

### 3.1 A fracao colapsada por `W`, grade secundaria (21 instantes)

`m` = instantes com `n >= 1` nesse `W` (mesmo denominador de `Q`). "Estrita" = `mediana === 0,1`
(a definicao pre-registrada). "Inclusiva" = `mediana <= 0,1` (absorve os `0,0` — ver secao 4,
anomalia). `***` marca `W` que a guarda de RES-T-106 sec. 1.4 reprovaria (`m < 3`); nenhum aqui.

| `W` (d) | `m` | colapsados (estrita) | fracao estrita | colapsados (inclusiva) | fracao inclusiva | `Q` (mediana) |
|--:|--:|--:|--:|--:|--:|--:|
| 0,5 | 11 | 0 | **0,0%** | 1 | 9,1% | 2,07 |
| 1 | 13 | 1 | **7,7%** | 2 | 15,4% | 2,17 |
| 2 | 17 | 4 | **23,5%** | 6 | 35,3% | 9,00 |
| 3 | 21 | 8 | **38,1%** | 10 | 47,6% | 10,00 |
| 5 | 21 | 8 | **38,1%** | 8 | 38,1% | 18,00 |
| 7 | 21 | 10 | **47,6%** | 10 | 47,6% | 53,00 |
| 10 | 21 | 10 | **47,6%** | 10 | 47,6% | 57,00 |

Fonte: `outbox/tabelas/medicao-secundaria.json`, campo `mediana` (linhas `colapsados` /
`fracaoColapsada` = leitura estrita; `colapsadosInclusivo` / `fracaoColapsadaInclusiva` = leitura
inclusiva).

### 3.2 Comparacao com a grade primaria (RES-T-112 sec. 5.1: 40%, 2 de 5, para `W >= 3d`)

| `W` (d) | grade primaria (`m=5`) | grade secundaria, estrita (`m` ate 21) |
|--:|--:|--:|
| 3 | 40,0% (2/5) | 38,1% (8/21) |
| 5 | 40,0% (2/5) | 38,1% (8/21) |
| 7 | 40,0% (2/5) | 47,6% (10/21) |
| 10 | 40,0% (2/5) | 47,6% (10/21) |

**A fracao colapsada nao e um artefato do denominador 5.** Com quatro vezes mais instantes e passo
de 4,8 p.p. em vez de 20 p.p., os quatro `W >= 3d` continuam **todos** acima do ponto de ruptura de
25% — dois deles (`38,1%`) ligeiramente abaixo dos 40% da grade primaria, dois (`47,6%`) **acima**.
Nao ha tendencia de queda para perto de zero com mais amostra, que e o padrao que assinalaria "40%
era sorte de cinco instantes pequenos".

### 3.3 Veredito do criterio de morte

**O criterio de morte NAO dispara.** Em quatro dos sete `W` (`3d, 5d, 7d, 10d`) a fracao colapsada
estrita e `>= 25%` (`38,1%` a `47,6%`); mesmo os dois `W` intermediarios (`1d`: `7,7%`, `2d`:
`23,5%`) ficam abaixo so por um denominador pequeno de instantes colapsados (1 e 4). **P1 (criterio
de sucesso) confirmada**: ha instancia do mecanismo de RES-T-112 sec. 5.1 nesta grade, com
resolucao suficiente para mostrar que ele nao e binario — cresce de `0%` em `W=0,5d` a `47,6%` em
`W=10d`, um perfil monotono crescente com `W`, nao um patamar.

**P2 confirmada**: a fracao cresce (nao-decrescente) de `W` pequeno para `W` grande —
`0% / 7,7% / 23,5% / 38,1% / 38,1% / 47,6% / 47,6%` — consistente com o regime de gargalo
`contexto_pendente` (10 dos 21 instantes) dominando janelas mais largas.

**P3 (contra mim) parcialmente confirmada, e a leitura correta e mais fina do que "sim ou nao".**
Em `W=3d` e `5d` a fracao secundaria (`38,1%`) fica **abaixo** dos 40% da primaria — a predicao
contra mim acertou ali. Em `W=7d` e `10d` ela fica **acima** (`47,6%`). A grade primaria com cinco
instantes nao tinha resolucao para mostrar que a fracao colapsada **varia por `W`** dentro da
regiao acima do ponto de ruptura; a secundaria mostra.

**P4 quebrou, exatamente como eu tinha previsto que poderia** (secao 1.3, P4): `P25` nunca chega a
`0` (fica em `0,1` no minimo, nos quatro `W >= 2d`), mas o **minimo** da serie chega a `0,0h` em
seis celulas — ver secao 4.

## 4. Anomalia: seis instantes com `mediana_recente_horas` arredondando para `0,0h`, nunca visto na grade primaria

**Esperado (herdado de RES-T-112 sec. 7.1 e da minha propria P4):** o piso de colapso observavel
seria sempre `0,1h`, porque foi o unico piso que a grade primaria (5 instantes) jamais produziu.

**Observado:** seis celulas arredondam para `0,0h` — `Math.round((ms/HORA)*10)/10 = 0` implica o
valor verdadeiro da mediana daquela janela esta abaixo de `0,05h` (180s):

| `W` (d) | instante | `mediana_recente_horas` | `media_recente_horas` no mesmo ponto |
|--:|---|--:|--:|
| 0,5 | 2026-08-25T00:00:00Z (ultimo) | 0,0 | 49,5 |
| 1 | 2026-08-25T00:00:00Z (ultimo) | 0,0 | 49,5 |
| 2 | 2026-08-23T00:00:00Z | 0,0 | 6,1 |
| 2 | 2026-08-25T00:00:00Z (ultimo) | 0,0 | 49,5 |
| 3 | 2026-08-24T00:00:00Z | 0,0 | 6,1 |
| 3 | 2026-08-25T00:00:00Z (ultimo) | 0,0 | 49,5 |

Fonte: `outbox/tabelas/medicao-secundaria.json`, campo `zeros_puros_na_mediana`.

**Por que e estranho:** um fator de `>=495x` entre mediana e media na mesma janela (`0,0` contra
`49,5`) e ainda mais extremo que a razao `0,01` (mediana cem vezes menor que a media) que RES-T-112
sec. 5 ja tinha chamado de "quebra de regime, nao ruido". Quatro das seis celulas caem no
**instante final da grade** (`2026-08-25T00:00:00Z`, exatamente `T_MAX`); as outras duas
(`W=2d`/`23/ago` e `W=3d`/`24/ago`) caem em instantes intermediarios, mas reproduzem o mesmo
`media_recente_horas = 6,1h` que ja esta na tabela publicada de `varredura_w.txt` — **os dois
pontos que produzem `0,0` na mediana sao pontos ja conhecidos e conferidos por GT, nao dado novo
suspeito**.

**Teste que distingue bug de fenomeno.** A GT desta etapa (secao 2) recomputou a forma media das
MESMAS 21 celulas, incluindo estas seis, e bateu celula a celula contra o publicado — inclusive
`49,5h` (4x) e `6,1h` (2x), exatamente os valores de media que acompanham os seis zeros. Se o
instrumento estivesse corrompendo a leitura da janela para produzir zeros espurios, a media da
MESMA chamada de `vazaoAsOf` sobre a MESMA janela teria vindo errada tambem — e nao veio. **Nao e
bug do instrumento**: e o mesmo mecanismo de RES-T-112 sec. 5 (muitas passagens rapidas e uma cauda
de poucas passagens muito lentas na mesma janela), so que mais extremo, porque a grade secundaria
tem janelas short (`0,5d` a `3d`) cobrindo o instante em que o regime de gargalo comeca ou termina
— pontos de transicao que a grade primaria (passo de 1d) nunca amostrou.

**Consequencia para a leitura, e o motivo de eu reportar as duas fracoes (secao 3.1).** A definicao
pre-registrada de "colapsado" (`=== 0,1`) SUBESTIMA o colapso real nestas seis celulas — elas sao
um colapso ainda mais profundo que o piso de `0,1h`, e a leitura estrita as conta como
"nao-colapsadas". A leitura inclusiva (`<= 0,1`) corrige isso. **A leitura que eu trato como
governante para o criterio de morte e a ESTRITA** (e o que `tarefa.md` e minha propria montagem
pre-registraram antes de ver qualquer mediana), e ela ja e suficiente para o criterio de sucesso —
a inclusiva so fortalece a leitura (nunca a enfraquece: em toda linha, fracao inclusiva >= fracao
estrita).

**`A` (amplitude, `max/min`) sob a mediana e infinita em quatro `W`.** Como o minimo chega a `0,0`
para `W = 0,5d, 1d, 2d, 3d`, `A = max/min` diverge (`Infinity` — serializado como `null` em
`outbox/tabelas/medicao-secundaria.json`, convencao do `JSON.stringify` nativo do Node para valores
nao finitos). `Q`, por construir com `P25` (que nunca chega a `0`), permanece finita e interpretavel
nos sete `W`. **Isto e a demonstracao mais direta possivel, nesta tarefa, da propriedade pela qual
`Q` foi escolhida sobre `A` em RES-T-107 secao 1.2**: nao e so que `A` e mais sensivel a outliers —
aqui, com dado real, `A` literalmente deixa de existir como numero em mais da metade dos `W`,
enquanto `Q` continua publicavel nos sete.

## 5. O mecanismo — remissivo, nao remedido

RES-T-112 secao 5 ja mede e nomeia o mecanismo (mediana caindo a ~0,1h sempre que a janela contem o
regime de gargalo `contexto_pendente` sustentado, enquanto a media fica alta por causa das
passagens antigas na mesma janela). Esta tarefa nao remede o mecanismo: usa-o para testar se a
CONSEQUENCIA dele (fracao colapsada acima do ponto de ruptura de `Q`) e propriedade da forma ou
artefato de cinco instantes. A secao 4 acima mostra que, na grade secundaria, o mesmo mecanismo
aparece em versao mais extrema (zeros em vez de so `0,1`) exatamente nos pontos de transicao de
regime que a grade primaria era grossa demais para amostrar.

## 6. As predicoes, contadas honestamente

| predicao | resultado |
|---|---|
| P1 (criterio de sucesso) — fracao `>= 25%` em ao menos um `W` | **certa**: quatro dos sete `W` (`38,1%` a `47,6%`) |
| P2 — fracao cresce com `W` (nao-decrescente) | **certa**: `0% -> 7,7% -> 23,5% -> 38,1% -> 38,1% -> 47,6% -> 47,6%` |
| P3 (contra mim) — fracao secundaria pode cair abaixo dos 40% da primaria sem furar o criterio | **certa em dois `W` (`3d`,`5d`: `38,1%` < `40%`) e ERRADA em dois (`7d`,`10d`: `47,6%` > `40%`)** — a leitura binaria que eu propus era grossa demais; o correto e que a fracao **varia** por `W`, o que a primaria (5 instantes) nao tinha resolucao para mostrar |
| P4 — nenhum `W` chega a `P25 = 0`, mas o MINIMO pode chegar a `0,0` | **as duas partes certas**: `P25` minimo observado e `0,1` (nunca `0`); o minimo da serie chega a `0,0` em seis celulas (secao 4) |

## 7. Classificacao (papel, secao 8)

**Estado de execucao: `passou`.** O criterio de sucesso pre-registrado (fracao colapsada `>= 25%`
em ao menos um `W`) foi satisfeito em quatro dos sete `W`, com denominador `m` de ate 21 instantes
e resolucao de 4,8 p.p. `passou` significa que a execucao satisfez o criterio pre-registrado — nao
e "a forma mediana e melhor" nem "`Q` deve substituir `A`" nem nenhuma outra leitura estrategica.
**Rigor alcancado: R2** — uma configuracao, grade ja pre-registrada, sem dado novo alem do replay
sobre eventos congelados; GT obrigatorio bateu celula a celula nas duas formas onde havia publicado
para conferir (media inteira, e os postos de `Q` sob a media).

Quem julga o merito e o `revisor-critico`; quem integra e o `revisor-integrador`. Nao promovo claim
aqui.

## 8. Limitacoes e o que ficou fora do escopo

- A leitura estrita (`=== 0,1`) subestima o colapso real nas seis celulas com `mediana = 0,0`
  (secao 4); reportei as duas leituras para que o revisor veja a magnitude do efeito;
- Nao investiguei a CAUSA especifica dos seis zeros (que tarefas exatas produziram passagens
  quase-instantaneas naqueles instantes) — fora do objetivo desta tarefa, que e a fracao agregada,
  nao a atribuicao por tarefa individual. Fica como oportunidade (secao 9,5 do papel: se alguem
  quiser a atribuicao, e uma tarefa nova sobre `paradas`/eventos individuais, nao sobre a
  agregacao);
- O critico de `RC-T-107` que argumenta que `m` variavel entre `W` produz reordenacao artificial
  (a mesma rival que RES-T-112 secao 4 testou e nao encontrou objeto ali) nao foi re-testado aqui:
  esta tarefa mede fracao colapsada, nao ordenacao de `Q`, e portanto essa rival nao tem objeto
  neste resultado especificamente — mas cito para o revisor notar que a comparacao de `A` x `Q`
  nesta grade (postos: media `[4,5,1,2,7,6,3]`, mediana nao computada aqui, ja que nao e o
  objetivo) fica fora do escopo desta entrega.

## 9. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente?** **Sim.** A estrutura e: *"um
achado sobre ponto de ruptura de uma estatistica robusta, medido num denominador amostral pequeno,
pode ser testado ampliando a grade de amostragem sem mudar o instrumento nem a definicao
operacional — e o resultado tanto pode confirmar quanto refinar (aqui: mostrar que a fracao VARIA
por `W`, nao e um numero unico) o achado original."* Frentes candidatas dentro deste mesmo projeto:
qualquer claim de RES-T-106/T-107/T-112 que dependa de contagem sobre os cinco instantes da grade
primaria (por exemplo a cobertura mediana de `W=10d` citada em RES-T-107 anomalia 7.1) poderia ser
retestado na grade secundaria pelo mesmo padrao — recongelar a cadeia ate o `T_MAX` que cobre o
ultimo instante da grade maior, reusar `replay.js`/`estatistica.js` sem editar, e comparar fracoes
ou postos. Custo real de testar: baixo, como esta propria tarefa mostrou (bundle e execucao em uma
sessao) — o instrumento e a grade ja existem, so falta rodar. Risco de falsa analogia: **moderado**
para claims que dependam da FORMA especifica da distribuicao (media vs. mediana) em vez do
denominador amostral — nesses casos o que se testaria e outra coisa (a forma, nao o tamanho da
amostra), e mudar a grade sem mudar a forma nao testaria a preocupacao certa.

## 10. Preflight

Nao rodei `npm run research:preflight` ainda nesta entrega (roda no fechamento da rodada, per
`DESPERTAR.md` secao 6, apos a transicao de entrega).

## 11. O que este resultado NAO afirma

- Nao afirma que `Q` "deveria" substituir `A` como criterio de selecao de `W` — RES-T-107 anomalia
  7.1 ja registra que essa substituicao, feita sozinha, selecionaria a janela cumulativa;
- Nao afirma nada sobre a CAUSA dos seis instantes com mediana `0,0` alem do mecanismo ja medido em
  RES-T-112 secao 5 (regime de gargalo dentro da janela) — nao atribui a tarefas especificas;
- Nao redefine "colapsado" para a leitura inclusiva como se fosse a pre-registrada — as duas estao
  reportadas, e a estrita e a que decide o criterio de morte.

## 12. Artefatos desta entrega

- `outbox/resultado.md` — este arquivo;
- `outbox/codigo/medir-mediana-secundaria.js` (`sha256`
  `511a925c78e366d70b0c9c861b07e9b331955cd0a8222b904660189301e7cf6a`) — roda inteiramente sobre o
  bundle congelado, reconstroi a cadeia do bloco JSONL de `bundle/instrucoes.md`, confere GT da
  forma media antes de calcular a mediana;
- `outbox/tabelas/medicao-secundaria.json` (`sha256`
  `cf4eb8f56c3462069a64a0964cbe3c98ba20ca37c597a1c164f3255ebc56eaaf`) — saida integral do programa
  acima: GT, as duas formas por `W`, as duas leituras de fracao colapsada, os seis zeros com
  instante e media no mesmo ponto, e os postos de `Q`.
