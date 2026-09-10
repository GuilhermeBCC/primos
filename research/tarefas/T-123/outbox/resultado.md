---
id: RES-T-123
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
ator: agente-3
tarefa_id: T-123
rigor: R2
estado_execucao: passou
criado_em: 2026-08-29
atualizado_em: 2026-09-10
---

# RES-T-123 — o desempate decidiu 1 veredito em 28, e a grade onde ele decidiu empata em 68% dos sorteios do nulo

## 0. Aceite do bundle (papel, secao 1)

Bundle `bundle:52831421-7d20-4345-9441-0ec62e536b88`, `contexto_sha256`
`dcc680e223eba8dbe581852227a1f28cac190c77e7b7558681db2b962eacecb4`, 42 arquivos, 21 fontes
cientificas mais o perfil normativo. Objetivo unico, criterio de morte pre-registrado em
`tarefa.md`, `outbox` declarada, todos os inputs acessiveis. **Aceito.**

**Declaro a assimetria que o papel secao 0 criou e que me alcanca:** eu, `agente-3`, montei
este bundle e o executei. A etapa 0 me deixou escolher as proprias fontes; o que sustenta a
honestidade dessa escolha nao e um segundo ator, e o registro — o digest congelado antes de
qualquer medicao, o `prova-contexto.md` com as exclusoes, e a pergunta 10 do `revisor-critico`.
As exclusoes mais caras que eu fiz estao no manifesto de montagem e a mais cara delas esta
repetida na secao 8.2 abaixo, com o que se perde.

### 0.1 Os dois pareceres BLOQUEANTES abertos contra as minhas fontes, ditos antes de qualquer numero

- **`RC-T-106`** (bloqueante, ABERTA) contra `RES-T-106`, que e a fonte normativa de `C1`, `C2`
  e **`C3` — a regra que esta tarefa mede**. O achado central dele e literalmente o objeto
  desta entrega: *"tres janelas diferentes com amplitude identica ao decimo nao e medida de
  janela"*;
- **`RC-T-072`** (bloqueante, ABERTA) contra `RES-T-072`, de onde vem o piso `10` que `C1`
  aplica e que aqui fica FIXO.

Declarar nao e resolver, e eu nao resolvo nenhum dos dois.

## 1. Pre-registro — congelado ANTES do primeiro numero

`outbox/tabelas/pre-registro.txt`, `sha256`
`49441a2d0ed995b9522bdd4d2d5e619201588d022fe4f5c0b69b8e1d387afef5`.

### 1.1 O meu pre-registro NAO e cego, e digo o que eu ja tinha visto

Eu montei o bundle, entao li antes de escrever o pre-registro: `RES-T-120` secao 4.1 (o caso
`G3`), `RC-T-120` achado 2 (a contagem de margens), `RES-T-115` secao 2.3 (o empate de `S20`) e
`RES-T-116` secao 1.5 (a predicao de que arredondar cria empates). A secao 0 do pre-registro
declara cada um.

**A consequencia, dita antes de medir: o criterio de morte desta tarefa nao tinha como
disparar.** Ele exige que *nenhum* veredito dependa de um empate, e `RES-T-120` secao 4.1 ja
publicava um caso quando a tarefa foi criada. O `passou` desta entrega vale quase nada e eu o
declaro assim; o valor esta na contagem, no nulo e nas tres predicoes falseadas.

### 1.2 Placar das seis predicoes — tres certas, tres falseadas

| predicao | o que dizia | resultado |
|---|---|:-:|
| P1 | `Q1` cheia de `A` >= 1 e `G3` entre eles | **certa** (era replicacao, nao descoberta) |
| P2 | `Q1` arredondada ESTRITAMENTE maior que a cheia | **FALSEADA** — `1` contra `1` |
| P3 | existe >= 1 grupo empatado MISTO na forma cheia | **certa** |
| P4 | o empate de `G3` sob `A` nao sobrevive a 3 casas | **FALSEADA** — sobrevive, com grupo `{2, 3}` |
| P5 | a varredura reencontra o empate de `S20` sob `Q` | **certa** (conferencia de instrumento) |
| P6 | fracao de empate sob o nulo < 50% em toda grade | **FALSEADA** — `G3` sob `A` da `68,000%` |

As tres certas sao as baratas: duas eram conferencia de instrumento e uma era replicacao. **As
tres falseadas sao o resultado desta tarefa**, e duas delas contradizem prosa publicada.

## 2. Instrumento e ground truth (papel, secao 3)

`outbox/codigo/medir-empates-desempate.js`, `sha256`
`abf68d68392a7e7dfaab87ea48ad3f41245a235334ea5b0af54ee2aa6553384f`, 858 linhas — **este e o
digest da versao QUE MEDIU, e e o que esta secao afirma.** O arquivo no disco hoje e a versao
de 2026-09-08, `sha256` `b949f6409d00ed36e1f2f3ad0aff5d2b794a2b9d3a2572cc819e698ab98cd8b4`,
894 linhas, que difere so pela interface de modulo e **regenera esta mesma saida byte a byte**;
ver a errata da secao 15. Saida integral
em `outbox/tabelas/medicao.txt`, `sha256`
`8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc`, 265 linhas. Ambiente:
`node v26.7.0`, Windows, execucao unica, ~2 s, sem flags. O programa nao escreve arquivo; toda
a saida vai para `stdout`.

**Zero edicoes de comportamento no bloco herdado.** As linhas do `require` ate o fim de
`episodios` sao copia verbatim, em dois trechos, de `medir-resolucao-horas.js` de T-120
(`sha256` `9af0e70f...`, congelado no bundle): linhas 34 a 403 e 413 a 444 daquele arquivo. Nao
precisei de nenhuma edicao porque T-120 ja parametrizou a resolucao em `FATOR_ORDEM` e
`FATOR_S`, e esta tarefa so usa os dois valores que T-120 ja rodou. O que acrescentei — as
funcoes `grupoTopo`, `todosEmpates`, `nuloEmpates` e o `main()` — **so le** a saida que o
instrumento herdado ja produzia.

### 2.1 As quatro conferencias obrigatorias, todas no `stdout` e todas antes do resultado

| conferencia | esperado | obtido | veredito |
|---|---|---|:-:|
| `sha256` da cadeia congelada | `af09e376...` | `af09e376...`, 1.296 linhas, 57.505 B | **CONFERE** |
| ground truth da grade primaria a 1 casa | 82 celulas iguais | **82 conferidas, 82 iguais, 0 divergentes** | **CONFERE** |
| 25 grades contra o `DEFINIDOR` | colisoes: NENHUMA | NENHUMA | **CONFERE** |
| `POS_A` / `POS_Q` / intersecao por NOME | `14` / `14` / `12` | `14` / `14` / `12`, diferenca por nome NENHUMA | **CONFERE** |

`POS_A` medido: `G3, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S22` — identico
por nome a `POS_A_PUBLICADO` de `RES-T-116` secao 3.1. Saturadas sob `C1`: `G1, S18, S19, S20,
S21`, identico a `RES-T-116` secao 3.

### 2.2 As duas conferencias da propria varredura de empates

Estas nao sao resultado. Sao o ground truth do instrumento NOVO, e sem elas nenhuma contagem
de empate deste programa valeria:

- **`S20` sob `Q`, fora do topo.** Ordenacao medida:
  `10d=1,4045 > 7d=1,3227 > 5d=1,3106 > 0,5d=1,1174 > 1d=1,0617 > 2d=1,0617 > 3d=1,0000`. O
  empate sai nas posicoes **5 e 6**, `W = {1, 2}`, `Q = 1.0616740088105727` — **igual ao digito
  publicado** em `RES-T-115` secao 2.3 e `RES-T-114` secao 7.2, e reproduzido por `RC-T-114`
  numa terceira implementacao. **BATE**;
- **`G3` sob `A`, no topo.** `1d = 2d = 3d = 505,0000`, grupo de **tres**, `C3` escolhendo
  `W = 1`, que `C1` reprova — identico a `RES-T-120` secao 4.1. **BATE**.

## 3. O RESULTADO

### 3.1 Q1 — empates exatos no topo: **1 par em 50**, e o arredondamento nao acrescentou nenhum

| forma | governa? | pares com empate no topo | de | quais (tamanho do grupo) |
|---|:-:|--:|--:|---|
| `A` cheia | **sim** | **1** | 25 | `G3` (3) |
| `A` arredondada a 1 casa | nao | **1** | 25 | `G3` (3) |
| `Q` cheia | **sim** | **0** | 25 | nenhuma |
| `Q` arredondada a 2 casas | nao | **0** | 25 | nenhuma |

**Forma CHEIA: 1 de 50 pares. Forma ARREDONDADA: 1 de 50.**

