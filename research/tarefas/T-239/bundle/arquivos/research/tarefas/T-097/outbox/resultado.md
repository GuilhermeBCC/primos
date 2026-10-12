---
id: T-097:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-097
ator: agente-1
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# T-097 — resultado

## 0. Resposta em uma linha

**O criterio de morte nao disparou, e a troca de sinal nao esta onde a tarefa supunha.** Sob
`LINEAR`, as tres escalas intermediarias dao separacao **negativa** (`2e6`: `-5.600897423e-3`;
`3.16e6`: `-2.662923947e-3`; `6e6`: `-1.055725483e-3`), e nao positiva como 10^6 — logo a
clausula 1 e **falsa** e a conjuncao nao dispara. **A troca de sinal esta em `(10^6, 2e6)`**,
par de pontos medidos consecutivos, **inteiramente dentro do regime `vv = 4`**: ela **nao**
coincide com a escala em que a quinta janela passa a ser povoada, prevista e medida entre
`3.16e6` e `6e6`.

## 1. Classificacao da execucao

| campo | valor |
|---|---|
| estado de execucao | **`passou`** — no sentido de `agente-cientifico.md` §8: a execucao satisfez o criterio pre-registrado, isto e, **o criterio de morte nao disparou** |
| rigor alcancado | R2 |
| o que **nao** significa | `passou` **nao** e hipotese provada nem claim confirmado. Significa que a conjuncao pre-registrada foi avaliada com os dados que ela pede e deu falsa |
| ground truth | passou nas duas ancoras tabeladas: `pi(10^6) = 78498` e `pi(10^7) = 664579`, lidos da linha `Total: N primos` das saidas (§3) |
| controles | 4 nulos (`<= 3.568e-9`, limiar `1e-6`), bit-identidade a montante nos dois regimes, e **duas** ancoras reproduzidas a 12 digitos (§5) |
| quem julga | o merito e do `revisor-critico`; nada aqui foi promovido a claim |

## 2. Ambiente, cadeia de edicao e verificacao

Windows 11 Home 10.0.26200, `g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, built by Brecht Sanders,
r7) 15.2.0` (comando: `g++ --version | head -1`). Linha de compilacao do cabecalho do proprio
fonte (`m2_ec_logdetrend.cpp:11`): `g++ -O3 -march=native -std=c++17 -o m2log <fonte> -lm`.
Corridas em sequencia, sem concorrencia, `date +%s.%N` em volta de cada execucao.

**Fonte congelado**, conferido antes de cada um dos 16 blocos por `sha256sum`:
`bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` — confere com o digest
declarado em `bundle/instrucoes.md` e com o que `T-094` gravou no topo das oito saidas dele. O
original **nunca** foi editado: as 16 copias foram feitas em diretorio de trabalho fora do
repositorio.

**Patch do refinador**, extraido do briefing **por script** (`awk` sobre as cercas de codigo,
nao a mao, como `bundle/instrucoes.md` manda):

```
awk '/^```diff$/{f=1;next} f&&/^```$/{f=0;exit} f{print}' bundle/instrucoes.md > find_theta_refinado.patch
sha256sum find_theta_refinado.patch
# 3d5596c998654ffea8c0fe27d194592345b757b613d697960da7d0b26bf19155
```

**O `sha256` do patch extraido bate byte a byte com o que `T-094` gravou** — a transcricao
integral do briefing e fiel, e a extracao por script a reproduziu sem perda. Aplicado com
`patch --binary`; `refinado.cpp` tem `sha256`
`f35f49b14b25c9c9be2bdcc5bce055fdf92dd2d73a3fe2ec6f84be9238a0ac6a`.

**Verificacao do patch nos dois sentidos** (`bundle/instrucoes.md`, passo 3), por `grep -c`:

| marca | exigido | medido |
|---|---|---|
| `cv_at` | presente | `5` ocorrencias |
| `SATURADO-NAO-REFINADO` | presente | `1` |
| `CURVA_CV_HEADER` | presente | `1` |
| `%.4f` no bloco de `theta` | **ausente** | `0` (`sed -n '/RESULTADO: theta_EC/,/theta_Riemann/p' \| grep -c '%\.4f'`) |

**Cada `sed` conferido nos dois sentidos — constante nova presente E antiga ausente.** O script
aborta se qualquer um falhar, e a verificacao esta gravada no cabecalho de **cada uma das 16
saidas**, no bloco `verificacao_dos_sed`. Exemplo verbatim de `tabelas/saida_ambas_6e6.txt`:

```
  SED_OK MAX_P: nova='MAX_P=6000000LL' n=1 | antiga='MAX_P=1000000000LL' n=0
  SED_OK trocaA-contagem: nova='ti<3000' n=1 | antiga='ti<4000' n=0
  SED_OK trocaA-passo: nova='alpha=-0.2+0.8*ti/2999.0' n=1 | antiga='alpha=-0.3+1.0*ti/3999.0' n=0
  SED_OK trocaB-contagem: nova='i<1000' n=1 | antiga='i<1200' n=0
  SED_OK trocaB-passo: nova='*i/999.0' n=1 | antiga='*i/1199.0' n=0
```

Nas seis corridas `baseline` a verificacao e **negativa e explicita** — nenhuma das duas trocas
pode ter entrado: `SED_OK baseline: ti<4000 e i<1200 intactos (nenhuma troca aplicada)`.

**`sha256` do fonte congelado e da copia editada no topo de cada uma das 16 saidas** (criterio
de aceitacao 13), campos `sha256_fonte_congelado` e `sha256_copia_editada`. As 16 copias
editadas sao **16 hashes distintos**, o que e o esperado: cada uma difere em `MAX_P` e/ou nas
trocas.

