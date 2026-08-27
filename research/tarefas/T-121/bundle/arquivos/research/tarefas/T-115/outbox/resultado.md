---
id: RES-T-115
tipo_documento: pesquisa.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-115
bundle_id: bundle:cb5abbb4-719d-4b76-9e13-85b1eb5171fa
---

# RES-T-115 — medir se o argmax inadmissivel de S19 e S20 sobrevive a perturbacao da ordem do arredondamento de `horas()`

## 0. Aceite do bundle (papel, secao 1)

Conferido antes de tocar em dado, por comando, e cada linha nomeia o comando que a produziu.

- **digest das 7 fontes congeladas.** `find bundle/arquivos -type f -exec sha256sum {} \;`
  devolve os 7 `sha256` da tabela "Arquivos" do manifesto de montagem, casa a casa, sem
  divergencia: `agente-cientifico.md` `91eb30e9...`; `RC-T-114` `f73a0769...`;
  `medir-c2-selecao.js` `1a4f5859...`; `propostas.md` `75a5980e...`; `resultado.md`
  `85e57ede...`; `cadeia_congelada.csv` `af09e376...`; `medicao.txt` `22d5a540...`;
- **`sha256sum bundle/contexto.md`** devolve
  `569be9163a0dc1a454a3265afc6db7d2b12b133aacf4127600d89f2ead40d7ae`, igual ao
  `contexto_sha256` de `prova-contexto.md`; **`sha256sum bundle/tarefa.md`** devolve
  `e7fcdac8cadccb3b4761dd4796de47c5a00b235d187eafa2fbdf7d9825cfb0d8`, igual ao `tarefa_sha256`;
- **a cadeia congelada, entrada unica do replay.** `wc -l` = **1.296**, `wc -c` = **57.505**,
  `sha256` = `af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919` — identico ao
  valor que `tarefa.md` declara e a constante `SHA_CADEIA` da linha 19 de `COD-T-114`. O
  programa reconfere esse `sha256` em tempo de execucao antes de qualquer conta;
- **allowlist declarada.** `bundle/outbox/MANIFESTO.md` autoriza `resultado.md` (obrigatoria) e
  `codigo/*.js`, `propostas.md`, `tabelas/*.csv`, `tabelas/*.json`, `tabelas/*.txt` (opcionais);
- **objetivo unico.** `tarefa.md` tem um objetivo e um criterio de morte;
- **conflito bloqueante contra T-115: nenhum.** Ha um parecer `maior` e **aberto**,
  `RC-T-114` (`sha256 f73a0769fb879875fe54164c9036630ca19532cfa6a2a9ab25858c67dd798159`), mas
  ele e contra `RES-T-114`, nao contra esta tarefa. O que ele custa esta na secao 1.6 e na
  secao 8, e nao e ignorado.

## 1. Pre-registro — escrito e congelado ANTES do primeiro numero

O bundle ja fixou os **modelos de ruido** (M1, M2), as **seeds** (20 blocos de 200), a **escada
de amplitude**, os **controles** (C-zero, C-sat) e o **ground truth** de tres niveis. O que esta
abaixo e o que sobrou para mim, e nada abaixo desta linha foi escrito depois de eu ver qualquer
valor derivado da cadeia. O programa de medicao ainda **nao existia** quando esta secao foi
hasheada.

### 1.1 Hipotese (papel, secao 2)

**Se** a ordem de `Q` sobre os sete `W` em `S19` for determinada pela estrutura da serie
`s(W,t)` e nao pela resolucao com que `horas()` a reporta, **entao** somar a cada `s(W,t)` um
ruido uniforme de meio passo do quantum (`+/- 0,05 h`) deixa o argmax em `W = 10d` — e portanto
inadmissivel por `C2` — na quase totalidade das seeds, **porque** cada `Q` e uma razao de
quantis de valores de `s` entre `7,4` e `50,5 h`, de modo que uma incerteza de `0,05 h` propaga
para `Q` numa ordem de grandeza (`~0,5%`, isto e, `~0,009` em `Q(10d) = 1,82`) muito menor que a
margem de `0,30` que separa o argmax do segundo colocado.

### 1.2 Predicao — informada, e nao cega. Declaro isso antes de escreve-la

`RC-T-114` achado 3 ja rodou um teste post hoc da mesma forma e publicou `S19`: 1000/1000 e
`S20`: 1000/1000. **Eu li esse numero antes de escrever qualquer predicao aqui**, e portanto
nenhuma predicao abaixo e evidencia a favor de coisa alguma. Escrevo-as mesmo assim, porque uma
predicao errada continua sendo informacao, e porque predicao ausente nao pode ser falseada.

- **P1 (governante).** Sob M1, amplitude `0,05 h`, a fracao de seeds em que o argmax de `S19`
  permanece inadmissivel por `C2` sera `>= 0,999`. O criterio de morte **nao** dispara;
- **P2.** O mesmo em `S20`, `>= 0,999`;
- **P3.** M2 dara fracao **identica** a M1 em `S19` e `S20`, e a razao e verificavel antes de
  medir: nas tabelas publicadas de `MED-T-114`, `n(10d,t)` vale `75/86/79/100/100` em `S19` e
  `86/79/100/100/100` em `S20`, e em nenhum instante coincide com o `n` de outro `W`. Logo a
  celula do argmax recebe sorteio proprio nos dois modelos, e o agrupamento de M2 so afeta os
  `W` pequenos, que estao longe do topo da ordem. **Se P3 falhar, o achado e de M2 e vale mais
  que o resto da tarefa**;
- **P4.** O desvio-padrao de `Q(10d)` sob M1 a `0,05 h` sera da ordem de `0,009`, conferindo a
  estimativa analitica de `RC-T-114` achado 3. Se for uma ordem de grandeza diferente, um dos
  dois esta errado e isso vira anomalia da secao 7;
- **P5 (C-sat).** Na amplitude `1.000 h` a fracao sera **estritamente menor que `1,000`** — esta
  e a condicao de passagem do controle, e nao a estimativa. A **estimativa**, separada da
  condicao: proxima de `2/7 ~ 0,286`, porque os sete `W` sao elegiveis nas duas grades e `C2`
  reprova dois deles (`7d` e `10d`), de modo que o argmax vira sorteio quase uniforme. Declaro
  agora a ressalva que a torna fraca: naquela amplitude `P25` pode ficar negativo, `Q = P75/P25`
  perde o sentido de razao e a ordem passa a ser dominada por sinal. Se o medido divergir muito
  de `2/7`, a explicacao esperada e essa, e eu a reporto como patologia de sinal e **nao** como
  controle reprovado — o controle e P5 tal como enunciado, `< 1,000`;