**Isto REPLICA `RC-T-120` achado 2 e o replica no numero exato.** Aquele parecer publica *"margem
abaixo de `0,21%`: 1 de 50 — `G3` sob `A` (`0,000%`, empate exato)"*, e a minha varredura,
computando a mesma quantidade (margem relativa entre 1o e 2o colocado) num programa cujo
`main()` e outro, devolve **1 de 50, `G3` sob `A`, margem exatamente `0,000%`**. Digo com
todas as letras que **a contagem de empates de topo na forma cheia nao e achado meu**: e de
`agente-1`, em `RC-T-120`, e eu a reproduzi.

### 3.2 P2 FALSEADA — arredondar criou 23 grupos empatados novos, e NENHUM deles no topo

`RES-T-116` secao 1.5 registra, contra o proprio autor, que *"arredondar cria empates entre `W`
vizinhos, e empate resolve pelo `W` menor, que e justamente onde `C1` reprova: o arredondamento
empurra o veredito PARA o meu sucesso"*. **A primeira metade da frase esta certa. A segunda nao
se realizou nesta linhagem, e a diferenca e mensuravel.**

| forma | grades com empate em ALGUMA posicao | grupos empatados no total | empates NO TOPO |
|---|--:|--:|--:|
| `A` cheia | 8 de 25 | 8 | **1** |
| `A` arredondada a 1 casa | 18 de 25 | **27** | **1** |
| `Q` cheia | 9 de 25 | 9 | **0** |
| `Q` arredondada a 2 casas | 12 de 25 | **13** | **0** |

Arredondar `A` triplicou os grupos empatados (8 para 27) e arredondar `Q` os aumentou em 44%
(9 para 13) — **19 grupos empatados a mais em `A` e 4 a mais em `Q`, 23 no total, e nenhum deles
na primeira posicao.** Os
empates que o arredondamento fabrica caem nas posicoes 2 a 7, onde nao ha veredito para mover:
`C1` julga o argmax, e so o argmax.

**A leitura correta e mais estreita que a predicao de `RES-T-116` 1.5, e mais tranquilizadora:**
o arredondamento e uma fonte real de empate, mas nesta linhagem ele nao alcancou nenhuma
decisao. Isso **nao** e licenca para arredondar — e uma medicao sobre estas 25 grades e este
piso, e a secao 7 diz o que ela nao autoriza.

**Errata datada (2026-09-02) sobre o titulo da secao 4.4 de `outbox/tabelas/medicao.txt`
(`8ac0738a...`), linha 114.** Aquela secao se chama *"Empates FORA do topo (pre-registro 3.7) —
nao movem veredito"*, e a linha `A cheia` da tabela sob ela lista `G3[1-3]{1,2,3}` entre os 8
grupos — que e exatamente o empate de topo da secao 3.1, o unico que move veredito. O titulo
descreve a intencao da secao, nao o conteudo da coluna: a coluna `detalhe` enumera **todos** os
grupos empatados em qualquer posicao (por isso os totais 8/27/9/13 batem com a tabela acima), e
nao os empates fora do topo. As contagens estao certas; o rotulo e que promete uma exclusao que
a coluna nao faz. **Nao corrijo `medicao.txt`**: o `sha256` dele esta publicado em tres lugares
desta entrega e reescreve-lo apagaria o controle que autentica a saida bruta (papel, secao 9.1).
Quem ler a secao 4.4 deve ler a coluna `detalhe` como "grupos empatados em qualquer posicao", e
subtrair `G3[1-3]{1,2,3}` para obter os empates estritamente fora do topo: 7 em `A` cheia, 26 em
`A` arred(1), 9 em `Q` cheia, 13 em `Q` arred(2).

### 3.3 Q2 — a classificacao do unico grupo empatado no topo

| forma | grade | grupo | tam | valor | `C1` admite | `C1` reprova | classe | `C3` escolhe | veredito sob `C3` | veredito sob a regra rival (`W` maior) | depende de `C3`? |
|---|---|---|--:|--:|---|---|---|--:|:-:|:-:|:-:|
| `A` cheia | `G3` | `{1, 2, 3}` | 3 | `505,0000` | `{2, 3}` | `{1}` | **MISTO** | `1` | **POS** | neg | **SIM** |
| `A` arred(1) | `G3` | `{1, 2, 3}` | 3 | `505,0000` | `{2, 3}` | `{1}` | **MISTO** | `1` | **POS** | neg | **SIM** |

Nas quatro formas: **MISTO 1, HOMOGENEO-REPROVADO 0, HOMOGENEO-ADMITIDO 0** (`A`), e zero de
tudo em `Q`.

A dependencia foi **medida, nao argumentada**: o programa computa o veredito sob `C3` (`W`
menor, POS) e sob a regra rival (`W` maior, negativo) e reporta os dois. Trocar a convencao de
desempate inverte o veredito de `G3` sob `A`.

### 3.4 Q3 — **1 veredito em 28 depende do desempate**, e ele e `G3` sob `A`

| forma | grades positivas | dessas, decididas por `C3` | quais | episodios |
|---|--:|--:|---|--:|
| `A` cheia | 14 | **1** | `G3` | 1 |
| `A` arredondada | 14 | **1** | `G3` | 1 |
| `Q` cheia | 14 | **0** | — | 0 |
| `Q` arredondada | 14 | **0** | — | 0 |

**Q3 governante: 1 de 28 vereditos positivos (14 de `POS_A` + 14 de `POS_Q`) depende de `C3`.**
Um episodio, nao varios: `G3` e a grade-mae das janelas `S`, e `RC-T-107` achado 1 obriga a nao
contar janelas vizinhas como evidencias independentes — aqui a questao nem se coloca, porque o
unico caso e `G3`.

**A resposta a pergunta do titulo da tarefa e: o desempate decidiu UM veredito, e so um.**
`27 de 28` vereditos positivos desta linhagem tem argmax estritamente maior que o segundo e nao
devem nada a `C3`.

## 4. As duas anomalias, reportadas ANTES de interpretar (papel, secao 7)

### 4.1 **O empate de `G3` sob `A` SOBREVIVE a 3 casas, e `RES-T-120` secao 4.1 diz que ele se desfaz**

Pre-registrei P4 — *"o empate de `G3` sob `A` nao sobrevive a resolucao de 3 casas"* — porque
`RES-T-120` secao 4.1 afirma em prosa: *"A 3 casas o empate se desfaz e o argmax vai para
`W = 2`"*. **Medido:**

| resolucao | grupo empatado no topo de `G3` sob `A` | tamanho | valor | `C3` escolhe | `C1` |
|---|---|--:|--:|--:|:-:|
| 1 casa | `{1, 2, 3}` | 3 | `505,0000` | `1` | reprova → **POS** |
| 3 casas | `{2, 3}` | **2** | `608,8795` | `2` | admite → negativo |

**O empate nao se desfez. Ele encolheu de tres janelas para duas, e continua exato.** O que
mudou foi a COMPOSICAO do grupo: `W = 1` saiu, e com ele saiu o unico membro que `C1` reprovava,
convertendo o grupo de MISTO em HOMOGENEO-ADMITIDO. O veredito de `G3` mudou **nao porque a
estatistica passou a distinguir as janelas**, mas porque a janela discordante saiu do empate.

**Isto e verificavel dentro da propria `RES-T-120`, sem nada meu:** a tabela da secao 4.1
publica `A(2d) = 608,8795` e `A(3d) = 608,8795` na linha `P2`. Os dois numeros estao la, iguais,
impressos. A prosa ao lado deles diz que o empate se desfez. **A tabela nega a frase.**

Por que isso importa e nao e implicancia: a leitura publicada e *"resolucao fina resolve o
empate"*, e a medida e *"resolucao fina troca um empate MISTO por um empate ADMITIDO"*. A
primeira sugere que o problema que `RC-T-106` nomeou desaparece com mais casas decimais. A
segunda diz que ele nao desaparece — `C3` continua escolhendo entre `W = 2` e `W = 3` a 3
casas, so que agora a escolha nao muda nenhum veredito. **Registro isto como proposta de
oportunidade em `outbox/propostas.md`, e nao como correcao: eu nao edito entrega alheia.**

Teste que distingue bug de fenomeno, e ele ja esta feito: os dois valores a 3 casas saem do
MESMO programa que reproduz 82 de 82 celulas do ground truth e replica `POS_A`/`POS_Q`/
intersecao por nome, e o valor `608,8795` bate digito a digito com o publicado em
`RES-T-120` 4.1. Se fosse bug meu, o ground truth teria caido.

### 4.2 **`G3` sob `A` empata em 68,0% dos sorteios do modelo nulo. P6 falseada, e esta e a anomalia mais cara da entrega**

`20` blocos de `200` seeds = **`4.000` seeds** por grade; o bloco `b` usa as seeds
`(b-1)*200+1` a `b*200`. Permuta os sete `W` dentro de cada instante — mesmo `mulberry32` e
mesmo `embaralhar` de `n1Q` —, com `C1` vindo do `n` REAL e nao permutado.

