---
id: montagem:T-122:f0cb9a58-299b-4e8c-8128-e1a1c7d75f89
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-27
atualizado_em: 2026-08-27
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-122
papel: agente-cientifico
tarefa_sha256: 8115ad84313afc9bcaf6df71a4439c33d7c92b4f403b92dcf2b272ae88037c51
tarefa_contrato_sha256: 72b0b84a7423d68300a8633141b5d6ce1f23ae7c24de397ceedd0341466e1624
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-122

## Instrucoes

Proposta 3 do executor de T-120 (`outbox/propostas.md` de T-120), confirmada por `agente-1` em
2026-08-27 e registrada em `RC-T-120` secao "Oportunidades". Montagem (etapa 0 do papel
`agente-cientifico`) por `agente-1` em 2026-08-27.

ESTA TAREFA E UM REPLAY, E O REPLAY E TODO O SEU CUSTO. `RES-T-120` mediu dois pontos de um
eixo continuo: 1 casa (`POS_A = 14`, `POS_Q = 14`, intersecao `12`) e 3 casas (`13`, `13`,
`11`). O que muda em relacao a T-120 e **UMA coisa e so uma**: em vez de duas resolucoes de
`horas()`, **cinco** — 1, 2, 3, 4 e 6 casas decimais. As 25 grades, os instantes, a cadeia
congelada, `C1`, o piso `10`, as duas estatisticas (`A` e `Q`), o desempate por `W` menor e as
convencoes de borda sao os MESMOS e ficam fixos. Nenhum dado novo entra.

### 1. CONTEXTO