- **P6 (escada).** A menor amplitude da escada em que a fracao de `S19` cai abaixo de `0,50`
  ficara entre `1` e `5 h`, isto e, entre `10x` e `50x` o quantum de `0,1 h`.

### 1.3 Definicao operacional, fixada agora e herdada, nao inventada

1. **Perturbacao.** Para amplitude `A` e celula `(W, t)` com `s(W,t)` nao nulo:
   `s'(W,t) = s(W,t) + u`, com `u ~ U(-A, +A)` — em codigo, `u = (rnd() - 0.5) * 2 * A`, com
   `rnd` de `mulberry32`. Celulas com `n(W,t) = 0` (`s` nulo) **nao** sao perturbadas, **nao**
   consomem sorteio e continuam fora da ordenacao: elas estao ausentes, nao arredondadas;
2. **M1 (governante).** Um sorteio independente por celula. Ordem de consumo do fluxo:
   instantes na ordem cronologica da grade, e dentro de cada instante os `W` na ordem
   `0,5 < 1 < 2 < 3 < 5 < 7 < 10`;
3. **M2 (secundario).** Mesma ordem de consumo, mas dentro de cada instante `t` os `W` com o
   mesmo `n(W,t) >= 1` **compartilham um unico sorteio** — o primeiro que aquele valor de `n`
   consumiu naquele instante. Fundamento, que e deducao e nao heuristica: em `vazaoAsOf` a
   janela recente de `W` e `fim` em `(T - W*DIA, T]`, logo as sete janelas de um instante sao
   encaixadas por construcao; `n` igual com conjuntos encaixados implica conjuntos **iguais**,
   media pre-arredondamento igual, e portanto **um unico** evento de arredondamento. O programa
   **confere** o encaixe (`n` nao-decrescente em `W` em toda celula de toda grade) em vez de
   supo-lo;
4. **M1 e M2 NAO sao pareados.** Cada `(modelo, amplitude, grade, seed)` abre um fluxo
   `mulberry32(seed)` proprio, e como M2 consome menos sorteios que M1 os fluxos divergem apos
   o primeiro grupo. Declaro isso agora para que ninguem leia a comparacao M1 x M2 como
   diferenca pareada;
5. **`Q`, ordenacao, argmax, segundo e `C2`** sao **exatamente** os de `RES-T-114` secao 1.3,
   via as funcoes `quantil7`, `calcularQ` e `ordenar` copiadas verbatim de `COD-T-114`:
   `Q(W) = P75/P25` por interpolacao linear tipo 7 sobre os instantes com `n >= 1`; ordem
   decrescente em `Q` com **empate resolvido pelo `W` MENOR**, por igualdade exata de ponto
   flutuante e sem tolerancia; `C2` admite `W` sse `mediana_t [n/passagens] <= 0,50`;
6. **`C2` nao e perturbado.** `n`, `passagens` e a cobertura sao contagens inteiras, nao passam
   por `horas()` e nao tem quantum. Logo o conjunto admissivel e o corte ficam **fixos** em toda
   seed, modelo e amplitude — em `S19` e `S20`, corte em `5d` e reprovados `{7d, 10d}`;
7. **A estatistica principal**, que e a que `tarefa.md` manda reportar e a que o criterio de
   morte mede: **fracao de seeds em que `argmax` pertence a `{7d, 10d}`** (o conjunto que `C2`
   reprova). Reporto **ao lado**, e nao no lugar, a fracao de seeds em que `argmax == 10d`
   exatamente — o objetivo usa as duas formulacoes e elas so coincidem enquanto o argmax nao
   escorrega de `10d` para `7d`. **Governa a primeira**, porque o criterio de morte diz
   *"permanecer inadmissivel por `C2`"*.

### 1.4 Casos de borda, declarados antes de olhar

- **`P25` perturbado igual a zero exato.** `Q = Infinity`, o `W` permanece elegivel e eu marco
  como anomalia. E a regra de `RES-T-114` secao 1.4, herdada sem mudanca;
- **`P25` perturbado negativo.** `Q` fica negativo e ordena no fim da lista decrescente. **Nao
  corrijo o instrumento**: uso o `calcularQ`/`ordenar` congelados, tal como estao, e reporto
  quantas vezes ocorreu. Em `0,05 h` isso e impossivel (o menor `s` de `S19` e `0,1 h`, e
  `0,1 - 0,05 = 0,05 > 0`); nas amplitudes altas da escada e esperado, e e a patologia de sinal
  que P5 antecipa;
- **`s` perturbado negativo sem que `P25` o seja.** Idem: valor usado literalmente, sem clamp.
  Colocar um piso em zero seria trocar o instrumento depois de ver o problema;
- **empate exato em `Q` entre dois `W` sob perturbacao.** Resolve pelo `W` menor, como sempre.
  Com ruido continuo a probabilidade e nula, mas a regra fica declarada em vez de improvisada;
- **o argmax escorrega de `10d` para `7d`.** Continua inadmissivel: conta como sobrevivencia na
  estatistica governante, e aparece separado na estatistica `argmax == 10d`. Declaro agora, e
  nao depois de ver se aconteceu, que trato os dois numeros como grandezas diferentes.

### 1.5 Criterio de sucesso, criterio de morte, rigor

- **Sucesso:** a fracao governante em `S19`, sob M1, amplitude `0,05 h`, sobre as 4.000 seeds,
  fica `>= 0,50`; e os tres niveis de ground truth passam; e C-zero da exatamente `1,000`; e
  C-sat da `< 1,000`. Sucesso **nao** e "o resultado de T-114 esta certo": e "a perturbacao do
  quantum nao o derruba";
