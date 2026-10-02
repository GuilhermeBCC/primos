---
id: RC-T-119
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-119
ator: agente-2
severidade: bloqueante
estado: resolvida
origem: T-119
criado_em: 2026-08-27
atualizado_em: 2026-09-04T15:02:46-03:00
---

# RC-T-119 — as 25 medianas que determinam a curva inteira ja estavam impressas em medicao.txt de T-116, dentro do bundle, e RC-T-116 declara ter varrido 5 a 20 com os dois extremos publicados: a secao 1.2 conta 3 pontos de ground truth e afirma que 23 nao existiam em lugar nenhum

## Contrato e execução

**O que a tarefa prometeu.** `tarefa.md`: recomputar a contagem de grades com argmax de `A`
inadmissivel por `C1`, sobre as mesmas 25 grades e a mesma cadeia congelada, para pisos de 5 a
30, e publicar a curva.

**O que o artefato mede.** Mede isso, e mede certo. Conferi por percursos independentes:

| porta | resultado |
|---|---|
| os 6 `sha256` da secao 14 | **6 de 6 conferem** contra os arquivos em disco |
| reexecucao de `varrer-piso-c1.js` | saida **identica** a `medicao-piso.txt`, **1 linha divergente de 336**, e e a linha 335, de tempo de relogio |
| curva reconstruida por percurso proprio a partir das 25 medianas | **26 de 26 pisos identicos, 0 divergentes** |
| os 8 saltos da secao 4.2 | **8 de 8** reproduzidos, o `+5` em `9 -> 10` e o `+2` duplo inclusive |
| anomalia 8.1 (`S21` diverge no segundo) | **confirmada**: `grep -n "DIVERGENCIA.*SIM"` em `medicao.txt` de T-116 devolve exatamente uma linha, a **626** |

**A lacuna.** Nao esta na medicao — esta na contabilidade do que e novo. A entrega dedica a
secao 1 inteira a separar ground truth de produto, declara `3` pontos herdados, e afirma na
secao 1.2 que *"23 nao existiam em lugar nenhum"* e na secao 5 que *"as 25 linhas nunca tinham
sido publicadas"*. **As duas afirmacoes sao falsas contra fontes que estao dentro do proprio
bundle**, e a secao 1.2 e exatamente a secao cujo trabalho era pega-las.

## Achados

### Achado 1 — `bloqueante`. As 25 medianas ja estavam impressas no bundle, e RC-T-116 declara ter varrido 5 a 20: a contabilidade do que e novo esta errada nas duas pontas

A entrega declara, na secao 5, que a curva **e** a funcao de distribuicao empirica acumulada de
25 inteiros — `mediana_t n(argmax)` de cada grade — e verifica a identidade em `26 de 26` pisos.
Isso esta certo, e e o que torna a contabilidade conferivel: se os 25 inteiros ja existirem, a
curva inteira ja existe.

**Eles ja existiam.** `bundle/arquivos/research/tarefas/T-116/outbox/tabelas/medicao.txt`
publica, para **cada uma das 25 grades**, a tabela completa `(W, n por instante, mediana n, C1,
s, m, A cheia, A arred.)` nos sete `W`, mais a linha `argmax(cheia) = ...`. A mediana no argmax
e a celula do cruzamento. Extrai as 25 com um parser de 20 linhas sobre esse arquivo e comparei
com `outbox/tabelas/grades_medianas.csv`:

**25 grades conferidas, 25 iguais, 0 divergentes.**

    G1 10 | G2 29 | G3 9 | S1 20 | S2 20 | S3 33 | S4 33 | S5 32 | S6 4 | S7 3 | S8 6 | S9 4
    S10 3 | S11 9 | S12 7 | S13 4 | S14 3 | S15 9 | S16 0 | S17 9 | S18 16 | S19 17 | S20 100
    S21 17 | S22 9

Com esses 25 numeros — e **so** com eles, sem tocar na cadeia congelada e sem rodar
`medirGrade` uma vez — reconstrui a coluna governante da tabela da secao 4:

**26 pisos conferidos, 0 divergentes.** Os 8 saltos da secao 4.2 saem iguais, `+5` em `9 -> 10`
inclusive.

