---
id: bundle:b1574f0d-4eb6-4b76-ab11-604cda78d790:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:b1574f0d-4eb6-4b76-ab11-604cda78d790
---

# Instrucoes

Proposta pelo executor de T-123 (`PROP-T-123`, terceira entrada), confirmada por `agente-2` em
2026-08-31. Montagem (etapa 0 do papel `agente-cientifico`) por `agente-3` em 2026-09-10. Leia
a secao 0 antes de tudo: ela muda o que esta tarefa e.

### 0. O PORTAO DE PRECEDENCIA ACHOU A PRIMEIRA PERGUNTA JA MEDIDA E PUBLICADA

O objetivo tem tres partes: (a) contar os pares `(grade, W)` com `medianaN` exatamente igual ao
piso `10`; (b) contar quantos vereditos de `POS_A` e `POS_Q` mudariam se um unico `(grade, W)`
cruzasse o piso, em qualquer direcao; (c) comparar o conjunto de grades assim frageis com as 5
de margem `9` de `RC-T-116` achado 1 e com `G3`.

**A parte (a) esta publicada.** Lendo as fontes congeladas neste bundle:

- `research/tarefas/T-116/outbox/tabelas/medicao.txt`, linha 726, secao `6.c`: *"pares (grade,
  W) com mediana de n EXATAMENTE no piso 10: **2** — G1:W=0.5, S6:W=1"*;
- `RES-T-116` secao 7.3 publica os mesmos dois pares em prosa, com os `n` de `G1:W=0,5d`;
- `RC-T-116` achado 1 cita o laco que produz a linha `6.c` — `for (const r of res) for (const w
  of GRADE_W) if (r.m.porW[w].medianaN === PISO_C1)` — e declara *"Confirmei os dois pares"*.
  Lendo o laco, ele percorre todas as grades e todos os `W`, isto e, os 175 pares.

`OP-522` (no bundle) afirma, na secao *"Correcao ao enunciado"*, que *"o que de fato nao existe
em nenhuma fonte e a contagem sobre **todos** os pares `(grade, W)`"*. Lendo as tres fontes
acima, essa afirmacao parece falsa. **Nao aceite isto de mim**: e leitura, nao medicao. A
etapa 1 replica a linha `6.c` e diz se ela cobre os 175 pares. Se a leitura se confirmar, o
canal para corrigir `OP-522` e `outbox/propostas.md` (papel secao 9.5), nao a sua conclusao.

**A parte (b) esta publicada so para `POS_A` e so para o piso inteiro se movendo.**
`RC-T-116` achado 1 publica piso 9 -> 9 grades, piso 10 -> 14, piso 11 -> 15, e nomeia as 5
grades positivas com `mediana_t n` do argmax exatamente `9`. `RES-T-116` secao 7.3 diz que piso
11 levaria `G1` para dentro de `POS_A`. `T-119` (bloqueada) varre o piso de 5 a 30 para `A`
(`medicao-piso.txt`, secao das curvas). Nenhuma das fontes que a montagem leu:

1. mede `POS_Q` sob piso diferente de 10 — `RES-T-118` fixa o piso (secao 0.1, linhas 42-47) e
   so repete a curva de `A` de `RC-T-116` (secao de limitacoes);
2. separa **uma celula** cruzando o piso de **o piso inteiro** se movendo. Mover o piso de 10
   para 11 move ao mesmo tempo toda celula que esta em 10 (as duas de `6.c`, se a replicacao
   confirmar); a pergunta (b) e sobre uma celula de cada vez;
3. trata o degrau de meio (secao 3.1 abaixo).

**A parte (c) esta publicada pela metade.** `RES-T-123` secao 7 ja registra que `G3` e uma das
5 de margem `9`. Para `POS_Q` nao ha comparacao publicada que a montagem tenha achado.

**Consequencia para o criterio de morte, e ela e estrutural.** O criterio, literal, dispara
*"se nenhum par `(grade, W)` tiver `medianaN` exatamente igual a `10`"*. O valor publicado e
**2**. Portanto o criterio so pode disparar se a sua replicacao **contradisser** `RES-T-116`
secao 7.3 — e essa contradicao, se aparecer, e o achado da entrega (instrumento divergente ou
cadeia diferente), nao a morte da hipotese. Voce nao pode reescrever o criterio (papel secao
10). Declare esta contaminacao no seu pre-registro, do mesmo jeito que `RES-T-123` secao 1.1
declarou a dela, e reporte o criterio literalmente.

### 1. CONTEXTO

