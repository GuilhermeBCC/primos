---
id: RES-T-124
tipo_documento: operacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-124
ator: agente-1
---

# T-124 — a distribuicao de `P25(W, seed)` por degrau, sem passar pelo argmax

## 1. PRE-REGISTRO

Escrito **antes da primeira conta**, como manda `instrucoes.md` secao 7. A regiao fecha na
sentinela `<!-- FIM-PRE-REGISTRO -->` e o `sha256` dela vai publicado **abaixo** da sentinela
(`RC-T-117` achado 2 mediu que publicar acima quebra a reproducao do proprio hash).

### 1.1 Hipotese

**Se** o mergulho que `RES-T-121` observou em `f19` entre `80` e `160 h` for propriedade da
**serie** — isto e, da distribuicao de `P25(W, seed)` sob a escada de ruido —, **entao** ele
aparece tambem numa estatistica de `P25` que **nao passa por `ordenar`**, **porque** `f19` e
uma contagem de argmax, e argmax e funcao da *ordem* dos sete `Q`, enquanto `P25` e um quantil
do multiconjunto de um unico `W` e nao le nenhum outro `W`.

**Se** o mergulho for do `argmax`, **entao** as quatro estatisticas de `P25` sao monotonas (ou
constantes) nos cinco degraus e nao ha extremo interior nenhum.

### 1.2 Predicao, item por item, declarando o que e deducao do bundle e o que e aposta

O bundle contem `MED-T-121` secao 7, que publica `meio` e `neg` por `W` e por degrau em D1.
Como `meio + neg` **e** a contagem de `P25 < 0`, eu **ja sei** `fneg(W)` nas 35 celulas de D1
antes de medir. Declaro isso, e separo:

| item | status | predicao |
|---|---|---|
| `fneg(W)` em **D1**, 35 celulas | **deducao** do bundle (`MED-T-121` sec. 7) | reproduz `meio + neg` por igualdade exata de inteiros; **monotona crescente** em `k` nos sete `W` |
| cinco totais `P25<0 /28.000` em D1 | **deducao** (`RES-T-121` sec. 3) | `3.816 / 7.213 / 11.677 / 15.137 / 17.484` |
| `fneg(W)` em **D2, I3, I4** | **aposta** | monotona crescente, proxima de D1, sem extremo interior |
| `fneg2` em qualquer conjunto | **aposta**, com uma parte dedutiva | monotona crescente (aposta); `fneg2 <= min(fneg(7), fneg(10))` por inclusao de eventos (deducao logica, nao aposta) |
| `m25(W)` | **aposta**, com um argumento | **monotona decrescente** em `k`, nao constante. Razao: com `m = 5` instantes, `quantil7(v, 0,25)` tem `h = (5-1)*0,25 = 1`, logo `P25` e **exatamente a 2a menor** das cinco observacoes — uma estatistica de ordem, nao a media da amostra. Sob ruido simetrico de media zero e amplitude crescente, o valor esperado da 2a menor de cinco **cai**. A expectativa nula de constancia das Instrucoes sec. 4 vale para a *media* da amostra, nao para uma estatistica de ordem dela; registro a divergencia aqui, **antes** de medir, e o desvio da constancia sera reportado como esperado e nao como anomalia |
| `med25(W)` | **aposta** | mesma direcao de `m25`, decrescente, e mais robusta que ela |
| `nulo` nas 35 celulas | **deducao** (`MED-T-121` sec. 7) | `0` em toda parte; qualquer `null` e anomalia (papel, sec. 7) |
| `zero` nas 35 celulas | **deducao** (`MED-T-121` sec. 7) | `0` em toda parte |
| C-zero (`A = 0`) | **deducao** (`RES-T-117` sec. 5) | `m25 = med25 = P25` nao perturbado: `43,65 / 45,40 / 45,40 / 39,20 / 22,50 / 18,70 / 13,70 h`; desvio entre blocos **exatamente `0`**; `fneg(W) = 0` nos sete; `fneg2 = 0` |
| `f19` em D1 e D2 (nivel 3) | **deducao** (`MED-T-121` sec. 6 e 9) | D1 `0,4005 / 0,2517 / 0,2025 / 0,1950 / 0,2090`; D2 `0,3927 / 0,2435 / 0,2102 / 0,2180 / 0,2268` |
| Q1 — extremo interior | **aposta** | **nao havera** extremo interior em nenhuma das quatro, sob a regra dos dois conjuntos. Em `fneg` isso ja e quase deducao em D1 (a monotonia acima); em `m25`, `med25` e `fneg2` e aposta |
| Q2 — criterio de morte | **aposta** | **dispara**. Se as quatro forem monotonas, `k*` cai na borda e `P` e a diferenca ate o unico vizinho; nao ha razao para `D` (dispersao de conjunto) encolher em relacao a `f19` so por trocar de ponto de medida, ja que o denominador de seeds e o mesmo |

### 1.3 Expectativa nula de cada estatistica (Instrucoes sec. 4), declarada antes de medir

| estatistica | expectativa nula | desvio que interessa |
|---|---|---|
| `fneg(W)` | **monotonia crescente** em `k` (ruido simetrico crescente empurra massa para baixo de zero) | extremo interior = quebra de monotonia |
| `fneg2` | **monotonia crescente** em `k`, pela mesma razao | extremo interior = quebra de monotonia |
| `m25(W)` | as Instrucoes dizem **constancia**; registro que a minha expectativa e **monotonia decrescente**, pelo argumento da 2a estatistica de ordem (sec. 1.2). As duas vao avaliadas e a divergencia vai reportada | extremo interior sob *qualquer* das duas leituras |
| `med25(W)` | idem `m25` | idem |

### 1.4 Criterio de sucesso

A tarefa **nao tem** criterio de sucesso que promova nada. Ela e apoiada como **medicao** se os
seis niveis de ground truth passarem (Instrucoes sec. 9) e os dois controles pre-registrados
(C-zero, C-sat) e os dois modelos nulos (N1, N2) forem publicados. `passou` significa apenas
que a execucao satisfez o pre-registro — nao e hipotese provada nem claim (papel, sec. 8).

### 1.5 Criterio de morte, com as quatro ambiguidades ja fechadas pela montagem

Estatistica **primaria: `fneg2`** (Instrucoes sec. 3.1, fixada na montagem antes de existir
numero). Nao a troco depois de ver nada.

- `D = max_k |fneg2(D1, k) - fneg2(D2, k)|`, sobre `k = 0..4`; `k_D` e onde o maximo ocorre;
- `k*` = `argmin` de `fneg2` sobre os cinco degraus **em D1**;
- `P` = **a menor** das diferencas `fneg2(vizinho) - fneg2(k*)` sobre os vizinhos de `k*` em
  `{k*-1, k*+1}` que existirem. Borda tem um vizinho so, e usa esse;
- **veredito: a tarefa falha se `D > P`.** Publico `D`, `P`, `D/P` e `k_D` por extenso;
- `P <= 0` (minimo empatado ou acima do vizinho): `P` nao positivo, o criterio **dispara**, e a
  razao vai declarada — profundidade nao positiva e ausencia de efeito, nao efeito pequeno;
- o criterio e avaliado e publicado tambem sobre `m25`, `med25` e `fneg` (por `W`), mas
  **o veredito le `fneg2`**;
- `0,0230` e `0,0075` entram como **referencia de `f19`** para a comparacao de razao
  sinal-ruido, e **nao** como limiares sobre `fneg2`. A constante do criterio e `P`, medida
  nesta execucao;
- erro amostral: para `fneg`/`fneg2`, `sqrt(p(1-p)/n)` **no `p` medido daquela celula**, com `p`
  e `n` declarados (`RC-T-121` achado 3: `0,0079` e o erro em `p = 0,5` e superestima nos `p`
  desta faixa). Para `m25`/`med25`, em horas, uso `sigma_bloco / sqrt(20)` sobre os 20 blocos e
  **nao** chamo isso de erro binomial.

**Se o criterio disparar, a atribuicao de Q1 fica INDECIDIDA** — nao "e do argmax"
(Instrucoes sec. 4). Nao levo a tarefa a `falhou`: entrego em `resultado_entregue` e a transicao
terminal e do `revisor-critico`.

### 1.6 Casos de borda que eu antecipo

1. **`k*` na borda.** Se as quatro forem monotonas, `k*` e `k = 0` (crescentes) ou `k = 4`
   (decrescentes) e `P` usa o unico vizinho. Registro a monotonia explicitamente;
2. **`P <= 0`.** So ocorre se `k*` empatar com o vizinho; nesse caso o criterio dispara por
   regra ja escrita acima;
3. **`P25 === 0`.** Borda `Q = Infinity`. `MED-T-121` sec. 7 mede `zero = 0` nas 35 celulas; se
   aparecer, e anomalia e vai reportada antes de interpretada (papel, sec. 7);
4. **`P25 === null` (`m = 0`).** Nao entra em `m25`/`med25` e nao conta como negativa em `fneg`;
   o denominador reduzido vai declarado na celula. Esperado: zero em toda parte;