| corrida | `sha256_copia_editada` |
|---|---|
| `baseline` 10^6 | `aa82caff98e3514da6e62e912511a417fae5be6c43fbc45c1c68dcf90fd8d128` |
| `ambas` 10^6 | `4d75ad9f68aa71b6e812a460bebc3945f82a7de84f677bb3b052a3da5459ebc9` |
| `baseline` `2e6` | `ec898b18e77ceb41abb8b3f25c9b2079e4137b0ea702178d696b1a950af668a4` |
| `grade` `2e6` | `ad19bc103dca0a61b3dcb9adae0084ba3bea52a22aece2254e21cca123f70429` |
| `amostras` `2e6` | `86112cfde2ec053406117848c62babd09e36eb4a2e77daa888ecc67d64df3f2b` |
| `ambas` `2e6` | `e3c114a35b81737f6bce452df62a8ded6a7418a1af6527b32585a4f88aaf8867` |
| `baseline` `3.16e6` | `6befb4f02dd3d8fb8645ca103c0cdbb20708e581cba1d7177a96e07d623e9340` |
| `ambas` `3.16e6` | `e9d12b646df8e65c62f136f281085f75e9e83004c5d0e746d58dcae498594b81` |
| `baseline` `10^6.5` | `a1fd00ff6f4b54fcc571e652af06173f8826fb51892336f31c94b9a114c7acac` |
| `ambas` `10^6.5` | `a2a6c1f36bf29c541b032a1c5f858e7903a68bb8a1f4cb37e46c17a2a2d53f29` |
| `baseline` `6e6` | `22cb5202b0131793b89b6cf3897cc67fa5bebc35f442871a1f4bfbcf491d06a7` |
| `grade` `6e6` | `748a1232410c84fe7e48c575681c64d50d3421b12bfb65d4483aeb3b2b39a9f5` |
| `amostras` `6e6` | `f6b14ecefc017030e485acb4c88a2c2463a1a796e3aa6b702a8ebb6a5bb2bf10` |
| `ambas` `6e6` | `d539bc5454a1c3868fad05fc78ac0adbd960d40100f8a71f5229b56a34437b6c` |
| `baseline` 10^7 | `cb91affc48501c796bc1a4a427e4f1dcb4d4620e65f3d695533482659075e7d1` |
| `ambas` 10^7 | `4f732c0ae68779b233cdc4ec7f53123feabbdf15153bc5865d5fa16ca984e726` |

O script que executa os nove passos esta em `codigo/medir-escalas-intermediarias.sh`; o patch em
`codigo/find_theta_refinado.patch`.

## 3. Ground truth — o programa se verifica antes de produzir

`agente-cientifico.md` §3. Lido da linha `Total: N primos` de cada saida
(`grep -oE "Total: [0-9]+ primos"`):

| escala | `pi(MAX_P)` medido | valor tabelado | confere |
|---|---|---|---|
| 10^6 | `78498` | `78498` (`agente-cientifico.md` §3) | **sim** |
| `2e6` | `148933` | — | — |
| `3160000` | `227512` | — | — |
| `3162278` | `227647` | — | — |
| `6e6` | `412849` | — | — |
| 10^7 | `664579` | `664579` (`agente-cientifico.md` §3) | **sim** |

**As duas escalas com valor tabelado conferem exatamente.** As quatro intermediarias nao tem
entrada na tabela do papel; a unica conferencia interna disponivel e a consistencia de densidade
entre as duas leituras de `3.16e6`: `227647 - 227512 = 135` primos num intervalo de `2278`
inteiros perto de `3.16e6`, contra `2278 / ln(3160000) = 152` esperados pelo teorema dos numeros
primos. Registro como **consistente**, nao como verificacao — nao e valor tabelado.

## 4. Censo de janelas e `vv` medido nas 16 corridas — contra a previsao pre-registrada

Criterio de aceitacao 1. Lido pela coluna `n` da tabela `M2` com o comando que o briefing
prescreve (`T-094:resultado` §10):

```
sed -n '/M2 tabela/,/\[500M,1G\]/p' <saida> | awk '{print $1, $NF}'
```

| corrida | `[500,5K]` | `[5K,50K]` | `[50K,500K]` | `[500K,5M]` | `[5M,50M]` | `[50M,500M]` | `[500M,1G]` | **`vv` medido** | `vv` previsto |
|---|---|---|---|---|---|---|---|---|---|
| `baseline` 10^6 | 295 | 363 | 363 | 109 | 0 | 0 | 0 | **4** | 4 |
| `ambas` 10^6 | 260 | 303 | 302 | 91 | 0 | 0 | 0 | **4** | 4 |
| `baseline` `2e6` | 272 | 333 | 333 | 200 | 0 | 0 | 0 | **4** | 4 |
| `grade` `2e6` | 272 | 333 | 333 | 200 | 0 | 0 | 0 | **4** | 4 |
| `amostras` `2e6` | 249 | 277 | 278 | 166 | 0 | 0 | 0 | **4** | 4 |
| `ambas` `2e6` | 249 | 277 | 278 | 166 | 0 | 0 | 0 | **4** | 4 |
| `baseline` `3.16e6` | 268 | 315 | 316 | 252 | 0 | 0 | 0 | **4** | 4 |
| `ambas` `3.16e6` | 235 | 263 | 263 | 210 | 0 | 0 | 0 | **4** | 4 |
| `baseline` `10^6.5` | 268 | 315 | 316 | 252 | 0 | 0 | 0 | **4** | 4 |
| `ambas` `10^6.5` | 235 | 263 | 263 | 210 | 0 | 0 | 0 | **4** | 4 |
| `baseline` `6e6` | 250 | 294 | 294 | 294 | **23** | 0 | 0 | **5** | 5 |
| `grade` `6e6` | 250 | 294 | 294 | 294 | **23** | 0 | 0 | **5** | 5 |
| `amostras` `6e6` | 223 | 245 | 245 | 245 | **19** | 0 | 0 | **5** | 5 |
| `ambas` `6e6` | 223 | 245 | 245 | 245 | **19** | 0 | 0 | **5** | 5 |
| `baseline` 10^7 | 242 | 279 | 279 | 279 | **83** | 0 | 0 | **5** | 5 |
| `ambas` 10^7 | 212 | 232 | 232 | 233 | **69** | 0 | 0 | **5** | 5 |

**As 16 medicoes de `vv` batem com a previsao pre-registrada em `bundle/instrucoes.md`. Nenhuma
divergencia.** A previsao foi escrita antes das corridas justamente para nao poder ser ajustada
depois, e nao precisou de ajuste.

