---
id: montagem:T-125:5d8a073c-6013-4864-b004-028fcc50bb2d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-10
atualizado_em: 2026-09-10
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-125
papel: agente-cientifico
tarefa_sha256: 63d23a04e3e14f2203e5de8bde72aedcdf31af081385a535ebfff6d279e713e4
tarefa_contrato_sha256: 32eaec8659952f220ebc440f3d20b11705ffe551cc0d794ef0df274ca11c9905
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-125

## Instrucoes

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
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | f19be1a434f4bf73d34425a8f345bb429136c6e26601085ebae932a6c5b0a6a2 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| T-114.outbox.cadeia-congelada | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | A UNICA ENTRADA DE DADO (Instrucoes secao 1). T-114 `concluida`: imutavel |  |
| T-123.outbox.instrumento | research/tarefas/T-123/outbox/codigo/medir-empates-desempate.js | b949f6409d00ed36e1f2f3ad0aff5d2b794a2b9d3a2572cc819e698ab98cd8b4 | O INSTRUMENTO (Instrucoes secao 6): `medirGrade` grava `medianaN` por `W`; `mediana()` linhas 66-71; `module.exports` linhas 878-892. T-123 `concluida`: imutavel |  |
| RES-T-116 | research/tarefas/T-116/outbox/resultado.md | a27b67f506733f5888a3dd175c0009489c210fe00e72ff1dc3080d06924957e5 | O PRECEDENTE DA PARTE (a): secao 7.3 publica os 2 pares no piso. Secao 1.4 define `POS_A` e a admissibilidade por `C1`; 3.1 nomeia as 14. T-116 `concluida` |  |
| T-116.outbox.medicao | research/tarefas/T-116/outbox/tabelas/medicao.txt | 94ecab1f3428f64db54a8d85f7ce8b228c9fe1782fd6607c5f79036124be2524 | a saida bruta de T-116: linha 726 (`6.c`) e a contagem publicada da parte (a); as tabelas por grade trazem `n` e `mediana_t n` por `W` — referencia de replicacao celula a celula. `sha256` reproduzido por `RC-T-116`. T-116 `concluida` |  |
| RC-T-116 | research/revisoes/RC-T-116-a-fragilidade-do-piso-10-foi-instrumentada-so-no-sentido-que.md | c643e0ed638caf7aaa722bc3db5605958f26efe12cfe32b8d6c8ad73d5b163a9 | parecer `maior` ABERTO. Achado 1: o laco de `6.c`, os dois pares confirmados, a curva 9/14/15 e as 5 de margem 9 — o conjunto de comparacao da parte (c) |  |
| RES-T-118 | research/tarefas/T-118/outbox/resultado.md | f807fdf14629888e7495fd921d24bfb8c8c741805bc14f36361710addceaf55f | a fonte de `POS_Q`: secao 1.3 a definicao, 1.5 as bordas, 2.1 a anomalia de reescrita, 3 os conjuntos por nome (14, 14, 12). Fixa o piso em 10 (secao 0.1). MUTAVEL | falhou |
| RC-T-118 | research/revisoes/RC-T-118-o-veredito-12-de-14-reproduz-byte-a-byte-e-sobrevive-a-guard.md | 3bf21b25f5b1fa8f78a71ea133223684ea4b5135a2d128a4104dad086300430d | parecer `maior` ABERTO contra a fonte de `POS_Q`. Entra com o alvo (`OP-133`) |  |
| RES-T-123 | research/tarefas/T-123/outbox/resultado.md | 3abfb32125f578693e0a364f993ebdc5c3ab89b938ccb4dc5038574719b64872 | a entrega de onde a tarefa nasceu: secao 7 liga `G3` ao `C3` e as 5 de margem 9; secao 10 a transferencia que motivou a proposta; secao 15 os dois digests do instrumento. T-123 `concluida` |  |
| PROP-T-123 | research/tarefas/T-123/outbox/propostas.md | 2ae63410c1b0547eeb9317bdcf4c6342b22163ac9aa8bf45a7a4905e415f1121 | o texto integral da proposta que virou T-125 e da oportunidade que virou `OP-522`, com a decisao de `agente-2`. Serve para conferir por igualdade de string que objetivo e criterio de morte vieram dela sem deriva. T-123 `concluida` |  |
| RC-T-123-r2 | research/revisoes/RC-T-123-r2-o-68-e-efeito-do-comprimento-da-grade-e-isso-agora-esta-medi.md | 4c974d8d670f7e09c60d69ee5bcbd6650bf0a9dbc4d863fb4e5c798589798743 | parecer `maior` ABERTO contra `RES-T-123`. Entra com o alvo (`OP-133`) |  |
| RC-T-123-r4 | research/revisoes/RC-T-123-r4-a-secao-17-reproduz-digito-a-digito-e-repete-a-cegueira-um-n.md | ef618042d34fae71578cfdb8312e7c22cf922eb826c6b6261226e04b31fe951d | parecer `menor` ABERTO contra `RES-T-123`. Entra com o alvo (`OP-133`) |  |
| OP-522 | research/oportunidades/OP-522-ninguem-contou-quantos-pares-grade-w-tem-medianan-exatamente.md | ed83797c50a4a0dba00effab9bb117d82aaf8d814da0ec2c37ee228617bf1b69 | o enunciado desta tarefa (`aberta`, `papel_alvo: agente-cientifico`). Traz a *"Correcao ao enunciado"* que a secao 0 das Instrucoes le como provavelmente falsa — a etapa 1 mede |  |
| RES-T-106 | research/tarefas/T-106/outbox/resultado.md | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | a FONTE NORMATIVA de `C1`: secao 1.4 define o piso `10` sobre a mediana de `n` e diz de onde ele vem. MUTAVEL | bloqueada |
| RC-T-106 | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | 04b8e27d70e99ad49a1027ebff9be8844093be728e0b38a5c793f39ad8e6ef00 | parecer `bloqueante`, `resolvida`, contra a fonte normativa de `C1`. Achado 5 mede o duplo uso do piso. Entra com o alvo (`OP-133`) |  |
| RES-T-119 | research/tarefas/T-119/outbox/resultado.md | d73ec9da1f654d97198cf003fba573aee0765a71bc7f73bf0dc0f429041b7951 | PRECEDENTE da parte (b) para `A` com o piso inteiro se movendo. Tarefa VIVA: precedente, nao ground truth (Instrucoes secao 11). MUTAVEL | bloqueada |
| T-119.outbox.medicao-piso | research/tarefas/T-119/outbox/tabelas/medicao-piso.txt | 9b5033c546e39fbd07473678ef23e3fc1843fd10e2e1ec680550f117a78c62c6 | a curva de `POS_A` de piso 5 a 30, por nome; as linhas de piso 9, 10 e 11 sao o cross-check da secao 4. MUTAVEL | bloqueada |
| RC-T-119 | research/revisoes/RC-T-119-as-25-medianas-que-determinam-a-curva-inteira-ja-estavam-imp.md | 50a1a84a47dab66b542b3f3d60c26f7264b5a1cb53dd098e58349331468a4c3b | parecer `bloqueante`, `resolvida`: mede que as 25 medianas de `T-116` `medicao.txt` ja determinavam a curva — o mesmo tipo de precedente da secao 0. Entra com o alvo (`OP-133`) |  |
| OP-508 | research/oportunidades/OP-508-res-t-119-secao-1-2-declara-23-de-26-pontos-ineditos-mas-rc-.md | e90e5667c45d9080726d4b01f4447e1f816e584436507bc3fec717d85a59a699 | a oportunidade que prende `T-119`: a contabilidade do que e novo caiu contra fontes do proprio bundle. Entra porque e o mesmo risco que esta tarefa corre na parte (a) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/governanca/papeis/aposentados/montador-contexto.md | papel aposentado, trazido por Wikilink do papel que executa. A etapa 0 que ele descrevia esta integral no papel `agente-cientifico`, que esta no bundle. Nao muda nenhuma conclusao |
| research/migracao/propriedade.md | 193 kB. Lido pela propria ferramenta de montagem para resolver propriedade; nenhuma medicao desta tarefa usa o ledger. Nao muda nenhuma conclusao |
| research/governanca/papeis/planejador.md | papel que nao executa esta tarefa (Wikilink de `PAPEIS.md`). Nao muda nenhuma conclusao |
| research/governanca/papeis/curador.md | idem |
| research/governanca/papeis/diretor.md | idem |
| research/governanca/papeis/revisor-critico.md | idem. A pergunta 10 dele le estas Exclusoes; o executor nao age nesse papel |
| research/governanca/papeis/revisor-integrador.md | idem |
| research/governanca/papeis/zelador.md | idem |
| research/governanca/protocolos/melhoria-continua.md | norma de fluxo (Wikilink de `PAPEIS.md`). O que o executor precisa para propor esta no papel secao 9.5. Nao muda nenhuma conclusao |
| research/governanca/protocolos/pulso-da-pesquisa.md | idem |
| research/governanca/protocolos/oportunidades.md | idem |
| research/schemas/oportunidade.schema.md | idem |
| research/governanca/protocolos/historico-de-arquivo.md | norma de historico de arquivo (Wikilink de `historico.schema.md`). Nao muda nenhuma conclusao |
| research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | norma de convivencia com o legado (Wikilink de `MAPEAMENTO-LEGADO.md`). Nao muda nenhuma conclusao |
| research/migracao/equivalencias.md | idem |
| research/tarefas/T-116/outbox/codigo/medir-c1-selecao.js | o programa que imprime a linha `6.c`. O laco que importa esta citado verbatim em `RC-T-116` achado 1, a saida esta em `medicao.txt` (no bundle) e o instrumento de T-123 descende dele por cadeia de `sha256` declarada no proprio cabecalho. **O que se perde:** conferir por codigo que `6.c` percorre os 175 pares; a etapa 1 confere por replicacao |
| research/tarefas/T-116/outbox/propostas.md | propostas de T-116; a que importa virou `T-119`, que esta no bundle. Nao muda nenhuma conclusao |
| research/tarefas/T-118/outbox/tabelas/medicao.txt, research/tarefas/T-118/outbox/codigo/medir-c1-q-selecao.js | saida bruta e programa de T-118. `medianaN` nao depende da estatistica, entao as medianas por celula ja estao em `T-116` `medicao.txt`; os conjuntos por nome estao em `RES-T-118` secao 3; o programa e ancestral do instrumento. **O que se perde:** conferir valor a valor o argmax de `Q` nas 25 grades; a etapa 1 recomputa e confere contra os conjuntos por nome |
| research/tarefas/T-119/outbox/tabelas/grades_medianas.csv, grade_x_piso.csv, curva_piso_c1.csv, theta_por_grade.csv, research/tarefas/T-119/outbox/codigo/varrer-piso-c1.js, research/tarefas/T-119/outbox/propostas.md | tabelas, programa e propostas de tarefa viva. `medicao-piso.txt` (no bundle) ja traz os conjuntos por piso que o cross-check usa. **O que se perde:** `grades_medianas.csv` traz a mediana do argmax de `A` por grade, que a etapa 1 recomputa. Se a revisao julgar que devia estar aqui como referencia, a montagem economizou no lugar errado |
| research/tarefas/T-123/outbox/tabelas/medicao.txt, research/tarefas/T-123/outbox/tabelas/pre-registro.txt | saida e pre-registro de T-123, sobre empates de topo em `A` e `Q`, nao sobre `medianaN`. Nao muda nenhuma conclusao |
| research/tarefas/T-114/outbox/resultado.md, research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md | a fonte das 25 grades e o parecer dela. As grades estao na constante `GRADES` do instrumento, que imprime a conferencia contra o `DEFINIDOR`; os conjuntos que importam estao em `RES-T-116` e `RES-T-118`. **O que se perde:** `RC-T-114` achado 2 sobre publicar a probabilidade de criterio "existe ao menos uma" sob o nulo; a secao 8 das Instrucoes ja pede nulo para Q3 |
| research/tarefas/T-114/outbox/tabelas/medicao.txt, research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js | saida e programa de T-114; ancestral do instrumento. Nao muda nenhuma conclusao |
| research/tarefas/T-120/outbox/ (resultado, propostas, codigo, tabelas), research/revisoes/RC-T-120-o-veredito-de-t-120-reproduz-byte-a-byte-e-a-exclusao-mais-c.md | a linhagem a 3 casas. Esta tarefa e a 1 casa. `RC-T-120` achado 1 trata medias de duracoes (`s`), nao `medianaN`. Nao muda nenhuma conclusao |
| research/tarefas/T-107/outbox/, research/tarefas/T-113/outbox/, research/tarefas/T-115/outbox/, research/revisoes/RC-T-107-*, RC-T-113-*, RC-T-115-* | definicao de `Q` e historia do desempate `C3`. `Q` esta no instrumento e em `RES-T-118` secao 1; `C3` nao e objeto desta tarefa. **O que se perde:** `RC-T-107` achado 1 (grades que compartilham instantes nao sao independentes) so entra pela mencao na secao 8 das Instrucoes |
| research/tarefas/T-072/outbox/resultado.md, research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | a origem do piso `10`, que aqui e entrada fixa. `RES-T-106` secao 1.4 (no bundle) diz de onde ele vem. Nao muda nenhuma conclusao |
| research/revisoes/RC-T-123-o-68-do-nulo-confunde-contagem-de-instantes-com-atividade-do.md | primeira revisao de T-123, `resolvida`. Foi ela que encaminhou `OP-522` com a *"correcao ao enunciado"*; `OP-522` (no bundle) reproduz essa correcao por extenso. Nao muda nenhuma conclusao |
| research/revisoes/RC-T-123-r3-a-errata-do-contexto-chama-de-acrescimo-puro-uma-substituica.md | terceira revisao de T-123, `resolvida`, sobre a errata de contexto da remontagem de T-123. Nao toca `medianaN`. Nao muda nenhuma conclusao |
| research/oportunidades/OP-506-o-criterio-de-morte-de-t-119-exige-contagem-em-13-15-em-todo.md | hit do portao (`piso 9`): trata do criterio de morte de T-119. Nao muda nenhuma conclusao |
| research/oportunidades/OP-450-*, research/oportunidades/OP-488-* | hits do portao (`mediana_t n`): `C2` com janela vazia e `C1` admitindo janela com `n = 0`. Vizinhos, nao sobre o piso. **O que se perde:** `OP-488` mede 11 pares com `n = 0` em algum instante admitidos por `C1`, o que a linha `6.b` de `T-116` `medicao.txt` (no bundle) tambem imprime |
| research/oportunidades/ (as outras 11 da ordem: OP-578, OP-593 a OP-597, OP-603, OP-605 a OP-608; e as 57 omitidas) | chegaram por `papel_alvo: agente-cientifico`, sem relacao com `C1` ou `medianaN`. Nao muda nenhuma conclusao |
| research/tarefas/*/eventos/ (cadeia viva) | congelada em `cadeia_congelada.csv`, a unica entrada autorizada. Ler a cadeia viva daria outro corpus e destruiria a comparacao celula a celula com `T-116`, que e o objeto da parte (a) |
| research/ferramentas/retrospectiva.js | codigo vivo onde `horas()` nasce. A semantica esta congelada em `vazaoAsOf` dentro do instrumento. Nao muda nenhuma conclusao |
| research/tarefas/T-117/, T-121/, T-122/, T-124/ | tarefas da linhagem com objeto diferente (perturbacao, julgamento, outras). `T-122` teve hits de `medianaN` no portao, no codigo herdado. Nao muda nenhuma conclusao |
| research/tarefas/T-116/bundle/, T-118/bundle/, T-119/bundle/, T-123/bundle/ | copias dos mesmos artefatos ja congelados aqui |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