5. **`m` diferente de 5 em algum `W`.** O argumento da "2a menor de cinco" da secao 1.2 depende
   de `m = 5`. Publico `m` por `W` e, se algum `W` tiver `m != 5`, digo qual estatistica de ordem
   `quantil7(v, 0,25)` e naquele `m` — sem reescrever a predicao ja congelada;
6. **Custo do modelo nulo N1.** Regra pre-registrada, herdada das Instrucoes sec. 10: meco o
   relogio de parede de **uma** realizacao completa (os cinco degraus) e extrapolo por 20. Se a
   extrapolacao passar de **10 minutos**, baixo o nulo para **1.000 seeds por degrau** e declaro
   o denominador reduzido em **toda** tabela do nulo. A decisao e por relogio, nunca por numero
   medido;
7. **Empate no `argmax`/`argmin`.** Desempate pelo menor `k`, e o empate vai declarado.

### 1.7 Rigor pretendido

**R2.** Medicao pre-registrada, com criterio de morte falseavel, seis niveis de ground truth
contra numero congelado, dois controles e dois modelos nulos — mas sobre **uma unica** cadeia de
eventos congelada e **uma unica** grade (`S19`), sem replicacao independente de dataset. Nao
subo disso e nao promovo claim.

### 1.8 O que eu NAO vou fazer

- nao chamo `refinar()`, nao acrescento degrau, nao mexo na escada de cinco;
- nao troco a estatistica primaria depois de ver numero;
- nao apresento como achado novo `fneg(W)` em D1 nem os cinco totais: sao ground truth;
- nao cito a assintota perto de `1e8 h` de `RC-T-117` achado 1, que e medicao do revisor;
- nao chamo nenhum valor de C-sat de "piso" nem de "saturacao" (`RC-T-117` achado 1);
- nao conto o guarda de aritmetica de intervalo como nivel de verificacao nesta faixa
  (`RC-T-121` achado 1);
- nao resolvo, retiro nem contesto nenhum `RC-*`;
- nao escrevo fora da `outbox/`.

<!-- FIM-PRE-REGISTRO -->

### 1.9 Pino do pre-registro

Calculado por `outbox/codigo/pino-preregistro.js`, que fecha a regiao na **linha inteira**
`<!-- FIM-PRE-REGISTRO -->` acima e normaliza `CRLF -> LF` antes do digest (papel, sec. 6).
Este valor esta **abaixo** da sentinela e por isso nao entra na regiao que ele autentica:

```
regiao:    9200 B, 132 linhas (do primeiro byte ate o LF que fecha a linha da sentinela)
convencao: LF (CRLF normalizado antes do digest)
sha256:    a1f77524c9b13c60b87a8fd0f630a81eb4b92967ded168e3ce765991f4d8c4e5
```

Regenerar: `node outbox/codigo/pino-preregistro.js`

---

## 1-bis. REENTREGA DE 2026-10-05 — o que mudou, e por que

**Esta e a segunda versao de `RES-T-124`.** A primeira (`agente-1`, 2026-09-07) foi bloqueada pelo
parecer `RC-T-124` (`bloqueante`) e reaberta pelo `diretor` (evento `000013` de `T-124`) para
reentrega de redacao **sem experimento novo**. A reentrega foi montada e executada por
`agente-4`. O campo `ator: agente-1` do cabecalho fica como esta porque o cabecalho esta
**dentro** da regiao pinada do pre-registro (do primeiro byte ate a sentinela), e reescreve-lo
quebraria o pino; esta nota e a errata desse campo. A v1 integral esta congelada no bundle da
reentrega, em `bundle/arquivos/research/tarefas/T-124/outbox/resultado.md`
(sha256 `15fb9a05fb4a0ce4c267e24b8217471d285df3908732b786d7213129c3cc9cab`).

**O que NAO mudou (item R5 das Instrucoes):** a medicao. `outbox/tabelas/medicao.txt` e
`outbox/codigo/medir-p25.js` estao byte a byte iguais aos da v1 — conferido por
`sha256sum outbox/tabelas/medicao.txt outbox/codigo/medir-p25.js`, que devolve
`0b6ddd6d...` e `b646f2f1...`, os mesmos do manifesto de montagem. A regiao de pre-registro nao
foi tocada: `node outbox/codigo/pino-preregistro.js` devolve `a1f77524...`, `9200 B`, 132 linhas.
`medir-p25.js` nao foi rodado nesta volta.

**O que mudou:**

| item | onde | o que |
|---|---|---|
| R1 | nova sec. 9-bis.1 | tabela do piso de deteccao de Q1 por curva, em D1 e D2, contra a fracao de `f19` |
| R2 | nova sec. 9-bis.2 | `argmin` de `f19` em D1, D2, I3, I4 sob a mesma regra dos dois conjuntos |
| opcional | nova sec. 9-bis.3 | Q1 sobre o residuo afim, pre-registrado na montagem, com a anomalia que ele produziu |
| R3 | sec. 7 (um paragrafo), 8.2 (nota), 10 e 15 | a atribuicao ao `argmax` sai; a atribuicao fica **INDECIDIDA** |
| R4 | sec. 13 | limitacao em **amplitude** |
| R7 | sec. 11.1, 12 e 14 | as duas reguas de N1; o placar de Q1 separado em 14 + 8 |
| R6 | sec. 15 e 16 | `OP-663` / `OP-672` carregados por esta reentrega; ponteiro de `OP-658` |

Todo numero novo desta versao sai de **um** programa, que le **somente** numeros ja publicados
em duas copias congeladas do bundle (`medicao.txt` v1 e `RES-T-169`), confere o `sha256` delas
antes de ler e aborta se divergir:

```
node outbox/codigo/derivar-piso-e-argmin.js > outbox/tabelas/piso-e-argmin.txt
```

Ele imprime primeiro a conferencia da propria leitura: **72 de 72** conferencias batem (os dez
valores de `f19` D1/D2 da sec. 4 contra `RES-T-169` sec. 4; as dez celulas de `fneg2` D1/D2 da
sec. 9 contra a sec. 10; o `D` e o `k_D` das 22 curvas recomputados da sec. 9 contra a sec. 12;
os quatro passos de `fneg2` contra a sec. 12.1b; os quatro `argmin` de `f19` de `RES-T-169`
recomputados da sec. 4 dele contra a sec. 5). **Isso confere a leitura e a aritmetica, nao a
medicao** — que nao foi rodada de novo (papel, sec. 3, `OP-447`).

## 2. ACEITE E INTEGRIDADE DO BUNDLE

Conferido **antes** de qualquer conta (papel, sec. 1). Os tres `sha256` que as Instrucoes
nomeiam batem, e o programa os reconfere sozinho a cada execucao:

| fonte | caminho no bundle | `sha256` esperado | obtido |
|---|---|---|---|
| cadeia congelada (UNICA entrada de dado) | `arquivos/.../T-114/outbox/tabelas/cadeia_congelada.csv` | `af09e376…13ca2919` | CONFERE |
| instrumento herdado | `arquivos/.../T-121/outbox/codigo/localizar-minimo.js` | `30828ce3…17b9a1e1` | CONFERE |
| saida bruta de T-121 (ground truth 1, 2, 4) | `arquivos/.../T-121/outbox/tabelas/medicao.txt` | `43bcb85f…deb56cf2c` | CONFERE |
| saida bruta de T-114 (ground truth 6) | `arquivos/.../T-114/outbox/tabelas/medicao.txt` | `22d5a540…d08ac964` | CONFERE |

Objetivo unico, criterio de morte pre-registrado presente, `outbox` com allowlist declarada,
nenhum conflito bloqueante aberto. **Aceito.** Nao consultei nada fora do bundle depois do
congelamento.

## 3. O INSTRUMENTO

`outbox/codigo/medir-p25.js`, copia de `COD-T-121` com **uma** subtracao e **uma** adicao:
`main()` foi trocada, e o bloco `NOVO em T-124` foi acrescentado depois do trecho herdado.
As linhas `3..889` de `localizar-minimo.js` entram byte a byte entre as sentinelas
`@HERDADO-INICIO` / `@HERDADO-FIM`.

`refinar()` **nao foi chamada**: a escada esta fechada em cinco degraus. A secao 1e da saida
bruta mede que a declaracao continua byte a byte igual a da fonte.

**Verbatimidade e MEDIDA, nao afirmada** (papel, sec. 2). Cinco rotas, e as cinco vao
publicadas inclusive a que devolve `false`:

| rota | contra | resultado |
|---|---|---|
| 1 | `COD-T-114` (`1a4f5859…`) | **PASSOU** — 19 de 19 declaracoes identicas |
| 1b | `COD-T-115` (`3cf2d859…`) | **`false`**, e isso e o comportamento correto dela — ver 1d |
| 1c | `COD-T-117` (`ad57efb2…`) | **PASSOU** |
| 1d | conciliacao de 1b | **PASSOU** — o conjunto acusado por 1b e EXATAMENTE o conjunto declarado como modificado por T-121 (`fracao`, `medirBlocos`), nem mais nem menos |
| 1e | `COD-T-121` (`30828ce3…`) | **PASSOU** — rota A: 887 linhas comparadas, 0 divergentes; rota B: 52 de 52 declaracoes identicas |