**As quatro corridas que o acervo ja tinha reproduzem contagem a contagem**: `baseline` 10^6
(`295/363/363/109`), `ambas` 10^6 (`260/303/302/91`), `baseline` 10^7 (`242/279/279/279/83`) e
`ambas` 10^7 (`212/232/232/233/69`) sao identicas as sete contagens congeladas de
`T-094:resultado` §10.

**Topo amostrado por corrida** (`grep -oE "[0-9]+ amostras em \[[0-9]+, [0-9]+\]"`), que e o que
decide quantas janelas ficam povoadas:

| escala | `baseline`: amostras / intervalo | `ambas`: amostras / intervalo |
|---|---|---|
| 10^6 | `1130` / `[503, 993683]` | `956` / `[503, 992429]` |
| `2e6` | `1138` / `[503, 1986217]` | `970` / `[503, 1983479]` |
| `3.16e6` | `1151` / `[503, 3137051]` | `971` / `[503, 3132443]` |
| `10^6.5` | `1151` / `[503, 3139291]` | `971` / `[503, 3134707]` |
| `6e6` | `1155` / `[503, 5953183]` | `977` / `[503, 5943853]` |
| 10^7 | `1162` / `[503, 9917759]` | `978` / `[503, 9901379]` |

`1130 / [503, 993683]` e `956 / [503, 992429]` a 10^6 reproduzem `T-093:resultado` §12 exato;
`1162 / [503, 9917759]` a 10^7 reproduz `T-094:resultado` §6 exato.

**A fronteira `5e6` foi cruzada entre `3.16e6` e `6e6`, como previsto**: o topo amostrado passa
de `3137051` (`baseline` `3.16e6`, abaixo de `5e6`) a `5953183` (`baseline` `6e6`, acima). A
transicao `vv = 4 -> 5` prevista em `MAX_P ~ 5.04e6` **nao** cai dentro de `(6e6, 1e7)`, o que
confirma pela medicao o que §12 confere no fonte.

## 5. Controle de reproducao das duas ancoras — criterio de aceitacao 6

**Ancora inferior, 10^6, contra `T-093:resultado` §12, a 12 digitos** (`theta = alpha + 0.5`,
lido da coluna `alpha_refinado` das linhas `REFINO LINEAR`):

| variante | `theta` medido aqui | `theta` congelado (`T-093` §12) | confere a 12 digitos |
|---|---|---|---|
| `baseline` | `0.914918165457` | `0.914918165457` | **sim** |
| `ambas` | `0.915582044617` | `0.915582044617` | **sim** |

`0.915582044617 - 0.914918165457 = +6.63879160e-4`, que reproduz o `+6.638792e-4` congelado.

**Ancora superior, 10^7, contra `T-094`** (coluna `alpha_refinado`; a subtracao nao muda ao somar
`0.5`):

| variante e modo | medido aqui | congelado em `bundle/instrucoes.md` | confere |
|---|---|---|---|
| `baseline` `LINEAR` | `0.466684837411` | `0.466684837411` | **sim** |
| `ambas` `LINEAR` | `0.463634034457` | `0.463634034457` | **sim** |
| `baseline` `LOG` | `0.047925915559` | `0.047925915559` | **sim** |
| `ambas` `LOG` | `0.048391815528` | `0.048391815528` | **sim** |
| `baseline` `LOGFIT` | `0.152394818948` | `0.152394818948` | **sim** |
| `ambas` `LOGFIT` | `0.155568032435` | `0.155568032435` | **sim** |

Diferenca `LINEAR`: `-3.050802954e-3`, que reproduz `-3.050803e-3`.

**As duas ancoras reproduzem a 12 digitos, nos tres modos. A cadeia patch/`sed`/compilacao desta
maquina e a mesma de `T-093` e `T-094`**, e os seis pontos de §6 vem do mesmo binario-base, na
mesma maquina, no mesmo bloco.

**Terceira reproducao, nao exigida, que saiu de graca**: as quatro curvaturas que `T-094` §7
publicou reproduzem digito a digito na mesma receita — ver §8.

## 6. A serie de `ambas - baseline` sob `LINEAR` nas seis escalas — criterio de aceitacao 2

Todos a 12 digitos, subtraidos dos `alpha_refinado` das linhas `REFINO LINEAR` das duas saidas
de cada escala (a subtracao em `alpha` e igual a subtracao em `theta`, porque
`theta = alpha + 0.5`):

| escala | `MAX_P` | `baseline` | `ambas` | **`ambas - baseline`** | `vv` | fonte |
|---|---|---|---|---|---|---|
| 10^6 | `1000000` | `0.414918165457` | `0.415582044617` | **`+6.638791600e-4`** | 4 | medido aqui; reproduz `T-093` §12 |
| `2e6` | `2000000` | `0.460571022319` | `0.454970124896` | **`-5.600897423e-3`** | 4 | medido aqui, novo no acervo |
| `3.16e6` | `3160000` | `0.454725246734` | `0.452062322787` | **`-2.662923947e-3`** | 4 | medido aqui, novo no acervo |
| `10^6.5` | `3162278` | `0.455272126703` | `0.452069454313` | **`-3.202672390e-3`** | 4 | medido aqui, novo no acervo |
| `6e6` | `6000000` | `0.459195684749` | `0.458139959266` | **`-1.055725483e-3`** | 5 | medido aqui, novo no acervo |
| 10^7 | `10000000` | `0.466684837411` | `0.463634034457` | **`-3.050802954e-3`** | 5 | medido aqui; reproduz `T-094` |

Cada valor da coluna `ambas - baseline` e recomputavel por subtracao das duas colunas anteriores
com os mesmos algarismos significativos (`agente-cientifico.md` §6). A quantidade e uma
**diferenca absoluta de expoentes** (`theta` de `ambas` menos `theta` de `baseline`), nao razao e
nao percentual.

## 7. Onde o sinal troca — criterio de aceitacao 10

**Expresso como par de pontos medidos consecutivos, e nao como raiz interpolada** (fronteira 6
do briefing):

> **A troca de sinal de `ambas - baseline` sob `LINEAR` esta no intervalo `(10^6, 2e6)`**, entre
> `+6.638791600e-4` a `MAX_P = 1000000` e `-5.600897423e-3` a `MAX_P = 2000000`.