Use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede. **Nao
leia a cadeia de eventos viva**: a unica entrada de dado autorizada e
`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 57.505 B. Confira o `sha256`
antes de medir e aborte se divergir. Se faltar fonte, devolva com ponto-alvo (papel secao 9): a
falta e falha desta montagem, nao sua.

### 2. EDICAO AUTORIZADA

Escreva somente em `outbox/`. Obrigatoria: `resultado.md`. Opcionais autorizadas pelo papel:
`outbox/codigo/*.js`, `outbox/tabelas/*.txt|csv|tsv|json`, `outbox/propostas.md`.

**Voce nao conserta ferramenta nem criterio.** `C1`, o piso `10`, `mediana()`, `GRADE_W`,
`GRADES`, `calcularA`, `calcularQ` e `ordenarPor` sao entradas fixas. Se concluir que algum
deles deveria ser outro, isso e PROPOSTA (papel secao 9.5), nunca edicao.

### 3. AS AMBIGUIDADES DO OBJETIVO — declaradas aqui, resolvidas por voce no pre-registro

Resolva cada uma **por escrito, antes do primeiro numero**. Nao ha resposta minha a copiar.

**3.1 `medianaN` nem sempre e inteiro.** Lendo `mediana()` no instrumento (linhas 66-71 de
`medir-empates-desempate.js`), com numero par de instantes ela devolve a media dos dois valores
centrais. Entao `medianaN` vive em multiplos de `0,5` quando a grade tem numero par de
instantes. `RES-T-116` secao 7.3 da o exemplo: `G1:W=0,5d`, `n = 43/28/0/2/8/12`, seis
instantes, `mediana_t n = 10`. `OP-522` e `PROP-T-123` dizem *"um INTEIRO contra um piso
inteiro"*, e `RES-T-116` 7.3 fala em *"UMA unidade"*. Confira a leitura em codigo e defina, por
grade, o que e **um degrau** de `medianaN`: a menor mudanca alcancavel mexendo em um unico
valor de `n` em um unico instante. Nao presuma que e `1` com instantes impares e `0,5` com
instantes pares: empate de valores no centro da amostra pode tornar o degrau maior, ou tornar
uma direcao impossivel com um so valor. Meca por celula.

**3.2 "Um evento" nao e "um degrau de celula".** O titulo da tarefa fala em *"de quantos
eventos"*; o objetivo fala em *"se um unico `(grade, W)` cruzasse o piso"*. Um evento da cadeia
entra em `n` de todo instante cuja janela o contem, e janelas deslizantes compartilham
instantes (`RC-T-116` e `RES-T-116` falam disso ao tratar a mediana; `RC-T-107` achado 1 esta
fora do bundle, ver Exclusoes). **Governa o objetivo**: a unidade e a celula cruzando o piso.
A contagem em eventos da cadeia esta fora de escopo. Se voce achar que ela decide algo,
proponha.

**3.3 O que e "mudar um veredito".** `POS_A` esta definido em `RES-T-116` secao 1.4 e 3.1;
`POS_Q` em `RES-T-118` secao 1.3, com as bordas em 1.5 (saturada, degenerada). Enumere, pelas
definicoes, **todos** os caminhos por que uma celula cruzando o piso muda um veredito — nao so
a celula do argmax cruzando. Se algum caminho for impossivel pela definicao, diga por que.
Publique a mudanca de cada veredito separada por estatistica (`A`, `Q`) e pela intersecao.

**3.4 "Coincide com as 5 de margem 9".** O conjunto de `RC-T-116` achado 1 foi medido em
unidades inteiras de `mediana_t n` do argmax de `A`. Se a sua secao 3.1 der degrau de `0,5`
para alguma dessas grades, a "margem 9" delas nao e necessariamente um degrau. Declare como
compara os dois conjuntos antes de compara-los.

### 4. EXECUCAO — sao contagens

Sobre as 25 grades x 7 `W` = 175 pares, na resolucao de **1 casa** (`FATOR_S = FATOR_ORDEM =
10`, a resolucao publicada da linhagem; `medianaN` nao depende do fator, o argmax sim), com o
piso fixo em `10`:

- **Q1 — replicacao.** Quantos pares tem `medianaN === 10`, e quais. Compare por nome com
  `medicao.txt` de T-116 linha 726 e `RES-T-116` 7.3.
- **Q1b — a vizinhanca.** Para os 175 pares: `medianaN`, numero de instantes, degrau (3.1),
  distancia ao piso em degraus, veredito de `C1`. Publique a tabela inteira em
  `outbox/tabelas/`, nao so os casos interessantes.
- **Q2 — o contrafactual de uma celula.** Para cada par a um degrau do piso, em cada direcao,
  vire so aquela celula e recompute `POS_A`, `POS_Q` e a intersecao. Conte quantos vereditos
  mudam, quais, e por qual caminho (3.3). Publique as duas direcoes em separado.
- **Q3 — a comparacao.** O conjunto de grades com veredito fragil (Q2) contra `{G3, S11, S15,
  S17, S22}` (`RC-T-116` achado 1) e contra `{G3}` (`RES-T-123` secao 7), para `A` e para `Q`.
  Intersecao e as duas diferencas, por nome.

**Cross-check do piso inteiro, obrigatorio e no output:** com o piso em 9, 10 e 11, `POS_A`
tem de dar 9, 14 e 15 grades por nome (`RC-T-116` achado 1; `T-119` `medicao-piso.txt`). Com o
piso em 10, `POS_Q` = 14 e a intersecao = 12 por nome (`RES-T-118` secao 3). Mover o piso para
esta conferencia e leitura de controle, nao varredura nova: nao publique curva de piso.

### 5. GROUND TRUTH — obrigatorio e no `stdout` (papel secao 3)

1. o `sha256` da cadeia congelada;
2. `verificarGroundTruth` do instrumento (82 celulas);
3. `POS_A` = 14 por nome (`RES-T-116` 3.1), `POS_Q` = 14 e intersecao = 12 por nome
   (`RES-T-118` secao 3);
4. o cross-check do piso da secao 4.

Falhou qualquer um, **nenhum numero vale**. Corrija antes de interpretar.

**O ancoramento cobre a leitura antiga (papel secao 3, `OP-447`).** As 82 celulas e os
conjuntos por nome conferem `A`, `Q` e `C1` como estavam. Nao conferem a sua definicao de
degrau (3.1) nem o contrafactual (Q2). Diga isso ao lado do numero de celulas conferidas.

### 6. O INSTRUMENTO — copia verbatim, e o codigo novo so conta

`bundle/arquivos/research/tarefas/T-123/outbox/codigo/medir-empates-desempate.js` (`sha256`
`b949f6409d00ed36e1f2f3ad0aff5d2b794a2b9d3a2572cc819e698ab98cd8b4`, 49.268 B, T-123
`concluida`). Tem `module.exports` (linhas 878-892) com `carregarCadeiaCongelada`, `vazaoAsOf`,
`mediana`, `calcularA`, `calcularQ`, `ordenarPor`, `GRADE_W`, `GRADES`, `PISO_C1`, `medirGrade`,
`verificarGroundTruth` e o resto, e so roda `main()` quando chamado direto. `RES-T-123` secao 15
explica por que ele tem dois digests: use o deste bundle.

- **Copie para `outbox/codigo/` sem editar um byte** e confira o `sha256` da copia. O `BUNDLE`
  dele resolve `__dirname/../../bundle`, que de `outbox/codigo/` desta tarefa aponta para este
  bundle, e a cadeia esta no caminho que ele espera.
- Escreva o seu contador num arquivo novo que faz `require` da copia. **Nao reescreva funcao do
  nucleo**: `RES-T-118` secao 2.1 registra a primeira versao de um programa desta linhagem
  falhando o ground truth (21 de 82) por reescrever em vez de copiar.
- `PISO_C1` e `const` no instrumento. Para virar uma celula, ou para o cross-check de 9 e 11,
  recompute `c1` fora do instrumento a partir de `medianaN`, com a mesma comparacao `>=`. Nao
  edite a constante.
- Se afirmar que um trecho e copia verbatim, use `research/ferramentas/extrair-declaracao-js.js`
  (papel secao 2), que esta no bundle.

### 7. PRE-REGISTRO OBRIGATORIO

Antes do primeiro numero, em `outbox/tabelas/pre-registro.txt` com `sha256` publicado (LF,
papel secao 6): hipotese, predicao, criterio de sucesso, criterio de morte literal, rigor
pretendido, as quatro resolucoes da secao 3, e **o que voce ja viu** — este manifesto conta a
parte (a) e os numeros de piso 9/10/11 de `A`, entao a sua predicao para eles vale pouco, e
isso vai escrito (secao 0).

### 8. CONTROLES

Esta tarefa conta, nao mede dependencia: a tabela de controles do papel secao 4 (shuffle,
jitter, binning) nao se aplica, e voce diz isso. **Uma excecao**: se voce interpretar a
sobreposicao de Q3 como nao-casual, publique a probabilidade dessa sobreposicao sob um nulo de
conjuntos do mesmo tamanho sorteados das mesmas 25 grades (papel secao 0.4: estatistica
candidata exige modelo nulo). As grades `S` compartilham instantes com `G3` (familia, nao
grades independentes): diga como isso afeta o nulo. Se nao interpretar, publique so a contagem.

### 9. O QUE JA E SABIDO — nao apresente como achado novo

| o que | onde |
|---|---|
| 2 pares com `medianaN` exatamente 10: `G1:W=0,5d`, `S6:W=1d` | `T-116` `medicao.txt` linha 726; `RES-T-116` 7.3; confirmados por `RC-T-116` achado 1 |
| piso 11 poe `G1` em `POS_A` (14 -> 15) | `RES-T-116` 7.3; `RC-T-116` achado 1 |
| 5 das 14 de `POS_A` com `mediana_t n` do argmax exatamente 9; piso 9 -> 9 grades | `RC-T-116` achado 1 |
| a curva de `POS_A` de piso 5 a 30 | `T-119` `medicao-piso.txt` (tarefa bloqueada; ver secao 11) |
| as 25 medianas ja estavam impressas em `T-116` e determinam a curva de `A` por deducao | `RC-T-119` (bloqueante, resolvida) e `OP-508` |
| `G3` e uma das 5 de margem 9 e e a unica grade decidida por `C3` | `RES-T-123` secao 7 |
| `POS_Q` = 14, intersecao = 12, com o piso fixo em 10 | `RES-T-118` secao 3 |

### 10. PARECERES CONTRA FONTES QUE VOCE USA

Abertos: `RC-T-116` (`maior`) contra `RES-T-116`; `RC-T-118` (`maior`) contra `RES-T-118`;
`RC-T-123-r2` (`maior`) e `RC-T-123-r4` (`menor`) contra `RES-T-123`. Resolvidos: `RC-T-106`
(`bloqueante`) contra `RES-T-106`, fonte normativa de `C1`; `RC-T-119` (`bloqueante`) contra
`RES-T-119`. Todos no bundle. Declare os que tocam o seu numero; nao os resolva.

### 11. FONTES MUTAVEIS, DECLARADAS

`RES-T-118` (`falhou`), `RES-T-106` (`bloqueada`) e `RES-T-119` com `medicao-piso.txt`
(`bloqueada`) sao artefatos de tarefa nao concluida, congelados aqui como fotografia com
`origem_estado`. **`T-119` esta viva**: a outbox dela e precedente, nao ground truth. Se os seus
numeros divergirem dos dela, reporte a divergencia; nao adote os dela.

### 12. PORTAO DE PRECEDENCIA (papel secao 0.2) — o que a montagem rodou

Comando: `node research/ferramentas/portao-precedencia.js buscar`, em 2026-09-10, `--max-hits
2000`. Saida integral fora do bundle; resumo aqui.

- **consultas executadas** (serializacao `JSON.stringify`, original e efetiva):
  `[["exatamente no piso","exatamente no piso"],["piso 9","piso 9"],["piso 11","piso 11"],["mediana_t n","mediana t n"],["medianaN","medianan"],["margem 9","margem 9"]]`.
  Todos os code points estao em `U+0020`..`U+007A`: nao ha grafia Unicode ou LaTeX a
  normalizar nestes termos;
- **raizes** (17): `research/revisoes`, `research/oportunidades`, `fontes-legadas/brain` e as
  outboxes de `T-106`, `T-107` e `T-113` a `T-124` que existem; 2.233 arquivos varridos, nenhum
  fora de UTF-8;
- **controles positivos**, 4 de 4 reapareceram: `EXATAMENTE no piso` em `T-116`
  `medicao.txt`; `mediana_t n` em `RES-T-116`; `medianaN` no instrumento de T-123; `piso 11` em
  `RC-T-116`;
- **205 hits**. Os 51 de `exatamente no piso`, `piso 9`, `piso 11` e `margem 9` foram lidos um
  a um: estao em `RC-T-116`, `RES-T-116`/`medicao.txt`/codigo de T-116, `T-118`, `T-119`,
  `T-120`, `T-123`, `RC-T-119`, `RC-T-123` (primeira rodada), `OP-506`, `OP-522`. Os 154 de
  `medianaN` e `mediana_t n` **nao foram lidos um a um**; foram agrupados por pasta e caem
  todos em outboxes da linhagem `T-106`..`T-123`, `RC-T-116`/`118`/`119`/`123` e `OP-450`,
  `OP-488`, `OP-522`. **Zero hits em `fontes-legadas/brain`** para as seis consultas: nenhum
  claim ou retratacao do registro legado foi tocado por estes termos. Isto e "zero hits para
  estas consultas", nao "zero precedentes".

Leitura: **ha precedente**, e ele esta descrito na secao 0. Nao e claim; e medicao publicada
em entrega concluida (`T-116`) confirmada por parecer. Por isso a parte (a) e replicacao.

### 13. NUNCA

Promover claim; escrever fora de `outbox/`; ler a cadeia viva; editar o instrumento ou o
criterio; consultar fonte fora do bundle depois de aceito; transformar a leitura da secao 0
em conclusao sem medir.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