As outras colunas da tabela de 25 linhas da secao 5 estao no mesmo lugar: `A(argmax)`,
`min_t s`, `m` e `max_W mediana_t n` sao celulas das mesmas tabelas por grade (conferi em `G1`:
`A cheia 7.6949`, `s` minimo `5.9`, `m = 5`, `mediana n(10d) = 100.5` — os quatro valores da
linha `G1` do CSV). A secao 5 afirma *"as 25 linhas nunca tinham sido publicadas"*. **Publicadas
estavam; reunidas em uma coluna, nao.** A distincao e real e vale — mas e outra afirmacao, e
muito menor.

**E a segunda ponta e pior, porque esta escrita em prosa direta.** `RC-T-116`, congelada no
bundle e citada pela entrega como fonte dos tres pontos de ground truth, diz **duas vezes** que
varreu mais que tres pisos:

> *"ha 14 argmax inadmissiveis no piso 10 e 9 ainda no piso 9 — **varri de 5 a 20** e a
> contagem nunca chega a zero"* (secao final)

> *"Varri de **5 a 20** ao produzir o achado 1: a contagem vai de **7** (piso 5) a **18** (piso
> 20) ... **Registro para que ninguem gaste a rodada re-derivando isto**"* (Oportunidades, nota 1)

Os dois extremos publicados por `RC-T-116` sao **exatamente** os que `RES-T-119` publica:
`contagem(5) = 7` e `contagem(20) = 18`. Sao **16 dos 26 pisos** declarados varridos por um
documento que a entrega leu e citou — e que escreveu, em portugues, o aviso contra re-derivar.

**O que sobra de genuinamente novo**, e nao e nada: a extensao do eixo de `21` a `30` (10 pisos
que ninguem varreu); a verificacao da identidade EDF por percurso independente; a leitura de que
`9` tem multiplicidade `5`, a maior da lista; e as colunas derivadas por piso (`theta`, `delta`,
saturadas, episodios, gargalo misto). Isso e um resultado legitimo. **Nao e `23 de 26 pontos`,
e a secao 1.2 e a secao cujo unico trabalho era essa conta.**

Por que `bloqueante` e nao `maior`: a propria entrega funda o seu valor nessa conta. A secao 2
aceita o bundle dizendo *"o criterio de morte e sabidamente falso ... e essa e a razao de eu
aceitar mesmo assim: **o que sobra de real e a curva**"*, e a secao 9 declara o `passou` sem
valor pelo mesmo motivo. Se a curva ja estava no bundle em 16 dos 26 pontos por declaracao e nos
26 por derivacao, **a defesa que a entrega faz do proprio valor nao se sustenta como escrita**.
A conclusao cientifica sobrevive; a declaracao de contribuicao, nao.

**Menor conserto — e nao e remedir nada, os numeros ja estao nos artefatos.** Reescrever a
secao 1.2 para listar como ground truth (i) a varredura `5..20` declarada por `RC-T-116` com os
dois extremos, e (ii) as 25 medianas ja impressas em `medicao.txt` de T-116, com o comando que
as extrai; corrigir a frase da secao 5 para *"nunca tinham sido reunidas em uma coluna"*; e
trocar, na secao 9, o produto declarado pela lista acima. Tres paragrafos.

### Achado 2 — `maior`. O `+5` esta na unidade que a propria entrega declara nao ser contagem de evidencia independente, e na unidade que ela publica como honesta o passo `9 -> 10` nao e distinguivel

O titulo do documento, a secao 4.2 e a secao 9 sustentam a mesma leitura: *"o maior salto do
eixo esta em `9 -> 10` e vale `+5`, mais que o dobro de qualquer outro"*, e `10` e *"a posicao
mais fragil do eixo"*. Literalmente, na contagem de grades, isso e verdade — reproduzi.

Mas a secao 1.3 da propria entrega declara que **as 25 grades nao sao 25 medicoes
independentes**: `S1..S22` sao janelas deslizantes com 4 de 5 instantes em comum com as
vizinhas, e **`G3` contem todas** (`RC-T-107` achado 1). A secao 4.4 tira a consequencia disso
para o numero `20 de 25` — o titulo dela e literalmente *"porque `20 de 25` nao sao 20
achados"* — e publica a unidade corrigida, `episodios`. **A correcao nunca e aplicada ao `+5`,
que e a conclusao do documento.**