**Nao houve segunda troca** entre `2e6` e 10^7: os cinco pontos de `2e6` a 10^7 sao todos
negativos. A serie sob `LINEAR` tem **exatamente uma** troca de sinal nas seis escalas medidas, e
ela e a mais baixa do intervalo estudado.

**Nao ajustei curva, nao interpolei raiz e nao proponho lei de escala** (fronteira 6). O
intervalo acima e o par de pontos medidos, e nada alem disso.

## 8. A barra de erro — da curvatura, nao da largura do bracket (criterio 9)

**A largura final do bracket vale `1.110223e-16` nas 12 corridas `LINEAR` refinadas** (coluna
`bracket_final`). Ela e epsilon do `double` e **nao e barra de erro** — `OP-339` registra esse
defeito e este resultado nao o repete. Vale como diagnostico de que a secao aurea rodou
(`iters = 60`, `estado = refinado` nas 16), e de mais nada. `OP-340` (60 iteracoes sem criterio
de parada) foi herdada sem conserto, por instrucao do bundle, para manter comparabilidade com
`T-093` e `T-094`.

**Publico barra de erro, e ela vem da curvatura**, pela receita de `T-094:resultado` §7, sem
alteracao: ajuste de `CV = c*u^2 + b*u + a0` com `u = alpha - alpha_ref`, por minimos quadrados
sobre os pontos da curva densa com janela **fixa em `alpha`**, `|alpha - alpha_ref| <= 5.0e-4`
(`RC-T-093` Achado 1). Resolucao `sqrt(delta/c)` com `delta = eps*CV_min`,
`eps = 2.220446049250313e-16`. Script identico ao bloco de `T-094` §7.

| corrida | pontos | `c` | `CV_min` | `delta` | **resolucao `sqrt(delta/c)`** |
|---|---|---|---|---|---|
| `baseline` 10^6 | 800 | `2.760845e+1` | `7.502301115443e-1` | `1.665845e-16` | **`2.456384e-9`** |
| `ambas` 10^6 | 750 | `2.754150e+1` | `7.590786350982e-1` | `1.685493e-16` | **`2.473829e-9`** |
| `baseline` `2e6` | 800 | `2.596775e+1` | `6.674659789657e-1` | `1.482072e-16` | **`2.389008e-9`** |
| `ambas` `2e6` | 750 | `2.638260e+1` | `6.669267431829e-1` | `1.480875e-16` | **`2.369192e-9`** |
| `baseline` `3.16e6` | 800 | `2.560085e+1` | `6.775048541847e-1` | `1.504363e-16` | **`2.424092e-9`** |
| `ambas` `3.16e6` | 750 | `2.555634e+1` | `6.805051258855e-1` | `1.511025e-16` | **`2.431568e-9`** |
| `baseline` `10^6.5` | 800 | `2.559956e+1` | `6.763762806415e-1` | `1.501857e-16` | **`2.422133e-9`** |
| `ambas` `10^6.5` | 749 | `2.554340e+1` | `6.765138472570e-1` | `1.502162e-16` | **`2.425041e-9`** |
| `baseline` `6e6` | 800 | `2.193444e+1` | `8.760279209681e-1` | `1.945173e-16` | **`2.977939e-9`** |
| `ambas` `6e6` | 750 | `2.197442e+1` | `8.731394975026e-1` | `1.938759e-16` | **`2.970320e-9`** |
| `baseline` 10^7 | 800 | `2.082281e+1` | `7.969773106022e-1` | `1.769645e-16` | **`2.915234e-9`** |
| `ambas` 10^7 | 750 | `2.107760e+1` | `7.974054740253e-1` | `1.770596e-16` | **`2.898339e-9`** |

**Quatro destas celulas sao reproducao de `T-094` §7, e batem digito a digito**: `baseline` 10^6
`c = 2.760845e+1`; `baseline` 10^7 `c = 2.082281e+1`, `CV_min = 7.969773106022e-1`,
`delta = 1.769645e-16`, resolucao `2.915234e-9`; `ambas` 10^7 `c = 2.107760e+1`, resolucao
`2.898339e-9`. A contagem de pontos (`800` contra `750`) difere pelo motivo que `T-094` §7 ja
registra: a janela e fixa em `alpha` e a densidade da curva densa e `passo/200`, que difere entre
variantes. (`ambas` `10^6.5` deu `749` e nao `750` — um ponto a menos caiu dentro da janela;
efeito da mesma discretizacao, sem consequencia para o ajuste.)

**Resolucao do instrumento nas seis escalas: `2.37e-9` a `2.98e-9`.** Os quatro nulos medidos
(§9) sao dessa ordem, o que fecha a premissa por dentro. **O menor produto da serie de §6,
`-1.055725483e-3` a `6e6`, esta cerca de `3.5e5` vezes acima dessa resolucao**: nenhum ponto da
serie e ruido do minimizador.

## 9. Os dois controles de nulidade por escala — criterio de aceitacao 7

`RC-T-093` Achado 2: sao **dois** nulos por escala, nao tres — a terceira separacao e a soma
exata das duas primeiras e nao e medicao independente. Medidos em `2e6` (regime `vv = 4`) e `6e6`
(regime `vv = 5`), um de cada lado da fronteira `5e6`. Coluna `alpha_refinado`, modo `LINEAR`:

| escala | par | valor A | valor B | `B - A` | limiar | passa |
|---|---|---|---|---|---|---|
| `2e6` | `baseline` vs `grade` | `0.460571022319` | `0.460571025887` | `+3.568e-9` | `1e-6` | **sim** |
| `2e6` | `amostras` vs `ambas` | `0.454970123385` | `0.454970124896` | `+1.511e-9` | `1e-6` | **sim** |
| `6e6` | `baseline` vs `grade` | `0.459195684749` | `0.459195684124` | `-6.250e-10` | `1e-6` | **sim** |
| `6e6` | `amostras` vs `ambas` | `0.458139961230` | `0.458139959266` | `-1.964e-9` | `1e-6` | **sim** |

