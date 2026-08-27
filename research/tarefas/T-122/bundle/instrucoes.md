---
id: bundle:319ff69b-7aff-47a6-a94f-7b840e2b90bd:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:319ff69b-7aff-47a6-a94f-7b840e2b90bd
---

# Instrucoes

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

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