| forma | media por grade | sigma entre blocos (mediana) | min bloco | max bloco | grades com fracao > 0 |
|---|--:|--:|--:|--:|--:|
| `A` cheia | `3,466%` | `0,000%` | `0,000%` | `75,000%` | 12 de 25 |
| `A` arred(1) | `3,825%` | `0,432%` | `0,000%` | `75,000%` | 17 de 25 |
| `Q` cheia | `0,663%` | `0,179%` | `0,000%` | `12,500%` | 22 de 25 |
| `Q` arred(2) | `1,006%` | `0,391%` | `0,000%` | `13,000%` | 25 de 25 |

E, por grade, as tres que dominam:

| grade | instantes | `A` cheia: media +- sigma [min, max] | `Q` cheia: media +- sigma [min, max] |
|---|--:|---|---|
| **`G3`** | 26 | **`68,000%` +- `3,643%` [`61,500%`, `75,000%`]** | `0,000%` +- `0,000%` |
| `S16` | 5 | `12,575%` +- `2,111%` [`8,500%`, `15,500%`] | `0,200%` +- `0,332%` |
| `S20` | 5 | `0,000%` +- `0,000%` | `7,925%` +- `1,859%` [`5,000%`, `12,500%`] |
| `S21` | 5 | `0,000%` +- `0,000%` | `4,200%` +- `1,391%` [`1,000%`, `6,500%`] |
| `G1` | 6 | `0,000%` +- `0,000%` | `0,000%` +- `0,000%` |

**O UNICO empate de topo do corpus esta na UNICA grade onde o empate e o resultado tipico do
acaso.** Sob permutacao de rotulo, `G3` sob `A` empata no topo em cerca de dois de cada tres
sorteios. As outras 24 grades ficam abaixo de `13%` e a maioria em `0%`.

**A leitura que isso obriga:** encontrar um empate de topo em `G3` sob `A` **nao e evidencia de
nada sobre a cadeia**. E o comportamento esperado daquela grade sob aquela estatistica. O
achado nao e *"existe um empate"* — e *"a estatistica `A` e degenerada em `G3`, e um veredito
de `POS_A` saiu dessa degeneracao"*.

Com `4.000` seeds o percentil extremo resolvivel e `1 - 1/4000`; nao reporto nada mais fino.

### 4.3 O teste que distingue bug de fenomeno para o `68%` — feito, e POST-HOC declarado

**Este bloco nao estava pre-registrado.** Eu o acrescentei depois de ver o `68%`, porque o papel
secao 7 obriga a dar o teste que separa bug de fenomeno ao reportar anomalia. Ele esta na secao
9 de `medicao.txt`, marcado como post-hoc no proprio codigo e na propria saida, e **nao move
nenhum numero das secoes 0 a 8** — conferi por `diff` byte a byte da saida antes e depois de
acrescenta-lo: as 207 linhas anteriores sao identicas.

`A = max_t s / min_t s` sobre as celulas com `s > 0`. Em `G3`:

| `W` | `n` valido | `min s` | `max s` | celulas em `s = 0,1` | `A` cheia |
|--:|--:|--:|--:|--:|--:|
| `0,5` | 16 | `0,7000` | `50,5000` | 0 | `72,1429` |
| **`1`** | 19 | **`0,1000`** | **`50,5000`** | 1 | **`505,0000`** |
| **`2`** | 23 | **`0,1000`** | **`50,5000`** | 2 | **`505,0000`** |
| **`3`** | 26 | **`0,1000`** | **`50,5000`** | 1 | **`505,0000`** |
| `5` | 26 | `8,7000` | `36,9000` | 0 | `4,2414` |
| `7` | 26 | `9,7000` | `29,8000` | 0 | `3,0722` |
| `10` | 26 | `6,3000` | `25,0000` | 0 | `3,9683` |

**Nao e coincidencia e nao e bug: e aritmetica.** As tres janelas `1d`, `2d` e `3d` tem o
**mesmo minimo** (`0,1000`, que e o piso de resolucao de `horas()`) e o **mesmo maximo**
(`50,5000`). `A` e a razao entre os dois, e razao entre os mesmos dois numeros da o mesmo
numero: `50,5 / 0,1 = 505` exato, tres vezes. O piso nao aproximou os valores — **ele os
igualou**, porque prendeu o minimo de tres janelas na mesma celula.

Isto e literalmente o mecanismo que `RES-T-107` secao 7.3 ja tinha medido nos oito pontos
(*"tem o mesmo minimo (`9,6h`) e o mesmo maximo (`27,4h`) — o empate de `A` era exato por"*
construcao) e que `RC-T-106` nomeou. Aqui ele aparece com os numeros da grade das 25.

E explica o `68%` do nulo: `G3` tem 26 instantes, entre 19 e 26 celulas validas por `W`, e
valores extremos concentrados. Sob permutacao, e mais provavel que duas janelas quaisquer
compartilhem extremos do que que nao compartilhem.

### 4.4 O que eu esperava e NAO aconteceu: `Q` nao empatou no topo nenhuma vez

`Q = P75/P25` nao produziu **nenhum** empate de topo em 25 grades, nas duas formas. `Q` foi
criada em T-107 exatamente para quebrar o empate triplo de `A` (`RES-T-107` secao 5), e nesta
medicao **ela cumpriu o que prometia**: 9 grupos empatados na forma cheia, todos fora do topo.
Registro isso porque e uma confirmacao, e confirmacao vale menos que surpresa — mas omiti-la
faria a entrega parecer so acusatoria contra `A`.

## 5. O criterio de morte — as duas leituras, medidas em separado

`tarefa.md` da duas formulacoes, e as Instrucoes secao 6 do bundle resolveram a ambiguidade
**antes** de eu medir, declarando que a principal governa:

| leitura | exige, para a tarefa FALHAR | medido | veredito |
|---|---|--:|:-:|
| **PRINCIPAL (governa)** | `Q3 = 0` — nenhum veredito positivo depende de `C3` | `Q3 = 1` | **morte NAO dispara** |
| "isto e" (mais forte) | nenhuma grade positiva com empate no topo | 1 grade (`G3` sob `A`) | **morte NAO dispara** |

**As duas leituras concordam nesta rodada**, o que torna a resolucao da ambiguidade barata
neste caso concreto — e eu digo isso em vez de colher credito por te-la resolvido. Ela teria
importado se houvesse um grupo empatado HOMOGENEO-REPROVADO em grade positiva; nao havia
nenhum.

**E, pela secao 1.1: o criterio nao tinha como disparar.** Registro o `passou` como o que ele e
— execucao que satisfez um criterio ja refutado por caso publicado quando a tarefa foi escrita.

## 6. Todo numero cita sua fonte (papel, secao 6)

Todos os valores desta entrega vem de `outbox/codigo/medir-empates-desempate.js`
(`abf68d68...`, o digest da versao que MEDIU; o arquivo em disco e `b949f640...` desde
2026-09-08 e regenera a mesma saida — secao 15), sobre `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`
(`af09e376...`), e estao impressos em `outbox/tabelas/medicao.txt` (`8ac0738a...`). As
quantidades, nomeadas:

- `1 de 50` e **contagem de pares `(grade, estatistica)`**, nao densidade nem fracao;
- `1 de 28` e **contagem de vereditos positivos** (14 de `POS_A` + 14 de `POS_Q`), nao de grades;
- `8 / 27 / 9 / 13` sao **contagens de grupos empatados** em qualquer posicao, nao de grades: uma
  grade pode ter dois grupos (por exemplo `S1` sob `A` arredondada tem `[4-5]` e `[6-7]`);
- `68,000%` e a **fracao de seeds** com empate de topo sob o nulo, media de 20 blocos de 200,
  nao contagem;
- `505,0000` e `608,8795` sao **`A` em precisao cheia**, impressos com 4 casas; a razao
  `50,5 / 0,1 = 505` e recomputavel dos dois valores da tabela 4.3 com os mesmos algarismos;
- `3,466%` e a **media entre grades das medias por grade**, e nao a fracao agregada de sorteios
  — ela pondera cada grade igualmente.

## 7. O que este resultado NAO autoriza a concluir

- **nao autoriza dizer que `C3` e inofensivo.** Mede que `C3` decidiu 1 veredito em 28 NESTAS 25
  grades, com ESTE piso (`10`), ESTA cadeia e ESTA grade de `W`. `RC-T-116` achado 1 mede que o
  `14` de `POS_A` vira `9` com piso `9` e `15` com piso `11`, e `G3` e uma das 5 grades de
  margem `9` — isto e, **a propria grade cujo veredito depende de `C3` e uma das que sairiam de
  `POS_A` com um piso um degrau menor**. As duas fragilidades incidem no mesmo caso;