**Comparacao com os nulos ja medidos no acervo**: `3.997e-9` a 10^6 (`T-093` §12); `4.458e-9` e
`2.963e-9` a 10^7 (`T-094` §6); `1.679e-9` e `3.720e-10` a 10^9 (`T-093`). Os quatro medidos aqui
(`6.250e-10` a `3.568e-9`) estao **na mesma faixa**, e todos abaixo do limiar por mais de duas
ordens de magnitude. **O refinador nao esta quebrado em nenhum dos dois regimes de janela.**

## 10. Bit-identidade a montante — criterio de aceitacao 8

A troca A muda so a grade de busca em `alpha` (a jusante dos dados); a troca B muda a amostragem
(a montante). Logo a secao de dados tem de ser identica entre `baseline` e `grade`, identica
entre `amostras` e `ambas`, e **diferente** entre `baseline` e `amostras` (par de sanidade, que
tem de diferir — senao "identico" nao significaria nada).

Comparacao por `diff -q` sobre a secao de dados de cada saida — do separador de cabecalho ate
antes do bloco `RESULTADO: theta_EC`, 18 linhas:

```
awk '/^-{20,}/{on=1;next} /RESULTADO: theta_EC/{exit} on && !/Tempo:/{print}' <saida>
```

| escala | par | esperado | medido |
|---|---|---|---|
| `2e6` | `baseline` vs `grade` | identicos | **IDENTICOS** |
| `2e6` | `amostras` vs `ambas` | identicos | **IDENTICOS** |
| `2e6` | `baseline` vs `amostras` (sanidade) | **diferem** | **DIFEREM** (6 linhas) |
| `6e6` | `baseline` vs `grade` | identicos | **IDENTICOS** |
| `6e6` | `amostras` vs `ambas` | identicos | **IDENTICOS** |
| `6e6` | `baseline` vs `amostras` (sanidade) | **diferem** | **DIFEREM** (6 linhas) |

**Duas exclusoes da comparacao, declaradas porque mudam o resultado do `diff` e nao sao dado.**
(a) o cabecalho que **eu** escrevo (`sha256`, linha de compilacao, log dos `sed`) difere por
construcao entre variantes; (b) a linha `Tempo: X.Xs` que o proprio programa imprime e relogio de
parede, nao determinismo. **Sem essas duas exclusoes o `diff` acusa diferenca nos dois pares que
deveriam ser identicos — medi isso primeiro, e e artefato da minha extracao, nao das corridas.**
Com a secao de dados isolada, os seis vereditos sao os esperados. Registro o passo errado em vez
de apagar (`agente-cientifico.md` §7).

## 11. A tabela `ambas - baseline` por modo — criterio de aceitacao 3

O programa imprime os quatro modos em toda corrida (`m2_ec_logdetrend.cpp:281-284` e as quatro
linhas `REFINO` do patch): reportar isto **nao custou corrida nenhuma**. `RAW` fica fora da
tabela porque satura nas 16 (§13).

| escala | `vv` | **`LINEAR`** (o modo do criterio) | `LOG` | `LOGFIT` |
|---|---|---|---|---|
| 10^6 | 4 | **`+6.638791600e-4`** | **`+7.628987410e-4`** | **`+5.134358942e-3`** |
| `2e6` | 4 | **`-5.600897423e-3`** | `+4.448936750e-4` | `+8.764114473e-3` |
| `3.16e6` | 4 | **`-2.662923947e-3`** | `+1.815726950e-4` | `+4.258851603e-3` |
| `10^6.5` | 4 | **`-3.202672390e-3`** | `+1.854441810e-4` | `+4.263917340e-3` |
| `6e6` | 5 | **`-1.055725483e-3`** | `+1.066374380e-4` | `+3.831501114e-3` |
| 10^7 | 5 | **`-3.050802954e-3`** | `+4.658999690e-4` | `+3.173213487e-3` |

**As duas celulas de 10^6 em `LOG` e `LOGFIT` (`+7.628987410e-4` e `+5.134358942e-3`) sao novas
no acervo.** Elas nao existiam porque a allowlist da outbox de `T-094` recusava o `stdout` do
controle de reproducao a 10^6 (`OP-344`; `T-094:resultado` §14 item 3). Custaram `6.6s` de
execucao. **A tabela do briefing (defeito 1) tinha duas celulas "nao medido no acervo"; elas
estao fechadas.**

**Reportagem, nao conclusao** (fronteira 4 e criterio 14): **nao afirmo qual modo e o certo.**
Registro apenas, como leitura da tabela: sob `LOG` e sob `LOGFIT` **nao ha troca de sinal em
nenhuma das seis escalas** — as doze celulas sao positivas. A troca que o titulo da tarefa manda
localizar **existe so sob `LINEAR`**, exatamente como `RC-T-094` Achado 1 e `OP-345` mediram
sobre as corridas de `T-094`. **Isto e material de `OP-345`, ja aberta**, e vai por
`propostas.md`; nao abro oportunidade nova sobre o eixo do modo.

## 12. O veredito do criterio de morte — criterio de aceitacao 4

**Calculado so sobre `LINEAR`**, com as duas clausulas separadas, como o briefing pre-registrou.

Texto congelado do criterio (`tarefa.md`; `PROP-T-094` proposta 2, linha `morte:`):

> morre se as tres escalas intermediarias derem separacao de mesmo sinal que 10^6 (positiva) **e**
> a troca de sinal ficar confinada ao intervalo `(6e6, 1e7)` sem que `vv` mude nesse intervalo,
> porque entao a mudanca de `vv` nao e a causa

### Clausula 1 — medida

*"as tres escalas intermediarias dao separacao de mesmo sinal que 10^6 (positiva)"*

| escala intermediaria | `ambas - baseline` sob `LINEAR` | sinal | mesmo sinal que 10^6 (`+`)? |
|---|---|---|---|
| `2e6` | `-5.600897423e-3` | **negativo** | **nao** |
| `3.16e6` (literal, `3160000`) | `-2.662923947e-3` | **negativo** | **nao** |
| `3.16e6` (log-espacada, `3162278`) | `-3.202672390e-3` | **negativo** | **nao** |
| `6e6` | `-1.055725483e-3` | **negativo** | **nao** |