- **Criterio de morte, integral de `tarefa.md`:** *"se em menos de 50% das seeds o argmax de S19
  permanecer inadmissivel por C2, entao o unico resultado positivo de T-114 e artefato do
  arredondamento do instrumento e nao propriedade da serie, e a tarefa **falha**"*. Se disparar,
  registro `falhou`, **nao** acrescento seed, **nao** troco de modelo, **nao** mudo de amplitude
  e **nao** tiro a conclusao sobre `RES-T-114` que o enunciado oferece — derrubar a secao 3.2 de
  uma entrega alheia e ato de `revisor-critico` sobre T-114, nao meu (Instrucoes, ultima secao);
- **Governa `S19`.** `S20` vai medido e reportado porque o objetivo o nomeia; se os dois
  divergirem, o veredito e o de `S19`;
- **Rigor pretendido: R2.** Nao pode passar de R2, e por dois motivos somados: e replay
  determinista sobre uma unica realizacao da fila, sem replica independente do processo gerador
  (a mesma limitacao de `RES-T-114`), e o ruido e **reconstruido** sob prior plano, nao medido —
  a serie pre-arredondamento nao existe neste bundle e esta declarada como referencia nao
  resolvida no manifesto.

### 1.6 Contaminacao do pre-registro, declarada e nao escondida

Esta e a maior contaminacao da linhagem, e ela nao e atenuavel por boa-fe:

1. **A resposta esperada esta escrita, com numero, num parecer congelado no proprio bundle.**
   `RC-T-114` (`sha256 f73a0769fb879875fe54164c9036630ca19532cfa6a2a9ab25858c67dd798159`)
   achado 3 reporta 1000/1000 em `S19` e em `S20`, e a secao "Oportunidades" dele diz que
   *"T-115 e corrida de confirmacao e nao pergunta aberta"*. Eu li isso na etapa 0;
2. **Um resultado de 100% aqui NAO e confirmacao independente daquele teste.** Mesmo modelo de
   ruido (uniforme de meio passo, independente por celula), mesma familia de gerador
   (`mulberry32`), mesmo objeto, mesma cadeia. O que T-115 acrescenta e (a) o pre-registro com
   limiar declarado antes, (b) M2, que `agente-2` nomeou como limitacao do proprio teste e nao
   mediu, (c) a escada de amplitude, que converte um `1,000` sem resolucao numa afirmacao com
   escala, e (d) C-zero e C-sat, que provam que a medicao produz `1` e produz `nao-1`. Digo isso
   aqui e repito na secao 8;
3. **Eu tambem montei este bundle** (etapa 0, `PAPEIS.md` secao 8). Escolhi M2, a escada e os
   controles; M1, as seeds e o criterio de morte vieram de `tarefa.md` e da proposta. O que me
   protege nao e a minha isencao: e que `prova-contexto.md` publica as exclusoes e a pergunta 10
   do `revisor-critico` as le. Na etapa 0 eu **nao rodei o replay** em instante nenhum, e os
   unicos numeros de `S19` e `S20` que eu vi sao os ja publicados;
4. **A direcao da contaminacao e conhecida e e a pior possivel:** eu espero um `1,000` e um
   `1,000` e o resultado que mais barato me sai. A mitigacao escrita: P4 e P6 sao predicoes
   quantitativas que podem errar sem que P1 erre, C-zero e C-sat sao condicoes de passagem que
   nao dependem do veredito, e o ground truth de nivel 3 e igualdade byte a byte contra um
   arquivo que eu nao escrevi.

### 1.7 Congelamento

Tudo acima e o pre-registro. Ele foi escrito no arquivo e hasheado **antes** de o programa de
medicao existir. Receita exata de verificacao, escrita antes de ser conferida:

```
sed -n '1,/^<!-- FIM-DO-PRE-REGISTRO-T-115 -->$/p' research/tarefas/T-115/outbox/resultado.md | sha256sum
```

O valor esta publicado na secao 1.8, **abaixo** da sentinela e portanto fora da regiao hasheada.
Isso e deliberado e copia a forma correta de `RES-T-114` secao 1.8: um hash impresso dentro da
regiao que ele autentica nao pode ser reproduzido por receita nenhuma, que e a forma exata do
defeito de `RC-T-107` achado 3.

<!-- FIM-DO-PRE-REGISTRO-T-115 -->

### 1.8 Valor do congelamento

`sha256` do pre-registro (tudo acima da sentinela, sentinela inclusive), pela receita da secao
1.7: **`30e7dcc944b3056e3df21b3025c15d377b30eea77ebe32b303a9e1a3118159ae`**.

Conferi a receita **depois** de escreve-la e **antes** de escrever o programa: naquele momento o
arquivo terminava na sentinela, tinha **13.740 B**, e `sha256sum` do arquivo inteiro devolvia o
mesmo valor. Como tudo o que vem abaixo esta apos a sentinela, o `sed` continua recortando
exatamente aqueles bytes.

## 2. Instrumento e ground truth (papel, secao 3)

O instrumento nao e novo: e o nucleo de `COD-T-114` copiado verbatim, com a entrada trocada do
bloco `csv` do `bundle/instrucoes.md` de T-114 para o `.csv` da outbox de T-114 — os dois com o
mesmo `sha256 af09e376...`, o que e a prova de que a troca nao muda o objeto. O programa esta
em `outbox/codigo/perturbar-argmax.js`
(`sha256 3cf2d8592085ccd4061b0a4d3107bf847e92d3987aab9270ef381ed88fdb444f`, 34.514 B) e a saida
bruta em `outbox/tabelas/medicao.txt`
(`sha256 43a7aa3d88fd8dc7bad6b8e80aea707aefa8daae08bd254b44c069195a20d9f2`, 5.897 B).

### 2.1 Verbatimidade medida, nao afirmada

`conferirVerbatim()` extrai cada declaracao nomeada dos DOIS arquivos por casamento de chaves e
compara string a string, em tempo de execucao:

- `COD-T-114` lido do bundle: 21.352 B, `sha256 1a4f5859...` — **confere**;
- **19 declaracoes conferidas, 19 identicas byte a byte, 0 diferentes**: `horas`, `mediana`,
  `GRADE_W`, `vazaoAsOf`, `quantil7`, `calcularQ`, `ordenar`, `iso`, `G1`, `G2`, `G3`, `GRADES`,
  `DEFINIDOR`, `mulberry32`, `embaralhar`, `medirGrade`, `n1`, `GT`, `verificarGroundTruth`.