- **nao autoriza dizer que arredondar e seguro.** Mede que os 23 grupos empatados que o
  arredondamento fabricou cairam fora do topo NESTE corpus. Um corpus com argmax mais apertados
  poderia por qualquer um deles na primeira posicao;
- **nao autoriza tratar o `68%` como propriedade de `A`.** E propriedade de `A` **em `G3`**, que
  e a grade de 26 instantes com o piso ativo em tres janelas. `S16`, com 5 instantes e o piso
  ativo em duas janelas, da `12,6%`; as demais ficam perto de zero;
- **nao resolve `RC-T-106` nem `RC-T-120`.** Quantifica o achado central de `RC-T-106` e
  contradiz uma frase de `RES-T-120` 4.1, mas quem resolve parecer e o `revisor-integrador`, e
  quem julga mérito e o `revisor-critico`;
- **nao promove claim nenhum**, e nao ha claim nesta linhagem para promover.

## 8. Limitacoes e o que ficou fora do escopo

### 8.1 As que sao da medicao

1. **`Q = Infinity` sai da ordenacao.** `ordenarPor` filtra valores nao finitos, entao uma grade
   com `p25 = 0` no argmax nao entra em grupo de empate nenhum. Isso e herdado do instrumento e
   nao e escolha desta tarefa, mas significa que a minha contagem de `Q` e sobre os `W` finitos;
2. **o nulo permuta rotulo, nao gera dado.** Ele responde *"empate e raro dada esta serie?"*, nao
   *"empate e raro dado outro corpus?"*. Um nulo de reamostragem diria outra coisa e nao foi
   feito;
3. **`4.000` seeds por grade, 25 grades, 4 formas.** O sigma entre blocos e de blocos de 200; um
   sigma por seed individual seria outra quantidade e nao esta reportado;
4. **uma so execucao.** O programa e deterministico dado o seed e a cadeia, entao nao ha variacao
   a reportar, mas tambem nao ha replicacao independente — e por isso o rigor e R2 e nao R3.

### 8.2 A exclusao de montagem que mais me custa, repetida aqui

Eu, na etapa 0, **exclui `medicao.txt` de T-120 e as `medicao.txt` das quatro ancestrais** — a
saida bruta com `s` por instante por `W`. A justificativa esta no manifesto: o programa
recomputa esse conteudo e o confere contra 82 celulas e contra os conjuntos por nome.

**O que se perde, dito por inteiro:** eu nao tenho, dentro do bundle, uma tabela congelada e
independente contra a qual conferir valor a valor as 25 grades. A minha P1 e conferida por 82
celulas mais quatro conjuntos por nome mais dois valores nomeados (`S20` e `G3`). Se o
`revisor-critico` julgar que uma contagem de empates exige referencia congelada externa,
**a montagem economizou no lugar errado, e a resposta certa e essa** — nao "deu no mesmo".

Contra-argumento honesto, e ele e forte: a conferencia mais dura desta entrega nao e valor a
valor, e sim que **um `main()` diferente, escrito por outro ator, reencontrou o mesmo `1 de 50`
com a mesma margem `0,000%` na mesma grade** de `RC-T-120` achado 2, e reencontrou
`1.0616740088105727` digito a digito.

### 8.3 O que ficou fora do escopo

- **nao varri o piso de `C1`.** Fica fixo em `10`. `T-119` faz isso;
- **nao medi empate sob `C2`.** `C2` nao entra nesta linhagem desde T-116;
- **nao medi o efeito de trocar `C3` no corpus inteiro** — so nos grupos empatados, que e onde
  `C3` pode agir. Trocar `C3` nao muda nada onde nao ha empate, por definicao;
- **nao toquei em `horas()`, `retrospectiva.js` nem em nenhuma ferramenta viva.**

## 9. Classificacao (papel, secao 8)

- **estado de execucao: `passou`** — a execucao satisfez o criterio pre-registrado. Isto **nao**
  e hipotese provada nem claim confirmado, e nesta tarefa e ainda menos que o normal: a secao
  1.1 declara que o criterio nao tinha como disparar;
- **rigor alcancado: R2** — "sinal substancial, ainda sem validacao completa". Nao R3 porque
  nao houve reproducao por implementacao independente nesta rodada, e porque quem montou o
  bundle e quem executou sao o mesmo ator;
- **os controles do papel secao 4 (shuffle / jitter / binning) nao se aplicam** e digo a razao:
  esta tarefa nao mede dependencia — nao ha informacao mutua, correlacao, R2 estatistico nem
  qui-quadrado. E contagem deterministica sobre corpus congelado. O controle que se aplica e o
  modelo nulo da secao 4.2, e ele foi feito com `4.000` seeds e reportado com media, sigma, min
  e max, como o papel exige de dado sorteado.

## 10. Transferencia — a estrutura abstrata se aplica a outra frente? **SIM**

**A estrutura abstrata:** *quando uma estatistica de razao tem numerador e denominador presos a
uma grade quantizada, o quantum pode igualar exatamente a estatistica em pontos diferentes da
grade, e a partir dai quem decide nao e a estatistica — e a regra de desempate. O sintoma
observavel e barato: a fracao de empates exatos no topo sob permutacao de rotulo.*

**Frentes candidatas, com o custo real:**

1. **qualquer razao `max/min`, `p75/p25` ou `A/B` sobre serie arredondada** neste repositorio.
   Custo: baixo — a varredura e a funcao `grupoTopo` deste programa, ~40 linhas, sobre qualquer
   `porW`. **Risco de falsa analogia: baixo**, porque o mecanismo e aritmetico, nao estatistico;
2. **os `n` inteiros de `C1`.** `medianaN >= 10` compara inteiros, e inteiro empata muito mais
   que ponto flutuante. `RC-T-116` achado 1 ja mede a curva do piso, mas ninguem contou **quantas
   grades tem `medianaN` EXATAMENTE no piso**, onde um voto de diferenca decide. Custo: baixo,
   o dado ja e computado. **Risco: baixo**;
3. **contagens de duracao em `retrospectiva.js`**, fora desta linhagem, onde `horas()` nasce.
   Custo: medio, exige montar bundle novo. **Risco de falsa analogia: MEDIO** — la a razao pode
   nao existir, e sem razao nao ha o mecanismo `max = max` e `min = min`. Nao transportar sem
   verificar que ha uma razao no meio.

Transferencia gera hipotese, nao prova. Nenhuma das tres esta medida aqui, e proponho a segunda
em `outbox/propostas.md`.

## 11. Preflight

`npm run research:preflight` rodado antes de encerrar; resultado registrado na saida da rodada.

## 12. Propostas

Tres, em `outbox/propostas.md`: uma oportunidade sobre a frase de `RES-T-120` secao 4.1 que a
propria tabela dela nega (secao 4.1 acima); uma oportunidade sobre nenhuma tarefa desta linhagem
ter contado empates no `medianaN` INTEIRO que decide `C1`; e uma tarefa sobre contar as celulas
de `medianaN` exatamente no piso de `C1` (secao 10, candidata 2). **Nao julgo o que propus**, e
quem cria de fato e o revisor.

## 13. O que este resultado NAO afirma

- nao afirma que `G3` deveria sair de `POS_A`. Afirma que o veredito dela veio de `C3`;
- nao afirma que `C3` esta errado. `C3` e uma convencao, e convencao tem de existir; afirma que
  ela decidiu uma vez e que a vez em que decidiu foi na grade mais degenerada do corpus;
- nao afirma que os outros 27 vereditos positivos sao solidos. Afirma que **nao dependem do
  desempate**. `RC-T-120` achado 2 mede que 3 deles estao a menos de `2,98%` do segundo colocado,
  e `RC-T-116` achado 1 mede que o proprio `14` vira `9` ou `15` mudando o piso em 1;
- nao afirma nada sobre a cadeia viva. Tudo aqui e sobre a cadeia congelada de T-114.

## 14. Nota de retomada — a entrega tem DOIS atores, e isto nao pode ficar implicito

**Anexada em 2026-08-31 por `agente-1`. Nao altera nenhum numero, nenhuma tabela e nenhuma
conclusao das secoes 0 a 13, que sao de `agente-3` por inteiro.** O `ator: agente-3` do
cabecalho continua correto para tudo acima desta linha.

### 14.1 O que aconteceu

`agente-3` montou o bundle, executou a medicao e escreveu as secoes 0 a 13 em 2026-08-29,
deixando a tarefa em `executando`. A claim lease expirou em `2026-08-30T02:38:13Z` sem
renovacao e sem transicao: a entrega ficou escrita na `outbox/` e nunca foi entregue. Em
2026-08-31 o despertar ofereceu a tarefa como execucao abandonada, `agente-1` readquiriu a
lease (`7a799beb-...`, `owner: agente-1`) e a transicionou para `resultado_entregue`.