**Clausula 1: FALSA.** Nenhuma das tres escalas intermediarias — sob **nenhuma** das duas
leituras de `3.16e6` — da separacao positiva. As tres sao negativas, e por margens de `3.5e5` a
`2.4e6` vezes a resolucao do minimizador (§8): nao ha leitura em que o sinal seja indeterminado.

### Clausula 2 — conferida no fonte, nao na medicao

*"a troca de sinal fica confinada a `(6e6, 1e7)` sem que `vv` mude nesse intervalo"*

**A segunda metade (`sem que vv mude`) e verdadeira por construcao**, e eu a confiro **no fonte
congelado**, como o briefing determina — nao na medicao. As janelas sao fixas em `wins[]`
(`m2_ec_logdetrend.cpp:251-254`):

```
{5e2,5e3} {5e3,5e4} {5e4,5e5} {5e5,5e6} {5e6,5e7} {5e7,5e8} {5e8,1e9}
```

**Nenhuma fronteira de janela cai dentro de `(6e6, 1e7)`** — a anterior e `5e6`, a seguinte e
`5e7` —, e o maior `X` amostrado e sempre menor que `MAX_P` (`:156-158`). Logo toda escala em
`(6e6, 1e7)` tem exatamente as mesmas cinco janelas povoadas: `vv = 5` em todo o intervalo, e
essa metade da clausula nao pode falhar.

**A primeira metade (`a troca fica confinada a (6e6, 1e7)`) e FALSA por medicao**: §7 localiza a
troca em `(10^6, 2e6)`, que e disjunto de `(6e6, 1e7)`.

**Clausula 2: FALSA** (pela sua primeira metade; a segunda e verdadeira por construcao).

### Conjuncao

| clausula | valor | como foi estabelecida |
|---|---|---|
| 1 — tres intermediarias positivas | **FALSA** | medida, 8 corridas (`2e6`, `3160000`, `3162278`, `6e6`; `baseline` e `ambas` de cada) |
| 2 — troca confinada a `(6e6,1e7)` sem `vv` mudar | **FALSA** | primeira metade medida (§7); segunda metade conferida em `wins[]` (`:251-254`) |
| **conjuncao (`e`)** | **FALSA** | |

> ### **O criterio de morte NAO disparou.**

**O que isso significa, e so isso:** a execucao satisfez o criterio pre-registrado, no sentido de
`agente-cientifico.md` §8. **Nao** e hipotese provada e **nao** e claim.