**A primeira execucao reprovou nesta porta e eu registro isso em vez de apagar.** `medirGrade`
saiu `1.997 B` contra `2.178 B` e `n1` saiu `626 B` contra `720 B`: eu havia deixado cair, ao
copiar, os comentarios internos da fonte. Nenhum deles muda comportamento, e foi exatamente por
isso que valeu o conserto — uma copia "verbatim" que ja se permite perder comentario nao tem
como provar que nao perdeu mais nada. Restaurei o texto integral das duas declaracoes a partir
da fonte congelada, e a porta passou 19 de 19.

### 2.2 Ground truth nivel 1 — grade primaria, 68 celulas

`verificarGroundTruth` de `COD-T-114`, rodada sobre a cadeia congelada: estados
`criada / criada / criada / contexto_pendente / contexto_pendente`; `n` por instante nos sete
`W`; cobertura mediana `0,000 / 0,059 / 0,198 / 0,287 / 0,450 / 0,554 / 0,871`; `A(W)`
`3,2 / 2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5`; `Q(W)`
`1,71 / 1,74 / 3,75 / 3,13 / 1,07 / 1,60 / 2,15`; `m` `2 / 3 / 4 / 5 / 5 / 5 / 5`.
**68 celulas conferidas, 68 iguais, 0 divergentes.**

### 2.3 Ground truth nivel 2 — `S19` e `S20` contra `RES-T-114` secao 3.2

| grade | argmax | segundo | corte | `Q` em ordem decrescente | cob. med. `10d` | cob. med. `7d` | veredito |
|---|--:|--:|--:|---|--:|--:|:-:|
| `S19` | 10 (esp. 10) | 7 (esp. 7) | 5 (esp. 5) | 1,82 / 1,52 / 1,50 / 1,16 / 1,12 / 1,07 / 1,07 | 0,688 | 0,504 | **BATE** |
| `S20` | 10 (esp. 10) | 7 (esp. 7) | 5 (esp. 5) | 1,40 / 1,32 / 1,31 / 1,12 / 1,06 / 1,06 / 1,00 | 0,688 | 0,542 | **BATE** |

O **empate exato de ponto flutuante** de `S20` entre `W = 1` e `W = 2`, que `RC-T-114`
reproduziu numa terceira implementacao independente, sai identico aqui:
`Q(1) = Q(2) = 1.0616740088105727`, separados so pelo desempate pelo `W` menor.

### 2.4 Ground truth nivel 3 — igualdade linha a linha contra `MED-T-114`

`MED-T-114` lido do bundle: 36.708 B, `sha256 22d5a540...` — **confere**. A reproducao das
secoes 0, 1 e 2 (a secao 3, "Sintese", nao e reproduzida porque nao acrescenta nada a T-115):
**554 linhas comparadas, 0 divergentes.** Inclusive as linhas `N1 — theta`, que dependem de
seed — o que confirma que `mulberry32` e o consumo de sorteios de `n1` sao bit a bit os mesmos.

Isto e o controle mais forte da entrega, e e mais forte que 2.2 e 2.3: prova que a copia e
**comportamentalmente identica** ao programa de T-114 sobre as 25 grades inteiras, e portanto
que qualquer diferenca medida daqui em diante vem da perturbacao e de nada mais.

## 3. O resultado — a medicao principal

`20` blocos de `200` seeds = **`4.000` seeds** por `(modelo, grade)`; o bloco `b` usa as seeds
`(b-1)*200 + 1` ate `b*200`. Amplitude `0,05 h`, meio passo do quantum de `horas()`.

| grade | modelo | fracao argmax INADMISSIVEL por `C2` (governante) | fracao `argmax == 10d` | media por bloco | `sigma` | min | max | `P25 < 0` | `P25 = 0` |
|---|---|--:|--:|--:|--:|--:|--:|--:|--:|
| `S19` | **M1** | **1,0000** | 1,0000 | 1,0000 | 0,0000 | 1,000 | 1,000 | 0 | 0 |
| `S19` | M2 | 1,0000 | 1,0000 | 1,0000 | 0,0000 | 1,000 | 1,000 | 0 | 0 |
| `S20` | M1 | 1,0000 | 1,0000 | 1,0000 | 0,0000 | 1,000 | 1,000 | 0 | 0 |
| `S20` | M2 | 1,0000 | 1,0000 | 1,0000 | 0,0000 | 1,000 | 1,000 | 0 | 0 |

Distribuicao do argmax sobre as 4.000 seeds, nos quatro casos: **`10d` em 4.000 de 4.000**. Nao
houve uma unica seed em que o argmax deixasse `W = 10d`, muito menos em que saisse do conjunto
`{7d, 10d}` que `C2` reprova. Nenhum `P25` perturbado foi zero ou negativo, como o pre-registro
1.4 antecipava: o menor `s` de `S19` e `0,1 h`, e `0,1 - 0,05 = 0,05 > 0`.

`Q(10d)` sob perturbacao, que e a grandeza que P4 previa:

| grade | modelo | media | `sigma` | min | max |
|---|---|--:|--:|--:|--:|
| `S19` | M1 | 1,82346 | **0,00420** | 1,8147 | 1,8345 |
| `S19` | M2 | 1,82362 | 0,00421 | 1,8147 | 1,8348 |
| `S20` | M1 | 1,40454 | **0,00260** | 1,3983 | 1,4111 |
| `S20` | M2 | 1,40444 | 0,00262 | 1,3981 | 1,4110 |

**A margem e 71 desvios-padrao.** Em `S19` a distancia do argmax ao segundo colocado e
`1,82 - 1,52 = 0,30`, e o desvio-padrao de `Q(10d)` sob a perturbacao e `0,00420`: a razao e
`71,4`. Em `S20` a margem e `1,40 - 1,32 = 0,08` e o desvio e `0,00260`, razao `30,8`. E por
isso que a fracao e `1,000` e nao `0,99`: a excursao maxima observada de `Q(10d)` em 4.000
seeds foi `1,8345 - 1,82346 = 0,0110` para cima e `0,0088` para baixo em `S19`, ambas cerca de
trinta vezes menores que a margem de `0,30`.

**Minhas predicoes P1 e P2 foram confirmadas, e isso nao e evidencia de nada** — eu ja sabia a
resposta por `RC-T-114` achado 3 antes de escreve-las, e declarei isso nas secoes 1.2 e 1.6.