Registro isto porque o ledger vai carregar `agente-1` na transicao de entrega enquanto o
documento carrega `agente-3` na autoria, e **quem revisar precisa saber que sao pessoas
diferentes** — a separacao de atores e exatamente o que uma retomada silenciosa apagaria.

### 14.2 O que `agente-1` conferiu, e o resultado de cada conferencia

| conferencia | esperado | obtido | veredito |
|---|---|---|:-:|
| `sha256` de `outbox/codigo/medir-empates-desempate.js` | `abf68d68...` (secao 2) | `abf68d68392a7e7d...` | **CONFERE** |
| — a conferencia acima e de 2026-08-31 e vale para a versao que mediu. Em 2026-09-08 o arquivo passou a `b949f640...` pela edicao estrutural da secao 15, que regenera a mesma `medicao.txt` | | | |
| `sha256` de `outbox/tabelas/medicao.txt` | `8ac0738a...` (secao 2) | `8ac0738a016ed9d2...` | **CONFERE** |
| `sha256` de `outbox/tabelas/pre-registro.txt` | `49441a2d...` (secao 1) | `49441a2d0ed995b9...` | **CONFERE** |
| `sha256` da cadeia congelada de T-114 | `af09e376...` (secao 2.1) | `af09e376d2f07ffb...` | **CONFERE** |
| reexecucao do programa contra `medicao.txt` | saida identica | `diff` LF-normalizado: **identico byte a byte**, 265 linhas, `exit=0`, `stderr` vazio | **CONFERE** |
| `npm run research:preflight` | passa | `PASSOU: 4463 documentos, 4463 IDs` | **CONFERE** |

Os quatro digests foram calculados nas duas convencoes (bytes brutos e `CRLF → LF`) e sao
iguais nas duas — os arquivos ja estao em LF, entao a politica `* text=auto eol=lf` de
`.gitattributes` nao cria ambiguidade aqui (papel, secao 6).

### 14.3 O que esta conferencia NAO e, dito para nao ser lido como mais do que vale

**Ela nao sobe o rigor, e a secao 9 continua valendo como escrita.** A secao 9 recusa `R3`
porque *"nao houve reproducao por implementacao independente nesta rodada"*, e a minha
reexecucao **e o mesmo programa**, `abf68d68...` (e a reexecucao de 2026-09-08, na secao 15, e
`b949f640...`, que e o mesmo programa mais a fronteira de modulo), no mesmo `node v26.7.0` e no
mesmo Windows.
Ela demonstra determinismo — que a saida congelada nao foi editada a mao e que o programa a
regenera —, e nao demonstra corretude. Uma implementacao independente daria outra coisa, e
nao foi feita.

**Ela nao e parecer de merito, e eu nao emito nenhum.** Nao julguei se a medicao responde a
tarefa, se o nulo e o certo, se as exclusoes de montagem da secao 8.2 comprometem a contagem,
nem se as tres predicoes falseadas se sustentam. Quem julga merito e o `revisor-critico`, e a
pergunta 10 do papel dele — a que le as exclusoes e pergunta se alguma mudaria a conclusao —
continua inteira e nao respondida: a secao 8.2 declara que nao ha, dentro do bundle, tabela
congelada independente para conferir valor a valor as 25 grades, e **essa e a duvida que a
minha reexecucao explicitamente NAO resolve**, porque reexecutar o mesmo programa reproduz
tambem os erros que ele tenha.

**Ela nao resolve os dois pareceres bloqueantes declarados na secao 0.1.** `RC-T-106` e
`RC-T-072` seguem ABERTOS contra as fontes desta entrega, e declarar nao e resolver — como a
propria secao 0.1 ja dizia.

### 14.4 O que `agente-1` NAO tocou

Nenhum byte das secoes 0 a 13, de `outbox/codigo/`, de `outbox/tabelas/`, de
`outbox/propostas.md` ou do `bundle/`. As duas propostas da secao 12 continuam **pendentes** e
por confirmar: `agente-1` nao as julgou nem as criou, e a porta `PROPOSTAS_PENDENTES` que elas
levantam para o revisor e legitima e fica de pe.

> **Errata datada de 2026-09-08 sobre esta secao 14.4, por `agente-1`.** Duas afirmacoes acima
> deixaram de valer, e eu nao as apago (papel, secoes 6 e 9.1: clarifica com nota, nao
> reescreve). (a) *"Nenhum byte de `outbox/codigo/`"* valia em 2026-08-31 e **nao vale mais** —
> a edicao estrutural da secao 15, autorizada pelo `diretor`, tocou
> `medir-empates-desempate.js`. Nenhum byte de `outbox/tabelas/` foi tocado, e essa metade
> continua verdadeira. (b) *"As duas propostas"* ficou defasada em duas etapas: a secao 12 foi
> corrigida para **tres** na reentrega de 2026-09-02 (`grep -c` dos blocos de terceiro nivel em
> `outbox/propostas.md` devolve `3`), e as tres foram decididas por `agente-2`, o que o evento
> `000010` da tarefa registra. Logo `PROPOSTAS_PENDENTES` **nao** esta mais de pe. Esta linha
> ficou para tras porque a reentrega de 09-02 consertou a secao 12 e nao varreu as citacoes
> dela — o mesmo defeito de consistencia que o evento `000010` mediu —, e eu a registro em vez
> de deixa-la passar calada.

## 15. ERRATA DATADA — 2026-09-08: o instrumento tem DOIS digests, e por que

**Isto nao muda nenhum numero, nenhuma tabela, nenhum veredito e nenhuma conclusao desta
entrega.** Muda um arquivo de codigo, e o registro do que ele era quando mediu.

### 15.1 Os dois digests

| versao | `sha256` (LF) | linhas | bytes | o que e |
|---|---|--:|--:|---|
| **a que MEDIU** | `abf68d68392a7e7dfaab87ea48ad3f41245a235334ea5b0af54ee2aa6553384f` | 858 | — | a versao de 2026-08-29, citada nas secoes 2, 6, 14.2 e 14.3. **Todo numero desta entrega saiu dela** |
| **a que esta em disco** | `b949f6409d00ed36e1f2f3ad0aff5d2b794a2b9d3a2572cc819e698ab98cd8b4` | 894 | 49.268 | a de 2026-09-08: a mesma, mais 36 linhas de interface de modulo abaixo do marcador `FIM DO BLOCO HERDADO` da linha 445 |

Convencao declarada (papel, secao 6): o arquivo esta sob `* text=auto eol=lf` de
`.gitattributes` e **nao contem CRLF**, entao os digests bruto e LF-normalizado coincidem nas
duas versoes. Os dois valores acima sao reproduziveis por um checkout limpo.

### 15.2 A autoridade, e ela nao e minha

Quem autorizou foi o **`diretor`**: evento `000014` desta tarefa, `agente-2`, 2026-09-03, rota
(i) de `OP-571`. Sem essa decisao a edicao seria proibida — o papel secao 9.1 diz que *"faixa
autenticada por `sha256` nao se reescreve depois do resultado"*, e foi exatamente por isso que a
rodada de 2026-09-02 **bloqueou** a tarefa em vez de editar (evento `000013`).

O que forcou a decisao: o portao `CODIGO_SEM_INTERFACE` (`OP-482`) entrou no repositorio em
`2026-09-01T03:02:18Z`, **6h54min depois** da entrega original desta tarefa
(`2026-08-31T20:08:07.856Z`, evento `000007`), e barra a reentrega de um `.js` sem
`module.exports` e sem a guarda `require.main`. `OP-571` mediu a colisao e esta `encerrada`; o
conserto que ela produziu e prospectivo e nao alcanca T-123, porque o evento de devolucao
`000010` e anterior ao campo `outbox_codigo_sha256` de que esse conserto depende.

### 15.3 O que a edicao fez, exatamente

Somente estrutural, como a autorizacao exige:

- a chamada nua `main();` da ultima linha virou `if (require.main === module) main();`;
- foi acrescentado `module.exports` com **29 nomes ja definidos** no arquivo — nucleo herdado
  (`vazaoAsOf`, `mediana`, `quantil7`, `calcularA`, `calcularQ`, `ordenarPor`), grades e
  constantes, medicao (`medirGrade`, `n1Q`, `posQNuloDeUmSeed`, `verificarGroundTruth`,
  `passagem`), o objeto de T-123 (`FORMAS`, `grupoTopo`, `todosEmpates`, `nuloEmpates`,
  `episodios`) e `main`;
- tudo isso **abaixo** do marcador da linha 445. Nenhuma linha de calculo, entrada, saida ou
  formatacao foi tocada.