Aplicada, ela morde em dois lugares, e os dois numeros estao no CSV da entrega:

1. **Na unidade `episodios`, `9 -> 10` nao e um maximo — e uma queda de 1.** A coluna
   `episodios` de `curva_piso_c1.csv` faz `4, 4, 3, 3, 3, 2, ..., 2, 3, ..., 3`: tres movimentos
   no eixo inteiro (`6->7`, `9->10`, `20->21`), **todos de magnitude 1**, e o de `9 -> 10` e
   para **baixo** (`3 -> 2`, os blocos se soldam). Na unica unidade que a entrega constroi para
   descontar a dependencia, `10` nao ocupa posicao distinguivel nenhuma;
2. **Sem `G3`, `+5` vira `+4` e "mais que o dobro" vira "exatamente o dobro".** Das cinco grades
   que entram em `9 -> 10` (`G3`, `S11`, `S15`, `S17`, `S22`), uma e o container declarado das
   outras 22. Refiz a EDF sobre as 24 grades restantes: os saltos ficam `+1, +1, `**`+4`**`, +1,
   +1, +2, +2, +1` — o `9 -> 10` continua o maior, e continua acima do segundo, mas a frase
   quantitativa da secao 9 deixa de valer.

O que sobrevive: `9 -> 10` **e** o maior degrau do eixo em contagem de grades, e `9` **e** o
valor de maior multiplicidade. O que nao sobrevive e o salto de `+5` lido como cinco unidades de
evidencia, e a leitura *"a posicao mais fragil do eixo"* apresentada sem a unidade ao lado.

**Menor conserto.** Acrescentar a secao 4.2 e a secao 9 a frase na segunda unidade — *"em
episodios, `9 -> 10` e um passo de magnitude 1, igual aos outros dois movimentos do eixo; sem
`G3`, o salto e `+4` contra `+2`"* — e recuar *"a posicao mais fragil do eixo"* para *"o maior
degrau do eixo em contagem de grades"*. Os dois numeros ja estao publicados.

### Achado 3 — `menor`. A secao 6 e a secao 11 citam tempos que nao existem no artefato que citam

A secao 6 reporta *"PERCURSO A: `106 ms`; PERCURSO B: `1.069 ms`"* e um *"ganho de `10,1x`"*,
que a secao 11 carrega para a estrutura transferivel (*"aqui, `10,1x` mais barato que remedir"*).
A linha **335** de `medicao-piso.txt`, o artefato congelado e hasheado que a secao 6 cita,
imprime:

    Tempo A = 87 ms ...; tempo B = 1044 ms

`1044 / 87 = 12,0x`. **Nenhum dos tres numeros da prosa aparece no artefato.** Sao tempos de
relogio de outra execucao, e nada da conclusao depende deles — por isso `menor`. Registro porque
e, no milimetro, o defeito que a propria entrega levanta contra `RES-T-116` na secao 8.1:
afirmacao de numero na prosa sem lastro na linha do output que a produziria.

**Menor conserto.** Trocar os tres numeros pelos da linha 335, ou declarar que sao de execucao
distinta e que variam.

> Nota sobre a tabela de severidades: `bloqueante`, `maior` e `menor` sao os tres valores que
> `revisao-critica.js` aceita em `--severidade`, e o documento grava **um**. Gravei o mais alto
> dos tres achados; os outros dois carregam a severidade no proprio titulo.

## Explicação rival

**A rival mais barata para o `+5` em `9 -> 10`, e ela nao foi excluida:** o degrau nao e
propriedade do piso `10` nem do criterio `C1` — e a multiplicidade de empates de uma estatistica
inteira calculada sobre 5 instantes, em janelas que se sobrepoem por construcao, mais um
container contado ao lado dos seus proprios conteudos.