`MED-T-121` sec. 1d ja registrava que 1b devolve `false` por limite do extrator herdado e nao
por defeito. **Reproduzo essa conciliacao e nao a apresento como achado novo.** Quatro
declaracoes (`extrairDeclaracao`, `saidaNaoPerturbada`, `diagnosticoPorW`, `extrairPorChaves`)
sao conferidas pelo extrator de chaves porque o herdado nao fecha nelas — parentese ou colchete
solto dentro de comentario —, e o programa **diz** onde caiu para o de recurso em vez de trocar
em silencio.

`quantil7` e `calcularQ` **nao foram reimplementadas**: o codigo novo as chama. `P25(W, seed)`
e literalmente o campo `p25` que `calcularQ` devolve.

## 4. GROUND TRUTH — os seis niveis, e os seis passaram

Regenerar tudo: `node outbox/codigo/medir-p25.js`. Saida bruta integral em
`outbox/tabelas/medicao.txt`.

| nivel | o que confere | resultado |
|---|---|---|
| **1** | as **35 celulas** de `fneg` em D1 contra `meio + neg` de `MED-T-121` sec. 7, por igualdade **exata de inteiros** | **PASSOU**, 35 de 35 |
| **2** | os cinco totais `P25<0 /28.000` de `RES-T-121` sec. 3 | **PASSOU**, `3.816 / 7.213 / 11.677 / 15.137 / 17.484` |
| **3** | `f19` (V0) nos cinco degraus, em D1 e D2 | **PASSOU** — D1 `0,4005 / 0,2517 / 0,2025 / 0,1950 / 0,2090`, D2 `0,3927 / 0,2435 / 0,2102 / 0,2180 / 0,2268`, ao ultimo algarismo publicado |
| **4** | `zero = 0` e `nulo = 0` nas 35 celulas | **PASSOU** — zero em toda parte, nos dois |
| **5** | `medirBlocosDesloc(desloc = 0)` contra `medirBlocos` em `A = 40 h` | **PASSOU** — `0.400500` nos dois, IDENTICO |
| **6** | saida nao perturbada, linha a linha contra `MED-T-114` | **PASSOU** — 62 linhas comparadas, 0 divergentes |

O nivel 1 e o que carrega a tarefa, e vale mais que uma tabela de referencia comum: a rota de
`MED-T-121` e `diagnosticoPorW`, **herdada verbatim**; a rota daqui e `quatro`, **codigo novo**.
Duas rotas independentes sobre as mesmas seeds devolvem o mesmo inteiro nas 35 celulas.

**Nenhum `null` e nenhum `P25 === 0` apareceu**, em nenhuma das 140 celulas medidas (5 degraus
x 7 `W` x 4 conjuntos). Os denominadores de `m25` e `med25` sao portanto **4.000 em toda
celula**, iguais aos de `fneg`, e nao ha celula com denominador reduzido a declarar.

**O guarda de aritmetica de intervalo nao foi rodado e nao e contado como nivel.**
`RC-T-121` achado 1 (parecer `maior` ABERTO) mede que ele e inerte acima de `18,7 h`, e a
errata de `RES-T-121` sec. 13 ja o reclassificou como confirmacao de regime. Toda esta escada
comeca em `40 h`.

## 5. OS CONTROLES

### 5.1 C-zero — amplitude `0`

Sob `A = 0`, `P25(W, seed)` e **bit a bit identico em todas as 4.000 seeds** nos sete `W`
(coluna "P25 distintos": `1` em todos), e os sete `m25` reproduzem a coluna de `P25` nao
perturbado que `RES-T-117` sec. 5 publica: `43,65 / 45,40 / 45,40 / 39,20 / 22,50 / 18,70 /
13,70 h`. `fneg(W) = 0` nos sete e `fneg2 = 0`, como previsto — os sete `P25` nao perturbados
sao positivos.

**Um ponto sobre a forma do controle, e ele muda o proprio controle.** O pre-registro (1.2)
dizia "desvio-padrao entre blocos **exatamente `0`**". Medindo assim, o controle **reprova dado
correto**: em 5 dos 7 `W` o `sd` entre os 20 blocos deu entre `5,3e-15` e `1,4e-14` sobre blocos
cujos valores sao **bit a bit iguais** (`max|b - b0| = 0`, `1` valor distinto entre os 20). A
causa nao esta no dado: a media de 20 doubles identicos, somados em sequencia e divididos por
20, nao devolve o mesmo double de volta, e a diferenca de 1 ulp reaparece como `sd` da ordem de
`1e-14`. A forma **exata** de medir "identico em todas as seeds" e contar valores distintos, e e
essa a coluna que decide na tabela publicada; o `sd` fica ao lado como numero informativo.
Isto e correcao da **minha** forma de medir, feita antes de qualquer interpretacao (papel,
sec. 3), e nao alteracao do pre-registro, que continua com o `sha256` que tinha.

### 5.2 C-sat — amplitude `1.000 h`

Publicado na secao 8 da saida bruta. `fneg` entre `0,7370` e `0,8017` nos sete `W`;
`fneg2 = 0,6382` (`2.553` de `4.000`); `m25` entre `-236,95` e `-319,04 h`.

**Nao chamo nenhum destes valores de piso nem de saturacao.** `RC-T-117` achado 1 (`OP-500`),
parecer `maior` ABERTO e congelado neste bundle, mede que `0,2507` nao e piso nem saturacao, e a
assintota que o revisor mediu e medicao dele — nao a reproduzo e nao a cito.

## 6. AS QUATRO ESTATISTICAS

Publicadas **todas as quatro**, nos **cinco degraus**, nos **sete `W`**, nos **quatro
conjuntos** — secao 9 da saida bruta, 140 linhas por conjunto para as tres por `W` mais 5 por
conjunto para `fneg2`. Publicar as quatro e o que impede escolher a estatistica depois de ver
qual tem o mergulho mais bonito.

A **primaria e `fneg2`**, fixada na montagem (Instrucoes sec. 3.1) antes de existir numero.
Nao a troquei.

`fneg2` por degrau, nos dois conjuntos que decidem (denominador `4.000`, erro `sqrt(p(1-p)/n)`
**no `p` medido**, nunca `0,0079`):

| `k` | `A` (h) | `fneg2` D1 | contagem | erro no `p` medido | `fneg2` D2 | contagem | erro | `\|D1-D2\|` |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 0 | 40 | 0,1345 | 538 | 0,0054 | 0,1340 | 536 | 0,0054 | 0,0005 |
| 1 | 56,569 | 0,2712 | 1.085 | 0,0070 | 0,2600 | 1.040 | 0,0069 | 0,0112 |
| 2 | 80 | 0,3892 | 1.557 | 0,0077 | 0,3837 | 1.535 | 0,0077 | 0,0055 |
| 3 | 113,137 | 0,4740 | 1.896 | 0,0079 | 0,4660 | 1.864 | 0,0079 | 0,0080 |
| 4 | 160 | 0,5280 | 2.112 | 0,0079 | 0,5275 | 2.110 | 0,0079 | 0,0005 |

Os dois conjuntos que **informam** e a dispersao entre os quatro — a informacao que `T-121` nao
tinha e que `RES-T-121` sec. 8 pede por escrito:

| `k` | `A` (h) | D1 | D2 | I3 | I4 | `sd` entre os quatro | amplitude max-min |
|--:|--:|--:|--:|--:|--:|--:|--:|
| 0 | 40 | 0,1345 | 0,1340 | 0,1388 | 0,1355 | 0,0018 | 0,0048 |
| 1 | 56,569 | 0,2712 | 0,2600 | 0,2850 | 0,2780 | 0,0092 | 0,0250 |
| 2 | 80 | 0,3892 | 0,3837 | 0,3992 | 0,3882 | 0,0057 | 0,0155 |
| 3 | 113,137 | 0,4740 | 0,4660 | 0,4860 | 0,4705 | 0,0074 | 0,0200 |
| 4 | 160 | 0,5280 | 0,5275 | 0,5480 | 0,5305 | 0,0084 | 0,0205 |

`I3` e `I4` **nao entram** no criterio de morte, e nao entraram: acrescenta-los depois de ver os
numeros seria mudar o teste.

## 7. Q1 — EXISTE EXTREMO INTERIOR?

Regra de leitura declarada antes de medir: ha extremo interior **somente se** o mesmo tipo de
extremo cair no **mesmo `k` interior** (`k` em `{1,2,3}`) em **D1 e em D2**.

**Resposta: NAO. Em nenhuma das 22 curvas.**