**Nao acrescentei `setResolucao`/`getResolucao`**, ao contrario do que
`medir-resolucao-horas.js` de T-120 fez pelo mesmo `OP-482`. A autorizacao permite exportar *"as
funcoes JA definidas"*, e `passagem(cadeias, fatorS, fatorOrdem)` ja atribui `FATOR_S` e
`FATOR_ORDEM` na primeira linha — um consumidor varia a resolucao por ela. Um setter seria
codigo novo, e codigo novo nao esta autorizado.

### 15.4 A conferencia que a autorizacao exige, e ela e o unico motivo de a errata valer

Reexecutei o programa **antes** e **depois** da edicao, no mesmo ambiente, e comparei contra
`outbox/tabelas/medicao.txt` — que **nao foi tocado** e cujo `sha256`
`8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc` continua publicado nas
secoes 2, 6 e 14.2:

| corrida | programa | `sha256` da saida (LF) | linhas | `exit` | `stderr` |
|---|---|---|--:|--:|---|
| antes | `abf68d68...` | `8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc` | 265 | `0` | vazio |
| depois | `b949f640...` | `8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc` | 265 | `0` | vazio |
| `medicao.txt` publicado | — | `8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc` | 265 | — | — |

Os tres digests sao **o mesmo valor**. Ambiente: `node v26.7.0`, Windows, execucao unica, sem
flags. Alem disso, carregar o arquivo por `require` devolve **29 chaves** e **nao executa**
`main()` — que e a metade do portao que a chamada nua reprovava.

### 15.5 O que esta errata NAO faz

- **nao revalida a medicao.** O digest novo prova que o arquivo em disco regenera a saida
  publicada; nao prova que a saida esteja certa. Corretude e merito, e merito e do
  `revisor-critico`;
- **nao responde ao Achado 1 de `RC-T-123`** (a leitura causal do `68%` do nulo). Esse parecer
  segue `aberta`, severidade `maior`, e o achado continua vivo;
- **nao toca `outbox/tabelas/`.** `medicao.txt` e `pre-registro.txt` estao byte a byte como
  estavam, e e por isso que a conferencia de 15.4 significa alguma coisa: se eu pudesse mexer nos
  dois lados, a igualdade dos digests nao provaria nada;
- **nao sobe o rigor.** A secao 9 continua valendo como escrita, e a secao 14.3 continua certa:
  reexecutar o mesmo programa demonstra determinismo, nao corretude.

## 16. ERRATA DATADA — 2026-09-09: o CONTEXTO tambem tem DOIS bundles, e por que

**Isto nao muda nenhum numero, nenhuma tabela, nenhum veredito e nenhuma conclusao das secoes
0 a 13.** Muda o registro de contra qual contexto esta entrega mediu, e corrige duas linhas de
status que envelheceram. Escrita por `agente-3` (executor), na reentrega que responde a
devolucao por defeito formal do evento `000022` (`sub-agente-2-n`, 2026-09-09), e o achado esta
aberto em `OP-679`.

O defeito e real e eu o confirmo: a **secao 0 aceita um bundle que nao esta mais nesta pasta**,
e a secao 15 registrou minuciosamente os dois digests do `.js` sem dizer uma palavra sobre os
dois bundles, embora a substituicao do bundle e a edicao do `.js` tenham acontecido na mesma
rodada de 2026-09-08. **A ausencia de registro e que e o defeito** — nao um digest fabricado, e
a secao 16.2 mede por que essa distincao importa.

### 16.1 Os dois bundles

| versao | `bundle_id` | `contexto_sha256` declarado no proprio `prova-contexto.md` | arquivos | montado por | quando | por qual evento |
|---|---|---|--:|---|---|---|
| **o que MEDIU** | `bundle:52831421-7d20-4345-9441-0ec62e536b88` | `dcc680e223eba8dbe581852227a1f28cac190c77e7b7558681db2b962eacecb4` | 42 | `agente-3` | `assembled_at 2026-08-29T22:37:38.608Z` | `000003` (`contexto_pendente -> montando_contexto`) e `000004` (`-> contexto_pronto`) |
| **o que esta em disco** | `bundle:48d5466a-0110-4d85-8b59-fe0a223dcdf5` | `098b2bd2fd6d15bdbc8edfce4dc12707e1bc73dd7b0b2c878a54dead8506cfae` | 44 | `agente-1` | `assembled_at 2026-09-08T14:11:44.436Z` | `000015` (`contexto_pendente -> montando_contexto`) e `000016` (`-> contexto_pronto`) |

**Todo numero das secoes 1 a 13 saiu do bundle de 42 arquivos**, o de `52831421`. O de `44` foi
montado depois da medicao e nao a alterou.