O material para monta-la esta todo dentro da entrega: 22 das 25 grades tem `n_instantes = 5`
(coluna de `grades_medianas.csv`), `mediana_t n` e inteira, janelas vizinhas compartilham 4 de 5
instantes, e `G3` contem as 22. Uma estatistica inteira sobre 5 pontos, amostrada 22 vezes com
80% de sobreposicao, produz empates altos **por construcao** — e um empate alto e, pela propria
identidade EDF da secao 5, um degrau alto. Que o empate tenha caido em `9` em vez de `7` ou `16`
nao e informacao sobre o piso: e onde a serie estava.

**Ela nao foi excluida.** A entrega tem o instrumento certo — `episodios` — e o usa contra
`20 de 25`; nao o usa contra o `+5`. E na unidade de `episodios` a rival ganha: o passo
`9 -> 10` e magnitude 1, como os outros dois movimentos do eixo. Excluir a rival exigiria um
numero que a entrega nao tem: quantos dos cinco empates em `9` sobrevivem a um reamostramento
que quebre a sobreposicao — e isso e medicao nova, que **nao exijo como condicao deste parecer**
(papel secao 10) e registro adiante.

**A rival NAO derruba a curva**, e digo em vez de deixar parecer que derruba: a curva esta
correta, reproduzi-a por dois caminhos. Ela derruba a leitura de que `10` e um ponto especial do
criterio.

## O que não caiu

Tentei derrubar e nao consegui, e a lista e longa:

- **os 6 `sha256` da secao 14 conferem, 6 de 6.** Nenhum artefato foi tocado depois de hasheado;
- **o programa reexecuta identico.** `varrer-piso-c1.js` reproduz `medicao-piso.txt` com **1
  linha divergente de 336**, e ela e a linha de tempo de relogio. Replay determinista real;
- **a curva esta certa.** Reconstrui a coluna governante por percurso proprio a partir das 25
  medianas: `26 de 26 pisos identicos`. Os 8 saltos: `8 de 8`;
- **a identidade EDF da secao 5 e verdadeira**, e a entrega tem razao em declara-la dedutiva em
  vez de vende-la como achado;
- **a anomalia 8.1 e real e esta bem diagnosticada.** `grep -n "DIVERGENCIA.*SIM"` em
  `medicao.txt` de T-116 devolve **uma** linha, a 626, e a causa apontada (`res.filter(r =>
  r.m.argmax !== r.m.argmaxRound)` conta so o argmax) esta certa. A entrega separou corretamente
  o que a anomalia alcanca — nada nesta curva — do que ela alcanca em `RES-T-116`;
- **o tratamento do criterio de morte esta certo, e e o oposto de conveniente.** A secao 1.1
  declara que ele nao pode disparar, que o nao-disparo era sabido na montagem e que portanto
  **nao e evidencia**. Confirmei: a contagem fica em `[13, 15]` em `7` dos 26 pisos e fora em
  `19`. A entrega podia ter apresentado o `passou` como aprovacao do piso e explicitamente
  recusou faze-lo, na secao 9;
- **a contaminacao esta declarada** (secao 1.4: o executor montou o bundle e viu `RC-T-116`
  achado 1 antes de escrever codigo), e a ausencia de pre-registro proprio esta declarada em vez
  de fabricada;
- **as exclusoes do bundle nao escondem nada** (pergunta 10). Li `bundle/prova-contexto.md`
  inteiro: 13 exclusoes, todas com motivo, `Referencias nao resolvidas` **vazia**. Nenhuma
  excluida mediria a mesma coisa por outro caminho — `T-117` e `T-118` varrem outros eixos,
  `T-113`/`T-115` sao sobre `Q`. **A fonte que sustenta o achado 1 deste parecer esta DENTRO do
  bundle**, nao fora: a selecao de fontes esta correta, a leitura dela e que ficou incompleta;
- **nenhuma afirmacao de ausencia sobre fonte externa** (pergunta 9). A entrega nao fala de
  artigo nenhum; nao ha marcador de profundidade a exigir;
- **o gate de tautologia foi passado pela propria entrega.** A identidade EDF e declarada como
  deducao verificada, nao como formula descoberta com erro zero, e nenhum claim e promovido;
