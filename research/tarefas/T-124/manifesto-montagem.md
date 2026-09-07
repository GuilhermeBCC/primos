---
id: montagem:T-124:12e59b40-979b-4ab3-ae8d-60966447696d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-31
atualizado_em: 2026-08-31
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-124
papel: agente-cientifico
tarefa_sha256: f17b40b457c70f52dd5b70ff9ab8a3e0a5a8208fa9a79e1fbd7951816aebcc03
tarefa_contrato_sha256: 9c4b837da7afebf21a1c4b23e61aaec621c8d27a1e465affe89352308378b704
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-124

## Instrucoes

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

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | a29dadf6408b456db895fa289c860dbb88066f60ae88150a8cc4929e96d024dd | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| T-114.outbox.cadeia-congelada | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | A UNICA ENTRADA DE DADO. 1.296 linhas, 57.505 B, 114 tarefas; timestamps em MILISSEGUNDOS. Confira o `sha256` antes de medir e aborte se divergir. T-114 esta `concluida`: imutavel |  |
| T-114.outbox.medicao | research/tarefas/T-114/outbox/tabelas/medicao.txt | 22d5a540c6bb841bac394e0c6ba22e61628db6faade4a7adcc96a006d08ac964 | a saida bruta nao perturbada. `saidaNaoPerturbada` e `verificarGroundTruth`, ja no instrumento, conferem contra ela linha a linha — e o NIVEL 6 do ground truth (Instrucoes secao 9). O instrumento le este caminho como `MEDICAO_TXT` |  |
| COD-T-114 | research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js | 1a4f5859c702be0f9cdc1820b263d9e0f9e6cca53f38052e10e70ab33198c452 | a raiz da linhagem do instrumento e a PRIMEIRA das tres fontes de verbatimidade que `conferirVerbatim` le em tempo de execucao (`COD_T114`). Sem ela no bundle o instrumento nao roda a secao 1 da propria saida |  |
| COD-T-115 | research/tarefas/T-115/outbox/codigo/perturbar-argmax.js | 3cf2d8592085ccd4061b0a4d3107bf847e92d3987aab9270ef381ed88fdb444f | a SEGUNDA fonte de verbatimidade (`COD_T115`), de onde vieram `perturbar`, `fracao`, `estat` e `medirBlocos`. `conferirVerbatim115` a le em tempo de execucao. `MED-T-121` secao 1d registra por que esta conferencia devolve `false` sem que isso seja defeito: reproduza a conciliacao, nao a apresente como achado |  |
| MED-T-115 | research/tarefas/T-115/outbox/tabelas/medicao.txt | 43a7aa3d88fd8dc7bad6b8e80aea707aefa8daae08bd254b44c069195a20d9f2 | a escada de nove amplitudes ja publicada, mais C-zero e C-sat. E o NIVEL 5a do ground truth herdado e a fonte dos quatro valores de C-zero/C-sat que o instrumento confere (`MED_T115`) |  |
| COD-T-117 | research/tarefas/T-117/outbox/codigo/medir-travessia.js | ad57efb225ef7f1c192261ce5dcac0fb0f8cfdcac71bf857f864a62ee4d7d997 | a TERCEIRA fonte de verbatimidade e o pai direto do instrumento: `localizar-minimo.js` e copia DESTE com onze trocas cirurgicas. `conferirVerbatim` o le como `COD_T117`. E aqui que `diagnosticoPorW` e `medirBlocosDesloc` nasceram |  |
| MED-T-117 | research/tarefas/T-117/outbox/tabelas/medicao.txt | 1986d8e881d31cec1605f981daafe92a3aebfda4076311674a9ae804f839266c | a saida bruta da escada de razao 2. O instrumento a le como `MED_T117` no NIVEL 5b, conferindo os TRES degraus compartilhados (`40`, `80`, `160 h`) ao ultimo algarismo publicado |  |
| RES-T-117 | research/tarefas/T-117/outbox/resultado.md | b523033b1d549ffdd8dade3c92c105da4657f4542303467071a8655857a6700a | a avo. **Secao 5 publica a coluna `P25` NAO PERTURBADO dos sete `W`** (`43,65 / 45,40 / 45,40 / 39,20 / 22,50 / 18,70 / 13,70`), que e o alvo conferivel de C-zero (Instrucoes secao 10), e os quatro regimes por `W` — **num degrau so, `A* = 40 h`**, e nao por degrau: ver a correcao na secao 16 das Instrucoes. Secao 1.4 define os rotulos `pos`/`meio`/`neg`/`zero`/`nulo` que o NIVEL 1 do ground truth usa; secao 4.3 e a origem de `0,0178`; secao 2.3 a cota inerte |  |
| COD-T-121 | research/tarefas/T-121/outbox/codigo/localizar-minimo.js | 30828ce3b6755febb164cc2dd27a6d6aed8a631c9daec9f4b177a2cb17b9a1e1 | **O INSTRUMENTO**, 61.714 B. Ja tem `calcularQ` (que devolve `p25` e `p75`), `quantil7`, `perturbar`, `fracao`, `medirBlocos`, **`medirBlocosDesloc`** (os conjuntos disjuntos), **`diagnosticoPorW`** (os quatro regimes por `W`), `verificarGroundTruth`, `conferirVerbatim`, `conferirVerbatim115`, `limiteIntervalo`, `guardiaForcado`, `ordenar`, `ordenarV2`, `ESCADA` e as constantes. Copie para `outbox/codigo/` de T-124 e edite so o que a estatistica nova exige. **NAO chame `refinar()`.** NAO roda de dentro de `bundle/arquivos/`: `BUNDLE` resolve `__dirname/../../bundle` | falhou |
| MED-T-121 | research/tarefas/T-121/outbox/tabelas/medicao.txt | 43bcb85f006cf12dada48e27124fa61181ca39711fcc301cbc42045deb56cf2c | **A FONTE DO NIVEL 1 DO GROUND TRUTH, e o artefato mais importante deste bundle depois da cadeia.** Secao 7 publica os quatro regimes de `calcularQ` por `W` e por degrau, nos CINCO degraus e sobre as MESMAS seeds `1..4.000`: `meio + neg` **e** a contagem de `P25 < 0`, em 35 celulas, e o codigo novo tem de reproduzi-la por igualdade exata de inteiros. Secao 6 a escada nas duas ordenacoes; secao 9 o C-seed em `4.001..8.000`, a identidade `desloc = 0` (`0.400500`) e os cinco `delta`; secao 10 o veredito | falhou |
| RES-T-121 | research/tarefas/T-121/outbox/resultado.md | 6723f9e94cd31d4f31c7fabfebc2bcdbb7aa83f4ad3c40ae5fe9dcb650d5a38e | **a entrega-mae e a RAZAO DE ESTA TAREFA EXISTIR.** Secao 3 publica a coluna `P25<0 /28.000` — `3.816 / 7.213 / 11.677 / 15.137 / 17.484` —, que e o NIVEL 2 do ground truth. **Secao 5 mede o poder do contraste `V0` x `V2`: 95 celulas-seed de 20.000, e ZERO em dois dos cinco degraus** — e por isso que a rota do argmax nao atribui. **Secao 7.1 e a anomalia que criou esta tarefa**: desvio `0,0230` contra profundidade `0,0075`, razao `3,07`. Secao 1.3 as definicoes operacionais herdadas; 1.7 e 1.8 o congelamento com sentinela; 8 a classificacao `falhou` por criterio de morte com R2; **13 a errata que reclassifica o guarda de intervalo** | falhou |
| PROP-T-121 | research/tarefas/T-121/outbox/propostas.md | 5ca06bed98406fb234612cf20354eb220ca015dba1456b564a3d0801a8f13544 | o texto integral da proposta que virou T-124, escrita pelo executor de T-121 e confirmada por `agente-3`. Serve a conferir por igualdade de string que `objetivo` e `criterio_de_morte` de `tarefa.md` vieram dela sem deriva, e a expor o que a proposta prometia contra o que a tarefa pede — inclusive a afirmacao sobre `RES-T-117` secao 5 que a secao 16 das Instrucoes corrige | falhou |
| RC-T-121 | research/revisoes/RC-T-121-o-guarda-de-aritmetica-de-intervalo-nao-pode-devolver-forcad.md | 12c767e306bfa349615a25f808104e59cfa237598b80165c28f02c6c7145a516 | parecer `maior` **ABERTO** contra a entrega-mae, e **o mais vinculante deste bundle**. **Achado 3** mede que `0,0079` e o erro binomial em `p = 0,5` e que nos `p` medidos vale `0,0064`, e que DUAS leituras de `RES-T-121` invertem com a troca — Instrucoes secao 6, e e por isso que ela proibe importar a constante. **Achado 1**: o guarda de intervalo e inerte acima de `18,7 h` e nao e nivel de verificacao. **Achado 2**: proibido escrever 'sobreviveu' sem ressalva de poder no lugar do veredito, e e ele que confere contagens contra os PRODUTOS DAS MARGINAIS sob independencia — o precedente do nulo N2 |  |
| RC-T-117 | research/revisoes/RC-T-117-o-piso-de-sorteio-de-0-2507-nao-e-piso-nem-saturacao-a-assin.md | b5857ec603c3996c937edc37aae2b3dcfbb414edfa94cbe020e98b52af254ce3 | parecer `maior` **ABERTO** contra `RES-T-117`. Achado 1 (`OP-500`): `0,2507` **nao e piso nem saturacao**, e a assintota perto de `1e8 h` e medicao do revisor — Instrucoes secao 10, C-sat. Achado 2: o hash do pre-registro vai ABAIXO da sentinela, e foi por viola-lo que `RES-T-117` deixou de reproduzir o proprio hash — Instrucoes secao 7. Entra junto com o alvo (`OP-133`) |  |
| RC-T-114 | research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md | fd56207dbf29cda20d685182a07d7f084dc3025d4dcd4e3dae4e61275c84599e | parecer `maior` **ABERTO** contra a fonte das 25 grades e da regra de ordenacao. **Achado 1** corrige a caracterizacao do regime do episodio `S19`/`S20` — e a recuperacao de uma parada de `64,04 h` da propria agenda, nao a inundacao de fila que `RES-T-114` declara. Esta tarefa mede sobre `S19` e NAO alcanca esse achado: declare que nao alcanca e nao o enfraqueca (Instrucoes secao 12) |  |
| RC-T-115 | research/revisoes/RC-T-115-o-resultado-governante-de-0-05-h-e-deterministico-por-aritme.md | f8c502eb2cd823f8b176416fad2f02f5866aac347fcc75360ca26d2294c6a325 | parecer `maior` **ABERTO** contra `RES-T-115`. **Achado 1** e a origem de `limiteIntervalo` e `guardiaForcado`, que estao no instrumento congelado. **Achado 2** mede que `RES-T-115` secao 5 DESCARTOU a coluna `P25 < 0` — a mesma coluna que esta tarefa vai medir — e e ele que obrigou `RES-T-117` secao 5 a discriminar por `W`. Entra junto com o alvo (`OP-133`) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/propriedade.md | 193.546 B, **a maior exclusao unica deste bundle**. O manifesto de propriedade e lido pela propria ferramenta de montagem (`ownershipPath`) e o resultado da resolucao esta registrado em `prova-contexto.md`: fase `preparada` para as tres entidades `SRC-BRAIN-*`, logo `fontes-legadas/` e autoritativo, e nenhuma entidade entra pelos dois lados. Incluir o ledger inteiro custaria 19% do teto e nao acrescenta medicao nenhuma. **O que se perde:** o executor nao pode reauditar a resolucao de propriedade por conta propria; se o `revisor-critico` julgar que ele precisava, a economia foi no lugar errado, e a resposta certa e essa, nao 'deu no mesmo' |
| research/governanca/papeis/planejador.md, curador.md, diretor.md, revisor-critico.md, revisor-integrador.md, zelador.md, aposentados/montador-contexto.md | 54.475 B somados dos papeis que NAO executam esta tarefa. O papel que executa (`agente-cientifico`) esta congelado integral, como o papel secao 0.3 exige. O executor nao age em nenhum dos outros seis. **Nao muda nenhuma conclusao** |
| research/governanca/PROTOCOLO-DE-CONVIVENCIA.md, research/governanca/protocolos/melhoria-continua.md, pulso-da-pesquisa.md, historico-de-arquivo.md, oportunidades.md, research/schemas/oportunidade.schema.md, research/migracao/equivalencias.md | 22.640 B de norma de fluxo e de curadoria. O que o executor precisa para **propor** — e ele precisa, por causa da secao 16 das Instrucoes — esta no papel dele, secao 9.5, que esta no bundle, com o comando por extenso. **Nao muda nenhuma conclusao cientifica** |
| research/tarefas/*/eventos/ (cadeia viva) | congelada em `cadeia_congelada.csv` (`af09e376...`), a UNICA entrada autorizada. Ler a cadeia viva daria um corpus diferente do que T-114, T-115, T-117 e T-121 mediram e destruiria a comparabilidade celula a celula — que aqui e o objeto inteiro, porque o NIVEL 1 do ground truth confere 35 inteiros contra numero congelado. A cadeia viva cresceu desde 2026-08-26 e as contagens NAO bateriam |
| research/tarefas/T-106/, T-107/, T-113/, T-116/, T-118/, T-119/, T-120/, T-122/, T-123/ (outbox, bundle e tarefa) | os ancestrais mais distantes e as frentes ortogonais. `T-106` e `T-107` sao as fontes normativas de `C1`/`C2`/`C3` e de `Q`, e a proveniencia delas esta declarada por `sha256` dentro do proprio codigo congelado; `T-113`, `T-116`, `T-118`, `T-119` e `T-120` varrem piso e resolucao de `C1`, que e variavel ortogonal a amplitude; `T-122` e `T-123` nao sao fonte: em 2026-09-07, `T-122` esta `falhou` e `T-123` esta `contexto_pendente` — nenhuma das duas tem entrega julgada. Na montagem de 31/ago as duas estavam 'em julgamento'; corrijo a redacao para o estado medido hoje, e a razao da exclusao nao muda. **Nenhuma delas mede a distribuicao de `P25`.** Custo declarado e ele e real: `RES-T-106` e `RES-T-072` carregam pareceres BLOQUEANTES abertos (`RC-T-106`, `RC-T-072`) e ficam fora junto com os alvos, entao este bundle **nao** contem bloqueante aberto nenhum e os quatro pareceres incluidos sao todos `maior`. **Nao muda nenhuma conclusao desta medicao**, porque a estatistica medida nao passa por `C1` nem por `C3` — mas se o `revisor-critico` julgar que a cadeia normativa de `C2` precisava vir junto, a exclusao e minha e nao do executor |
| research/ferramentas/retrospectiva.js e research/ferramentas/despertar.js | o codigo VIVO onde `horas()` e `media_recente_horas` nascem. A semantica de `s` esta congelada em `vazaoAsOf` dentro do instrumento e definida em `RES-T-106` secao 1.6, citada por `RES-T-121` secao 1.3. `OP-394` mede que o congelamento nao fecha os cinco `require` relativos de `retrospectiva.js`, entao ele nem poderia ser executado de dentro do bundle. **Nao muda nenhuma conclusao**, e mexer neles seria implementacao, de outra tarefa e de outro papel |
| research/tarefas/T-125/ a T-165/ (a serie inteira, outbox, bundle e tarefa) | 41 tarefas que **nao existiam** na montagem de 31/ago e existem no disco hoje (2026-09-07). Entram aqui em bloco pela regra de serie do papel secao 0.3 (`OP-367`): incorporar um intervalo de uma serie e calar o resto faz as tres tabelas de `prova-contexto.md` afirmarem que a serie termina onde a montagem parou de olhar. **Nenhuma delas e ancestral desta linhagem** (`T-106 → T-107 → T-113 → T-114 → T-115 → T-116 → T-117 → T-121 → T-124`) e nenhuma mede a distribuicao de `P25`. **Nao muda nenhuma conclusao desta medicao** — mas a exclusao e minha, do retomador, e nao do executor |
| research/revisoes/RC-T-114*.log.md, RC-T-115*.log.md, RC-T-117*.log.md, RC-T-121*.log.md | os quatro historicos de arquivo (`operacao.historico_arquivo`) dos quatro pareceres incorporados. Existem no disco ao lado de cada alvo e ficam de fora: registram a evolucao editorial do parecer, nao a medicao que ele carrega, e o que vincula esta tarefa e o texto vigente de cada `RC-*`, que esta congelado integral. Declarados por serie para nao repetir a ausencia silenciosa que `OP-367` mede |
| research/oportunidades/OP-*.md | as oportunidades citadas nestas Instrucoes (`OP-118`, `OP-124`, `OP-133`, `OP-137`, `OP-149`, `OP-175`, `OP-394`, `OP-499`, `OP-500`) entram por ID e pelo que este manifesto declara delas, nao pelo arquivo. O que cada uma obriga esta escrito acima em prosa. As duas de que sai numero — `OP-499` (`0,0178`) e `OP-500` (`0,2507`) — tem as fontes primarias no bundle: `RES-T-117` secao 4.3 e `RC-T-117` achado 1 |
| research/tarefas/T-124/eventos/ e research/tarefas/T-124/lease/ | historico operacional da propria tarefa. Nao e insumo cientifico, e le-lo durante a etapa 1 nao muda nenhuma medicao. O `--claim-token` e a unica excecao e esta apontado nas Instrucoes secao 17 |
| research/tarefas/T-121/bundle/, T-117/bundle/, T-115/bundle/, T-114/bundle/ | os bundles das ancestrais contem copias dos mesmos artefatos ja congelados aqui. Incluir os dois lados duplicaria centenas de kB e criaria duas copias da mesma fonte no mesmo bundle — que e a divergencia de copias que `OP-137` mede noutro registro |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