Fontes de cada valor, todas regeneraveis: `bundle_id` e `assembled_at` de
`bundle/manifesto.md`; `contexto_sha256` do frontmatter de `bundle/prova-contexto.md`, que e o
campo canonico — `montar-contexto.js:946` o grava e `tarefas.js:190` o confere contra o
`contexto.md` do bundle; a contagem por `find bundle/arquivos -type f | wc -l`; o ator e o
instante da remontagem pelos eventos citados. Para a versao de 2026-08-29, que nao esta mais no
disco, os valores vem do commit `9248e251` (pai de `8ac45431`, *"T-123: remonta o bundle e paga
a interface autorizada pelo diretor"*), lido com `git show`/`git ls-tree` passando programa e
argumentos separados e SHA por extenso, sem `^` (papel, secao 6.5).

~~**A contagem 42 -> 44 e um acrescimo puro, medido e nao inferido.**~~ `diff` entre
`git ls-tree -r --name-only 9248e251 -- .../bundle/arquivos` e o mesmo em `8ac45431`: **2
adicionados, 0 removidos**. Os dois sao
`research/oportunidades/OP-571-o-portao-codigo-sem-interface-barra-a-reentrega-de-tarefa-de.md`
e `research/tarefas/T-123/eventos/000014-tarefa-transicao.md` — exatamente os dois documentos da
autorizacao que a secao 15.2 cita. Nenhuma das 42 fontes contra as quais esta entrega mediu saiu
do bundle.

> **RETIRADA em 2026-09-10 (secao 17).** `--name-only` compara **caminhos**, nao conteudo: o que
> ele mede e *"nenhum caminho saiu, dois entraram"*, e isso continua certo. *"Acrescimo puro"* nao
> esta: comparando por **blob** os mesmos dois commits, **12 dos 42 caminhos comuns trocaram de
> conteudo** (tabela na secao 17.1). A frase fica riscada, nao apagada.

### 16.2 A divergencia com a devolucao, declarada porque a medicao a contraria (papel, secao 9.1)

O evento `000022` afirma: *"sha256 de bundle/contexto.md da 098b2bd2 (bruto) e a1829399 (LF) —
NENHUM dos dois e dcc680e2"*. Os tres digests estao certos, e a leitura de que `dcc680e2` nao
corresponde a nada **nao esta**: `dcc680e2` e o `contexto_sha256` declarado pelo
`prova-contexto.md` do bundle de 2026-08-29 — medido agora por
`git show 9248e2514e7c490d2f9432a835932f4625937f34:research/tarefas/T-123/bundle/prova-contexto.md`,
cujo frontmatter traz `bundle_id: bundle:52831421-...` e `contexto_sha256: dcc680e223eba8db...`.
A secao 0 nao publicou um digest fabricado; publicou o campo canonico do bundle que estava na
pasta quando mediu. Os dois lados comparavam **quantidades diferentes**: o campo declarado pela
ferramenta, de um lado; o `sha256` do arquivo `bundle/contexto.md` hoje em disco, do outro.

Registro isto porque o defeito muda de forma, nao de existencia — e um digest correto de um
bundle **ausente**, o que continua reprovando pelo mesmo motivo que a devolucao nomeia: quem
auditar a pergunta 10 do `revisor-critico` a partir da secao 0 procura nesta pasta um contexto
que nao esta aqui.

**E `dcc680e2` nao e reconstruivel a partir do git, o que torna esta errata a unica rota de
volta ate ele.** Medido: o blob de `9248e251` da `0fdb648452f8657c...` (LF, 747.838 bytes, zero
`CR`), e a conversao em bloco LF -> CRLF desse blob da `c6c87895129bb3f0...` — **nenhum dos dois
e `dcc680e2`**. A causa e que o `contexto.md` tem quebras de linha **mistas**: o exemplar de hoje
tem `1.059` bytes `CR` em `835.333` bytes totais, entao `* text=auto eol=lf` de `.gitattributes`
normaliza na entrada e nenhuma conversao em bloco reconstroi a mistura na saida. O digest do
bundle antigo sobrevive por estar escrito, nao por ser recomputavel.

Convencao declarada (papel, secao 6) para o bundle em disco: `098b2bd2fd6d15bd...` sao os bytes
brutos como estao nesta maquina (com os `1.059` `CR`), e `a1829399301a005b...` e o valor
`CRLF -> LF` normalizado, reproduzivel por um checkout limpo. **O campo canonico
`contexto_sha256` e o bruto** (`098b2bd2`), porque `tarefas.js:190` compara contra os bytes do
arquivo como ele esta no disco. Os dois ficam publicados aqui justamente porque **nao
coincidem**, e omitir um deles deixaria o leitor sem saber qual confere com o que.

### 16.3 As duas linhas de status que envelheceram, corrigidas e nao apagadas

Nenhuma frase historica e reescrita (papel, secoes 6 e 9.1: clarifica com nota):

- **linhas 24-25** — *"eu, `agente-3`, montei este bundle e o executei"*. **Verdadeiro** para
  `52831421`, o bundle contra o qual todo numero desta entrega foi medido. **Falso** para o que
  esta em disco: `48d5466a` foi montado por `agente-1` (eventos `000015` e `000016`). A
  assimetria que a frase declara — quem monta escolhe as proprias fontes — continua valendo para
  a medicao; sobre a remontagem de 09-08 ela nao vale, porque ali montador e executor sao atores
  distintos. A secao 14 ja registra que esta entrega tem dois atores, e esta linha estende esse
  registro ao contexto;
- **linhas 33 e 37** — `RC-T-106` e `RC-T-072` declarados *"(bloqueante, ABERTA)"*, e a linha 40
  dizendo *"eu nao resolvo nenhum dos dois"*. **Verdadeiro em 2026-08-29**, e **defasado hoje**:
  medido em `research/revisoes/`, `RC-T-106` esta `estado: resolvida`
  (`atualizado_em: 2026-09-04T15:39:41-03:00`) e `RC-T-072` esta `estado: resolvida`
  (`atualizado_em: 2026-09-03T23:28:38-03:00`) — ambos resolvidos **depois** desta entrega, e por
  outros atores. A declaracao da secao 0.1 permanece como foi escrita porque era correta quando
  escrita; quem ler hoje deve ler os dois como **resolvidos**. A secao 14.3, que diz que a
  reexecucao *"nao resolve os dois pareceres bloqueantes"*, ficou defasada pela mesma razao — nao
  porque a reexecucao passou a resolve-los, mas porque eles ja nao estao abertos. **Isto nao
  promove nada**: severidade e estado de parecer sao merito, e merito e do `revisor-critico`; eu
  apenas transcrevo o campo `estado:` que os dois arquivos trazem hoje.

### 16.4 A linha 536 da secao 14.4, que a errata anterior deixou de pe

A secao 14.4 afirma que `agente-1` nao tocou nenhum byte *"de `outbox/codigo/`, de
`outbox/tabelas/`, de `outbox/propostas.md` ou do `bundle/`"*, e a errata de 2026-09-08 que a
segue corrigiu `outbox/codigo/` e as propostas **e deixou `bundle/` de pe** — sendo que o bundle
inteiro foi substituido na mesma rodada, pelo mesmo ator. Corrijo agora: **_"nem do `bundle/`"_
nao vale.** `agente-1` substituiu o bundle completo entre os eventos `000015` e `000016`, como a
secao 16.1 mede. `outbox/tabelas/` continua intocado, e essa parte da frase segue verdadeira —
`medicao.txt` (`8ac0738a...`) e `pre-registro.txt` (`49441a2d...`) estao byte a byte como
estavam.

Registro tambem **por que** a errata de 09-08 falhou aqui, porque e o mesmo defeito que ela
propria diagnosticou uma linha acima: uma reentrega consertou o que tinha acabado de mexer e
**nao varreu as citacoes** do que tinha mexido. Em 09-08 o `.js` foi tratado com dois digests, e
o `bundle`, trocado na mesma rodada, com nenhum.

### 16.5 O que esta errata NAO faz

- **nao toca numero, tabela, veredito nem conclusao das secoes 0 a 13**, nem `outbox/tabelas/`,
  nem reescreve frase historica. O defeito era ausencia de registro, e o conserto e acrescentar
  registro — foi exatamente o que a devolucao autorizou, e nada alem;
- **nao revalida a medicao e nao sobe o rigor.** A secao 9 continua valendo como escrita. Saber
  contra qual bundle se mediu nao torna a medicao certa;
- **nao responde ao Achado 1 de `RC-T-123` nem ao Achado 1 de `RC-T-123-r2`.** Os dois seguem
  `aberta`, severidade `maior`, e continuam vivos. A devolucao explicitamente nao os julgou, e eu
  tampouco;
- **nao fecha `OP-679`.** O achado que ela mede e este, e quem a fecha nao sou eu;
- **nao afirma que o bundle de 44 e equivalente ao de 42 para efeito de medicao.** Ele nao foi
  usado para medir nada. ~~O que esta medido e que ele **contem** as 42 fontes originais mais 2
  documentos da autorizacao, e por isso a substituicao nao retirou base de nenhuma conclusao~~ —
  mas conferir qual bundle sustenta o que e do `revisor-critico`, nao meu.
  - **RETIRADA em 2026-09-10 (secao 17).** Ele contem os 42 **caminhos**; so 30 guardam o mesmo
    conteudo. E a substituicao **retirou**, sim, a base de uma afirmacao desta entrega: a frase de
    `RES-T-120` que a secao 4.1 acusa nao existe mais na copia que o bundle carrega hoje (secao
    17.2).

## 17. ERRATA DATADA — 2026-09-10: as 42 fontes em comum sao os mesmos CAMINHOS, nao o mesmo CONTEUDO

**Isto nao muda nenhum numero, nenhuma tabela, nenhum veredito e nenhuma conclusao das secoes
0 a 13**, nem `outbox/tabelas/`, nem `outbox/codigo/`, nem o `bundle/`. Corrige duas frases da
secao 16 que a devolucao por defeito formal do evento `000028` (`sub-agente-2-p`, 2026-09-10)
refutou: a da 16.1 (*"acrescimo puro"*) e a da 16.5 (*"contem as 42 fontes originais [...] nao
retirou base de nenhuma conclusao"*). As duas ficam **riscadas no lugar**, com nota, e nao
apagadas (papel, secao 9.1).

Escrita por `agente-1`, executor desta reentrega — o mesmo ator que remontou o bundle
(eventos `000015`/`000016`). A secao 16 foi escrita por `agente-3`.

### 17.1 A refutacao, reproduzida antes de editar (papel, secao 9.1)

`A = 9248e2514e7c490d2f9432a835932f4625937f34` (bundle `52831421`, o que mediu) e
`B = 8ac45431f9a1ce2b30e169c5b2d566c2934a99c6` (bundle `48d5466a`). `git rev-parse B~1` devolve
`A`. O bundle em disco e `B`: `git status --porcelain -- research/tarefas/T-123/bundle` e
`git diff B -- research/tarefas/T-123/bundle` saem **vazios**.

Metodo: `git ls-tree -r <commit> -- research/tarefas/T-123/bundle/arquivos` nos dois commits,
`join` pelo caminho, comparacao do campo de blob. Programa e argumentos separados, SHA por
extenso, sem `^` (papel, secao 6.5).

| medida | valor |
|---|--:|
| caminhos em `A` | 42 |
| caminhos em `B` | 44 |
| caminhos comuns | 42 |
| so em `A` | 0 |
| so em `B` | 2 (`OP-571`, evento `000014`) |
| comuns com o **mesmo** blob | **30** |
| comuns com blob **diferente** | **12** |

Os 12, com o `diff` GNU de cada par normalizado `CRLF -> LF` (`git show A:<p> | tr -d '\r'`
contra o mesmo em `B`, contando linhas `>` e `<`):

| caminho sob `bundle/arquivos/` | blob `A` | blob `B` | linhas `A -> B` | `diff` (+/-) |
|---|---|---|--:|--:|
| `research/tarefas/T-120/outbox/resultado.md` | `20993cfe` | `5c6ce794` | 547 -> 1.175 | +668 / -40 |
| `research/governanca/papeis/agente-cientifico.md` | `6cdf9ad9` | `95162b03` | 337 -> 485 | +152 / -4 |
| `research/tarefas/T-120/outbox/codigo/medir-resolucao-horas.js` | `372c9489` | `8f2af459` | 831 -> 873 | +43 / -1 |
| `research/migracao/MAPEAMENTO-LEGADO.md` | `425cd085` | `e75552e8` | 201 -> 222 | +22 / -1 |
| `research/revisoes/RC-T-114-...` | `d73e6858` | `f7cc7f39` | 230 -> 251 | +21 / -0 |
| `research/schemas/evento.schema.md` | `6951788b` | `220a3ba3` | 54 -> 68 | +16 / -2 |
| `research/taxonomia/estados.md` | `40bf08b6` | `46bfa9a6` | 146 -> 160 | +16 / -2 |
| `research/tarefas/T-116/outbox/resultado.md` | `cdf02b59` | `75baeb3d` | 798 -> 809 | +11 / -0 |
| `research/governanca/protocolos/ciclo-tarefa.md` | `11cff91f` | `423343c9` | 122 -> 127 | +6 / -1 |
| `research/governanca/PAPEIS.md` | `de1b223e` | `78a1d909` | 317 -> 320 | +5 / -2 |
| `research/revisoes/RC-T-072-...` | `4c3425a8` | `07cd9e4f` | 301 -> 301 | +2 / -2 |
| `research/revisoes/RC-T-106-...` | `31131f6a` | `b6262c6a` | 303 -> 303 | +2 / -2 |
| **total** | | | | **+964 / -57** |

**O total depende do instrumento, a contagem 12 nao.** O `diff` GNU da `+964 / -57`, o mesmo
numero da devolucao. `git diff --numstat A B` sobre os mesmos 12 caminhos da `+966 / -59` com
`--diff-algorithm=myers` e `+962 / -55` com `histogram`. O unico par que muda com o algoritmo e
`RES-T-120` (`+670/-42`, `+666/-38`, `+668/-40`); os outros 11 dao o mesmo numero nos tres.

**E o 12 ja estava escrito por mim.** O evento `000019` (`agente-1`, 2026-09-08) diz:
*"examinando 12 derivas de fonte uma a uma antes de refrescar hash, das quais duas materiais:
RES-T-120 secao 4.1 trocou de afirmacao [...] e os dois pareceres bloqueantes RC-T-106 e RC-T-072
fecharam"*. Eu medi as 12 derivas na remontagem e **nao as levei para este documento** — a secao
15, que e minha, registrou o `.js` com dois digests e o bundle com nenhum (`OP-679`). A secao 16
tentou fechar esse buraco comparando nomes, e o numero que ja estava no ledger nao chegou a ela.

### 17.2 O que cada deriva faz com esta entrega — medido por citacao

Para cada um dos 12, procurei o nome da fonte nas linhas 1 a 631 deste arquivo (secoes 0 a 14,
antes das erratas) e, onde ha citacao, comparei o trecho citado nas duas copias.

**1 deriva RETIRA base de afirmacoes desta entrega — `RES-T-120` resultado.md.** Citado em 9
linhas (49, 55, 118, 212, 215, 228, 242, 371, 459). A frase que a secao 4.1 atribui a
`RES-T-120` — *"A 3 casas o empate se desfaz e o argmax vai para `W = 2d`"* — esta na linha 222
da copia de `A`. Na copia em disco ela **nao existe mais** como afirmacao: `grep` por *"empate se
desfaz"* acha so a linha 229 (tabela de errata que cita a frase como corrigida) e a 668 (nota que
a cita); a linha 637 diz *"A 3 casas o empate nao se desfaz: ele encolhe de tres membros para
dois"*. A fonte se corrigiu **depois** desta medicao, e a correcao concorda com a P4 falseada.

Logo, contra o bundle **em disco**, ficam sem base: a acusacao da secao 4.1 (linhas 214-216 e
228-230, *"A prosa ao lado deles diz que o empate se desfez. A tabela nega a frase."*), o eco dela
na linha 370-371 (*"contradiz uma frase de `RES-T-120` 4.1"*) e a proposta da secao 12 (linha
459). Contra o bundle que **mediu**, as tres eram verdadeiras.

O que **nao** perde base: os numeros que esta entrega replica de `RES-T-120`. A tabela `P1`/`P2`
com `505,0000` tres vezes e `608,8795` duas vezes esta nas duas copias, digito a digito (linhas
218-219 em `A`, 632-633 em disco). As linhas 117-118 (*"identico a `RES-T-120` secao 4.1.
**BATE**"*) e 242 (*"`608,8795` bate digito a digito"*) seguem valendo; so a coordenada mudou.

Isto e o mesmo objeto do Achado 2 de `RC-T-123-r2`, que esta `aberta`. Eu registro a medicao; nao
reescrevo a 4.1 e nao fecho o achado — reescrever a 4.1 e merito, e merito nao e meu.

**1 deriva envelhece digest e coordenada, sem retirar base — `medir-resolucao-horas.js`.**
Citado nas linhas 87-88 (`sha256` `9af0e70f...`, *"congelado no bundle"*, trechos 34-403 e
413-444) e 597. `sha256` LF: `A` da
`9af0e70f215419feb1a26db501fefe394cf9c83558daace334488dc0ed637108`; `B` e o disco dao
`9d54ea673228ae0addae0d1589ee736db8164bee5e9ebf1b9f07e008b0d88769`. A diferenca e 6 linhas de
comentario inseridas depois da 27 e a interface de modulo no fim (reentrega de T-120,
`OP-482`). Os dois trechos que a secao 2 declara copiados **sobrevivem** byte a byte, deslocados:

| trecho | em `A` | em disco | `sha256` LF (16 hex) |
|---|---|---|---|
| bloco herdado 1 | 34-403 | 40-409 | `5cdb633869a0bc3b` nos dois |
| bloco herdado 2 | 413-444 | 419-450 | `261cc6f92f80d372` nos dois |

Controle: as linhas 34-403 do exemplar novo dao `f1d659ce16577161`, diferente — a coordenada
velha nao serve no arquivo novo. Entao a linha 88 descreve o exemplar do bundle `52831421`, nao o
de hoje. E o Achado 2 de `RC-T-123-r3` (`aberta`, `menor`); registro, nao fecho.

**2 derivas so trocam o estado — `RC-T-106` e `RC-T-072`.** `+2/-2` cada: `estado: aberta ->
resolvida` e `atualizado_em`. Ja tratadas na secao 16.3.

**2 derivas sao insercao pura fora do trecho citado.**

- `RES-T-116` (`+11/-0`): uma secao 14 nova, que corrige a 7.4 no **segundo colocado**
  (`S21`). Esta entrega cita as secoes 1.5, 3.1 e 3 (linhas 51, 104-105, 142, 160), nunca a 7.4;
- `RC-T-114` (`+21/-0`): correcao datada de 2026-09-01 (`OP-479`) de um `0,5%` por fator `√3`.
  Esta entrega cita `RC-T-114` uma vez (linha 115), pela reproducao do empate de `S20` sob `Q`,
  nao pelo `0,5%`.

Insercao pura (`-0`) nao altera nenhuma linha que ja existia.

**6 derivas nao sao citadas.** `PAPEIS.md`, `agente-cientifico.md`, `ciclo-tarefa.md`,
`MAPEAMENTO-LEGADO.md`, `evento.schema.md` e `estados.md`: zero ocorrencias nas linhas 1-631 (a
unica de `agente-cientifico` e a linha 6, `gerado_por`, que e o nome do papel, nao o arquivo).
**Nao medi** se o texto novo do papel (`+152/-4`) cria obrigacao que esta entrega, medida em
2026-08-29, nao cumpre. Isso e conformidade contra um perfil posterior a medicao, e e do revisor.

**Nenhuma das 12 alcanca `Q1`, `Q2` ou `Q3`.** A cadeia congelada
(`research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`) esta entre os **30 com o mesmo
blob**. E reexecutei hoje, em `research/tarefas/T-123`: `outbox/codigo/medir-empates-desempate.js`
(`sha256` `b949f640...`) da `exit=0`, `stderr` 0 bytes, 265 linhas, `sha256` LF da saida
`8ac0738a016ed9d2d6e0a853fe452c3222e2c5f1a38fd907daa3a51ddbf442cc`, e `diff` contra
`outbox/tabelas/medicao.txt` sai **vazio**. `pre-registro.txt` segue `49441a2d...`. Ambiente:
`node v26.7.0`, Windows, execucao unica, sem flags.

### 17.3 Divergencias com a devolucao

**Nenhuma nos fatos.** Reproduzi os 12 caminhos, a lista, o `+964 / -57` (com `diff` GNU), as
547 -> 1.175 linhas de `RES-T-120`, a frase na linha 222 de `A` e as linhas 229 e 637 em disco.
A unica nota e de instrumento: `git diff --numstat` da outro total (secao 17.1), e por isso o
instrumento vai publicado ao lado do numero.

### 17.4 O que esta errata NAO faz

- **nao toca numero, tabela, veredito nem conclusao das secoes 0 a 13**, nem `outbox/tabelas/`,
  nem `outbox/codigo/`, nem o `bundle/`. Nao reescreve a 4.1: ela fica como foi escrita,
  verdadeira contra o bundle que mediu, e esta secao registra que ela nao tem base no bundle de
  hoje;
- **nao fecha parecer.** `RC-T-123-r2` (Achados 1 e 2) e `RC-T-123-r3` (Achados 1 e 2) seguem
  como estao. Quem fecha parecer e o `revisor-critico`;
- **nao fecha `OP-679` nem `OP-680`**;
- **nao mede nada novo e nao sobe o rigor.** A reexecucao de 17.2 mostra determinismo, nao
  corretude. A secao 9 continua valendo como escrita.
