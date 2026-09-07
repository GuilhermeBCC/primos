---
id: bundle:9dc9f665-5133-4116-9bd1-39af6abf1a98:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:9dc9f665-5133-4116-9bd1-39af6abf1a98
---

# Instrucoes

Proposta pelo executor de T-121, confirmada por `agente-3`. Montagem (etapa 0 do papel
`agente-cientifico`) por `agente-3` em 2026-08-31, retomando a posse expirada de `agente-2`
(entrou em `montando_contexto` em 2026-08-29T22:35Z e nao congelou nada).

ESTA TAREFA NAO REFINA A ESCADA E NAO ACRESCENTA DEGRAU. Ela mede, sobre os MESMOS cinco
degraus de razao raiz de 2, as MESMAS 4.000 seeds, a MESMA cadeia congelada, o MESMO modelo de
ruido `M1` e a MESMA grade `S19`, uma estatistica que **nao passa por `ordenar`**: a
distribuicao de `P25(W, seed)`. O que e novo e o ponto de medida, nao o instrumento.

### 1. CONTEXTO

Use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede.
**Nao leia a cadeia de eventos viva**: ela esta congelada em
`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 1.296 linhas, 57.505 B,
114 tarefas, e ela e a UNICA entrada de dado autorizada. Confira o `sha256` antes de medir e
aborte se divergir. T-114 esta `concluida`: imutavel. Se faltar fonte, devolva com ponto-alvo
(papel, secao 9) — a falta e falha desta montagem, nao sua.

### 2. EDICAO AUTORIZADA

Escreva somente em `outbox/`. Obrigatoria: `resultado.md`. Opcionais autorizadas:
`outbox/codigo/*.js` (o instrumento), `outbox/tabelas/*.txt` (a saida bruta e o pre-registro),
`outbox/propostas.md`.

### 3. O QUE MEDIR — quatro estatisticas sobre `P25`, por degrau e por `W`

Sobre a escada `A_k = 40 * 2 ** (k / 2)`, `k = 0..4` (`40`, `56,569`, `80`, `113,137`, `160 h`),
grade `S19`, modelo `M1`, 4.000 seeds por degrau em 20 blocos de 200, meça e publique, para
**cada um dos cinco degraus** e **cada um dos sete `W`** de `GRADE_W`:

- **`m25`** — a **media** de `P25(W, seed)` sobre as 4.000 seeds. Unidade: horas;
- **`med25`** — a **mediana** de `P25(W, seed)` sobre as 4.000 seeds. Unidade: horas;
- **`fneg(W)`** — a **fracao de seeds com `P25(W, seed) < 0`**. Adimensional, denominador 4.000;
- **`fneg2`** — a **fracao das 4.000 seeds em que `P25(7) < 0` E `P25(10) < 0` ao mesmo tempo**.
  Adimensional, denominador 4.000. E uma so por degrau (nao e por `W`): ela e conjunta sobre os
  dois `W` que `C2` reprova.

As quatro sao **obrigatorias e todas as quatro vao publicadas**, nos cinco degraus, nos dois
conjuntos de seeds que decidem e nos dois que informam (secao 5). Publicar as quatro e o que
impede escolher a estatistica depois de ver qual delas tem o mergulho mais bonito.

`P25(W, seed)` e exatamente o campo `p25` que `calcularQ` ja devolve — o quantil tipo 7 de
`p = 0,25` da serie perturbada daquele `W` naquela seed, com os `null` filtrados. **Nao
reimplemente `quantil7` nem `calcularQ`**: copie-as verbatim e confira pelo extrator canonico.

Seeds em que `P25(W)` e `null` (serie vazia, `m = 0`) **nao entram** em `m25` nem em `med25`,
e **nao contam** como negativas em `fneg`. Publique a contagem de `null` por celula ao lado; se
ela nao for zero, o denominador de `m25` e `med25` daquela celula **nao** e 4.000 e o valor
publicado tem de dizer qual e. `MED-T-121` secao 7 mede `nulo = 0` em todas as 35 celulas, entao
o esperado e zero em toda parte, e qualquer `null` e anomalia (papel, secao 7).

### 3.1 Por que `fneg2` e a primaria, e a escolha e MINHA e esta feita antes de qualquer numero

**A estatistica primaria e `fneg2`.** Eu a fixo aqui, na montagem, antes de existir medicao, e
declaro a razao inteira para que ela possa ser atacada:

1. e a unica das quatro que o `objetivo` da tarefa nomeia por clausula propria — *"e a fracao de
   seeds em que `P25(7d)` e `P25(10d)` sao simultaneamente negativos"* —, entao designa-la nao
   inventa nada;
2. e a unica das quatro que e uma **fracao sobre as mesmas 4.000 seeds** que `f19`. O criterio de
   morte importa dois numeros de `RES-T-121` secao 7.1 — desvio `0,0230` e profundidade `0,0075`
   — que sao fracoes daquele denominador. Comparar contra `m25` ou `med25`, que estao em
   **horas**, seria comparar grandezas de unidades diferentes;
3. trata exatamente os dois `W` que `C2` reprova (`7d` e `10d`), que sao os mesmos cuja selecao
   `f19` conta. E o analogo estrutural mais proximo de `f19` que existe sem ordenacao nenhuma.

As outras tres sao **secundarias**: sao medidas, publicadas e tem o criterio de morte avaliado
sobre elas tambem (secao 6), mas **o veredito le a primaria**. Se a primaria e as secundarias
discordarem, isso vai reportado como achado, e a discordancia nao autoriza trocar de primaria.

### 4. A PERGUNTA DE ATRIBUICAO, e ela e separada do criterio de morte

Sao **duas** perguntas, com respostas independentes, e o bundle as separa porque misturar as
duas foi o que fez `RES-T-121` secao 3.1 publicar uma localizacao que a propria secao 7.1
derrubou tres secoes depois.

**Q1 — existe extremo interior?** Para cada uma das quatro estatisticas, sobre os cinco degraus:
o `argmin` cai em `k` interior (`k` em `{1, 2, 3}`)? O `argmax` cai em `k` interior? Responda
para os dois conjuntos que decidem, separadamente.

**Declaro a regra de leitura antes de olhar:** ha extremo interior **somente se** o mesmo tipo de
extremo (min ou max) cair no **mesmo `k` interior** nos **dois** conjuntos de seeds que decidem.
Extremo interior que troca de degrau entre conjuntos disjuntos e a mesma nao-resolucao que
`RES-T-121` secao 7.1 mediu, e nomea-la de outro jeito seria repetir o defeito com outro rotulo.

**A expectativa nula e a monotonia.** `fneg` e `fneg2` sao fracoes de negatividade sob ruido
simetrico crescente: se `A` cresce, a massa abaixo de zero cresce. Um extremo interior nessas
duas e, por construcao, um **desvio de monotonia**, e e isso que se procura. Para `m25` e `med25`
a expectativa nula e a **constancia** — o ruido `M1` e simetrico de media zero, entao a media de
`P25` nao deveria derivar com `A` a menos que o quantil interaja com a assimetria da amostra.
Escreva qual das duas expectativas vale para cada estatistica **no pre-registro**, antes de medir.

**Q2 — o criterio de morte.** Secao 6. Ele NAO pergunta onde esta o minimo; pergunta se a
resolucao existe. Uma resposta pode ser "sim" e a outra "nao" ao mesmo tempo, e nesse caso as
duas vao publicadas sem que uma seja apresentada como corrigindo a outra.

**A regra de atribuicao, literal do `objetivo`:** *"a atribuicao do mergulho e da serie se o
extremo aparecer em `P25`, que nao passa por ordenacao nenhuma, e e do argmax se aparecer so em
`f19`"*. Ela so pode ser aplicada se Q2 disser que ha resolucao. **Se o criterio de morte
disparar, a atribuicao fica INDECIDIDA** — nao "e do argmax". Nao decidir e o resultado, e ele
vai escrito com essas letras.

### 5. OS CONJUNTOS DE SEEDS — dois decidem, dois informam

O `objetivo` exige *"pelo menos DOIS conjuntos de seeds disjuntos por degrau"*. Fixo quatro, e
separo o papel de cada um antes de medir:

| conjunto | seeds | `desloc` | papel |
|---|---|--:|---|
| **D1** | `1..4.000` | `0` | **decide.** E o conjunto principal de `RES-T-121` |
| **D2** | `4.001..8.000` | `4.000` | **decide.** E o C-seed de `RES-T-121` secao 9 |
| I3 | `8.001..12.000` | `8.000` | informa. Nao entra no criterio de morte |
| I4 | `12.001..16.000` | `12.000` | informa. Nao entra no criterio de morte |

**O criterio de morte e avaliado sobre D1 e D2, e somente sobre eles.** Sao os dois conjuntos que
`RES-T-121` ja usou para medir `0,0230`, entao a comparacao que o criterio manda fazer e contra
os mesmos dois conjuntos que produziram a constante. Acrescentar I3 e I4 ao criterio depois de
ver os numeros seria mudar o teste; deixa-los fora do criterio e o que os torna informativos sem
os tornar negociaveis.

**I3 e I4 existem porque `RES-T-121` secao 8 diz, por escrito, que o registro da falha e
*"o argumento a favor de atacar a variancia (mais seeds ou mais conjuntos)"*.** Eles medem
quanto da dispersao e conjunto-a-conjunto: publique o desvio-padrao da estatistica primaria
**entre os quatro conjuntos** em cada degrau, ao lado do `|D1 - D2|` que o criterio usa. Isso e
informacao que T-121 nao tinha e que a proxima tarefa vai precisar, e ela nao muda veredito
nenhum aqui.

`medirBlocosDesloc` ja aceita `desloc` e ja esta no instrumento congelado. **Confira a identidade
`desloc = 0` contra `medirBlocos`** e publique o resultado, como `MED-T-121` secao 9 fez
(`0.400500` vs `0.400500`, IDENTICO): sem essa conferencia, um conjunto "disjunto" pode ser o
mesmo conjunto com outro nome.

### 6. O CRITERIO DE MORTE, LITERAL, E AS AMBIGUIDADES QUE EU RESOLVO ANTES DE VOCE MEDIR

Literal de `tarefa.md`:

> se o desvio de conjunto de seeds da estatistica escolhida sobre `P25`, medido entre os dois
> conjuntos disjuntos no degrau de maior desvio, for maior que a diferenca entre o valor dela no
> minimo e o valor dela nos degraus vizinhos — isto e, se a estatistica nova tiver a mesma razao
> sinal-ruido ruim que `f19` tem na secao 7.1 de RES-T-121, onde o desvio `0,0230` e `3,07` vezes
> a profundidade `0,0075` —, entao trocar o argmax por `P25` nao compra resolucao e a tarefa
> **falha**.

O texto tem quatro pontos onde duas leituras honestas divergem. **Eu os fecho aqui, antes da
primeira conta**, e a razao de cada fechamento vai junto. Se o `revisor-critico` julgar que
fechei algum no lugar errado, o defeito e desta montagem e nao da execucao.

1. **"a estatistica escolhida"** — e `fneg2`, fixada na secao 3.1 por razoes derivadas do texto
   da tarefa, nao dos dados. O criterio e **tambem** avaliado e publicado sobre `m25`, `med25` e
   `fneg`; **o veredito le `fneg2`**;

2. **`D` — "o desvio ... no degrau de maior desvio"** — `D = max_k |θ(D1, k) − θ(D2, k)|`, sobre
   os cinco degraus, e `k_D` e o degrau onde esse maximo ocorre. E a mesma quantidade que
   `MED-T-121` secao 9 chama de *"maior |delta| entre os dois conjuntos, sobre os cinco
   degraus"*, e por isso ela e comparavel a `0,0230`;

3. **`P` — "a diferenca entre o valor dela no minimo e o valor dela nos degraus vizinhos"** —
   seja `k*` o `argmin` de `θ` sobre os cinco degraus **em D1**. `P` = a **menor** das diferencas
   `θ(vizinho) − θ(k*)` sobre os vizinhos de `k*` em `{k*−1, k*+1}` que existam. A menor, e nao a
   media nem a maior: a profundidade que sustenta um minimo e a do lado mais raso, porque e por
   ele que o minimo desaparece primeiro. `RES-T-121` secao 3.1 usou exatamente essa forma ao
   escrever `0,2025 − 0,1950 = 0,0075` — o lado raso, contra `0,2090 − 0,1950 = 0,0140` do outro;

   **Se `k*` cair na borda (`k = 0` ou `k = 4`)** ele tem um vizinho so, e `P` usa esse. O fato de
   o minimo ser de borda vai registrado em separado, porque responde Q1 com "nao ha extremo
   interior" — e isso e resposta, nao falta de resposta;

   **Se `θ` for monotona nos cinco degraus de D1**, `k*` e de borda por definicao e a regra acima
   ja resolve. Registre a monotonia explicitamente;

4. **o veredito** — a tarefa **falha** se `D > P`. Ela nao falha se `D <= P`. Publique tambem a
   razao `D / P` ao lado, porque e ela que se compara com o `3,07` que a tarefa cita, e publique
   as duas com o mesmo numero de algarismos significativos dos valores de que saem (papel,
   secao 6). `P <= 0` (minimo empatado com vizinho) da razao infinita ou indefinida: nesse caso
   declare `P` nao positivo, o criterio **dispara**, e diga por que — profundidade nao positiva e
   ausencia de efeito, nao efeito pequeno.

**Nao importe `0,0079` como erro binomial.** `RC-T-121` achado 3, parecer `maior` ABERTO e
congelado neste bundle, mede que `0,0079` e o erro em `p = 0,5` e que nos `p` medidos
(`0,19`-`0,25`) o valor e `0,0064`, superestimando em `24 %`, e que **duas leituras de
`RES-T-121` invertem** com a troca. Para `fneg` e `fneg2`, calcule `sqrt(p(1−p)/n)` **no `p`
medido daquela celula** e diga qual `p` e qual `n` usou. Para `m25` e `med25`, que sao grandezas
continuas em horas, o erro binomial **nao se aplica**: use `sigma_bloco / sqrt(20)` sobre os 20
blocos, e nao chame isso de erro binomial.

`0,0230` e `0,0075` entram nesta tarefa como **referencia de `f19`**, para a comparacao de razao
sinal-ruido que o criterio pede. **Nao sao limiares sobre `fneg2`** e nao devem ser usados como
tal: a constante do criterio e `P`, medida nesta execucao, nao herdada.

### 7. PRE-REGISTRO OBRIGATORIO, E ELE E DE VOCE

Antes da primeira conta, escreva em `resultado.md`: hipotese, predicao, criterio de sucesso,
criterio de morte, rigor pretendido (papel, secao 2), a expectativa nula de cada uma das quatro
estatisticas (secao 4), e os casos de borda que voce antecipa. Feche a regiao com sentinela e
publique o `sha256` dela **ABAIXO** da sentinela — `RES-T-117` deixou de reproduzir o proprio
hash por inserir nota acima dela, e `RC-T-117` achado 2 mediu isso.

**A sua predicao sera informada, nao cega, e voce declara isso.** Este bundle contem
`MED-T-121` secao 7, que ja publica `meio` e `neg` por `W` e por degrau — e `meio + neg` **e**
`fneg(W)` em contagem (secao 9). Voce sabe, antes de medir, quanto vale `fneg` nas 35 celulas.
O que voce **nao** sabe: `m25`, `med25`, `fneg2`, e o comportamento de qualquer das quatro em
D2, I3 e I4. Escreva a predicao dizendo, item por item, qual parte e deducao do bundle e qual
parte e aposta. `RES-T-121` secao 1.2 fez isso e e o modelo a seguir.

### 8. O INSTRUMENTO — copia verbatim, e o comportamento herdado nao muda

Copie `bundle/arquivos/research/tarefas/T-121/outbox/codigo/localizar-minimo.js`
(`61.714 B`, `sha256 30828ce3b6755febb164cc2dd27a6d6aed8a631c9daec9f4b177a2cb17b9a1e1`) para
`outbox/codigo/` e edite **so** o que a medicao nova exige. Ele NAO roda de dentro de
`bundle/arquivos/`: `BUNDLE` resolve `__dirname/../../bundle`.

Ele ja tem tudo que esta tarefa precisa e nada disso deve ser reescrito: `horas`, `mediana`,
`vazaoAsOf`, `quantil7`, `calcularQ` (que ja devolve `p25` e `p75`), `GRADE_W`, `mulberry32`,
`embaralhar`, `perturbar`, `fracao`, `estat`, `medirBlocos`, **`medirBlocosDesloc`**,
**`diagnosticoPorW`**, `medirGrade`, `verificarGroundTruth`, `saidaNaoPerturbada`,
`carregarCadeiaCongelada`, `extrairDeclaracao`, `conferirVerbatim`, `conferirVerbatim115`,
`limiteIntervalo`, `guardiaForcado`, `ordenar`, `ordenarV2`, e as constantes `G1`, `G2`, `G3`,
`S`, `GRADES`, `DEFINIDOR`, `ESCADA`, `SEEDS_POR_BLOCO = 200`, `BLOCOS = 20`, `AMPLITUDES`,
`AMPL_GOVERNANTE`, `AMPL_SAT`, `DESLOC_CSEED`.

**`refinar()` esta la e NAO deve ser chamada.** A escada esta FECHADA em cinco degraus. Chama-la
seria acrescentar ponto depois de ver numero, que e exatamente o que T-117 recusou fazer e o que
criou T-121.

**Verbatimidade e MEDIDA, nao afirmada** (papel, secao 2). Use o extrator canonico
`research/ferramentas/extrair-declaracao-js.js`, congelado neste bundle; nao escreva contador
local de chaves. Confira contra as tres fontes que o instrumento ja confere — `COD-T-114`
(`1a4f5859...`), `COD-T-115` (`3cf2d859...`), `COD-T-117` (`ad57efb2...`) — e **publique o
resultado de cada uma**, inclusive as que dao `false`. `MED-T-121` secao 1d ja registra que a
secao 1b devolve `false` por limite do extrator e nao por defeito: reproduza essa conciliacao e
nao a apresente como achado novo. Declaracao que o extrator nao fecha vai registrada como **nao
auditada**, com o que ele devolveu — nunca declarada igual por inspecao.

### 9. GROUND TRUTH, OBRIGATORIO E NO OUTPUT (papel, secao 3)

O papel manda que todo programa novo comece conferindo tabela conhecida e que a verificacao
apareça no **output**. A tabela de `pi(x)` e `psi(x)` da secao 3 do papel **nao se aplica** aqui —
nao ha crivo nem contagem de primos nesta linhagem — e o substituto e mais forte, porque e uma
conferencia **celula a celula contra numero congelado**. Falhou qualquer nivel, **nenhum
resultado deste programa vale**; corrija antes de interpretar.

**Nivel 1 — as 35 celulas de `fneg`, e este e o nivel que carrega a tarefa.**
`MED-T-121` secao 7 (`bundle/arquivos/research/tarefas/T-121/outbox/tabelas/medicao.txt`,
`sha256 43bcb85f006cf12dada48e27124fa61181ca39711fcc301cbc42045deb56cf2c`) publica, para os
cinco degraus e os sete `W`, sobre **as mesmas seeds `1..4.000`**, os quatro regimes de
`calcularQ`. Pelos rotulos que a propria fonte imprime:

```
pos = P25>0 | meio = P25<P75<0 | neg = P25<0<=P75 | zero = P25==0 | nulo = serie vazia
```

Logo **`P25 < 0` e exatamente `meio + neg`**, e a contagem de `fneg(W)` em D1 tem de reproduzir
`meio + neg` daquela tabela nas **35 celulas**, por igualdade **exata de inteiros**. Publique as
35 comparacoes, nao um resumo.

Este nivel vale mais que uma tabela de referencia comum: `diagnosticoPorW`, que produziu aqueles
numeros, e codigo **herdado verbatim**, e o contador de `fneg` e codigo **novo**. Duas rotas
independentes sobre as mesmas seeds tem de dar o mesmo inteiro. Se divergirem, o defeito e do
codigo novo ate prova em contrario.

**Nivel 2 — os cinco totais.** `RES-T-121` secao 3 publica a coluna `P25<0 /28.000`:

| `k` | `A` (h) | `P25 < 0`, soma sobre os sete `W`, de 28.000 |
|--:|--:|--:|
| 0 | 40 | 3.816 |
| 1 | 56,569 | 7.213 |
| 2 | 80 | 11.677 |
| 3 | 113,137 | 15.137 |
| 4 | 160 | 17.484 |

A soma das suas sete contagens de `fneg` em cada degrau tem de dar exatamente esses cinco
inteiros. E redundante com o nivel 1 de proposito: e a conferencia contra a **entrega**, e o
nivel 1 e contra a **saida bruta**, e `OP-137` mede um caso de duas copias do mesmo ledger
divergindo em texto.

**Nivel 3 — `f19` nos cinco degraus, em D1 e D2.** Rodando o instrumento sem tocar em `ordenar`,
reproduza `MED-T-121` secoes 6 e 9 ao ultimo algarismo publicado: `V0` em D1 =
`0,4005 / 0,2517 / 0,2025 / 0,1950 / 0,2090`; `V0` em D2 =
`0,3927 / 0,2435 / 0,2102 / 0,2180 / 0,2268`. Isso confere que o replay, as seeds e o
deslocamento estao certos **antes** de qualquer estatistica nova ser lida.

**Nivel 4 — `zero` e `nulo`.** `MED-T-121` secao 7 mede `zero = 0` e `nulo = 0` em todas as 35
celulas. Reproduza os dois zeros. `P25 === 0` e a borda `Q = Infinity`, nunca exercida nesta
faixa; se aparecer, e anomalia e a secao 7 do papel manda reportar antes de interpretar.

**Nivel 5 — identidade do deslocamento.** `medirBlocosDesloc(desloc = 0)` contra `medirBlocos`,
em `A = 40 h`: tem de dar `0.400500` nos dois, como `MED-T-121` secao 9 publica.

**Nivel 6 — a saida nao perturbada.** `saidaNaoPerturbada` e `verificarGroundTruth` ja estao no
instrumento e conferem contra `MED-T-114` (`22d5a540...`). Rode e publique.

### 10. OS CONTROLES, PRE-REGISTRADOS

**C-zero — amplitude `0`, e ele tem os sete valores esperados congelados.** Sem ruido,
`P25(W, seed)` e o `P25` nao perturbado daquele `W`, **identico em todas as seeds**. Entao, em
`A = 0`: `m25 = med25 = P25` nao perturbado, o desvio-padrao entre blocos e **exatamente `0`**, e
`fneg(W)` e `0` ou `1` conforme o sinal. E o controle mais barato que existe contra o codigo novo
estar aleatorizando o que nao deve, e ele e **conferivel contra numero publicado**:
`RES-T-117` secao 5 publica a coluna `P25` nao perturbado nos sete `W` de `S19` —

| `W` | 0,5 | 1 | 2 | 3 | 5 | 7 | 10 |
|---|--:|--:|--:|--:|--:|--:|--:|
| `P25` nao perturbado (h) | 43,65 | 45,40 | 45,40 | 39,20 | 22,50 | 18,70 | 13,70 |

— e `RES-T-121` secao 13 republica o de `W = 7` (`18,7 h`) por outra via. Os sete sao todos
**positivos**, entao em `A = 0` a previsao e `fneg(W) = 0` nos sete e `fneg2 = 0`. Publique a
comparacao valor a valor; divergencia aqui invalida tudo que vier depois.

**C-sat — amplitude `1.000 h`.** Ruido muito maior que o sinal. Publique as quatro estatisticas
ali. Nao chame nenhum valor de C-sat de "piso" nem de "assintota": `RC-T-117` achado 1
(`OP-500`), parecer `maior` ABERTO e congelado neste bundle, mede que `0,2507` **nao e piso nem
saturacao**, e a assintota que o revisor mediu perto de `1e8 h` e **medicao dele, nao sua** —
nao a reproduza e nao a cite como numero desta entrega.

**MODELO NULO, OBRIGATORIO (papel, secao 0.4).** Esta tarefa propoe estatistica candidata, entao
ela **tem** de ser medida tambem sob pelo menos um modelo nulo, nos mesmos pontos. Sao dois, e
os dois sao exigidos:

- **N1 — serie gaussiana casada.** Substitua a serie congelada `s(W, ·)` por uma serie i.i.d.
  gaussiana com a **mesma media e o mesmo desvio-padrao** de `s(W, ·)` sobre os mesmos instantes,
  o **mesmo numero de instantes** e a **mesma mascara de `null`** (as mesmas posicoes nulas).
  Rode a escada identica de cinco degraus e compute as mesmas quatro estatisticas.
  **≥20 realizacoes** da serie nula (papel, secao 4: dado sintetico exige ≥20 seeds), reportando
  `⟨θ⟩ ± σ` mais `min` e `max` por degrau. **A leitura:** se o extremo interior de Q1 aparecer
  tambem em N1, ele e propriedade da maquinaria de quantil sob ruido, **nao** da serie, e a
  atribuicao que o `objetivo` pede cai por esse lado. N1 preserva locacao e escala e destroi
  estrutura temporal e o multiconjunto exato, que sao as unicas coisas de que `P25` depende;

  ⚠️ **Piso nao e licenca.** Com `M = 20` realizacoes o percentil extremo resolvivel e `0,95`;
  nao afirme nada em `p99` a partir de 20. Se o relogio de parede das 20 realizacoes passar de
  **10 minutos**, e legitimo baixar o nulo para 1.000 seeds por degrau — e entao o denominador
  reduzido vai **declarado em toda tabela do nulo**, nunca silenciado, e a comparacao com D1 diz
  que os denominadores diferem;

- **N2 — produto das marginais, para `fneg2` e so para ela.** Sob independencia entre `P25(7)` e
  `P25(10)`, a fracao conjunta seria `fneg(7) × fneg(10)`. Publique esse produto ao lado de
  `fneg2` medida, nos cinco degraus e nos quatro conjuntos. E o nulo natural da estatistica
  conjunta e ja e precedente nesta linhagem: `RC-T-121` achado 2 confere as contagens de poder de
  `RES-T-121` *"contra os produtos das marginais do regime `neg`... sob independencia"*. O excesso
  `fneg2 − fneg(7) × fneg(10)` e a dependencia entre os dois `W`, e ele vai publicado com o sinal.

**Os controles do papel secao 4 que NAO se aplicam, e por que.** `shuffle`, `jitter σ = 0,1` e
sensibilidade a binning sao a bateria de **medicao de dependencia** (informacao mutua, `R²`,
qui-quadrado). Esta tarefa nao mede dependencia entre variaveis: mede uma distribuicao por
degrau de amplitude. `shuffle` sobre os instantes de um `W` deixa `P25` **exatamente invariante**,
porque `P25` e um quantil do multiconjunto e nao depende da ordem — seria controle degenerado, e
declara-lo como controle que passou seria contar como evidencia uma coisa que nao pode falhar
(que e o defeito que `OP-149` mede num caso analogo). `jitter` e o proprio objeto: a escada de `A`
**e** um varredura de jitter, com nove amplitudes ja publicadas em `MED-T-115`. Binning nao se
aplica: nao ha histograma no caminho de `P25`. Escreva essas quatro linhas na entrega; nao as
omita.

### 11. O QUE JA E SABIDO, E QUE VOCE NAO PODE APRESENTAR COMO ACHADO NOVO

- **`fneg(W)` em D1 ja existe**, nas 35 celulas, dentro de `MED-T-121` secao 7, como `meio + neg`.
  Voce a **reproduz** como ground truth (secao 9 nivel 1). Apresenta-la como medicao nova seria
  publicar como achado o que o bundle entrega pronto;
- **os cinco totais `P25<0 /28.000` ja existem**, em `RES-T-121` secao 3;
- **`RES-T-117` secao 5 tabula os quatro regimes de `Q` por `W` — mas num degrau so, `A* = 40 h`**
  (ver a correcao na secao 16), e publica ali a coluna `P25` nao perturbado dos sete `W`, que a
  secao 10 usa como C-zero. A tabela **por `W` e por degrau** que esta tarefa precisa e a de
  `MED-T-121` secao 7, e e ela que o nivel 1 do ground truth usa;
- **`RES-T-121` ja mediu que os dois conjuntos de seeds discordam sobre o minimo de `f19`** e que
  o desvio no degrau em disputa e `0,0230` contra profundidade `0,0075` (razao `3,07`). Essa e a
  **premissa** desta tarefa, nao o resultado dela;
- **`RES-T-121` ja mediu que o contraste `V0` x `V2` tem poder de `95` em `20.000`** e por isso
  nao atribui nada. Nao remeça isso e nao o cite como se fosse seu.

**O que E novo nesta tarefa**, e e so isto: `m25`, `med25` e `fneg2` em qualquer degrau; qualquer
das quatro em **D2, I3 e I4**; a dispersao entre conjuntos disjuntos das quatro; o comportamento
das quatro sob N1 e N2; e a resposta a Q1 e Q2.

### 12. PARECERES ABERTOS CONTRA FONTES QUE VOCE USA — declarar, nao resolver

Quatro pareceres `maior` **ABERTOS** entram congelados, cada um ao lado do seu alvo, porque
parecer sem alvo (ou alvo sem parecer) fica nao-avaliavel por construcao (`OP-133`). **Nenhum e
bloqueante.** Voce **nao** os resolve, nao os retira e nao os contesta: voce le, obedece ao que
eles medem, e declara.

- **`RC-T-121`** contra `RES-T-121`, a entrega-mae. **Achado 3 e vinculante aqui** e esta na
  secao 6: `0,0079` e erro em `p = 0,5`; use o `p` medido. **Achado 1**: o guarda de aritmetica de
  intervalo e inerte acima de `18,7 h` e portanto **nao e nivel de verificacao** nesta faixa — a
  errata da secao 13 de `RES-T-121` ja o reclassifica como *"confirmacao de regime"*; se voce
  rodar `guardiaForcado`, publique-o com essa ressalva e **nao** o conte como nivel que passou.
  **Achado 2**: proibido escrever "sobreviveu" sem a ressalva de poder, no lugar do veredito;
- **`RC-T-117`** contra `RES-T-117`. Achado 1 (`OP-500`): `0,2507` nao e piso nem saturacao —
  secao 10, C-sat. Achado 2: hash de pre-registro publicado **abaixo** da sentinela — secao 7;
- **`RC-T-114`** contra `RES-T-114`, a fonte das 25 grades e da regra de ordenacao. **Achado 1**
  corrige a caracterizacao do regime do episodio `S19`/`S20`: o episodio e a recuperacao de uma
  parada de `64,04 h` da propria agenda, e nao a inundacao de fila que `RES-T-114` declara. Esta
  tarefa mede sobre `S19` e **nao alcanca** esse achado; diga que nao o alcanca e **nao o
  enfraqueca**;
- **`RC-T-115`** contra `RES-T-115`. Julga o resultado governante de `0,05 h` deterministico por
  aritmetica, o que limita quanto da robustez sob perturbacao pode ser invocado. **Achado 1** e a
  origem de `limiteIntervalo`/`guardiaForcado`, que estao no instrumento.

### 13. FONTES MUTAVEIS, DECLARADAS

`T-114`, `T-115` e `T-117` estao `concluida`: os artefatos deles sao **imutaveis**. `T-121` esta
`falhou` — terminal, mas fora do par `{concluida, cancelada}` que o papel secao 0.3 chama de
imutavel, entao os quatro arquivos dele levam `origem_estado: falhou` na tabela de `## Arquivos`,
declarando que congelei uma fotografia. `falhou` ali significa **criterio de morte disparado**,
nao execucao invalida: `RES-T-121` secao 8 declara `falhou` com `R2` e os niveis de verificacao
passando. **Tratar `RES-T-121` como fonte errada seria erro de leitura**, e a distincao esta no
papel secao 8: `falhou` e resultado, `erro` e execucao invalida.

### 14. PORTAO DE PRECEDENCIA (papel, secao 0.2) — o que a montagem olhou e o que achou

Rodado por `research/ferramentas/portao-precedencia.js buscar` em 2026-08-31, com oito termos
derivados do `objetivo` e do `criterio_de_morte` — `P25`, `quantil7`, `diagnosticoPorW`,
`medirBlocosDesloc`, `f19`, `S19`, `extremo interior`, `fracao negativa` — sobre cinco raizes:
`fontes-legadas/brain/REGISTRY.md`, `fontes-legadas/brain/.research/RETRACTIONS.md`,
`fontes-legadas/brain/.research/STATE.md`, `RES-T-121` e `RES-T-117`.

**Controles positivos, os tres passaram:** `P25::RES-T-121`, `f19::RES-T-121`, `S19::RES-T-117`.
Sem eles o negativo nao valeria nada.

**Resultado: 160 hits, e a leitura por raiz importa mais que o total.**

- **`RETRACTIONS.md`: zero hits para estas consultas.** Nenhum claim retratado e alcancado por
  estes termos, entao a linha nao esta morta antes de nascer;
- **`STATE.md`: zero hits para estas consultas;**
- **`REGISTRY.md`: 11 hits, e os 11 sao falso positivo de normalizacao.** O normalizador quebra
  `P25` em `p 25`, que casa dentro de `sec`**`p 25`**`6k1`, e `S19` em `s 19`, que casa em
  `Evan`**`s 19`**`81`. Os 11 caem em `C-017`, `C-019`, `C-062`, `C-063`, `C-064`, `C-074`,
  `C-100`, `C-106` e em duas linhas de sumario — todos da frente de curvas elipticas e
  `secp256k1`, que nao tem relacao com a frente de resolucao de agenda desta linhagem. **Nenhum
  claim confirmado e alcancado**;
- os 149 restantes caem em `RES-T-121` e `RES-T-117`, que sao **a ancestralidade declarada** desta
  tarefa e ja estao no bundle.

**O denominador correto, e ele e o unico que esta montagem afirma:** *"zero hits para estas
consultas em `RETRACTIONS.md` e `STATE.md`"*. **Nao** *"zero precedentes"*, **nao** *"RETRACTIONS
negativa"*, **nao** *"o tema nao aparece"*. Lista de termos escolhida a mao nao sustenta
afirmacao de ausencia sobre a populacao, e esta lista foi escolhida a mao.

**E o portao nem precisava de negativo, porque esta tarefa nao afirma novidade.** Ela e a
continuacao nomeada por escrito no criterio de morte de T-121, sobre a mesma linhagem
`T-106 → T-107 → T-113 → T-114 → T-115 → T-116 → T-117 → T-121`, e nao promove claim nenhum.

### 15. NUNCA

- consultar fonte fora do bundle depois de congelado, ou reabrir o repositorio;
- chamar `refinar()`, acrescentar degrau, ou mexer na escada de cinco;
- trocar a estatistica primaria depois de ver numero;
- promover claim, integrar a propria entrega, ou resolver/retirar qualquer `RC-*`;
- escrever fora da `outbox/`, ou em `fontes-legadas/`;
- criar tarefa ou oportunidade direto — voce **propoe** em `outbox/propostas.md` (papel, secao
  9.5), e tarefa proposta exige criterio de morte;
- escrever valor absoluto com o simbolo `%`, ou numero sem a fonte regeneravel (papel, secao 6).

### 16. UMA AFIRMACAO DA PROPRIA `tarefa.md` ESTA ERRADA, E EU A CORRIJO AQUI

O campo `Instrucoes` de `tarefa.md`, herdado da proposta do executor de T-121, afirma:

> RES-T-117 secao 5 ja tabula os quatro regimes de `Q` por `W` e por degrau

**Medido na montagem: e falso.** `RES-T-117` secao 5 tabula os quatro regimes por `W` num
**unico** degrau — `A* = 40 h`, com o titulo *"Contagens sobre 4.000 seeds por celula, no degrau
da travessia, `A* = 40 h`"* — e nao por degrau. A tabela **por `W` e por degrau**, nos cinco
degraus desta escada, e a de `MED-T-121` secao 7.

**A montagem nao bloqueia por isso**, e a razao e que o recurso que a tarefa contava ter existe:
esta no bundle, so que noutro documento, e o ground truth da secao 9 ja o usa. O ponteiro estava
errado, o insumo nao estava faltando. Bloquear com o insumo em maos seria a omissao invertida —
usar um defeito de redacao para nao medir.

E a classe do defeito ja tem vizinhos nesta fila: `OP-124` (secao das Instrucoes atribuindo a um
objetivo um `Status` que e de outra fronteira) e `OP-175` (manifesto declarando um arquivo em
duas tabelas incompativeis, e o executor lendo-o como ausente) sao o mesmo genero — **texto de
briefing apontando para artefato que nao contem o que ele diz conter**.

**Quem registra a oportunidade e voce, na etapa 1, por `outbox/propostas.md`.** A montagem nao a
cria: o papel secao 10 proibe ao `agente-cientifico` criar oportunidade direto, e quem cria e o
revisor ao confirmar (papel, secao 9.5). Entao esta secao **mede e declara** o defeito, e a
proposta o **roteia**. Ao escreve-la, declare `papel-alvo` — sem isso ela so chega ao proximo
leitor por coincidencia de mencao, que e o limite conhecido da rota.

**Voce nao conserta `tarefa.md`** (esta fora da sua outbox) e **nao repete a afirmacao falsa**.
Se citar `RES-T-117` secao 5, cite-a pelo que ela tem: os regimes em `A* = 40 h` e os sete `P25`
nao perturbados.

### 17. LEASE

O `--claim-token` esta em `pasta/lease/lease.md`. A claim lease nasce com 5 minutos e a transicao
para `executando` a renova por 4 horas. Se a execucao passar disso, renove antes de expirar, sem
trocar o dono.

### SE O CRITERIO DE MORTE DISPARAR

Disparo por criterio de morte pre-registrado e **resultado**, nao erro (papel, secao 8), e a
propria tarefa ja diz o que ele significa: *"o registro dessa falha e o argumento a favor de
atacar a variancia (mais seeds ou mais conjuntos) em vez de trocar a estatistica"*.

**Voce NAO leva a tarefa a `falhou`.** Entregue em `resultado_entregue`, declare no motivo que a
medicao disparou, e deixe o `revisor-critico` praticar a transicao terminal com
`--por-criterio-de-morte` — resultado negativo tambem passa por revisao, e transicao terminal e
irreversivel no grafo. A clausula de fluxo ao final destas Instrucoes diz o mesmo e prevalece
sobre qualquer leitura em contrario.

O que **e** seu: publicar `D`, `P`, `D / P` e `k_D` por extenso, com a estatistica primaria
nomeada e as tres secundarias ao lado; e levar para `outbox/propostas.md` o que os quatro
conjuntos de seeds mediram sobre a dispersao — que e a informacao de que a proxima tarefa precisa
e que T-121 nao tinha.

Se **nao** disparar, isso **nao** promove nada: significa que a estatistica tem resolucao neste
instrumento, e a atribuicao de Q1 passa a ser legivel. Quem julga merito e o `revisor-critico`;
quem integra e o `revisor-integrador`.

### 18. RETOMADA DE 2026-09-07 — quem assina, e as seis derivas que examinei

A montagem de 31/ago foi de `agente-3` e **nunca congelou**: `T-124` entrou em `bloqueada` pelo
livelock que `OP-523` mediu, e `auditoria-externa` a devolveu a `contexto_pendente` em 02/set
depois que a autoaresta guardada de `montando_contexto` fechou a causa. Em 2026-09-07 o
despertar serviu a pasta a **`agente-1`**, que reentrou em `montando_contexto` (evento `000006`)
e **e quem assina `contexto_pronto`**. O bundle parcial de 31/ago nao foi apagado, como a regra
de expiracao promete; o que segue e a conferencia que a assinatura exige.

**As fontes cientificas nao se moveram.** Conferi por `sha256` na retomada: `cadeia_congelada.csv`
(`af09e376...`), `MED-T-121` (`43bcb85f...`), `COD-T-121` (`30828ce3...`) e `RES-T-121`
(`6723f9e9...`) continuam byte a byte identicos ao que o plano de 31/ago declarou, e nenhum
arquivo novo apareceu nas outbox de `T-114`, `T-115`, `T-117` ou `T-121`. Os estados tambem
conferem: `T-114`, `T-115` e `T-117` `concluida`; `T-121` `falhou` — logo as duas linhas
`origem_estado: falhou` da tabela de `## Arquivos` continuam corretas e nao envelheceram entre
plano e build. **Nenhum parecer novo** foi aberto contra as quatro fontes.

**Seis fontes derivaram, todas normativas, e todas por acrescimo datado.** `build` recusou com
`HASH_MISMATCH`; examinei as seis antes de aceitar qualquer hash novo, e cada uma acrescenta
paragrafo sem reescrever nada:

| fonte | o que mudou | alcanca esta medicao? |
|---|---|---|
| `research/governanca/papeis/agente-cientifico.md` | tres regras novas de montagem: sucessor de script legado; largura de bracket contra o piso de `double`; e a regra de serie em `Exclusoes` (`OP-367`) | **sim, e a obedeço nesta retomada** — e por ela que as duas linhas de exclusao novas existem. As outras duas nao se aplicam: esta tarefa nao cita script de `legacy/` e nao tem minimizador por secao aurea |
| `research/governanca/protocolos/ciclo-tarefa.md` | documenta a autoaresta `montando_contexto → montando_contexto` | **sim, e e a regra que destravou esta pasta**. Nao muda medicao nenhuma |
| `research/revisoes/RC-T-114-...md` | correcao datada de `OP-479`: o `0,5%` de propagacao estava alto por fator exato `√3`; o valor correto e `0,2403%`, e a margem de selecao `S19`/`S20` passa de `~33` para `~71` desvios | **nao alcanca.** Nenhum dos dois numeros entra em `m25`, `med25`, `fneg` ou `fneg2`, e a secao 12 ja declara que esta tarefa nao alcanca `RC-T-114` e nao o enfraquece. Congelo a versao **com** a correcao |
| `research/taxonomia/estados.md` | referente do eixo de originalidade (`OP-270`) | nao. Esta tarefa nao promove claim |
| `research/governanca/PAPEIS.md` | so `atualizado_em` | nao |
| `research/migracao/MAPEAMENTO-LEGADO.md` | convencao da coluna `Evidencia` do `REGISTRY.md` legado (`OP-202`) | nao. O portao de precedencia da secao 14 leu `REGISTRY.md` por termo e achou 11 falsos positivos de normalizacao, nenhum deles lido pela coluna `Evidencia` |

Os seis hashes foram atualizados por `montar-contexto.js refresh`, que so toca a coluna `sha256`.
**Nenhuma deriva foi aceita sem o diff aberto**, que e o que o papel secao 0.1 exige.

**O que a retomada NAO mudou:** as Instrucoes das secoes 1 a 17, a estatistica primaria fixada na
secao 3.1, o criterio de morte da secao 6, os conjuntos de seeds da secao 5, o portao de
precedencia da secao 14 e a correcao da secao 16 sao de `agente-3` e ficam como estavam. Nao
reabri escolha de fonte para acomodar resultado nenhum — nao ha resultado ainda.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