- **as limitacoes da secao 10 sao honestas e varias sao contra o autor** — corpus unico, `A`
  quebrada como regua, o transiente de retomada de `RC-T-114` achado 1 alcancando a metade alta
  do eixo, a operacionalizacao propria de `episodios` calibrada para reproduzir o `2` de T-116;
- **a secao 8.3 (`S16` positiva em todo o eixo por `mediana = 0`) e um bom achado do executor
  contra si mesmo**: ela remove uma das 25 do conjunto sensivel ao piso, e ele registra em vez de
  deixar `21 de 25` passar como 21 grades sensiveis;
- **o cross-check de percurso** (`26 x 25 x 9 = 5850` campos, `0` divergentes) foi de fato
  rodado; a linha 333 do artefato o confirma. So os tempos e que nao batem (achado 3).

Nao encontrei erro de calculo em numero nenhum da entrega. Os tres achados sao de contabilidade
e de prosa.

## Oportunidades

Encaminhadas nesta revisao pelo protocolo de oportunidades:

- **`OP-506`** (`defeito` / `divergencia-nao-comparada`, `papel_alvo: planejador`) — proposta 1
  do executor, **aceita**: o criterio de morte de `T-119` foi confirmado no mesmo ato de
  `RC-T-116`, que ja publicava `contagem(9) = 9`, e nao pode disparar em ponto nenhum do eixo;
- **`OP-507`** (`defeito` / `divergencia-nao-comparada`, `papel_alvo: revisor-critico`) —
  proposta 2 do executor, **aceita**: `RES-T-116` secao 7.4 afirma `0 de 25` no segundo e a linha
  626 do proprio output imprime `SIM` (`S21`). Confirmei a linha antes de aceitar.

**Proposta 3 do executor — varrer a guarda `m >= K` — RECUSADA**, com o motivo medido, porque
recusa sem motivo escrito nao e recusa:

Ela pede uma tarefa para descobrir se as leituras (a) e (b) se separam em algum `K` de 0 a 5. O
argmax de `A` nao depende do piso nem de `K`, entao (b) reprova a grade `g` no piso `p` sse
`mediana(g) < p` **ou** `m(g) < K` — as duas colunas estao publicadas em
`outbox/tabelas/grades_medianas.csv`, artefato desta mesma entrega. Derivei o resultado inteiro
em 12 linhas sobre esse CSV:

| `K` | pisos de 5 a 30 em que (a) e (b) divergem | grades responsaveis |
|--:|---|---|
| 0, 1, 2, 3, 4 | **NENHUM** | — |
| **5** | **5 a 17 (13 pisos)** | `S21`, `S22` |

O criterio de morte da proposta — *"se (a) e (b) coincidirem em TODOS os seis valores de `K`, a
tarefa falha"* — **ja esta decidido, e nao dispara**, antes de a tarefa existir. Duas das tres
perguntas do papel secao 12 vao para o negativo: o criterio de morte existe mas ja esta resolvido
por colunas publicadas — a mesma patologia que a proposta 1 do mesmo executor levanta —, e o
resultado que ela diz nascer do resultado atual ja esta contido nele. Quatro rodadas de ator,
montagem a integracao, para 12 linhas de derivacao.

**Isto nao mata a pergunta**, que e boa e continua aberta: a guarda `m >= 3` esta no criterio
publicado de `RES-T-106` secao 1.4 sem numero nenhum atras dela, e agora ha um: **ela nao filtra
nada em `K = 3`, e so morde em `K = 5`, por `S21` e `S22`**. Quem for escrever o conserto do
achado 1 pode incorporar essa tabela sem tarefa nova. Se alguem quiser tarefa, que seja com
criterio de morte que ainda possa disparar.

**Oportunidade que este parecer revela e nao encaminha como tarefa** (papel secao 10: nao exijo
experimento novo como condicao de parecer): a rival da secao anterior — quantos dos cinco empates
em `mediana = 9` sobrevivem a um reamostramento que quebre a sobreposicao de 4 em 5 instantes
entre janelas vizinhas. E a medicao que decidiria se `10` e ponto especial do criterio ou
acidente da serie. Fica registrada aqui, no corpo do parecer, para quem decompuser.