### 3.1 O criterio de morte NAO dispara

Ele exige que **em menos de 50%** das seeds o argmax de `S19` permaneca inadmissivel por `C2`.
Medido: **`1,0000`** sob M1, amplitude `0,05 h`, 4.000 seeds. **NAO DISPARA**, e nao dispara com
a maior folga que o intervalo permite — o limiar e `0,50` e o medido e o maximo de `[0, 1]`.

### 3.2 M2 — o modelo que `agente-2` nomeou e nao mediu

M2 nao e cerimonia, e o agrupamento que ele produz nao e trivial. Os grupos de `n` identico por
instante, que M2 obriga a compartilhar um unico sorteio de arredondamento (celulas com
`s != null`), medidos e nao supostos:

```
S19 t=0: n=4:{3}          n=35:{5}     n=50:{7}  n=75:{10}
S19 t=1: n=13:{0.5,1,2}   n=16:{3}     n=46:{5}  n=63:{7}  n=86:{10}
S19 t=2: n=17:{0.5,1,2,3} n=45:{5}     n=64:{7}  n=79:{10}
S19 t=3: n=30:{0.5}       n=43:{1,2,3} n=64:{5}  n=88:{7}  n=100:{10}
S19 t=4: n=26:{0.5}       n=43:{1,2,3} n=61:{5}  n=86:{7}  n=100:{10}
S20 t=4: n=30:{1}         n=43:{2,3}   n=56:{5}  n=84:{7}  n=100:{10}
```

Em `S19` M2 agrupa ate **quatro** `W` num sorteio so (`t=2`, `n=17`), e agrupa em quatro dos
cinco instantes. Mesmo assim a fracao e identica a de M1, e **P3 foi confirmada pela razao que
eu havia escrito antes de medir**: `n(10d,t)` nunca coincide com o `n` de outro `W` — vale
`75/86/79/100/100` em `S19` e `86/79/100/100/100` em `S20` —, logo a celula do argmax recebe
sorteio proprio nos dois modelos, e o agrupamento so alcanca `W` pequenos, que estao a mais de
`0,6` de distancia em `Q` do topo.

**O que isso significa e menos do que parece, e digo agora.** M2 confirma M1 *nestas duas
grades*, e nao em geral: a insensibilidade vem de o argmax ter `n` unico, o que e propriedade
destas grades e nao do metodo. Numa grade em que o argmax compartilhasse `n` com o segundo
colocado, M1 e M2 poderiam divergir, e **nada aqui mede isso**.

### 3.3 O encaixe, premissa dedutiva de M2, foi conferido e nao suposto

`n(W,t)` nao-decrescente em `W`: **882 celulas conferidas** (as 25 grades, por instante, nos 6
pares de `W` adjacentes), **0 quebras de monotonia**. A deducao que sustenta M2 — janelas
encaixadas mais `n` igual implica conjunto igual, media pre-arredondamento igual e portanto
**um unico** evento de arredondamento — se sustenta em todas as celulas do dado.

## 4. Os controles — a medicao produz `1` e produz `nao-1`

Sem estes dois, um `1,0000` e indistinguivel de um instrumento travado.

### 4.1 C-zero — identidade a ruido nulo

Condicao pre-registrada: fracao **exatamente** `1,000`. Medido, nas quatro combinacoes de
`(grade, modelo)` com amplitude `0`: `1,000000` de inadmissivel e `1,000000` de `argmax == 10d`,
sobre 4.000 seeds cada. **OK nos quatro.** A perturbacao de amplitude nula e a identidade, e o
caminho perturbado reproduz o caminho nao perturbado.

### 4.2 C-sat — saturacao

Condicao pre-registrada: fracao **estritamente menor** que `1,000`. Amplitude `1.000 h`, muito
acima de qualquer `s` medido (que vive entre `0,1` e `50,5 h`):

| grade | fracao inadmissivel | estimativa pre-registrada `2/7` | `argmax == 10d` | `P25 < 0` | veredito |
|---|--:|--:|--:|---|:-:|
| `S19` | 0,2507 | 0,2857 | 0,1283 | 21.696 de 28.000 celulas-seed | **OK** |
| `S20` | 0,2632 | 0,2857 | 0,1295 | 21.847 de 28.000 celulas-seed | **OK** |

Distribuicao do argmax na saturacao, por `W`:

| grade | 0,5 * | 1 | 2 | 3 | 5 | 7 | 10 |
|---|--:|--:|--:|--:|--:|--:|--:|
| `S19` | 0,163 | 0,167 | 0,159 | 0,127 | 0,135 | 0,122 | 0,128 |
| `S20` | 0,171 | 0,143 | 0,149 | 0,142 | 0,132 | 0,134 | 0,130 |

O controle **passa**: a medicao produz `nao-1`, e portanto o `1,0000` de `0,05 h` e informacao e
nao um numero preso. A **estimativa** de `2/7 = 0,2857`, que eu havia separado da condicao,
errou por `0,035` e `0,022`, e o desvio nao e ruido de amostragem — ver a anomalia 7.4.

Os `P25 < 0` em cerca de `77%` das celulas-seed sao a patologia de sinal que P5 antecipou
por escrito antes de rodar. Ela **nao** foi corrigida: o `calcularQ` congelado foi usado como
esta, e nenhum piso foi imposto.

## 5. A escada de amplitude — secundaria, nunca veredito

M1, 4.000 seeds por degrau, os nove degraus pre-registrados no bundle. Nenhum degrau foi
acrescentado nem removido depois de ver numero.

| amplitude (h) | x o quantum (`0,1 h`) | `S19` inadmissivel | `S19` `argmax == 10d` | `S20` inadmissivel | `S20` `argmax == 10d` |
|--:|--:|--:|--:|--:|--:|
| **0,05** | 0,5 | **1,0000** | 1,0000 | **1,0000** | 1,0000 |
| 0,1 | 1 | 1,0000 | 1,0000 | 1,0000 | 1,0000 |
| 0,2 | 2 | 1,0000 | 1,0000 | 1,0000 | 1,0000 |
| 0,5 | 5 | 1,0000 | 1,0000 | 1,0000 | 0,9948 |
| 1 | 10 | 1,0000 | 1,0000 | 0,9483 | 0,8498 |
| 2 | 20 | 0,9507 | 0,8795 | 0,8217 | 0,6190 |
| 5 | 50 | 0,8205 | 0,6038 | 0,7392 | 0,4840 |
| 10 | 100 | 0,7362 | 0,4570 | 0,7057 | 0,4283 |
| 20 | 200 | 0,6935 | 0,3723 | 0,7258 | 0,4345 |