| grupo | curvas | `argmin` D1 = D2 | `argmax` D1 = D2 | monotonia em D1 |
|---|--:|---|---|---|
| `m25`, sete `W` | 7 | `k = 4` (borda) nas 7 | `k = 0` (borda) nas 7 | **decrescente** nas 7 |
| `med25`, sete `W` | 7 | `k = 4` (borda) nas 7 | `k = 0` (borda) nas 7 | **decrescente** nas 7 |
| `fneg`, sete `W` | 7 | `k = 0` (borda) nas 7 | `k = 4` (borda) nas 7 | **crescente** nas 7 |
| `fneg2` (PRIMARIA) | 1 | `k = 0` (borda) | `k = 4` (borda) | **crescente** |

**Curvas com extremo interior: `0` de `22`.** Todas as 22 sao **estritamente monotonas** nos
cinco degraus, e os dois conjuntos que decidem concordam em todas. Nenhum empate ocorreu — o
desempate pelo menor `k` que o pre-registro previa nao precisou ser exercido em nenhuma curva.

**Corrigido na reentrega (R3, R7).** A v1 dizia aqui: *"`f19` tem `argmin` em `k = 3` ...
**`P25` nao tem mergulho nenhum**, em nenhuma das quatro leituras, em nenhum dos sete `W`, em
nenhum dos dois conjuntos que decidem."* As duas metades da frase vinham de testes diferentes
(`RC-T-124` achado 2), e a segunda tomava largura de cobertura por peso de evidencia (achado 3).
O que a medicao sustenta:

- **`f19` tem `argmin` em `k = 3` so em D1.** Sob a mesma regra dos dois conjuntos aplicada as
  22 curvas acima, `f19` **nao** tem extremo interior: `k = 3` em D1, `k = 2` em D2 (sec. 9-bis.2);
- **o `0` de `22` e `0` de `8` informativas.** As catorze curvas de `m25`/`med25` sao dominadas
  pela tendencia afim da maquinaria de quantil (sec. 11.2; `RES-T-168` mede que a forma fechada
  generaliza as 25 grades de `T-114`), e o "nao ha extremo interior" delas informa sobre a
  maquinaria, nao sobre a serie. As oito informativas sao `fneg` nos sete `W` e `fneg2`;
- **"nao ha extremo interior" vale so acima do piso de deteccao desta escada**, que esta acima da
  feature de `f19` em todas as 22 curvas (sec. 9-bis.1). Nao e "a serie nao tem mergulho".

## 8. Q2 — O CRITERIO DE MORTE

Avaliado sobre D1 e D2 e **somente** sobre eles.

### 8.1 A primaria, `fneg2` — o veredito le esta linha

```
D  = max_k |fneg2(D1,k) - fneg2(D2,k)| = 0,0112, em k_D = 1 (A = 56,569 h)
k* = argmin de fneg2 em D1 = 0 (A = 40 h)  -->  BORDA
vizinhos de k*: k = 1, diferenca 0,1367   (unico vizinho)
P  = 0,1367
D / P = 0,08
```

**`D <= P`. O criterio de morte NAO dispara.**

Para comparacao, a referencia de `f19` que a propria `tarefa.md` cita: `0,0230 / 0,0075 =
3,07`. Aqui a razao e `0,08` — duas ordens de grandeza abaixo, e do lado certo de `1`.

### 8.2 Uma ressalva que eu levanto contra o meu proprio numero

`k*` caiu na **borda** de uma curva monotona. Nao ha bacia: `P` nao e profundidade de minimo,
e o degrau da ponta — e nesta medicao ele e o **maior** dos quatro passos (`0,1367`, contra
`0,1180`, `0,0847` e `0,0540`). Ou seja, `D / P = 0,08` le a razao sinal-ruido no ponto **mais
favoravel** da curva, e publicar so esse numero seria escolher o melhor ponto depois de ver a
curva.

O enunciado conservador da mesma pergunta usa o **passo minimo**:

```
passo minimo em modulo: 0,0540 (de k = 3 para k = 4)
D / passo minimo = 0,21          (contra D/P = 0,08)
```

Nos **dois** enunciados a dispersao de conjunto fica abaixo do sinal degrau-a-degrau, e por
folga: `4,8x` no enunciado do criterio, `4,7x` no conservador. O veredito nao depende de qual
dos dois se leia — e por isso os dois vao publicados.

A montagem antecipou este caso por escrito (Instrucoes sec. 6 item 3: *"Se `k*` cair na borda
ele tem um vizinho so, e `P` usa esse. O fato de o minimo ser de borda vai registrado em
separado, porque responde Q1 com 'nao ha extremo interior' — e isso e resposta, nao falta de
resposta"*). E o que aconteceu.

**Nota da reentrega.** O "por folga" acima e folga de `D` contra o **degrau** da curva. Isso e o
que o criterio de morte da `tarefa.md` mede, e ele continua nao disparando. Mas nao e o piso de
deteccao de Q1: o menor desvio que produziria extremo interior numa curva com tendencia e o
**passo** que precisa ser vencido, nao o ruido, e esse piso esta acima da feature de `f19` em
todas as curvas (sec. 9-bis.1). Q2 diz que ha resolucao **para o degrau**; nao diz que ha
resolucao **para a anomalia** (`RC-T-124` achado 1). A v1 usou o primeiro para licenciar o
segundo na sec. 10, e essa sec. foi reescrita.

### 8.3 As secundarias

Medidas e publicadas nas 21 curvas (secao 12.2 da saida bruta). **`0` de `21` disparam**, e as
21 concordam com a primaria. `D/P` entre `0,00` e `0,29`.

Primaria e secundarias **nao discordam**, entao nao ha discordancia a reportar como achado — e
a concordancia nao autoriza trocar de primaria, que continua sendo `fneg2`.

## 9. OS MODELOS NULOS

### 9.1 N1 — serie gaussiana casada, 20 realizacoes

Casamento verificado por `W`: media, desvio-padrao populacional, numero de instantes e
**mascara de `null` exata** batem nos sete `W`. Escada identica, mesmas seeds de perturbacao de
D1, mesmo `M1`, denominador **cheio de 4.000** (o piloto de uma realizacao levou `0,1 s`, a
projecao para 20 deu `2,7 s` contra o teto pre-registrado de `600 s`, entao a reducao para
1.000 seeds **nao** foi acionada).

**Sob N1, as 22 curvas continuam monotonas e sem extremo interior** — mesma direcao, mesmo
`argmin`, mesmo `argmax` que na serie real.

⚠️ Com `M = 20` realizacoes o percentil extremo resolvivel e `0,95`. Nada afirmo em `p99`.

### 9.2 N2 — produto das marginais, so para `fneg2`

| conjunto | maior `|excesso|` sobre os cinco degraus | sinal |
|---|--:|---|
| D1 | 0,0029 | negativo nos cinco |
| D2 | 0,0063 | tres negativos, dois positivos |
| I3 | 0,0054 | positivo nos cinco |
| I4 | 0,0042 | dois negativos, tres positivos |

Todos os 20 excessos ficam **abaixo do erro amostral de `fneg2` na celula** (`0,0054` a
`0,0079`), com uma excecao no limite (D2, `k = 1`: excesso `0,0063` contra erro `0,0069`).
Leitura: **nao ha dependencia detectavel** entre `P25(7)` e `P25(10)` neste `n` — nao "os dois
sao independentes". O padrao de sinal e inconsistente entre conjuntos (D1 todo negativo, I3
todo positivo), que e a assinatura de ruido de conjunto e nao de dependencia estavel.

## 9-bis. OS DOIS ANTECEDENTES DA ATRIBUICAO, MEDIDOS (reentrega, R1, R2 e o opcional)

Todos os numeros desta secao: `node outbox/codigo/derivar-piso-e-argmin.js`, saida integral em
`outbox/tabelas/piso-e-argmin.txt` (secoes 1 a 4 dela). As definicoes foram fixadas no manifesto
de montagem da reentrega **antes** do calculo.

### 9-bis.0 A feature de `f19`, por conjunto

`P_f19 = min(f19(k*-1), f19(k*+1)) - f19(k*)` no `argmin` interior `k*`; fracao =
`P_f19 / (max - min)` da curva de `f19` naquele conjunto. D1 e D2 da sec. 4 da saida bruta;
I3 e I4 de `RES-T-169` sec. 4.

| conjunto | `f19`, `k = 0..4` | `argmin` | `P_f19` | amplitude | fracao |
|---|---|--:|--:|--:|--:|
| D1 (decide) | 0,4005 / 0,2517 / 0,2025 / 0,1950 / 0,2090 | 3 | 0,0075 | 0,2055 | **3,65 %** |
| D2 (decide) | 0,3927 / 0,2435 / 0,2102 / 0,2180 / 0,2268 | 2 | 0,0078 | 0,1825 | **4,27 %** |
| I3 (informa) | 0,3945 / 0,2372 / 0,1968 / 0,2000 / 0,2092 | 2 | 0,0032 | 0,1977 | 1,62 % |
| I4 (informa) | 0,3912 / 0,2402 / 0,2087 / 0,2010 / 0,2105 | 3 | 0,0077 | 0,1902 | 4,05 % |

O `3,65 %` de D1 e o mesmo que `RC-T-124` e `OP-663` usam; reproduz.

### 9-bis.1 R1 — o piso de deteccao de Q1, por curva