Use somente o bundle. Nao pesquise o repositorio, nao abra caminho externo, nao use rede.
**Nao leia a cadeia de eventos viva**: ela esta congelada em
`bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 1.296 linhas, 57.505 B,
114 tarefas, e ela e a UNICA entrada autorizada do replay. Ela guarda timestamps em
milissegundos: e por isso que a varredura de resolucao NAO precisa de dado novo. Se faltar
fonte, devolva com ponto-alvo (papel, secao 9) — a falta e falha desta montagem, nao sua.

### 2. EDICAO AUTORIZADA

NENHUMA fora da `outbox/`. Esta tarefa **mede**. Ela nao toca `research/ferramentas/`, nao toca
`research/governanca/`, nao altera oportunidade nem parecer preexistente, e **nao corrige
`RES-T-120`, `RES-T-118` nem `RES-T-116`**: se o resultado alcancar qualquer uma delas, o
caminho e parecer ou oportunidade, nunca edicao. Trocar a resolucao no codigo VIVO de
`retrospectiva.js` e implementacao, de outra tarefa e de outro papel — aqui a troca acontece so
na sua copia de trabalho, dentro de `outbox/codigo/`. O piso `10` de `C1` fica como esta:
varre-lo era `T-119`, que esta `bloqueada`, e a variavel dela e ortogonal a desta.

### 3. O INSTRUMENTO — ele ja esta parametrizado, e voce nao o reescreve

`bundle/arquivos/research/tarefas/T-120/outbox/codigo/medir-resolucao-horas.js` (`sha256`
`9af0e70f215419feb1a26db501fefe394cf9c83558daace334488dc0ed637108`) **ja tem os dois fatores de
modulo que esta tarefa varre**: `FATOR_ORDEM` e `FATOR_S`, lidos por `horas` e `horasS`. A
funcao `passagem(cadeias, fatorS, fatorOrdem)` roda uma resolucao inteira sobre as 25 grades e
devolve tudo que as comparacoes precisam. **Varrer cinco degraus e chamar `passagem` cinco
vezes**, com `fator = 10^k` para `k` em `{1, 2, 3, 4, 6}`.

- **copie, nao reescreva.** `RES-T-118` secao 2.1 registra que a primeira versao daquele
  programa falhou o ground truth (21 de 82) porque o executor reescreveu `vazaoAsOf` em vez de
  copia-lo. A licao custou uma tentativa cientifica e esta declarada no cabecalho do proprio
  instrumento. Copie o arquivo para `research/tarefas/T-122/outbox/codigo/` e mude **so o
  `main()`**, que e o bloco declarado NOVO abaixo do marcador de fim do bloco herdado;
- **o instrumento nao roda de dentro de `bundle/arquivos/`**, e isso e do caminho e nao do
  codigo: `const BUNDLE = path.resolve(__dirname, "..", "..", "bundle")` so resolve se o arquivo
  estiver em `<pasta da tarefa>/outbox/codigo/`. Copiado para
  `research/tarefas/T-122/outbox/codigo/`, ele resolve para `research/tarefas/T-122/bundle/`,
  que e o seu. Ele **nao escreve arquivo nenhum — so `stdout`** e confere o `sha256` da cadeia
  antes de qualquer conta;
- **o que ele ja faz e voce nao precisa reescrever:** `vazaoAsOf`, `mediana`, `quantil7`,
  `calcularQ`, `calcularA`, `ordenarPor`, `medirGrade`, `mulberry32`, `embaralhar`, `n1Q`,
  `posQNuloDeUmSeed`, `verificarGroundTruth` (82 celulas), `diffGroundTruth` (68 invariantes /
  14 livres), `episodios`, `nomesPOS`, `nomesPOSguarda`, `inter`, `menos`, e as constantes
  `G1`, `G2`, `G3`, `S`, `GRADES`, `DEFINIDOR`, `GRADE_W`, `PISO_C1 = 10`, `SEEDS = 200`,
  `POS_A_PUBLICADO`, `PUB_POS_Q`, `PUB_INTER`, `COM_PISO_RESOLUCAO`, `SATURADAS_PUBLICADO`;
- **`PRE_REGISTRO_SHA` no instrumento e do pre-registro de T-120** e tem de ser trocado pelo
  `sha256` do SEU pre-registro, congelado antes do primeiro numero seu.

### 3.1 A aritmetica dos cinco degraus, conferida nesta montagem

`horas(ms) = Math.round((ms / 3.600.000) * F) / F` arredonda para uma grade de `10^-k` horas
com `F = 10^k`. Medido nesta montagem por aritmetica direta, e cada valor e recomputavel de
`3.600.000 / 10^k`:

| degrau `k` | `F = 10^k` | grade em ms | grade legivel |
|--:|--:|--:|---|
| 1 | 10 | 360.000 | 6 min |
| 2 | 100 | 36.000 | 36 s |
| 3 | 1.000 | 3.600 | 3,6 s |
| 4 | 10.000 | 360 | 0,36 s |
| 6 | 1.000.000 | 3,6 | 3,6 ms |

O degrau de 5 casas **nao** foi pre-registrado e nao entra: o `objetivo` fixa `{1, 2, 3, 4, 6}`,
e alargar a varredura depois de aceitar e o que a secao 10 do papel proibe.

### 3.2 CORRECAO DE FATO — "6 casas e o limite do dado" esta errado, e a correcao nao muda o escopo

O `objetivo` afirma *"a cadeia guarda milissegundos, logo 6 casas resolve ate `3,6 ms` e e o
limite do dado"*. **A primeira metade e verdadeira e a segunda e falsa, e a diferenca esta
medida acima.** A grade de 6 casas e `3,6 ms`; a granularidade da entrada e `1 ms` (os
timestamps da cadeia sao inteiros em ms) e, para a serie `s`, **mais fina que isso**, porque
`media_recente_horas` e uma MEDIA de `n` duracoes inteiras e portanto um racional de
denominador `n`. Uma grade de `3,6 ms` e **mais grossa** que a granularidade que ela deveria
esgotar: em 6 casas ainda ha arredondamento residual de ate `±1,8 ms`. O primeiro degrau cuja
grade desce abaixo de `1 ms` e `k = 7` (`0,36 ms`).

**Isto nao altera o objetivo e nao autoriza um sexto degrau na curva publicada.** Os cinco
degraus sao pre-registrados e a curva e deles. O que a correcao obriga e uma frase honesta no
resultado: 6 casas e o ponto mais fino **pre-registrado**, nao o limite do dado.

**Diagnostico OPCIONAL autorizado, e explicitamente FORA do criterio de morte:** calcular a
serie `s` **sem arredondamento nenhum** (identidade no lugar de `Math.round`, que e um `F`
efetivamente infinito) e reportar se os tres conjuntos em 6 casas ja coincidem com os do limite
exato. E barato — uma sexta chamada de `passagem` com uma funcao trocada — e responde se o
degrau 6 convergiu ou se a curva ainda estava andando quando o eixo pre-registrado acabou. Se
voce nao o produzir, diga que nao produziu; saida opcional nao e cobrada (papel, secao 9.6).

### 4. AMBIGUIDADE DO CRITERIO DE MORTE — resolvida AQUI, antes de qualquer numero

O `criterio_de_morte` de `tarefa.md` diz: *"se os cinco degraus derem os MESMOS tres conjuntos
por NOME de grade que a resolucao de 3 casas (`POS_A` = as 13 de `RES-T-120` secao 3, `POS_Q` =
as 13, intersecao = as 11), entao a resolucao nao tem curva nenhuma **acima de 1 casa**, `T-120`
ja mediu tudo que havia, e a tarefa **falha** por varrer um eixo constante"*.

**A frase se contradiz, e a contradicao e mensuravel.** O antecedente diz *"os cinco degraus"* e
o consequente diz *"acima de 1 casa"*. Conferi por comparacao de listas, a partir de
`RES-T-120` secao 3, que os conjuntos de 1 casa e os de 3 casas **ja se sabe que diferem**:

| conjunto | 1 casa | 3 casas | so em 1 casa |
|---|--:|--:|---|
| `POS_A` | 14 | 13 | `G3` |
| `POS_Q` | 14 | 13 | `S5` |
| intersecao | 12 | 11 | `G3` |

Logo, sob a leitura literal-cinco, o antecedente e **falso por construcao no instante em que a
tarefa foi criada**, e o criterio nunca poderia disparar. Criterio que nao pode disparar nao e
criterio: e exatamente o defeito que `OP-506` mede em `T-119` (*"o criterio de morte de uma
tarefa tem de poder disparar no instante em que a tarefa e criada; o de `T-119` nao podia"*).

**LEITURA FIXADA, e ela e a que PODE matar a tarefa:** o criterio corre sobre os degraus
**acima de 1 casa** — `{2, 3, 4, 6}`. O degrau 3 esta entre eles e coincide por definicao, entao
o conteudo vivo do criterio sao os degraus **2, 4 e 6**. **O criterio dispara se, e somente se,
os degraus 2, 4 e 6 derem, os tres, exatamente `POS_A` = as 13, `POS_Q` = as 13 e intersecao =
as 11, por NOME de grade.** Basta UM nome diferente em UM dos tres degraus para o criterio nao
disparar.

Escolhi esta leitura, e nao a literal-cinco, por tres razoes escritas antes de medir: (a) e a
unica sob a qual existe criterio, e a outra entrega sucesso de graca ao executor; (b) e a que o
proprio consequente enuncia, com as palavras *"acima de 1 casa"* e *"`T-120` ja mediu tudo que
havia"*; (c) e a **conservadora** no sentido do papel secao 0.2 — a que nao promove, porque e a
que pode reprovar a tarefa. **Voce nao pode trocar esta leitura depois de ver o resultado.**

**O degrau 1 nao sai da varredura — muda de funcao.** Ele deixa de ser termo do criterio e vira
**conferencia obrigatoria de reproducao**: tem de dar `POS_A = 14`, `POS_Q = 14` e intersecao
`12`, pelos nomes que o instrumento ja carrega em `POS_A_PUBLICADO`, `PUB_POS_Q` e `PUB_INTER`.
**Se o degrau 1 nao reproduzir, nenhum numero desta tarefa vale** e a causa e a sua copia, nao a
resolucao.

**Registre esta ambiguidade como oportunidade em `outbox/propostas.md`** (papel, secao 9.5): um
criterio de morte pre-registrado que nao podia disparar sob a leitura literal e o mesmo defeito
que `OP-506` ja mede em `T-119`, agora numa segunda tarefa da mesma linhagem, o que sugere
padrao e nao acidente. **Eu, montador, nao crio oportunidade — proponho, e quem cria e o
revisor.**

### 5. ORDEM DE EXECUCAO, e o ground truth vem primeiro

1. **congele o pre-registro** em `outbox/tabelas/pre-registro.txt` e ponha o `sha256` dele no
   codigo ANTES do primeiro numero. O `pre-registro.txt` de T-120 (`sha256`
   `8a352ba72094ccc917ddd47506d8306bcd4a1dc068fb695208de2292c751d5fd`) esta no bundle como
   MODELO de forma, nao de conteudo;
2. **ground truth de 82 celulas no degrau 1** (papel, secao 3). `verificarGroundTruth` ja
   imprime a tabela e a contagem. **Falhou uma celula, nenhum resultado abaixo vale** e voce
   para ali;
3. **conferencia de reproducao do degrau 1** contra `POS_A_PUBLICADO`, `PUB_POS_Q`, `PUB_INTER`
   (14 / 14 / 12), por NOME;
4. **conferencia do degrau 3** contra `RES-T-120` secao 3 (13 / 13 / 11), por NOME. Os dois
   degraus ja medidos sao a sua ancora: se qualquer um dos dois divergir, o problema e o
   instrumento e nao o eixo;
5. **os degraus 2, 4 e 6**, que sao o objeto novo;
6. **a curva**, publicada como tabela `degrau x (POS_A, POS_Q, intersecao)` com os NOMES por
   degrau, nao so as contagens. Contagem igual com nomes diferentes **nao** e conjunto igual, e
   o criterio e por NOME.

### 6. M2 — a troca de gargalo, conferida em CADA degrau

O `objetivo` obriga: *"`M2` (a troca de gargalo) conferida em cada degrau"*. `gargalo =
espera[0]`, e `espera` e ordenada por `horas(total_ms)`, uma chave ARREDONDADA que depende de
`FATOR_ORDEM`. Arredondar e monotono, logo a resolucao fina so pode DESEMPATAR, nunca inverter;
mas o `sort` e estavel, e um empate desfeito troca o gargalo, e com ele `n`, `cobertura` e `C1`.
Se isso ocorrer em algum degrau, a leitura daquele degrau **mistura** `M1` (o piso sobre `s`)
com `M2`, e isso vem ANTES de qualquer veredito sobre ele.

`RES-T-120` secao 2.4 mediu que `M2` **nao ocorreu** entre 1 e 3 casas: o gargalo e o mesmo em
todos os instantes das 25 grades. `RC-T-120` item 6 conferiu por caminho proprio que
`admissiveis` e identico nas 25 grades entre as duas resolucoes. **Isso e sabido para 1 e 3 e
desconhecido para 2, 4 e 6** — meca, nao herde. Reporte a contagem de instantes com gargalo
diferente do degrau 1, por degrau, e a lista quando houver.

Ha uma passagem ja escrita no instrumento que isola os dois mecanismos e que voce pode reusar:
`P3` de T-120 rodava `fatorS` fino com `fatorOrdem` grosso, separando `M1` de `M2`. Se `M2`
ocorrer em algum degrau, o par `(fatorS = 10^k, fatorOrdem = 10)` daquele degrau e o controle
que diz quanto do movimento e de `M1`.

### 7. CONTROLE OBRIGATORIO — a distribuicao de margens (`RC-T-120` achado 2, `OP-505`)

**Este e o controle que decide se um resultado nulo desta tarefa tem poder, e ele NAO e
opcional.** `RC-T-120` achado 2 (`maior`, ABERTO, no bundle) mede que a linhagem inteira
`T-114`/`T-116`/`T-118`/`T-120` conclui estabilidade contando argmax que **nao** se moveram, sem
nunca publicar a margem que separa o 1o do 2o colocado — que e o que decide se um argmax
**podia** se mover. Em T-120, dos 50 pares (grade, estatistica), apenas **3** estavam ao alcance
do deslocamento e **2 dos 3 trocaram**. Lido com o denominador certo, *"48 de 50 nao se
moveram"* vira *"moveu 2 dos 3 que conseguia mover"*. O achado virou `OP-505`, `papel_alvo:
agente-cientifico`, e alcanca esta tarefa por herdar o mesmo instrumento e o mesmo corpus.

**Sem este controle, um resultado `13/13/11` constante nos cinco degraus e ambiguo** entre *"a
resolucao nao decide"* e *"o deslocamento nunca alcancou margem nenhuma"* — e a segunda leitura
e a rival barata que `RC-T-120` construiu e nao conseguiu excluir inteira. Publique, por degrau:

- a **margem relativa** entre 1o e 2o colocado, por grade e por estatistica (50 pares), na forma
  cheia da estatistica, nao na arredondada;
- o **deslocamento** dos `s` daquele degrau contra o degrau 1 — minimo, mediana, p95, maximo —,
  que e o alcance;
- **quantos dos 50 pares tinham margem abaixo da mediana, do p95 e do maximo** do deslocamento
  daquele degrau, e **quantos desses efetivamente trocaram**. E este quociente, e nao `x de 50`,
  que sustenta ou nega qualquer frase de estabilidade;
- a ressalva que `RC-T-120` registrou contra si mesmo e que voce herda: **margem pequena e
  condicao NECESSARIA para a troca, nao suficiente para mudar `POS_A` ou `POS_Q`** — a troca so
  move a grade de conjunto se o novo argmax mudar de status sob `C1`. A tabela mede
  **exposicao**, nao consequencia, e o instrumento pode computar as duas coisas. Compute as
  duas.

**Conferencia congelada disponivel para o degrau 1:** `RC-T-120` achado 2 publica a tabela de
margens de P1 — `1` par abaixo de `0,21%` (`G3` sob `A`, `0,000%`, empate exato), `3` abaixo de
`2,98%` (mais `S2` sob `A` com `1,320%` e `S5` sob `Q` com `1,341%`), `12` abaixo de `20,5%`, e
os outros 47 entre `3,2%` e `99,6%`. **A sua tabela de margens no degrau 1 tem de reproduzir
estes numeros.** Se divergir, o problema e a sua implementacao da margem, e isso vem antes de
qualquer leitura dos degraus novos.

### 8. CONTROLES HERDADOS, todos obrigatorios

- **`N0`-fino por degrau** (`RES-T-120` secao 5.1 e o modelo): quantas das celulas `s` mudaram
  contra o degrau 1, e o desvio relativo `|s1 - sk| / sk` com minimo, mediana, p95 e maximo. Em
  T-120, entre 1 e 3 casas: `1.029` celulas, `125` nulas nas duas, `904` com valor, **`0`
  identicas**, mediana `0,002147`. Sem isto, um resultado nulo e ambiguo entre *a resolucao nao
  importa* e *a resolucao mal mudou os dados*;
- **`N1` — modelo nulo por permutacao de rotulo, em CADA degrau** (papel, secao 4; `n1Q` ja
  esta escrito). `theta` = fracao dos `SEEDS = 200` em que o argmax de `Q` sob o nulo cai num
  `W` que `C1` reprova, com `C1` vindo do `n` REAL e NAO permutado. Reporte `theta` medio,
  `sigma`, min e max por degrau, e diga se o proprio nulo se move com a resolucao — se mover,
  **isso e resultado sobre o INSTRUMENTO, nao sobre a fila**;
- **RECUO OBRIGATORIO sobre o `delta` de `N1`** (`RC-T-116` achado 2, no bundle): o `delta`
  entre real e `theta` **nao** discrimina entre *`C1` interage com a selecao* e *a regua quebra
  onde `C1` corta*, porque `N1` destroi a associacao entre `W` e `s` que e justamente o
  artefato de `horas()`. Quem separa as duas leituras nesta tarefa e a **variavel manipulada**
  — o degrau —, nao o nulo. Escreva isso;
- **EPISODIOS, nao janelas** (`RC-T-107` achado 1, no bundle): `S1`..`S22` sao janelas
  deslizantes de `G3` com 4 de 5 instantes comuns as vizinhas. Contar 13 janelas como 13
  achados e proibido. `episodios()` ja esta escrito. **Declare a convencao**: `OP-503` mede que
  `RES-T-118` e `RES-T-120` contam a MESMA intersecao de 12 janelas como `2` e como `3`
  episodios, por duas convencoes nao declaradas. Diga qual voce usa e por que; **nao corrija
  nenhuma das duas** — nao e desta tarefa;
- **`C1` invariante por degrau:** reporte se `admissiveis` muda em alguma das 25 grades entre o
  degrau 1 e cada degrau. `RC-T-120` item 6 mediu que nao muda entre 1 e 3 casas nas 25. Se
  mudar em 2, 4 ou 6, tudo que se mover naquele degrau deixa de ser atribuivel so ao argmax, e
  isso vem antes do veredito;
- **bordas:** `Q` infinito (`p25 = 0`) e `Q` nulo (`m = 0`), por degrau. Em T-120 a borda
  `Infinity` ficou **sem uso nas duas resolucoes** (`0` pares), e `RES-T-120` secao 5.5 registra
  que por isso a medicao **nao decide** a proposta 3 de `PROP-T-118` (`OP-504`, aberta). A
  aritmetica de `Math.round` diz que o intervalo que colapsa em zero encolhe por `10` a cada
  casa, logo `p25 = 0` fica MENOS provavel, nao mais — mas isso e leitura, nao medicao. **Se a
  borda ocorrer em algum degrau novo, isso decide `OP-504` e e achado; se nao ocorrer nos cinco,
  diga que continua sem uso e que a questao segue aberta.** Nao a declare resolvida por
  ausencia;
- **conferencia dedutiva:** `S19` e `S20` sao saturadas sob `C1` (`RES-T-116` secao 3) e
  **nao podem** aparecer em `POS_Q` em degrau nenhum. Se aparecerem, e bug, e o programa deve
  dize-lo.

### 9. O QUE ESTA ENTREGA NAO PODE FAZER

- **nao promover claim.** A barra e `AGENTS.md` secao 2.5 e quem a atravessa e o
  `revisor-integrador`. `passou` significa apenas que a execucao satisfez o criterio
  pre-registrado;
- **nao escrever em `legacy/`** (a raiz legada, chamada `obsidian/` ate 2026-08-18). O legado
  carrega 461 hashes registrados e 374 entidades certificadas contra eles;
- **nao corrigir `RES-T-120`, `RES-T-118`, `RES-T-116`, `RES-T-114`, `RES-T-107`, `RES-T-106`
  nem `RES-T-072`**, nem editar parecer ou oportunidade existente. O caminho e proposta;
- **nao confirmar as proprias propostas** (papel, secao 10);
- **nao alargar o bundle depois de congelado.** Faltou contexto na etapa 1? Devolva com
  ponto-alvo: onde esta, onde precisa chegar, o que ja tentou, que tipo de ajuda falta.

### 10. PARECERES ABERTOS CONTRA FONTES DESTE BUNDLE — leia antes de tratar qualquer numero como firme

Nenhum destes bloqueia esta tarefa; todos limitam o que os numeros dela sustentam, e **nenhum
foi omitido**:

- **`RC-T-120`** (`maior`, ABERTA) contra `RES-T-120`, que e a mae e a fonte dos tres numeros de
  referencia. Achado 1: as 26 celulas do piso **nao sao dois eventos** — sao medias sobre `n =
  4` (`0,083 h`, 14 celulas) e `n = 3` (`0,095 h`, 12 celulas), correspondencia exata e sem
  excecao; a secao 5.2 de `RES-T-120` esta certa na DIRECAO (as 26 abaixo de `0,1`, as razoes
  sobem) e errada no MECANISMO. Achado 2: a distribuicao de margens, que e a secao 7 acima.
  Achado 3: os tres graus de liberdade do criterio de T-120 eram dois, porque a intersecao e
  funcao dos outros dois — **e isso vale igual para o seu criterio**, cujas tres condicoes sao
  movidas pelas mesmas trocas de argmax. **`RC-T-120` foi escrito por `agente-1`, que e tambem
  quem montou este bundle**, e declaro isso aqui em vez de deixar implicito: o parecer contra a
  entrega-mae e a selecao das fontes desta tarefa tem o mesmo autor. Isso **nao** viola a
  separacao, que e por TAREFA — julguei `T-120`, montei `T-122`, e o codigo do despertar serviu
  esta ordem depois de conferir isso —, mas e informacao que a pergunta 10 do `revisor-critico`
  merece ter na mao ao ler as exclusoes: quem escolheu o que ficou de fora ja tinha uma leitura
  formada sobre a entrega de onde vem a metade das fontes. Os numeros que herdo de `RC-T-120`
  (as margens de P1, os 175 `s` conferidos, o `diff` vazio) sao **reproduziveis pelo executor**
  a partir do que esta no bundle, e e assim que devem ser tratados: como medicao a refazer, nao
  como autoridade minha;
- **`RC-T-116`** (`maior`, ABERTA): achado 1 mede a curva do piso de `C1` — 9 grades no piso 9,
  14 no 10, 15 no 11 — e nomeia as 5 de margem `9` (`G3`, `S11`, `S15`, `S17`, `S22`), o que
  torna o proprio `14` instavel; achado 2 e o recuo obrigatorio sobre o `delta`; achado 3 mede o
  `<=` sob o rotulo *"estritamente a esquerda"* (o instrumento ja separa as duas contagens — nao
  herde o defeito); achado 4 mede que o gargalo troca dentro de 5 das 14;
- **`RC-T-114`** (`maior`, ABERTA): achado 1 corrige a caracterizacao do regime — parada de
  `64,04 h`, `3,03x` a segunda, backlog drenando e nao fila inundando —, e e a caracterizacao
  que voce tem de usar; achado 2 obriga a publicar a probabilidade do criterio de sucesso sob o
  nulo quando ele tem a forma *"existe pelo menos uma grade"*; achado 3 mede a rival do
  arredondamento caindo 1000 de 1000 sobre `Q`;
- **`RC-T-107`** (`maior`, ABERTA): achado 1 e a regra dos EPISODIOS, secao 8 acima;
- **`RC-T-106`** (**BLOQUEANTE**, ABERTA) contra a fonte normativa de `C1`, `C2`, `C3` e do
  desempate. Achado 5 mede que em T-106 `C1` era inalcancavel por construcao; achado 3 obriga a
  marca da guarda em `W = 0,5d` em toda tabela; a decisao sobre a proposta 2 registra tres
  janelas com amplitude identica ao decimo, que e a razao de `Q` ter sido criada — e e o mesmo
  mecanismo que `RES-T-120` secao 4.1 mede tirando `G3` de `POS_A`;
- **`RC-T-072`** (**BLOQUEANTE**, ABERTA) contra `RES-T-072`, de onde vem o piso `10` que esta
  tarefa aplica sem varrer. Entra porque omitir bloqueante aberto contra fonte usada e a omissao
  que `OP-367` mediu.

Os dois BLOQUEANTES sao contra fontes NORMATIVAS herdadas, nao contra esta tarefa: eles nao
impedem a execucao, e sim proibem que qualquer numero daqui seja lido como confirmacao de
`C1`/`C3` ou do piso `10`. Diga isso na entrega, antes dos numeros.

### 11. O QUE JA FOI FEITO E NAO SE REFAZ

- **perturbar `s` por ruido na escala do arredondamento** ja foi feito por `T-115` (`0,05 h`,
  meio passo de `horas()` a 1 casa) e estendido por `T-117`, sob `C2` e so em `S19`/`S20`.
  Aquilo e **ruido aleatorio**; isto e **desquantizacao deterministica** — especies diferentes.
  `RES-T-115`, `RC-T-115` e `T-117` estao FORA do bundle (ver Exclusoes): voce pode citar a
  EXISTENCIA e o DESENHO dos dois testes, e **nao deve citar numero nenhum deles**;
- **varrer o piso de `C1`** era `T-119`, `bloqueada`. Variavel ortogonal a esta. Nao a toque, e
  nao cite numero de `RES-T-119`, que esta fora do bundle;
- **filtrar-e-maximizar contra maximizar-no-restrito** sao a mesma operacao para regra binaria
  (`RC-T-113` achado 1). Nao remeca isso;
- **a forma do admissivel sob `C1`** (contiguo e sufixo, 25 de 25) ja esta medida em
  `RES-T-116` secao 4 e entra como ENTRADA fixa. O instrumento a recomputa e imprime; use como
  conferencia, nao como achado.

### 12. PORTAO DE PRECEDENCIA — o que esta montagem procurou e o que achou

Busquei por **constante e termo tecnico exato**, nao por tema, como o papel secao 0.2 manda, no
ledger de retratacoes e no registro de claims legados, ambos no bundle:

- em `fontes-legadas/brain/.research/RETRACTIONS.md` (13 retratacoes, `R-01` a `R-13`), para os
  termos `resolu`, `horas`, `arredond`, `Math.round`, `POS_A`, `POS_Q`, `quantiz`, `argmax`,
  `C1`, `janela`: **zero ocorrencias de cada um**;
- em `fontes-legadas/brain/REGISTRY.md`, para `resolu`, `horas`, `arredond`, `POS_A`, `vazao`,
  `gargalo`, `janela deslizante`: **zero de cada**; `discretiz` deu **1**, e e `R-05`
  (*"Coord. Multiplicativas I.M. 67x — 99,8% artefato de discretizacao"*), sobre coordenadas
  multiplicativas no corpus de primos. **E eco METODOLOGICO, nao precedente de claim**: o
  objeto la e outro, e a leitura util e so a de que artefato de discretizacao ja derrubou um
  claim nesta casa;
- **o corpus legado e disjunto desta linhagem.** As retratacoes e os claims legados sao de
  teoria dos numeros; `T-072`..`T-122` medem o instrumento da propria fila. O precedente desta
  tarefa e todo interno a `research/`, e esta nomeado nas secoes 10 e 11.

**Este resultado negativo e artefato da lista de termos, e eu o declaro como tal.** `OP-074` e
`OP-093` (ambas abertas, `papel_alvo: agente-cientifico`) medem exatamente este defeito: uma
varredura de retratacoes por lista de grafias que nao cobre todas as formas do simbolo produz um
negativo que e da lista, nao do corpus. A lista acima esta escrita por extenso para que quem
revisar possa amplia-la. **Ausencia de precedente nao prova originalidade** — e aqui ela nem e
invocada: esta tarefa nao afirma novidade, e uma **extensao declarada** de `T-120`.

### 13. CLASSIFICACAO E FECHAMENTO

Declare `passou | falhou | inconclusivo | erro` e o rigor `R0`..`R4`. `erro` e execucao invalida
e **nao** conta como evidencia contra a hipotese. Preserve limitacoes e o que ficou fora.
Responda no fim: **a estrutura abstrata deste resultado se aplica a outra frente? `sim` ou
`nao`** — e se `sim`, registre a estrutura, as frentes candidatas, o custo real de testar e o
risco de falsa analogia.

Feche com `npm run research:preflight`. Se falhar por algo que voce escreveu, conserte; se
falhar por outra coisa, registre oportunidade e diga na saida.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| T-114.outbox.cadeia-congelada | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | A UNICA ENTRADA DO REPLAY. 1.296 linhas, 57.505 B, 114 tarefas; timestamps em MILISSEGUNDOS, que e o que torna a varredura possivel sem dado novo. Confira o `sha256` antes de medir e aborte se divergir. T-114 esta `concluida`, logo o artefato e imutavel |  |
| T-120.outbox.instrumento | research/tarefas/T-120/outbox/codigo/medir-resolucao-horas.js | 9af0e70f215419feb1a26db501fefe394cf9c83558daace334488dc0ed637108 | O INSTRUMENTO, **ja parametrizado nos dois fatores que esta tarefa varre**: `FATOR_ORDEM` e `FATOR_S`, lidos por `horas` e `horasS`; `passagem(cadeias, fatorS, fatorOrdem)` roda uma resolucao inteira sobre as 25 grades. Contem `vazaoAsOf`, `mediana`, `quantil7`, `calcularQ`, `calcularA`, `ordenarPor`, `medirGrade`, `mulberry32`, `embaralhar`, `n1Q`, `posQNuloDeUmSeed`, `verificarGroundTruth` (82 celulas), `diffGroundTruth`, `episodios`, e as constantes `G1`, `G2`, `G3`, `S`, `GRADES`, `DEFINIDOR`, `GRADE_W`, `PISO_C1 = 10`, `SEEDS = 200`, `POS_A_PUBLICADO`, `PUB_POS_Q`, `PUB_INTER`, `SATURADAS_PUBLICADO`. Escreve so em `stdout`. NAO roda de dentro de `bundle/arquivos/`: `BUNDLE` resolve de `__dirname/../../bundle` — copie para `outbox/codigo/` de T-122. `PRE_REGISTRO_SHA` e de T-120 e tem de ser trocado. MUTAVEL | em_revisao |
| RES-T-120 | research/tarefas/T-120/outbox/resultado.md | 2fef31ec1f5ab83734f908f289ad6b0a36fb88e551681f28066a391832c06e37 | A ENTREGA-MAE e a fonte dos tres numeros de referencia. **Secao 3 publica `POS_A` = 13, `POS_Q` = 13 e intersecao = 11 POR NOME — e o alvo literal do criterio de morte**; 3.1 o criterio por conjuncao e o registro de que os tres cairam na borda inferior; 3.2 os episodios e a divergencia de convencao com `RES-T-118`; 2.3 a conferencia de P1 contra os 14/14/12 de T-118 por nome; 2.4 que `M2` NAO ocorreu entre 1 e 3 casas; 4.1 `G3` saindo de `POS_A` por empate exato desfeito; 4.2 `S5` saindo de `POS_Q` sem piso nenhum; **5.1 o `N0`-fino — 1.029 celulas, 904 com valor, 0 identicas, mediana `0,002147`**; 5.2 a inversao de direcao do piso (correta na direcao, ver `RC-T-120` achado 1 para o mecanismo); 5.5 as bordas sem uso; 5.6 as duas contagens do corte. MUTAVEL | em_revisao |
| T-120.outbox.pre-registro | research/tarefas/T-120/outbox/tabelas/pre-registro.txt | 8a352ba72094ccc917ddd47506d8306bcd4a1dc068fb695208de2292c751d5fd | MODELO DE FORMA do pre-registro, nao de conteudo: mostra como T-120 congelou hipotese, predicoes com placar, criterio de sucesso, criterio de morte, a regra de classificacao das trocas de argmax escrita ANTES de medir, e o limiar de poder de `N1`. O seu pre-registro e outro e o `sha256` dele e que vai no seu codigo. MUTAVEL | em_revisao |
| PROP-T-120 | research/tarefas/T-120/outbox/propostas.md | 361643488d9e58b104197d03a0db9b5bd71576645ab97a7e0bdd28d56d69aa25 | O TEXTO INTEGRAL da proposta 3 que virou T-122, escrita pelo executor de T-120 e confirmada por `agente-1`. Serve a duas conferencias: (a) que `objetivo` e `criterio_de_morte` de `tarefa.md` sao identicos por igualdade de string ao bloco da proposta, e que **o TITULO nao e** — esta truncado em 120 caracteres por `propor.js`, ja roteado como `Z-018`; (b) que a proposta ja continha a frase *"6 casas resolve ate 3,6 ms e e o limite do dado"*, cuja segunda metade as Instrucoes secao 3.2 medem ser falsa. MUTAVEL | em_revisao |
| RC-T-120 | research/revisoes/RC-T-120-o-veredito-de-t-120-reproduz-byte-a-byte-e-a-exclusao-mais-c.md | c42e8168aa8ed7298c82af0e82d090e5f5cf435203ce42d8474e9afd5ad435e5 | O PARECER `maior` e ABERTO contra a entrega-mae, e **o achado 2 dele e o controle obrigatorio das Instrucoes secao 7**: a distribuicao de margens topo-1 vs topo-2, com a tabela congelada de P1 (`1` par abaixo de `0,21%`, `3` abaixo de `2,98%`, `12` abaixo de `20,5%`; `G3` sob `A` `0,000%`, `S2` sob `A` `1,320%`, `S5` sob `Q` `1,341%`) que a sua tabela do degrau 1 tem de reproduzir. Achado 1 corrige o MECANISMO da secao 5.2 da mae (medias sobre `n = 4` e `n = 3`, nao dois eventos) sem tocar a direcao. Achado 3 mede que os tres graus de liberdade do criterio eram dois. Os itens de "O que nao caiu" trazem as conferencias que esta montagem cita como medidas: reproducao byte a byte (item 1), copia verbatim do ancestral (item 2), a exclusao cara conferida em 175 series (item 3), `Around` nao vazando para o veredito (item 5), `C1` invariante nas 25 (item 6). **Escrito por `agente-1`, o mesmo ator que montou este bundle** |  |
| RES-T-116 | research/tarefas/T-116/outbox/resultado.md | 6b24110ac6f29773b5c38e61f662ab35cc9e11e2480203e55a3aa99d953d8037 | A AVO e a fonte de `POS_A`. Secao 1.5 a decisao de arredondamento de `A`; 2.1 o ground truth de 82 celulas; secao 3 a tabela das 25 grades com a coluna `admissiveis` de `C1` e as 5 saturadas; 3.1 nomeia as 14 grades de `POS_A`; secao 4 o `N0` ja medido (contiguo e sufixo, 25 de 25), que entra como ENTRADA fixa; 7.1 a origem da linhagem do piso (11 de 14 argmax de `A` com `min_t s = 0,1`) — leia junto com `RES-T-120` 5.2 e `RC-T-120` achado 1, que corrigem a direcao e o mecanismo; 7.4 o argmax cheio contra o arredondado; 7.5 que `min_t s = 0` nao ocorreu; 7.6 que `S19` e `S20` sao saturadas. T-116 esta `concluida`, artefato imutavel |  |
| RC-T-116 | research/revisoes/RC-T-116-a-fragilidade-do-piso-10-foi-instrumentada-so-no-sentido-que.md | c643e0ed638caf7aaa722bc3db5605958f26efe12cfe32b8d6c8ad73d5b163a9 | parecer `maior` ABERTO contra a avo. Achado 1 mede a curva do piso de `C1` (9 grades no piso 9, 14 no 10, 15 no 11) e nomeia as 5 de margem `9` — `G3`, `S11`, `S15`, `S17`, `S22` —, o que torna o proprio `14` instavel; **achado 2 e vinculante contra a leitura de qualquer `delta` de `N1`** (Instrucoes secao 8); achado 3 mede o `<=` sob o rotulo *"estritamente a esquerda"*; achado 4 mede que o gargalo troca dentro de 5 das 14 |  |
| RES-T-114 | research/tarefas/T-114/outbox/resultado.md | 85e57edee21c448d0ba4608185f8462cacf06d7c31c8425c3e7c875c68f09bfc | A BISAVO e a fonte das 25 grades. Secao 1.3 a ordenacao e o desempate por `W` menor; 1.4 os casos de borda; 2.1 o ground truth de 68 celulas; **2.2 as 25 grades POR EXTENSO e a conferencia contra o conjunto `DEFINIDOR` (colisoes: NENHUMA)** — que e a segunda definicao das grades dentro do bundle, ao lado das constantes em codigo; secao 3 o argmax de `Q` e o segundo nas 25; 3.1 que `S19` e `S20` sao as positivas sob `C2`; 7.3 que `A` explode onde `Q` nao se move; 7.4 que `Q` nunca foi infinito. T-114 esta `concluida`, artefato imutavel |  |
| RC-T-114 | research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md | f73a0769fb879875fe54164c9036630ca19532cfa6a2a9ab25858c67dd798159 | parecer `maior` ABERTO contra a bisavo. Achado 1 corrige a caracterizacao do regime — parada de `64,04 h`, `3,03x` a segunda, backlog drenando e nao fila inundando — e e a caracterizacao que voce tem de usar; achado 2 obriga a publicar a probabilidade do criterio de sucesso sob o nulo quando ele tem a forma *"existe pelo menos uma grade"*; achado 3 mede a rival do arredondamento caindo 1000 de 1000 sobre `Q` |  |
| RES-T-107 | research/tarefas/T-107/outbox/resultado.md | 18d20c673d84d3e65ccf0f4b448152ab630007c00ef13f95b8b03b668c5d6c19 | **A FONTE NORMATIVA de `Q`.** Secao 1.3 define `Q = P75/P25` e o quantil tipo 7 com a formula fechada; secao 3.2 publica `Q(W)` e `m` da grade primaria, que sao celulas do ground truth obrigatorio do degrau 1. A tarefa existiu porque `A` foi medida instavel — que e o mesmo motivo pelo qual esta varredura reporta as duas estatisticas e nao uma. T-107 esta `concluida`, artefato imutavel |  |
| RC-T-107 | research/revisoes/RC-T-107-a-diferenca-de-ordenacao-da-grade-primaria-vem-inteira-do-re.md | ef6d7d246fc7de16a4260b3c50406e68ec2a4976f8f6c8cac401c9a44b32e50b | parecer `maior` ABERTO contra a fonte normativa de `Q`. **Achado 1 e a regra dos EPISODIOS** (Instrucoes secao 8): grades que compartilham instantes nao sao corroboracao independente, e contar `S1`..`S22` como achados distintos e proibido |  |
| RES-T-106 | research/tarefas/T-106/outbox/resultado.md | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | A FONTE NORMATIVA de `C1`, `C2`, `C3`, do desempate por `W` menor e da guarda de 3 instantes (secao 1.4); 1.3.1 a 1.3.3 a grade de `W` e as duas grades definidoras; **1.6 a leitura top-1 movel, que E a definicao de `s`** e portanto do que a resolucao quantiza; secao 3 publica a mediana de `n` por `W` e o veredito de `C1` na grade primaria — o ground truth de `C1`; secao 4 a cobertura mediana e `A(W)`; 7.2 registra a instabilidade de `A` contra o proprio autor. MUTAVEL | bloqueada |
| RC-T-106 | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | ba799723c655f8656dc1ed2dab68b97647c8f595c676adf03d3e2cce172cdde4 | parecer **BLOQUEANTE** e ABERTO contra a fonte normativa de `C1`. Achado 5 mede que em T-106 `C1` era inalcancavel por construcao; achado 3 obriga a marca da guarda em `W = 0,5d` em toda tabela; a decisao sobre a proposta 2 registra tres janelas com amplitude identica ao decimo, que e a razao de `Q` ter sido criada — **e e o mesmo mecanismo que `RES-T-120` secao 4.1 mede tirando `G3` de `POS_A`, agora com a resolucao desfazendo o empate** |  |
| RES-T-072 | research/tarefas/T-072/outbox/resultado.md | 3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f | a entrega de onde vem o piso `10` que `RES-T-106` secao 1.4 adota para `C1` e que esta tarefa aplica FIXO; secao 5 e a unica fonte de `n` e de `passagens` nos oito pontos; 9.1 data a troca de gargalo em `2026-08-22T16:00Z`, que atravessa `G2` e `G3` e alcanca `RC-T-116` achado 4 — relevante porque as Instrucoes secao 6 mandam conferir `M2` em cada degrau. Entra tambem porque `RC-T-072` esta no bundle e parecer sem o alvo fica nao-avaliavel por construcao (`OP-133`). MUTAVEL | bloqueada |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | bfb7da09fbbb1de04a2635dcb480d6f082b739030121d075dac5cb96edcd7ddf | parecer **BLOQUEANTE** e ABERTO contra `RES-T-072`, a entrega de onde vem o piso `10` que esta tarefa aplica sem varrer. Entra porque omitir bloqueante aberto contra fonte usada seria a omissao que `OP-367` mediu |  |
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
| research/tarefas/T-118/outbox/resultado.md e research/revisoes/RC-T-118-o-veredito-12-de-14-reproduz-byte-a-byte-e-sobrevive-a-guard.md | 69.047 B somados, e **esta e a exclusao que mais me custa argumentar**: `RES-T-118` e a avo direta e a fonte primeira dos tres numeros de 1 casa (`14`, `14`, `12`) que o degrau 1 tem de reproduzir. Sai por orcamento, e sai porque o que esta tarefa PRECISA dela ja esta no bundle em forma mais forte que a prosa: os tres conjuntos estao POR NOME como constantes literais no instrumento congelado (`POS_A_PUBLICADO`, `PUB_POS_Q`, `PUB_INTER`), o programa recomputa e confere contra elas e IMPRIME o resultado, `RES-T-120` secao 2.3 publica essa conferencia por nome, e `RC-T-120` item 1 MEDIU que reexecutar o instrumento reproduz a saida byte a byte. Os dois saem JUNTOS para que nao fique parecer sem alvo (`OP-133`). **O que se perde, e e real:** o executor nao pode ler os achados de `RC-T-118` na fonte, nem conferir contra a prosa de `RES-T-118` a margem de `1,4%` de `S5` e a de `3,3%` de `S8` que as secoes 3.3 e 3.4 dela publicam — e `S5` e justamente a grade que troca entre 1 e 3 casas. Mitigacao declarada: `RC-T-120` achado 2 publica a margem de `S5` sob `Q` medida por caminho proprio (`1,341%`), e e esse o numero que a secao 7 destas Instrucoes manda reproduzir. **Nao cite numero de `RES-T-118` nem de `RC-T-118`**: pode citar a EXISTENCIA dos conjuntos de 1 casa, que estao em codigo. Se precisar de um numero deles para concluir, a montagem esta errada e o caminho e devolver com ponto-alvo (papel, secao 9) |
| research/tarefas/T-118/outbox/codigo/medir-c1-q-selecao.js | 33.040 B. E o ancestral direto do instrumento congelado aqui: o cabecalho de `medir-resolucao-horas.js` declara que ele e copia verbatim byte a byte deste, da linha 1 ate o fim de `verificarGroundTruth`, com exatamente tres excecoes nomeadas. **`RC-T-120` item 2 conferiu essa afirmacao por diff e a confirmou** — *"as UNICAS divergencias de comportamento sao a EDICAO 1 e a EDICAO 2 declaradas, mais o cabecalho. Exatamente as tres excecoes anunciadas, nem uma a mais"*. Manter os dois seria duas copias da mesma funcao no mesmo bundle. **O que se perde:** o executor nao pode refazer esse diff por conta propria e herda a conferencia de `RC-T-120`, que esta no bundle e e verificavel na prosa. **Nao muda nenhuma conclusao:** nenhum numero desta tarefa vem do ancestral |
| research/tarefas/T-120/outbox/tabelas/medicao.txt | 56.406 B, a saida bruta de T-120: 728 linhas com as 25 grades, `s` por instante por `W`, `A`, `Q`, `p25`, `medianaN` e `C1`, **nas duas resolucoes lado a lado**. **ESTA E A EXCLUSAO MAIS CARA DESTE BUNDLE E EU A DECLARO POR INTEIRO, INCLUSIVE QUE ELA ESTAVA DENTRO E SAIU.** Eu a tinha incluido deliberadamente, porque `RC-T-120` mediu que a montagem de T-120 excluira a tabela equivalente da mae e que o revisor teve de ir busca-la; ela saiu **por orcamento, e nao por juizo meu** — a exclusao foi FORCADA e a medicao esta aqui: com ela na tabela `## Arquivos`, `montar-contexto.js build` recusa com `[CONTEXT_TOO_LARGE] Contexto exige 1005085 bytes, acima de 1000000; nenhum conteudo foi truncado` — `5.085 B` acima do teto. Sem ela o bundle fecha em `948.487 B`, `94,8%` do teto. Nao houve escolha entre inclui-la e economizar: incluindo-a **nao existe bundle**, e o papel secao 0.5 proibe truncar em silencio para caber. **O que ela sustentaria e o que se perde:** uma conferencia congelada VALOR A VALOR dos degraus 1 e 3, em vez da conferencia por NOME mais o ground truth de 82 celulas. **Por que julgo que nao muda nenhuma conclusao, e as tres razoes sao medicoes e nao argumentos:** (a) `RC-T-120` item 1 mediu que reexecutar o instrumento reproduz exatamente estas 728 linhas, `diff` vazio — a tabela e GERADA pelo mesmo programa que o executor vai rodar; (b) `RC-T-120` item 3 trouxe de volta a tabela que T-120 excluira e conferiu 175 series `s`, **175 identicas, 0 divergentes** — a economia equivalente ja foi medida como inocua uma vez nesta linhagem; (c) o criterio de morte e por NOME de grade, e os nomes estao em `RES-T-120` secao 3 (no bundle) e como constantes literais no instrumento congelado, que o programa confere e IMPRIME. A conferencia de margens do degrau 1 tambem nao depende dela: vem de `RC-T-120` achado 2. **Se o `revisor-critico` julgar que a conferencia por nome mais 82 celulas e insuficiente para os degraus 1 e 3, a montagem esta errada e a falha e minha** — e o caminho do executor e devolver com ponto-alvo (papel, secao 9), nao alargar o bundle |
| research/tarefas/T-114/outbox/tabelas/medicao.txt, research/tarefas/T-116/outbox/tabelas/medicao.txt e research/tarefas/T-116/outbox/codigo/medir-c1-selecao.js | 114.802 B somados. Saidas brutas e instrumento das duas ancestrais, todas a 1 casa. Saem pela mesma razao que a linha acima, e com menos custo: sao anteriores a T-120 e o que elas publicam ja foi recomputado e conferido duas geracoes depois. `medir-c1-selecao.js` e o avo do instrumento congelado e a proveniencia esta declarada em cadeia dentro do proprio codigo que ESTA no bundle. **Nao muda nenhuma conclusao:** e a mesma funcao, geracoes atras, e o dado esta republicado |
| research/tarefas/T-115/, research/tarefas/T-117/ e research/revisoes/RC-T-115-o-resultado-governante-de-0-05-h-e-deterministico-por-aritme.md | instrumento, saidas e pareceres da perturbacao de `s` por RUIDO na escala do arredondamento (`0,05 h`, meio passo de `horas()` a 1 casa), sob `C2` e so em `S19`/`S20`. O que eles obrigam esta escrito por extenso nas Instrucoes secao 11: que perturbar `s` na escala do arredondamento JA FOI FEITO; que aquilo e ruido aleatorio e isto e desquantizacao deterministica, especies diferentes; e que `RC-T-115` (`maior`, ABERTA) julga o resultado governante de `0,05 h` deterministico por aritmetica, o que limita quanto da robustez de `Q` pode ser invocada. **E o mesmo tratamento que T-120 deu a estas mesmas fontes. O que se perde e real** — o executor nao pode conferir contra a prosa da origem nenhum numero de T-115 ou T-117, e por isso **nao deve citar numero nenhum deles**: pode citar a EXISTENCIA e o DESENHO dos testes, e nada alem |
| research/tarefas/T-119/ (bundle, tarefa e outbox) e research/revisoes/RC-T-119*.md | `T-119` varre o piso de `C1` de 5 a 30 com a resolucao FIXA — a variavel ortogonal a desta —, e esta `bloqueada`. `OP-506` mede que o criterio de morte dela nao podia disparar no instante da criacao, e essa medicao entra nestas Instrucoes secao 4 por ID e pelo que este manifesto declara dela, nao pelo arquivo, porque e o precedente do defeito que encontrei no criterio de T-122. **Nao cite numero de `RES-T-119`.** Resultado de tarefa bloqueada nao e fonte, e o piso fica fixo aqui |
| research/tarefas/*/eventos/ (cadeia viva) | congelada em `cadeia_congelada.csv` (`af09e376...`), que e a UNICA entrada autorizada do replay. Ler a cadeia viva daria um corpus diferente do que T-114, T-116, T-118 e T-120 mediram e destruiria a comparabilidade celula a celula — que aqui e o objeto inteiro, porque a tarefa compara CINCO resolucoes sobre a MESMA cadeia. A cadeia viva cresceu desde 2026-08-26 e inclui a propria T-122 |
| research/ferramentas/retrospectiva.js | 51.523 B. E o codigo VIVO onde `horas()` e `media_recente_horas` nascem. Aqui a semantica de `s` esta congelada em `vazaoAsOf` dentro do instrumento e definida em `RES-T-106` secao 1.6, ambos no bundle, e a constante que a tarefa varre esta parametrizada nos dois fatores do instrumento congelado. `OP-394` mede que o congelamento nao fecha os cinco `require` relativos dele, e ele grava projecao no fim de `main()`, entao nunca poderia ser executado. **Nao muda nenhuma conclusao:** nenhum numero desta tarefa vem dele, e **trocar a resolucao NELE seria implementacao, de outra tarefa e de outro papel** (Instrucoes secao 2) |
| research/tarefas/T-113/, research/tarefas/T-106/outbox/codigo/replay.js, research/tarefas/T-107/outbox/codigo/estatistica.js, research/tarefas/T-114/outbox/codigo/medir-c2-selecao.js e research/tarefas/T-047/outbox/resultado.md | ancestrais de codigo e de definicao cuja funcao ja esta congelada dentro do instrumento (`vazaoAsOf`, `quantil7`, `calcularQ`) com a proveniencia declarada em cadeia no proprio cabecalho, mais a fonte por extenso dos oito pontos do conjunto `DEFINIDOR`, que esta em codigo na constante `DEFINIDOR` e cuja conferencia contra as 25 grades e feita e IMPRESSA pelo proprio programa. O que `RC-T-113` achado 1 obriga (filtrar-e-maximizar e maximizar-no-restrito sao a mesma operacao para regra binaria) esta nas Instrucoes secao 11. **Nao muda nenhuma conclusao:** nenhum numero desta tarefa vem de qualquer um deles |
| research/oportunidades/OP-*.md | as oportunidades citadas nestas Instrucoes (`OP-074`, `OP-093`, `OP-133`, `OP-367`, `OP-394`, `OP-503`, `OP-504`, `OP-505`, `OP-506`, `Z-018`) entram por ID e pelo que este manifesto declara delas, nao pelo arquivo. O que cada uma obriga esta escrito acima em prosa, e o conteudo integral de `OP-505` — a unica que vira controle obrigatorio — esta em `RC-T-120` achado 2, que ESTA no bundle. Registro um defeito medido nesta montagem e que nao e desta tarefa: o corpo de `OP-505` esta com o placeholder do template e todo o conteudo dela vive no titulo; **proponha isso como oportunidade**, nao conserte |
| research/tarefas/T-122/eventos/ e research/tarefas/T-122/lease/ | historico operacional da propria tarefa. Nao e insumo cientifico, e le-lo durante a etapa 1 nao muda nenhuma medicao |
| research/tarefas/T-116/bundle/, research/tarefas/T-114/bundle/, research/tarefas/T-118/bundle/ e research/tarefas/T-120/bundle/ | os bundles das ancestrais contem copias dos mesmos artefatos ja congelados aqui. Incluir os dois lados duplicaria centenas de kB e criaria duas copias da mesma fonte no mesmo bundle |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