**Menor amplitude da escada em que `S19` cai abaixo de `0,50`: NENHUMA.** A escada nao alcanca
o ponto de virada da estatistica governante, e isso e o falseamento de P6 — anomalia 7.2. O que
a escada mostra:

- em `S19`, a inadmissibilidade sobrevive **inteira** ate `0,5 h`, isto e, ate `5x` o quantum e
  `10x` a amplitude que o instrumento justifica;
- `S20` e mais fragil, como a margem de `1,061x` contra `1,197x` ja fazia esperar: comeca a
  ceder em `1 h` (`0,9483`), enquanto `S19` so cede em `2 h` (`0,9507`);
- a partir de `5 h` a curva **achata** em vez de descer, e em `20 h` ainda esta em `0,69`
  contra o piso de `0,25` que C-sat mediu.

## 6. Os controles do papel secao 4 que NAO se aplicam

Shuffle, jitter `sigma = 0,1` e sensibilidade a binning **nao se aplicam**: nao ha medicao de
dependencia nesta tarefa — nem correlacao, nem informacao mutua, nem `R2`, nem qui-quadrado.
Digo isso em vez de omitir. O `jitter` do papel e, por coincidencia, quase o objeto desta
tarefa, e a diferenca importa: la ele e **controle** de artefato de discretizacao contra uma
medida de dependencia; aqui a perturbacao **e** a medicao, e o que faz o papel de controle sao
C-zero e C-sat.

O piso de 20 seeds do papel para dado simulado esta cumprido com folga: 20 blocos de 200 = 4.000
por celula de medicao, com `<theta> +/- sigma`, min e max sobre os blocos publicados na secao 3.
Registro a ressalva do proprio papel: com `M` realizacoes o percentil extremo resolvivel e
`1 - 1/M`; com 4.000 isso e `p99,975`, e o limiar de `0,50` e central, entao a resolucao sobra.
**Mas os 4.000 sorteios nao sao 4.000 realizacoes do fenomeno** — sao 4.000 sorteios sobre uma
unica serie `s`, que e uma unica realizacao da fila. O erro binomial de `0,008` que eles compram
mede a precisao do sorteio, nao a da fila.

`N1` de `RES-T-114` **nao foi recomputado**, como as Instrucoes mandam: o valor publicado e
`theta` medio `0,2470 +/- 0,0899`, min `0,110` (`S13`), max `0,400` (`S4`), e ele responde outra
pergunta. Ele reaparece aqui so como parte do ground truth de nivel 3, onde as 25 linhas
`N1 — theta` de `MED-T-114` sairam identicas.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 7.1 A estimativa analitica de `RC-T-114` achado 3 e alta por um fator `sqrt(3)`, e a causa e identificavel

`RC-T-114` achado 3 escreve: *"uma incerteza de `0,05 h` propaga para `Q` na ordem de `0,5%`,
isto e, cerca de `0,009` em `Q(10d) = 1,82`"*. Medido aqui:

| grade | `sigma(Q(10d))` medido | relativo medido | analitico com `sigma_U = 0,05/sqrt(3) = 0,0289` | analitico usando `0,05` como desvio |
|---|--:|--:|--:|--:|
| `S19` | 0,00420 | **0,2303%** | 0,00438 (0,2403%) | 0,00759 (0,4162%) |
| `S20` | 0,00260 | **0,1851%** | 0,00280 (0,1991%) | 0,00484 (0,3448%) |

**O que era esperado:** `~0,5%`, de `RC-T-114`. **O que foi observado:** `0,2303%` em `S19`.
**Por que e estranho:** e um fator `2,2`, e nao ruido — 4.000 seeds dao a `sigma` tres casas
estaveis. **O teste que distingue bug de fenomeno**, e ele e dedutivo e nao precisa de rodada
nova: em `S19`, `W = 10d`, a serie ordenada e `7,4 / 13,7 / 17,8 / 25 / 25`; com `m = 5` o
quantil tipo 7 cai **exatamente** sobre ordens estatisticas (`P25 = s[1] = 13,7`,
`P75 = s[3] = 25`), de modo que cada um carrega o desvio de **uma** celula. O desvio de
`U(-0,05; +0,05)` e `0,05/sqrt(3) = 0,0289`, **nao** `0,05`. Propagando em quadratura:
`sqrt((0,0289/13,7)^2 + (0,0289/25)^2) = 0,2403%`, contra `0,4162%` se alguem usar a
semi-amplitude no lugar do desvio. `0,4162%` arredonda para os `0,5%` publicados, e a razao
entre as duas colunas e exatamente `sqrt(3) = 1,7321`.

**A conclusao: `RC-T-114` achado 3 tratou a semi-amplitude do uniforme como se fosse o
desvio-padrao dele.** O residuo que sobra (`0,2403%` analitico contra `0,2303%` medido) tem
explicacao propria e ela e verificavel na mesma serie: `P75` cai sobre `s[3] = 25` num empate
com `s[4] = 25`, e depois da perturbacao a ordenacao poe em `s[3]` o **menor** dos dois valores
perturbados, cujo desvio e menor que o de uma celula isolada. Em `S20` ha **tres** valores `25`
e o efeito e maior, o que casa com o desvio relativo menor (`0,1851%` contra `0,1991%`).

**Isto nao muda nenhum veredito** — nem o de T-114, nem o meu: a margem continua sendo dezenas
de desvios, e o achado 3 fica **mais** forte com o numero corrigido, nao menos. Registro porque
o numero esta publicado num parecer aberto e porque `AGENTS.md` proibe numero sem fonte, nao
porque derrube coisa alguma. Nao resolvo nem retiro `RC-T-114`: isso e de outro papel.

### 7.2 P6 falseada — a escada nao alcanca a virada, porque existe um piso e eu nao o previ