**O que a medicao responde a pergunta do objetivo.** O objetivo pede decidir se a troca de sinal
*"e uma transicao suave ou coincide com a escala em que a quinta janela passa a ser povoada"*. A
quinta janela passa a ser povoada entre `3.16e6` (`vv = 4`, topo `3137051`) e `6e6` (`vv = 5`,
topo `5953183`) — medido em §4. A troca de sinal esta em `(10^6, 2e6)` — medido em §7. **Os dois
intervalos sao disjuntos: a troca de sinal nao coincide com o povoamento da quinta janela.** A
premissa declarada na justificativa da tarefa (*"o unico evento estrutural conhecido nesse
intervalo e a janela `[5M,50M]` passar de vazia a povoada"*) **nao explica a troca de sinal**,
porque a troca acontece antes, com `vv` constante em 4.

**Nao afirmo que a transicao e "suave".** Seis pontos, com a dispersao que §14.1 mede, nao
sustentam essa palavra; o que esta medido e a localizacao do cruzamento entre dois pontos
consecutivos, e nada alem.

## 13. `theta` RAW — saturado nas 16, como previsto (fronteira 3)

`REFINO RAW` traz `iters = 0` e `SATURADO-NAO-REFINADO` em **todas as 16 corridas**, com
`alpha_grade = 0.700000000000` nas 8 corridas de grade larga (`baseline`, `amostras`) e
`0.600000000000` nas 8 de grade estreita (`grade`, `ambas`) — os dois tetos de grade que `OP-318`
registra. **Registro a marca e sigo: o refinador nao inventou digito.** Quantificar o eixo RAW e
`T-089`, nao esta tarefa.

## 14. Anomalia — reportada antes de interpretada (`agente-cientifico.md` §7)

### 14.1 As duas leituras de `3.16e6` diferem por quase o tamanho do sinal que a tarefa persegue

Criterio de aceitacao 5. As duas leituras lado a lado:

| leitura | `MAX_P` | topo amostrado (`baseline`) | `vv` | censo de janelas (`baseline`) | `ambas - baseline` (`LINEAR`) |
|---|---|---|---|---|---|
| **literal** | `3160000` | `3137051` | 4 | `268/315/316/252/0/0/0` | **`-2.662923947e-3`** |
| **log-espacada** (`10^6.5`) | `3162278` | `3139291` | 4 | `268/315/316/252/0/0/0` | **`-3.202672390e-3`** |

- **o que era esperado:** o briefing previu que as duas caem do mesmo lado da fronteira `5e6`,
  logo `vv = 4` nas duas e a escolha nao pode mudar `vv` — **e nao mudou**. A expectativa
  implicita era que `0.072%` de diferenca em `MAX_P` produzisse diferenca pequena no produto;
- **o que foi observado:** as duas dao o **mesmo sinal** (negativo), mas diferem por
  **`5.397484e-4`** em valor absoluto — **`0.813x` o valor inteiro da ancora de 10^6**
  (`+6.638791600e-4`), e `2.23e5` vezes a resolucao do minimizador (`~2.42e-9`, §8). A razao
  entre as duas leituras e `1.2027`;
- **por que e estranho:** `MAX_P` mudou `0.072%`; o censo de janelas e **identico** nas duas
  (`268/315/316/252` em `baseline`, `235/263/263/210` em `ambas`); o numero de amostras e
  identico (`1151` e `971`); e o produto mudou cerca de `20%`. A variacao **nao** vem de mudanca
  de `vv` nem de mudanca de contagem de amostras — vem de os `1151` pontos log-espacados cairem
  em posicoes ligeiramente diferentes (topo `3137051` contra `3139291`, `2240` de diferenca);
- **o teste que distingue bug de fenomeno:** varrer `MAX_P` numa grade fina em torno de `3.16e6`
  (por exemplo 20 valores em `[3.10e6, 3.22e6]`, `~9s` cada) e medir a dispersao de
  `ambas - baseline` a `vv` e contagem de amostras constantes. Se a dispersao for dessa ordem em
  toda a vizinhanca, e ruido de amostragem do estimador, e a serie de §6 tem barra de dispersao
  que **nenhuma** tarefa desta linhagem publicou; se as duas leituras forem um par atipico, e
  outra coisa. **Nao rodei essa varredura: esta fora do escopo desta tarefa**, cujas corridas sao
  as 16 pre-registradas. Vai como proposta de tarefa em `propostas.md`.

**Consequencia declarada, sem escolha e sem conclusao:** a ambiguidade de `3.16e6` **nao mudou o
veredito** — as duas leituras sao negativas, as duas falseiam a clausula 1, e a conjuncao da
falsa em qualquer uma. Uso a **literal** (`3160000`) na serie de §6, como o briefing determina
para o caso de sinais iguais. **Mas a ambiguidade nao foi inofensiva na magnitude**, e registro
isso: o defeito de classe `OP-342` (a letra do criterio admitindo mais de uma conta) aqui **nao
decidiu o veredito, e teria decidido qualquer afirmacao sobre magnitude**. Quem decide leitura de
criterio pre-registrado e o `revisor-critico`, nao eu.

### 14.2 A serie sob `LINEAR` nao e monotona, e o ponto de `6e6` e o de menor magnitude

Lendo §6, na ordem `10^6, 2e6, 3.16e6, 6e6, 10^7`: `+6.64e-4`, `-5.60e-3`, `-2.66e-3`,
`-1.06e-3`, `-3.05e-3`. Depois da troca, a magnitude **cai** de `2e6` a `6e6` e **volta a subir**
a 10^7. **Nao afirmo tendencia**: §14.1 mede que a dispersao ponto a ponto pode ser de ordem
`5e-4`, e os degraus dessa sequencia sao de ordem `1e-3` a `2e-3`. **Material para `OP-332`**
(dependencia de escala, `aberta`, `papel_alvo: curador`), por `propostas.md`. **Nao abro
oportunidade nova sobre escala** (fronteira 5).

### 14.3 A curvatura `c` cai monotonamente de 10^6 a 10^7 nos seis pontos

`baseline`, mesma janela fixa em `alpha` (§8): `2.760845e+1`, `2.596775e+1`, `2.560085e+1`,
`2.559956e+1`, `2.193444e+1`, `2.082281e+1`. **Estende a anomalia que `T-094` §7 registrou** (`c`
caindo de 10^6 a 10^8 na mesma receita, contra a leitura de `T-093` §13 item 4 de que "a
curvatura dobra de 10^6 para 10^9", medida com **outra** receita de janela). Os seis pontos aqui
usam a receita de `T-094`, entao sao comparaveis entre si e com os tres de `T-094`. **Nao afirmo
tendencia de `c`** — e reportagem; reconciliar com 10^9 exigiria rerodar `~3300s` por corrida,
fora desta tarefa.

## 15. A fronteira de funcao objetivo — criterio de aceitacao 12

**Declaracao explicita, como o briefing exige:**

| grupo | escalas | `vv` | janelas povoadas |
|---|---|---|---|
| **A** | 10^6, `2e6`, `3.16e6`, `10^6.5` | **4** | 4 primeiras |
| **B** | `6e6`, 10^7 | **5** | 5 primeiras |

`cv_at` normaliza por `vv` (no patch: `m/=vv` e `d=sqrt(d/vv)/(m+1e-30)`), entao **os dois grupos
vem de funcoes objetivo distintas**. **Comparar sinal entre o grupo A e o grupo B e comparar
entre funcoes objetivo diferentes** — que e exatamente o confundidor que `T-096` existe para
controlar, e que esta tarefa **nao** controla.

**Por que isso nao contamina o veredito desta tarefa, e digo o alcance exato:** a troca de sinal
medida em §7 esta **entre 10^6 e `2e6`, os dois no grupo A**. O cruzamento acontece dentro de uma
unica funcao objetivo, e portanto **nao e artefato da mudanca de `vv`** — que e precisamente o
que a justificativa da tarefa suspeitava ser a causa. **O que fica contaminado** e qualquer
comparacao que atravesse os grupos: o degrau de `3.16e6` para `6e6`, o de `6e6` para 10^7, e
qualquer afirmacao sobre a forma da serie inteira. **Nao concluo qual grupo esta certo**, e nao
uso a serie completa para nada alem de localizar o cruzamento.

## 16. Custo medido das 16 corridas — criterio de aceitacao 11

`date +%s.%N` em volta de cada execucao e de cada compilacao; corridas em sequencia, sem
concorrencia. Material para `OP-341`.

| escala | variante | `tempo_de_parede_s` | compilacao (s) |
|---|---|---|---|
| 10^6 | `baseline` | `3.567` | `2.483` |
| 10^6 | `ambas` | `3.062` | `2.733` |
| `2e6` | `baseline` | `6.237` | `2.158` |
| `2e6` | `grade` | `6.547` | `2.145` |
| `2e6` | `amostras` | `5.987` | `2.466` |
| `2e6` | `ambas` | `5.986` | `2.380` |
| `3.16e6` | `baseline` | `9.636` | `2.342` |
| `3.16e6` | `ambas` | `8.823` | `2.151` |
| `10^6.5` | `baseline` | `10.125` | `2.409` |
| `10^6.5` | `ambas` | `8.508` | `2.517` |
| `6e6` | `baseline` | `19.148` | `2.265` |
| `6e6` | `grade` | `18.331` | `2.071` |
| `6e6` | `amostras` | `17.718` | `2.111` |
| `6e6` | `ambas` | `24.949` | `4.830` |
| 10^7 | `baseline` | `31.093` | `1.972` |
| 10^7 | `ambas` | `32.910` | `2.346` |
| **total** | **16** | **`212.627`** | **`39.379`** |

**Total medido: `212.627s` de execucao + `39.379s` de compilacao = `252.0s` (`4,2 min`).**

**A estimativa do briefing errou, e digo por quanto** (como `T-094` §13 fechou as linhas "nao
medido"):

| escala | estimativa do briefing (por corrida) | medido (media por corrida) | erro |
|---|---|---|---|
| 10^6 | `2.6s` (era medicao, nao estimativa) | `3.31s` | `+27%` |
| `2e6` | `~5s` | `6.19s` | `+24%` |
| `3.16e6` | `~7s` | `9.23s` | `+32%` |
| `10^6.5` | `~7s` | `9.32s` | `+33%` |
| `6e6` | `~13s` | `20.04s` | `+54%` |
| 10^7 | `~21s` (era medicao) | `32.00s` | `+52%` |
| **execucao total** | **`~2,5 min` (`150s`)** | **`212.6s`** | **`+42%`** |
| **total com compilacao** | **`~3,5 min` (`210s`)** | **`252.0s`** | **`+20%`** |

**As duas linhas que o briefing marcava como medidas (`2.6s` a 10^6 e `~21s` a 10^7) tambem
erraram, por `+27%` e `+52%`** — e essas sao as **mesmas corridas** de `T-094`, na mesma maquina
e mesma compilacao. **Isso e material direto para `OP-341`**, que registra exatamente essa classe:
custo de corrida variando entre sessoes sem causa atribuida (`3322.6s` contra `2754.2s` em 10^9,
fator `1.21`). Aqui a variacao e de `+27%` a `+52%` em corridas de segundos, na mesma maquina, o
que **estende a medicao de `OP-341` para uma faixa de escala tres ordens de magnitude abaixo**.
Registro por `propostas.md` como material de `OP-341`; **nao abro oportunidade nova**.

Uma corrida foge do padrao: `ambas 6e6` levou `24.949s` contra `17.718`–`19.148s` das outras tres
da mesma escala, e compilou em `4.830s` contra `~2.1s`. **Nao atribuo causa** — nao instrumentei
carga da maquina — e registro porque `agente-cientifico.md` §7 manda nao silenciar. A corrida
passou nos dois controles de nulidade e na bit-identidade (§9, §10), entao o numero que ela
produz nao esta em duvida; so o tempo dela esta.

## 17. O que ficou fora, limitacoes, e o que NAO foi concluido

**Limitacoes:**

1. **Seis pontos, dois regimes de `vv`.** A serie nao sustenta lei de escala, e eu nao ajustei
   nenhuma (fronteira 6). O cruzamento esta reportado como par de pontos consecutivos;
2. **A dispersao ponto a ponto nao esta caracterizada.** §14.1 mede um caso em que `0.072%` de
   `MAX_P` moveu o produto em `5.397484e-4`. Nenhuma tarefa desta linhagem publicou barra de
   dispersao por variacao de `MAX_P`, e esta tarefa nao tinha corridas pre-registradas para isso;
3. **O eixo do modo de detrending nao e controlado por esta tarefa** — reportei a tabela dos tres
   modos (§11) e o veredito saiu so de `LINEAR`, como pre-registrado. `RC-T-094` (severidade
   `bloqueante`, `aberta`) e `OP-345` (`aberta`) sao os donos desse eixo;
4. **`RAW` nao foi quantificado** — satura nas 16 (§13). Escopo de `T-089`;
5. **`T-099` nao foi rodada.** E duplicata byte a byte desta tarefa (`OP-348`, `aberta`), e o
   bundle instrui a nao roda-la. Quem decide qual par cancelar e o `diretor`. **Nao registro isso
   de novo**;
6. **Nenhuma corrida chegou perto de 10^8**, por construcao da tarefa.

**O que NAO foi concluido** (criterio de aceitacao 14):

- **nada sobre qual modo de detrending e o certo** — `LINEAR`, `LOG` e `LOGFIT` estao lado a lado
  em §11 como reportagem. Isso e `OP-304`, `T-087`, e fronteira alheia;
- **nada sobre lei de escala** — nao ajustei `s ~ N^-g` nem forma fechada nenhuma. O gate de
  tautologia nao tem objeto nesta entrega, e continua sem ter;
- **nada sobre GRH, sobre `theta_lin ~ 0.89` medir alguma coisa, ou sobre `0.503` estar ao
  alcance.** `R-09` retratou *"Sigma a_p/sqrt(p) e soma correta para M2 EC"*, e todo `theta` aqui
  e calculado sobre essa soma. **Mais escalas nao promovem nada disso**;
- **nada sobre `C-013`**, que esta retratado (`REGISTRY.md:22`; `F-02_curvas_elipticas.md:7,30`).
  Medi em que escala um deslocamento de minimizador troca de sinal, e so;
- **nenhum claim promovido.** A barra e `AGENTS.md` §2.5 e quem a atravessa e o
  `revisor-integrador`.

**Nao escrevi fora da `outbox/`, e nao toquei em `legacy/`.** As 16 copias editadas e os binarios
ficaram em diretorio de trabalho fora do repositorio.

## 18. Entregas nesta outbox

| arquivo | conteudo | allowlist |
|---|---|---|
| `resultado.md` | este documento | obrigatorio |
| `tabelas/saida_{baseline,ambas}_{1e6,2e6,3p16e6,1e6p5,6e6,1e7}.txt` | as **12 saidas obrigatorias**, com cabecalho de `sha256`/compilacao/`sed` e rodape de tempo | obrigatorio |
| `tabelas/saida_{grade,amostras}_{2e6,6e6}.txt` | as 4 corridas de controle de nulidade | opcional |
| `tabelas/curva_cv_{2e6,3p16e6,1e6p5,6e6}.txt` | curvas densas de `CV(alpha)` (`baseline`), 1201 pontos cada, entrada do ajuste de curvatura de §8 | opcional |
| `codigo/medir-escalas-intermediarias.sh` | os nove passos, com a verificacao dupla de cada `sed` | opcional |
| `codigo/find_theta_refinado.patch` | o patch extraido por script, `sha256` `3d5596c9...` | opcional |
| `propostas.md` | material para `OP-332`, `OP-345` e `OP-341`, e propostas de tarefa | opcional |

**Nao precisei de nenhuma saida que a allowlist nao tivesse.** A allowlist larga desta montagem
(`OP-344`) cobriu inclusive o `stdout` do controle de reproducao a 10^6 — que e exatamente o que
faltou em `T-094`, e por isso as duas celulas novas de §11 existem.