Q1 decide por **sinal de diferenca finita**. Numa curva estritamente monotona, criar um extremo
interior exige vencer um **passo**, nao o ruido. Tres numeros por curva, nomeados para nao repetir
a confusao que `OP-672` mediu (dois numeros com o mesmo nome):

- **`piso_min`** — o menor `|passo|` a vencer para criar **minimo** interior (`k` em `{1,2,3}`):
  numa curva crescente, os passos que **chegam** em `k` (`s1, s2, s3`); numa decrescente, os que
  **saem** de `k` (`s2, s3, s4`). E a definicao de `OP-672` (*"menor passo que chega a uma
  posicao interior"*), estendida ao sentido da curva;
- **`piso_max`** — o analogo para **maximo** interior;
- **`global`** — `min_j |s_j|`, o "passo minimo" da sec. 12.1b da saida bruta.

**As oito curvas informativas, D1** (as 22, em D1 e D2, estao em `piso-e-argmin.txt` sec. 3):

| curva | sentido | amplitude | `piso_min` | `piso_min`/amp | `piso_max`/amp | `global`/amp | `D` (sec. 12) | `piso_min`/`D` |
|---|---|--:|--:|--:|--:|--:|--:|--:|
| `fneg2` (**PRIMARIA**) | crescente | 0,3935 | 0,0848 | **21,55 %** | 13,72 % | 13,72 % | 0,0112 | 7,6 |
| `fneg`, `W = 0,5` | crescente | 0,5445 | 0,0615 | 11,29 % | 22,35 % | 11,29 % | 0,0085 | 7,2 |
| `fneg`, `W = 1` | crescente | 0,5162 | 0,0393 | **7,61 %** | 23,58 % | 7,61 % | 0,0115 | 3,4 |
| `fneg`, `W = 2` | crescente | 0,5347 | 0,0542 | 10,14 % | 21,86 % | 10,14 % | 0,0060 | 9,0 |
| `fneg`, `W = 3` | crescente | 0,6265 | 0,1310 | 20,91 % | 14,21 % | 14,21 % | 0,0173 | 7,6 |
| `fneg`, `W = 5` | crescente | 0,4792 | 0,0891 | 18,59 % | 12,71 % | 12,71 % | 0,0030 | 29,7 |
| `fneg`, `W = 7` | crescente | 0,3968 | 0,0730 | 18,40 % | 10,33 % | 10,33 % | 0,0130 | 5,6 |
| `fneg`, `W = 10` | crescente | 0,3190 | 0,0557 | 17,46 % | 11,07 % | 11,07 % | 0,0082 | 6,8 |

As catorze de `m25`/`med25` (decrescentes nas catorze): `piso_min`/amp de `19,33 %` a `20,13 %`,
`global`/amp de `13,35 %` a `14,32 %` em D1.

**Resumo, D1 e D2:**

| | D1 | D2 |
|---|--:|--:|
| fracao de `f19` (9-bis.0) | 3,65 % | 4,27 % |
| `fneg2`: `piso_min`/amp | 21,55 % (`5,90x` a fracao de `f19`) | 20,91 % (`4,89x`) |
| `fneg2`: `min(piso_min, piso_max)`/amp | 13,72 % | 15,63 % |
| 22 curvas, `piso_min`/amp: min / mediana / max | 7,61 / 19,50 / 21,55 % | 8,97 / 19,51 / 21,57 % |
| 22 curvas, `global`/amp: min / mediana / max | 7,61 / 13,72 / 14,32 % | 8,97 / 13,66 / 15,63 % |
| melhor das 8 informativas (`piso_min`/amp) | `fneg W=1`, 7,61 % (`2,09x`) | `fneg W=2`, 8,97 % (`2,10x`) |
| curvas com `piso_min`/amp **abaixo** da fracao de `f19` | **0 de 22** (0 de 8 informativas) | **0 de 22** (0 de 8) |
| idem com `min(piso_min, piso_max)` | 0 de 22 | 0 de 22 |

**Criterio de morte do achado 1 de `OP-663`** (cai se o `piso_min` da primaria em D1 ficar abaixo da
fracao de `f19` em D1): **NAO disparou.** `21,55 %` contra `3,65 %`. Nenhuma das leituras de
sensibilidade inverte: nem em D2, nem com `min(piso_min, piso_max)`, nem na melhor das 22 curvas.

**Confronto com o parecer, por extenso.** O `21,6 %`, o `5,9x`, o `7,6 %` da melhor curva e o
`2,1x` de `RC-T-124` reproduzem. Duas divergencias, nenhuma muda veredito:

1. `RC-T-124` publica para `m25`/`med25` a faixa `13,3 %` a `14,3 %`, que e a do `global`
   (`13,35 %` a `14,32 %` aqui), enquanto para `fneg` publica o `piso_min`. Sob a definicao de
   `OP-672` aplicada as catorze curvas decrescentes, o `piso_min` delas e `19,33 %` a `20,13 %`. A
   tabela do parecer mistura as duas definicoes; a mediana de `13,8 %` que ele publica nao bate
   exatamente com nenhuma das duas medianas consistentes (`19,50 %` e `13,72 %`);
2. `RES-T-124` v1 sec. 12.1b imprime o passo `2 -> 3` de `fneg2` como `0,0847`; recomputado das
   celulas publicadas da sec. 9 (`0,4740 - 0,3892`) da `0,0848`. E arredondamento de valores nao
   arredondados na v1, e o programa o aceita dentro de `1,5e-4` (conferencia `(c')`).

**O que a tabela diz**, e so isto: com o passo que esta escada impoe, nenhuma das 22 curvas de
`P25` poderia mostrar um extremo interior com a fracao de amplitude que `f19` tem — **nem com
ruido zero**, porque o piso e `3,4x` a `227x` o `D` da curva (sec. 3 de `piso-e-argmin.txt`). O
"`0` de `22`" da sec. 7 e, portanto, compativel com a serie **ter** e **nao ter** uma feature
desse tamanho.

### 9-bis.2 R2 — o `argmin` de `f19` sob a mesma regra dos dois conjuntos

| conjunto | papel | `argmin` | interior? |
|---|---|--:|:-:|
| D1 | decide | 3 | sim |
| D2 | decide | 2 | sim |
| I3 | informa (`RES-T-169`) | 2 | sim |
| I4 | informa (`RES-T-169`) | 3 | sim |

Regra (a mesma das 22 curvas de `P25`, pre-registro e sec. 7): extremo interior **somente se** cair
no mesmo `k` interior em D1 **e** D2. `k = 3` contra `k = 2`: **`f19` nao tem extremo interior sob
essa regra.** I3 e I4 nao entram na regra; informam que a divisao e `2 x 2` (`{D1, I4} = 3`,
`{D2, I3} = 2`), como `RES-T-169` sec. 5 ja publicou. `RC-T-169` (`maior`, **aberto**) contesta a
leitura que `RES-T-169` faz desse `2 x 2` e o recuo para "mais seeds por conjunto"; aqui ele e
citado e nao e resolvido nem enfraquecido — esta secao so usa os quatro `argmin`, que `RC-T-169`
nao contesta. O `argmax` de `f19` e de borda (`k = 0`) em D1 e D2.

**Criterio de morte do achado 2 de `OP-663`** (cai se D1 e D2 derem o mesmo `k` interior): **NAO
disparou.**

### 9-bis.3 Opcional pre-registrado: Q1 sobre o residuo afim — e a anomalia que ele produziu

**Pre-registrado no manifesto da reentrega, antes do calculo:** ajuste afim de `f` contra
`k = 0..4` por minimos quadrados, residuo `r(k)`; extremo interior do residuo **somente se** o
mesmo tipo cair no mesmo `k` interior em D1 e D2; aplicado identicamente a `f19` e as oito
informativas.

**Observado** (`piso-e-argmin.txt` sec. 4):

| curva | `argmin` D1/D2 | `argmax` D1/D2 | extremo interior nos dois | `max_k abs(r_D1 - r_D2)` |
|---|--:|--:|---|--:|
| `f19` | 2 / 1 | 0 / 0 | **nao** | 0,0083 |
| `fneg2` | 4 / 4 | 2 / 2 | max em `k = 2` | 0,0057 |
| `fneg`, `W = 0,5` / `1` / `2` | 1 / 1 | 0 / 0 | min em `k = 1` (nas tres) | 0,0064 / 0,0091 / 0,0054 |
| `fneg`, `W = 3` / `5` / `7` / `10` | — | 2 / 2 | max em `k = 2` (nas quatro) | 0,0080 / 0,0026 / 0,0031 / 0,0047 |

**8 de 8** curvas informativas de `P25` tem extremo interior no residuo; `f19` **nao** tem.

**Por que e estranho, antes de interpretar (papel, sec. 7):** lido pela regra do `objetivo`, isto
inverteria a v1 — o extremo "apareceria em `P25`" e nao em `f19`. Mas um residuo afim de uma curva
monotona **curva** (concava ou com joelho) tem extremo interior por construcao, sem feature
localizada nenhuma. O teste que distingue: aplicar o mesmo residuo ao **nulo N1** da v1, que nao
tem estrutura de serie nenhuma.

**O controle — e ele NAO estava pre-registrado; acrescentei-o depois de ver a linha acima, e o
declaro assim:** o residuo afim da **media** sob N1 (sec. 13.1 e 13.2 da saida bruta) reproduz o
mesmo extremo, no mesmo `k`, nas **oito** curvas: `fneg2` `argmax k = 2`; `fneg` `W = 0,5/1/2`
`argmin k = 1`; `fneg` `W = 3/5/7/10` `argmax k = 2` (`piso-e-argmin.txt`, linhas "residuo N1").
Pela leitura pre-registrada da v1 para N1 (*"extremo interior que aparece TAMBEM em N1 e
propriedade da maquinaria de quantil sob ruido, nao da serie"*), os oito extremos de residuo sao da
**curvatura da maquinaria**, nao da serie.

**Leitura:** o residuo afim **nao** e o teste que `RC-T-124` pedia como "alternativa mais forte".
Ele troca o piso de passo por um vies de curvatura, e o vies e grande: os residuos das oito
curvas de `P25` tem amplitude (`max - min` sobre `k`) de `0,0548` a `0,1014` nos dois conjuntos,
contra `max |r_D1 - r_D2|` de `0,0026` a `0,0091` (linha de resumo da sec. 4 de
`piso-e-argmin.txt`). Este resultado
**nao** entra na atribuicao, nem a favor nem contra. Um residuo contra o **nulo** (medida menos
`<N1>`, celula a celula) seria a forma que remove a curvatura; nao foi pre-registrado e nao foi
feito — vai como proposta.

## 10. A ATRIBUICAO

**Reescrita na reentrega (R3).** A v1 concluia *"o mergulho e do `argmax`, nao da serie"*. Essa
frase sai. A v1 congelada no bundle a preserva.

A regra e literal do `objetivo`: *"a atribuicao do mergulho e da serie se o extremo aparecer em
`P25` ... e e do argmax se aparecer so em `f19`"*. Ela tem **dois antecedentes**, e a sec. 9-bis
mediu os dois:

| antecedente | o que exige | medido | estabelecido? |
|---|---|---|:-:|
| a ausencia em `P25` e resultado | Q1 capaz de ver, em `P25`, uma feature do tamanho da de `f19` | piso da primaria `21,55 %` da amplitude contra `3,65 %`; `0` de `22` curvas com piso abaixo da feature (9-bis.1) | **nao** |
| a presenca em `f19` | `f19` com extremo interior sob a mesma regra dos dois conjuntos | `argmin` `k = 3` em D1, `k = 2` em D2 (9-bis.2) | **nao** |

Os dois criterios de morte de `OP-663` foram avaliados e **nenhum disparou**. Pela regra fixada no
manifesto de montagem da reentrega e pelo pre-registro 1.5 da v1 (falta de resolucao), a saida e:

**A ATRIBUICAO FICA INDECIDIDA.** Nao ha, por ora, mergulho estabelecido a atribuir, e esta escada
nao teria como ver em `P25` um mergulho daquele tamanho se ele existisse.

**Tentei refutar esta leitura nos dois sentidos:**

- *contra* a indecisao, procurei nos numeros congelados uma curva de `P25` com piso abaixo da
  feature — o que tornaria a ausencia resultado. Nao ha: a melhor e `fneg W = 1` em D1, `2,09x`
  acima (9-bis.1). Procurei `f19` estabelecida por outra regra que nao fosse escolhida depois: a
  unica pre-registrada e a dos dois conjuntos, e ela reprova;
- *contra* a explicacao rival de `RC-T-124` (*"nao existe mergulho estabelecido em lugar nenhum;
  os dois resultados sao o mesmo resultado: nenhum dos dois instrumentos resolve a questao nesta
  escada"*), procurei o que a excluiria: uma curva de poder (injetar em `fneg2` uma anomalia de
  amplitude conhecida e ver onde a regra dos dois conjuntos a recupera). Nao existe no material, e
  9-bis.1 e o limite analitico dela com ruido zero. **Os numeros nao excluem a rival**; sao
  compativeis com ela.

**O que continua de pe da v1** (`RC-T-124`, "O que nao caiu"): toda a medicao; as 22 curvas sao
estritamente monotonas e os dois conjuntos que decidem concordam nelas; Q2 nao dispara (`D/P =
0,08`); o placar do pre-registro. O que caiu e so a frase de atribuicao.

**O que isto NAO diz:**

- **nao** diz que o mergulho de `f19` e do `argmax`, nem que e da serie;
- **nao** diz que o mergulho de `f19` nao existe. Diz que nao esta estabelecido sob a regra que a
  propria tarefa usa, e `RES-T-121` sec. 7.1 e `RES-T-169` ja mediam a mesma instabilidade
  (`|D1 - D2| = 0,0230` contra profundidade `0,0075`; `sd` entre quatro conjuntos `0,0087`);
- **nao** promove nem retira claim nenhum.

## 11. ANOMALIAS E ACHADOS, REPORTADOS ANTES DE INTERPRETADOS (papel, sec. 7)

### 11.1 O nulo casado e a medida concordam dentro de `1,1` erro-padrao da media do nulo — com pouca resolucao (titulo corrigido na reentrega)

**Esperado:** N1 destroi a estrutura temporal e o multiconjunto exato da serie, preservando so
media, desvio e mascara de `null` por `W`. Se `P25` lesse alguma coisa da estrutura, `<fneg2>`
sob N1 divergiria da medida.

**Observado:**

| `k` | `A` (h) | `<fneg2>` sob N1 | `fneg2` em D1 | diferenca | `sd` do nulo | diferenca em `sd` |
|--:|--:|--:|--:|--:|--:|--:|
| 0 | 40 | 0,1310 | 0,1345 | +0,0035 | 0,0521 | 0,07 |
| 1 | 56,569 | 0,2685 | 0,2712 | +0,0028 | 0,0482 | 0,06 |
| 2 | 80 | 0,3857 | 0,3892 | +0,0035 | 0,0353 | 0,10 |
| 3 | 113,137 | 0,4680 | 0,4740 | +0,0060 | 0,0249 | 0,24 |
| 4 | 160 | 0,5246 | 0,5280 | +0,0034 | 0,0173 | 0,20 |

**Corrigido na reentrega (R7b, `RC-T-124` achado 4).** A v1 escrevia aqui que a serie i.i.d.
*"reproduz a curva medida dentro de um quarto do proprio ruido"* e chamava isso de estranho. A
regua estava errada. A quantidade comparada e a **media** de 20 realizacoes, cujo erro e
`sd/sqrt(20)`; e o `sd` do nulo e bem mais largo que o erro da propria medicao. As duas reguas lado
a lado (`piso-e-argmin.txt` sec. 5):

| `k` | diferenca | `sd` do nulo | dif/`sd` | `sd/sqrt(20)` | dif/(`sd/sqrt(20)`) | erro binomial da medicao | `sd` / erro binomial |
|--:|--:|--:|--:|--:|--:|--:|--:|
| 0 | +0,0035 | 0,0521 | 0,07 | 0,0116 | 0,30 | 0,0054 | 9,7 |
| 1 | +0,0027 | 0,0482 | 0,06 | 0,0108 | 0,25 | 0,0070 | 6,9 |
| 2 | +0,0035 | 0,0353 | 0,10 | 0,0079 | 0,44 | 0,0077 | 4,6 |
| 3 | +0,0060 | 0,0249 | 0,24 | 0,0056 | 1,08 | 0,0079 | 3,2 |
| 4 | +0,0034 | 0,0173 | 0,20 | 0,0039 | 0,88 | 0,0079 | 2,2 |

(A diferenca em `k = 1` sai `+0,0027` de `0,2712 - 0,2685`; a v1 publicou `+0,0028`, arredondando
a diferenca de valores nao arredondados.)

**Leitura corrigida:** a medida fica **dentro de `1,1` erro-padrao da media do nulo**, com as
**cinco diferencas de mesmo sinal** (positivas), e o `sd` do nulo e de `2,2x` a `9,7x` o erro
binomial da propria medicao — entao este teste tem **pouca resolucao**, e concordar dentro dele e o
que baixa resolucao produz, nao um achado. Nada disto derruba a sec. 9.1: as curvas do nulo
continuam monotonas, que e o uso que sustenta Q1 e que nao depende da regua.

**O teste que distingue mecanismo de coincidencia:** e a secao 11.2, que chega ao mesmo lugar
**sem simulacao nenhuma**.

### 11.2 A deriva de `m25` e uma constante da maquinaria de quantil — POST-HOC

**Declaro que esta secao NAO estava no pre-registro.** A linearidade so ficou visivel depois da
medicao. Ela e hipotese **gerada** por este resultado, nao confirmada por ele, e vai roteada
como proposta e nao como conclusao.

O pre-registro (1.2) previa `m25` **decrescente** e nao constante, contra a expectativa de
constancia das Instrucoes sec. 4, pelo argumento de que com `m = 5` instantes
`quantil7(v, 0,25)` tem `h = (5-1)*0,25 = 1` e `P25` e **exatamente a 2a menor** das cinco — uma
estatistica de ordem, nao a media. Isso se confirmou: `m25(W=7)` vai de `+7,96 h` em `A = 40 h`
a `-32,85 h` em `A = 160 h`.

O que **nao** estava previsto e o quanto: a deriva e **afim em `A`**, com `R2 >= 0,999958` nos
sete `W`. E a inclinacao e previsivel **de forma fechada, sem nenhum parametro da serie**: com
`E[U_(j)]` de `n` uniformes em `(-1,1)` igual a `2j/(n+1) - 1`, interpolado no `h = (m-1)/4` que
`quantil7` usa, a previsao e `-0,3000` para os `W` com `m = 4` e `-1/3` para os com `m = 5`.

| `W` | `m` | inclinacao medida | previsto so pela maquinaria | diferenca | `R2` |
|--:|--:|--:|--:|--:|--:|
| 0,5 | 4 | -0,3022 | -0,3000 | -0,0022 | 1,000000 |
| 1 | 4 | -0,2841 | -0,3000 | +0,0159 | 1,000000 |
| 2 | 4 | -0,3048 | -0,3000 | -0,0048 | 1,000000 |
| 3 | 5 | -0,3346 | -0,3333 | -0,0012 | 0,999958 |
| 5 | 5 | -0,3224 | -0,3333 | +0,0110 | 0,999988 |
| 7 | 5 | -0,3402 | -0,3333 | -0,0069 | 0,999999 |
| 10 | 5 | -0,3262 | -0,3333 | +0,0071 | 0,999998 |

**Por que e forte:** a previsao nao e um numero so — ela preve valores **diferentes** para os
dois grupos, e **quais**. Os tres `W` com `m = 4` caem em `[-0,3048; -0,2841]`; os quatro com
`m = 5` caem em `[-0,3402; -0,3224]`. **Os dois intervalos nao se tocam**, e cada grupo cerca a
sua constante. Uma coincidencia teria de acertar a separacao alem do valor.

**A leitura, e o limite dela:** isto atribui a **deriva de `m25`** a maquinaria de quantil sob
ruido uniforme, sem envolver a serie. Nao atribui `fneg` nem `fneg2`, que sao fracoes e nao
medias, e para as quais nao derivei forma fechada nenhuma. E convergente com 11.1 por uma rota
independente — 11.1 e simulacao, 11.2 e constante fechada contra regressao —, mas as duas medem
a **mesma direcao**, nao a mesma quantidade.

### 11.3 Um controle pre-registrado que reprova dado correto

Secao 5.1: `sd === 0` sobre blocos bit a bit identicos devolve `1e-14`, nao `0`. Medido em 5 dos
7 `W` desta execucao. Corrigido antes de qualquer interpretacao, e a correcao esta no
instrumento e na tabela publicada. Vai roteado como oportunidade, porque a armadilha e
reutilizavel e nao e desta tarefa.

## 12. CONFRONTO COM O PRE-REGISTRO — o que acertei e o que errei

Publicado inteiro, inclusive o que errei, porque o pre-registro so vale se o placar dele for
lido depois (papel, sec. 7).

| item pre-registrado (1.2) | previsto | medido | placar |
|---|---|---|---|
| `fneg(W)` em D1, 35 celulas | reproduz `meio + neg` exato | reproduz, 35 de 35 | **acertei** (era deducao) |
| cinco totais em D1 | os cinco inteiros | os cinco | **acertei** (era deducao) |
| `fneg` em D2/I3/I4 monotona crescente | sim | sim, nos tres | **acertei** (era aposta) |
| `fneg2` monotona crescente | sim | sim, nos quatro conjuntos | **acertei** (era aposta) |
| `fneg2 <= min(fneg(7), fneg(10))` | sim | sim, nas 20 celulas | **acertei** (era deducao logica) |
| `m25` monotona **decrescente**, nao constante | sim, pelo argumento da 2a ordem | sim, nos sete `W` e nos quatro conjuntos | **acertei**, e contra a expectativa de constancia que as Instrucoes sec. 4 declaravam |
| `med25` decrescente | sim | sim | **acertei** |
| `nulo` e `zero` zerados | sim | zero em 140 celulas | **acertei** (era deducao) |
| C-zero: sete `P25` publicados | sim | sim | **acertei** (era deducao) |
| C-zero: `sd` entre blocos exatamente `0` | sim | `1e-14` em 5 de 7 — a **forma de medir** estava errada, nao o dado | **errei a forma**, ver 5.1 e 11.3 |
| `f19` em D1 e D2 | os dez valores | os dez | **acertei** (era deducao) |
| **Q1** — nao havera extremo interior | nao havera | `0` de `22` curvas | **acertei** (era aposta) |
| **Q2** — o criterio **dispara** | dispara | **NAO dispara**, `D/P = 0,08` | **ERREI** |

**Nota da reentrega sobre a linha de Q1 (R7a, `RC-T-124` achado 3).** O "`0` de `22`" conta como
22 testes o que sao **catorze curvas dominadas pela tendencia afim da maquinaria de quantil**
(`m25` e `med25`; sec. 11.2, e `RES-T-168` mede que a forma fechada generaliza as 25 grades de
`T-114`) mais **oito informativas** (`fneg` nos sete `W` e `fneg2`). O placar informativo e `0` de
`8`. E o acerto da aposta vale so **acima do piso de deteccao** desta escada (sec. 9-bis.1): com o
piso medido, "nao havera extremo interior" era previsivel pela tendencia das curvas, nao pela
serie.

**O erro de Q2, por extenso.** Eu previ disparo com o argumento de que "nao ha razao para `D`
encolher so por trocar de ponto de medida, ja que o denominador de seeds e o mesmo". O argumento
estava certo sobre `D` e errado sobre `P`: `D` de fato **nao** encolheu muito (`0,0112` aqui
contra `0,0230` de `f19`, o mesmo tipo de grandeza), mas `P` **cresceu duas ordens** (`0,1367`
contra `0,0075`). O que muda entre as duas estatisticas nao e o ruido — e o sinal. `f19` tinha
de resolver a profundidade de uma bacia rasa; `fneg2` so tem de resolver o degrau de uma curva
monotona, que e um sinal muito maior. **Eu tratei o denominador comum de seeds como se fixasse
os dois lados da razao, e ele so fixa um.**

## 13. LIMITACOES E O QUE FICOU FORA DO ESCOPO

- **uma cadeia, uma grade.** Tudo aqui e `S19` sobre uma unica cadeia de eventos congelada. Sem
  replicacao independente de dataset. `RC-T-114` achado 1 corrige a caracterizacao do regime do
  episodio `S19`/`S20` — o episodio e a recuperacao de uma parada de `64,04 h` da propria
  agenda, e nao a inundacao de fila que `RES-T-114` declara. **Esta tarefa nao alcanca esse
  achado e nao o enfraquece;**
- **um modelo de ruido.** So `M1`. `M2` nao foi medido;
- **cinco degraus, fechados.** Nao refinei e nao acrescentei degrau. Um extremo interior mais
  estreito que `raiz de 2` entre degraus vizinhos seria invisivel aqui, e esta tarefa **nao**
  autoriza afirmar que ele nao existe — afirma que nao existe **nesta escada**;
- **limite em AMPLITUDE, acrescentado na reentrega (R4).** Alem da largura, a escada tem piso em
  amplitude: um extremo interior so aparece em Q1 se a feature vencer o passo da curva, e esse
  piso e de `21,55 %` da amplitude na primaria em D1 (`20,91 %` em D2), e de `7,61 %` na melhor das
  22 curvas — contra uma feature de `f19` de `3,65 %` (D1) e `4,27 %` (D2). **Nenhuma** das 22
  curvas, em nenhum dos dois conjuntos, poderia mostrar uma feature desse tamanho, nem com ruido
  zero (sec. 9-bis.1). Portanto "nao ha extremo interior" vale so para extremos acima do piso, e
  esta entrega **nao** autoriza afirmar que `P25` nao tem uma feature do tamanho da de `f19`;
- **o residuo afim (sec. 9-bis.3) nao remove o piso:** troca-o por um vies de curvatura que o nulo
  N1 reproduz nas oito curvas. O controle de N1 sobre o residuo nao foi pre-registrado;
- **a curva de poder nao foi medida.** A medida que excluiria a explicacao rival de `RC-T-124` —
  injetar em `fneg2` uma anomalia de amplitude conhecida e ver em que amplitude a regra dos dois
  conjuntos a recupera — exige experimento e esta fora do escopo desta reentrega;
- **`fneg2` e uma so das conjuntas possiveis.** So `W = 7` e `W = 10`, que sao os que `C2`
  reprova. Outras conjuntas nao foram medidas;
- **20 realizacoes no nulo.** Percentil resolvivel `0,95`, nada em `p99`;
- **a forma fechada de 11.2 nao foi derivada com rigor** — e uma coincidencia numerica forte
  entre uma regressao e uma constante de estatistica de ordem, medida em sete casos com a
  separacao certa entre dois grupos. Nao e prova, e vai roteada como proposta;
- **quatro pareceres `maior` ABERTOS** entram congelados neste bundle (`RC-T-121`, `RC-T-117`,
  `RC-T-114`, `RC-T-115`). Nenhum e bloqueante. **Nao resolvi, nao retirei e nao contestei
  nenhum** — li, obedeci ao que medem e declarei, aqui e nas secoes 4, 5.2 e 13.

## 14. TRANSFERENCIA (papel, sec. 8)

**A estrutura abstrata deste resultado se aplica a outra frente? SIM.**

**A estrutura:** *quando uma estatistica de decisao passa por um redutor de ordem (argmax,
ranking, "o vencedor"), um extremo observado nela pode ser do redutor e nao do dado. O teste e
medir a mesma pergunta num ponto que nao passa pelo redutor, e comparar onde cai o extremo.* **Corrigido na reentrega:** a v1 dizia que o
par *medicao nova + criterio de resolucao pre-registrado* tornava o teste conclusivo aqui. Nao
tornou. O criterio pre-registrado media ruido contra **degrau**; o que decide se o teste por sinal
de diferenca finita pode ver uma feature e o **piso** — o passo que a feature tem de vencer —, e
esse piso ficou acima da feature (sec. 9-bis.1). A estrutura transferivel ganha, portanto, um
terceiro elemento obrigatorio: **publicar o piso de deteccao ao lado do veredito** de qualquer
"existe extremo interior?" decidido por sinal de diferenca finita sobre uma grade, e comparar o
piso com a feature procurada antes de ler a ausencia como resultado.

**Frentes candidatas nesta linhagem:** qualquer selecao por `argmax` de `Q` sobre uma grade;
qualquer contagem de "quantas vezes o candidato `X` venceu"; a propria regra de ordenacao de
`RES-T-114`.

**Custo real de testar:** baixo onde a grandeza pre-ordenacao ja existe no instrumento — aqui
foi o replay mais a estatistica, `0,6 s` de parede para os quatro conjuntos. Alto onde a
grandeza pre-ordenacao nao esta definida, e ai o custo e conceitual, nao computacional.

**Risco de falsa analogia, e ele e real:** `P25` e um quantil de **um** `W` e nao le os outros
seis, o que e o que torna a comparacao limpa. Um redutor cujo argumento nao se decompõe assim —
por exemplo um ranking que so existe entre candidatos — **nao tem** ponto de medida fora do
redutor, e transportar a receita para la produziria um "controle" que mede outra coisa. A
transferencia vale onde existe grandeza por candidato **antes** da comparacao entre candidatos;
onde nao existe, ela nao vale, e isso precisa ser conferido antes e nao depois.

## 15. CLASSIFICACAO DA SAIDA (papel, sec. 8)

- **estado de execucao: `passou`.** A execucao satisfez o pre-registro: os seis niveis de ground
  truth passaram, os dois controles passaram, os dois modelos nulos foram medidos e publicados,
  e o criterio de morte foi avaliado sobre a primaria fixada antes de qualquer numero.
  **`passou` significa apenas isso** — nao e hipotese provada, nao e claim confirmado, e nao
  promove nada;
- **rigor alcancado: `R2`**, o pretendido. Nao subo dele: uma cadeia, uma grade, um modelo de
  ruido, sem replicacao independente de dataset;
- **o criterio de morte da `tarefa.md` NAO disparou** (`D/P = 0,08`), e a reentrega nao o
  reavalia. A tarefa nao vai a `falhou`;
- **a atribuicao fica INDECIDIDA** (reescrito na reentrega). A v1 dizia aqui *"a atribuicao ficou
  DECIDIDA, e e do `argmax`"*; isso sai. Os dois antecedentes da regra do `objetivo` foram medidos
  na sec. 9-bis e nenhum esta estabelecido: o piso de deteccao de Q1 na primaria e `21,55 %` da
  amplitude contra a feature de `f19` de `3,65 %`, e `f19` da `argmin` `k = 3` em D1 e `k = 2` em
  D2. Ver sec. 10.

**Estado de execucao da REENTREGA: `passou`.** O que ela prometia — duas tabelas derivadas de
numero ja publicado, a reescrita das secoes 7, 10, 13 e 15, as duas reguas de N1, o placar 14 + 8,
a medicao intacta e o pino reproduzido — foi entregue, e a leitura do programa passou `72` de `72`
conferencias. `passou` nao e hipotese provada nem claim confirmado. **Criterios de morte de
`OP-663`:** o do achado 1 **nao disparou** (`21,55 %` nao esta abaixo de `3,65 %`); o do achado 2
**nao disparou** (`k = 3` em D1, `k = 2` em D2). Logo os dois achados de `RC-T-124` ficam de pe e a
saida e a que o pre-registro 1.5 previa para falta de resolucao. Rigor: `R2`, sem subir.

**Oportunidades carregadas (R6):** esta reentrega e o conserto de `OP-663` (aceita), com a
definicao de piso de `OP-672` (recusada como item proprio, conteudo citado em `OP-663`) aplicada e
nomeada (`piso_min`, separado do `global`). Nao editei arquivo de oportunidade — fica fora da
outbox; o encerramento de `OP-663` e de quem concluir esta reentrega pelo fluxo. `OP-658` (aceita):
o ponteiro correto esta na sec. 16. Nenhuma promocao de claim; nada escrito em `fontes-legadas/`.

## 16. FONTES, E COMO REGENERAR CADA NUMERO

Todo numero da **medicao** (v1, intacta) sai de **um** programa, sobre **uma** entrada; os numeros
novos da reentrega saem do segundo programa listado abaixo, sobre numero ja publicado:

```
node outbox/codigo/medir-p25.js > outbox/tabelas/medicao.txt
node outbox/codigo/pino-preregistro.js
```

| artefato | o que e |
|---|---|
| `outbox/codigo/medir-p25.js` | o instrumento. Copia de `COD-T-121` (linhas 3..889 byte a byte) mais o bloco `NOVO em T-124` |
| `outbox/tabelas/medicao.txt` | a saida bruta integral, 17 secoes. Toda tabela desta entrega e recorte dela |
| `outbox/codigo/pino-preregistro.js` | o pino da regiao de pre-registro |
| `outbox/propostas.md` | o que propus (papel, sec. 9.5). Nao criei tarefa nem oportunidade: quem cria e o revisor |
| `outbox/codigo/derivar-piso-e-argmin.js` | **reentrega.** Deriva as secs. 9-bis, 11.1 (reguas) e 13 (amplitude) lendo so `medicao.txt` v1 e `RES-T-169` congelados no bundle, com `sha256` conferido; nao roda experimento |
| `outbox/tabelas/piso-e-argmin.txt` | **reentrega.** A saida integral dele: conferencia da leitura (72 de 72), feature de `f19`, R2, R1 nas 22 curvas em D1 e D2, residuo afim com o controle N1, reguas de N1 |

**Reentrega — regenerar, a partir de `research/tarefas/T-124/`:**

```
node outbox/codigo/derivar-piso-e-argmin.js > outbox/tabelas/piso-e-argmin.txt
node outbox/codigo/pino-preregistro.js
sha256sum outbox/tabelas/medicao.txt outbox/codigo/medir-p25.js
```

O primeiro le, por caminho, `bundle/arquivos/research/tarefas/T-124/outbox/tabelas/medicao.txt`
(sha256 `0b6ddd6d...`) e `bundle/arquivos/research/tarefas/T-169/outbox/resultado.md`
(sha256 `9f1c55d4...`), e aborta se qualquer dos dois divergir.

**Ponteiro corrigido (`OP-658`).** O campo `Instrucoes` de `tarefa.md` diz que `RES-T-117` secao 5
tabula os quatro regimes de `Q` *"por `W` e por degrau"*. Nao tabula: a sec. 5 de `RES-T-117` e de
um degrau so (`A* = 40 h`). A tabela por `W` **e** por degrau, nos cinco degraus e sobre as seeds
`1..4.000`, e a de **`MED-T-121` secao 7**, que e a fonte do nivel 1 do ground truth desta entrega
(sec. 4). `tarefa.md` esta fora da outbox e nao foi corrigido aqui.

Entrada de dado: `cadeia_congelada.csv`, `sha256 af09e376…13ca2919`, conferido pelo proprio
programa a cada execucao, que aborta se divergir.

**Pre-registro:** `sha256 a1f77524c9b13c60b87a8fd0f630a81eb4b92967ded168e3ce765991f4d8c4e5`
sobre `9200 B`, convencao LF — o mesmo valor da secao 1.9, recomputado depois de toda a medicao
estar escrita. A regiao nao foi tocada.

Ambiente: `node v26.7.0`, `win32 x64`. Nenhum numero desta entrega depende de tempo de parede;
os tempos da secao 17 da saida bruta sao informativos e **nao** sao denominador de comparacao
com outra sessao (papel, sec. 5; `OP-440`) — esta maquina roda agendas concorrentes.