Predisse que a fracao governante de `S19` cairia abaixo de `0,50` entre `1` e `5 h`. **Ela nao
cai em degrau nenhum da escada**, e em `20 h` — `200x` o quantum — ainda esta em `0,6935`.

**Por que eu errei, e o erro e conceitual e nao de calculo:** eu raciocinei como se ruido
grande levasse a fracao a zero. Ela nao vai a zero: vai ao **piso de sorteio**, que C-sat mediu
em `0,2507`. Com sete `W` elegiveis e dois reprovados por `C2`, um argmax puramente aleatorio ja
e inadmissivel em cerca de `1/4` das vezes. A curva desce de `1,00` ate `~0,25`, e a travessia
de `0,50` acontece **acima** de `20 h` e abaixo de `1.000 h` — fora da escada.

**Nao acrescentei degrau.** O manifesto proibe explicitamente ("nao acrescente degrau depois de
ver numero"), e acrescentar agora seria escolher instrumento vendo o resultado. A medicao que
falta esta proposta em `outbox/propostas.md`, com criterio de morte proprio.

### 7.3 As duas estatisticas divergem, e e por isso que as duas foram pre-registradas

Acima de `0,5 h` as colunas "inadmissivel" e "`argmax == 10d`" se separam, porque o argmax
escorrega de `10d` para `7d` — que `C2` tambem reprova. Em `S19` a `10 h`, `argmax == 10d` vale
`0,4570` (ja abaixo de `0,50`) enquanto a inadmissibilidade vale `0,7362`. **Se eu tivesse
pre-registrado so a formulacao "continua sendo `10d`" do objetivo, a escada teria uma virada em
`10 h`; com a formulacao "permanece inadmissivel por `C2`" do criterio de morte, nao tem.** As
duas estao no enunciado da tarefa, dizem coisas diferentes, e a secao 1.3 item 7 declarou antes
de medir qual governa. Em `0,05 h` as duas valem `1,0000` e a distincao nao muda nada — mas ela
so e inofensiva porque foi decidida antes.

### 7.4 Na saturacao, os `W` com `m = 4` sao argmax com mais frequencia que os com `m = 5`

**O que era esperado:** `2/7 = 0,2857`, sob a hipotese de argmax uniforme entre os sete `W`.
**O que foi observado:** `0,2507` em `S19` e `0,2632` em `S20`, e uma distribuicao de argmax
visivelmente nao uniforme. **Por que e estranho:** com ruido de `1.000 h` sobre valores de no
maximo `50,5 h`, a serie e essencialmente ruido puro e nada deveria distinguir um `W` de outro.

**O padrao, medido:** em `S19`, os tres `W` com `m = 4` (`0,5`, `1`, `2` — a celula do primeiro
instante e nula) recebem `0,163 / 0,167 / 0,159`, e os quatro com `m = 5` recebem
`0,127 / 0,135 / 0,122 / 0,128`. Em `S20`, o unico `W` com `m = 4` (`0,5`) recebe `0,171`, o
maior da linha, e os seis com `m = 5` ficam entre `0,130` e `0,149`. **A correlacao com `m` e
perfeita nas duas grades.** Como `C2` reprova `7d` e `10d`, que sao ambos `m = 5`, a massa
extra dos `m = 4` sai justamente do lado inadmissivel — e e por isso que `0,2507` fica abaixo de
`2/7`.

**O teste que distingue bug de fenomeno, e ele nao foi feito:** medir a distribuicao de
`P75/P25` de amostras `U(-1000, 1000)` de tamanho 4 contra tamanho 5, sem nenhuma cadeia
envolvida. O mecanismo plausivel e que com `m = 5` o quantil tipo 7 cai sobre ordens
estatisticas exatas enquanto com `m = 4` interpola, mudando a cauda da razao — **mas eu nao
medi isso e nao afirmo que seja a causa.** Reporto a correlacao observada e a hipotese, nesta
ordem, e nao promovo a segunda. Nao afeta o resultado: C-sat e um controle de "produz nao-1", e
a condicao dele era `< 1,000`, nao `= 2/7`.

### 7.5 A insensibilidade de `Q` ao minimo, vista de outro angulo

Em `S19`, `W = 3d`, a serie e `0,1 / 39,2 / 50,5 / 45,4 / 45,4` e `A(3d) = 505` sai inteiro do
unico minimo `s = 0,1 h` (`RES-T-114` secao 7.3). Sob a mesma perturbacao de `0,05 h`,
`Q(3d) = 1,158` fica **numericamente identico** nos tres cenarios extremos (minimo em `0,05`,
em `0,10` e em `0,15`), porque `P25` e `P75` nunca tocam o extremo — enquanto `A(3d)` vai de
`336,3` a `1.011`, um fator de **`3,01x`**. Nao e achado sobre `Q`: e a propriedade que `Q` tem
**por definicao** (`RES-T-107` secao 1.3), agora com um numero ao lado. Ela e a base da secao 11.

## 8. O que a medicao NAO autoriza a concluir

- **Nao confirma a leitura de `RES-T-114` secao 3.2.** Mede uma coisa so: que o quantum de
  `horas()` nao move o argmax. A pergunta "o que esse episodio significa" continua aberta;
- **Nao responde a `RC-T-114` achado 1** — que o episodio positivo e a recuperacao de uma parada
  de `64,04 h` da propria agenda, e nao a inundacao de fila que `RES-T-114` secao 7.5 declara.
  Sobreviver a perturbacao **nao enfraquece** aquele achado em nada: um efeito pode ser
  numericamente robusto e ainda assim viver no regime errado. As duas coisas sao ortogonais, e
  digo isso porque a tentacao de ler robustez como validacao e exatamente o vicio que `R-01`
  registra;
- **Um `1,0000` aqui NAO e confirmacao independente do teste de `agente-2`.** Mesmo modelo de
  ruido, mesma familia de gerador, mesmo objeto, mesma cadeia. O que esta entrega acrescenta
  esta enumerado na secao 1.6 item 2 e nao inclui "confirmacao independente";
- **Nao generaliza para outras grades.** `S19` e `S20` sao `4` dos `5` instantes em comum e um
  unico episodio (`RES-T-114` secao 3.3); o efeito desaparece em `G3`, que tem 26 instantes;
- **M2 nao valida M1 em geral** — so nestas duas grades, e pela razao especifica da secao 3.2;
- **A escada nao e afirmacao sobre robustez em geral.** Ela mede uma serie, num modelo de ruido,
  numa grade. Nada nela autoriza dizer que "resultados deste instrumento toleram `5x` o
  quantum";
- **Nao promove claim, nao integra entrega, nao resolve nem retira `RC-T-114`**, nem corrige a
  secao 7.2 de `RES-T-114`: o menor conserto que `RC-T-114` achado 3 propoe e do executor de
  T-114 pela devolucao.

## 9. Classificacao (papel, secao 8)

**Estado de execucao: `passou`. Rigor alcancado: R2.**

`passou` significa **apenas** que a execucao satisfez o criterio pre-registrado: a fracao
governante em `S19`, sob M1, a `0,05 h`, sobre 4.000 seeds, deu `1,0000` contra um limiar de
`0,50`; e os seis controles passaram (verbatimidade 19 de 19, ground truth nivel 1 com 68 de 68,
nivel 2 nas duas grades, nivel 3 com 554 linhas e 0 divergencias, encaixe com 882 celulas e 0
quebras, C-zero exato, C-sat `< 1,000`). **Nao e hipotese provada e nao e claim confirmado.**

R2 e o teto, por dois motivos somados: replay determinista sobre **uma** realizacao da fila, sem
replica independente do processo gerador; e ruido **reconstruido** sob prior plano, nao medido —
a serie pre-arredondamento nao existe neste bundle e esta declarada como referencia nao
resolvida no manifesto de montagem.

Predicoes: **P1, P2, P3 e P5 (condicao) confirmadas** — e as tres primeiras sem valor
probatorio, porque informadas por `RC-T-114`. **P4 confirmada em ordem de grandeza e falseada em
valor** (previa `~0,009`, medi `0,00420`), com a causa identificada na secao 7.1. **P5
(estimativa) errada** por `0,035`, com a causa na secao 7.4. **P6 falseada**, com a causa na
secao 7.2 — e ela e minha, nao herdada.

## 10. Limitacoes e o que ficou fora do escopo

1. **Uma realizacao.** A cadeia congelada e um unico historico da fila. Tudo aqui e sobre ela;
2. **Um episodio.** `S19` e `S20` compartilham 4 de 5 instantes e sao a mesma familia de `S17` e
   `S18` (`RES-T-114` secao 3.3). Nao ha replicacao e nao pode haver: o dado tem um episodio;
3. **Ruido reconstruido, nao medido.** O prior plano sobre `[s-0,05; s+0,05]` e a hipotese
   correta para arredondamento por `Math.round`, mas continua sendo hipotese. A medicao exata —
   comparar o replay arredondado com `media_recente_ms` — exigiria instrumentar `vazaoAsOf`, o
   que romperia o ground truth de nivel 3 e mudaria o objeto;
4. **M1 e M2 sao os dois extremos**, e o modelo verdadeiro esta entre eles quando `n` difere mas
   as janelas se sobrepoem parcialmente. Nao interpolei, e o manifesto ja declarava isso como
   referencia nao resolvida;
5. **A escada nao alcanca a virada** da estatistica governante (secao 7.2), e eu nao acrescentei
   degrau. Proposto em `outbox/propostas.md`;
6. **O mecanismo de 7.4 nao foi medido** — so a correlacao com `m` foi;
7. **`C2`, `Q`, `C3` e o desempate vieram herdados** de `RES-T-106`, `RES-T-107` e `RES-T-113`,
   que estao sob pareceres abertos (`RES-T-114` secao 1.7 declara a cadeia). Se alguma dessas
   definicoes cair, o objeto que T-115 perturba muda e este resultado cai junto;
8. **`S17` e `S18` nao foram medidos.** Eles tem o SEGUNDO colocado inadmissivel e nao o argmax;
   a tarefa nomeia `S19` e `S20` e eu nao alarguei o escopo.

## 11. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? SIM.**

**A estrutura abstrata:** *um resultado de selecao produzido por um instrumento que quantiza a
grandeza selecionada deve ser testado reconstruindo a incerteza de quantizacao sob prior plano e
re-executando a selecao; a robustez e a razao entre a margem de selecao e o desvio propagado.*

**A frente candidata, nomeada:** `T-116` (criada na mesma rodada que esta, de `PROP-T-114`), que
mede se `C1` muda a selecao de `C3` sobre `A(W)`, com o mesmo instrumento e as mesmas 25 grades.

**O custo real de testar: quase zero.** O instrumento esta congelado, o ground truth ja e
conferido em tres niveis, e `perturbar` desta entrega vale como esta — trocar `Q` por `A` na
ordenacao e a unica mudanca.

**O risco de falsa analogia, e ele e alto e mensuravel:** `A(W) = max/min` e governado pelo
**minimo**, enquanto `Q = P75/P25` foi construida para o ignorar. A secao 7.5 mede a diferenca
na mesma celula: sob a mesma perturbacao de `0,05 h`, `Q(3d)` de `S19` nao se move (`1,158` nos
tres cenarios extremos) e `A(3d)` varia de `336,3` a `1.011`, fator `3,01x`. **Portanto a
conclusao de T-115 NAO transfere — a predicao para `A` e a oposta.** O que transfere e o
**metodo**, e transferir a conclusao seria exatamente a falsa analogia que esta secao existe
para nomear. Transferencia gera hipotese, nao prova.

## 12. Preflight

`npm run research:preflight` rodado ao final da rodada; o resultado esta na linha de fecho da
rodada. Nada nesta entrega escreve fora de `research/tarefas/T-115/outbox/`.

## 13. O que este resultado NAO afirma

- nao afirma que `C2` deve continuar existindo como etapa separada;
- nao afirma que o episodio de `S19`/`S20` e representativo do regime de fila;
- nao afirma que `RES-T-114` esta certo, nem que `RC-T-114` esta errado — corrige um numero
  auxiliar do achado 3 (secao 7.1) e deixa os tres achados de pe;
- nao afirma que a serie `s` seja robusta a qualquer perturbacao: mede uma amplitude
  governante e nove degraus, numa serie, num modelo;
- nao afirma originalidade: o portao de precedencia registrou que a precedencia relevante e
  **interna** e esta em `RC-T-114` achado 3, e que esta e uma corrida de confirmacao
  pre-registrada.
