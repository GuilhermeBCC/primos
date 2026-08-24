---
id: T-096:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-096
ator: agente-1
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# T-096 — resultado

## 0. Resposta em uma linha

**O criterio de morte NAO disparou.** Com `CV` restrito as 4 janelas comuns, `ambas - baseline`
sai da faixa `+/- 1e-5` do valor de janelas livres em **3 das 4 escalas** — a 10^7 por
6.7x a tolerancia, a 10^8 por 342.6x **e com o sinal invertido**, a 10^9 por
82.7x. A unica escala que fica dentro e 10^6, e ela **nao e evidencia**: a 10^6 so ha 4
janelas povoadas, entao `NW_CV=4` e um no-op e a igualdade e por construcao (§5). **A contagem
de janelas explica alguma coisa**, e quanto ela explica esta em §6.

## 1. Classificacao da execucao

| campo | valor |
|---|---|
| estado de execucao | **`passou`** — no sentido de `agente-cientifico.md` §8: a execucao satisfez o criterio pre-registrado, que era um criterio de *morte*, e ele **nao** disparou |
| rigor alcancado | **R2** (§14 item 6 diz por que **nao** declaro R3) |
| o que **nao** significa | `passou` nao e hipotese provada nem claim confirmado. Nao afirmo que a nao-monotonia e artefato da funcao objetivo: afirmo que os quatro pontos restritos **nao reproduzem** os livres, e que portanto a redefinicao da funcao objetivo **nao esta excluida** como causa |
| quem julga | o merito e do `revisor-critico`, a integracao do `revisor-integrador`. Nada aqui foi promovido a claim |

## 2. Hipotese, pre-registrada pelo bundle antes de qualquer corrida

- **Hipotese:** se a nao-monotonia de `ambas - baseline` medida em T-094 vier da *redefinicao da
  funcao objetivo* (o numero de janelas `vv = 4,5,6,7` cresce com a escala), entao fixar a
  funcao objetivo nas 4 janelas comuns as quatro escalas muda a serie, porque os quatro pontos
  passam a vir da mesma funcao;
- **Predicao:** ao rodar `baseline` e `ambas` a 10^6, 10^7, 10^8 e 10^9 com `NW_CV = 4`, a serie
  restrita difere da livre em pelo menos um ponto por mais de `1e-5`;
- **Criterio de sucesso:** nao ha criterio de sucesso pre-registrado — a tarefa e uma medicao de
  separacao, e o que estava pre-registrado era a condicao de morte;
- **Criterio de morte (verbatim de `tarefa.md`):** morre se a separacao restrita as 4 janelas
  comuns reproduzir o padrao de sinal das janelas livres (`+` a 10^6, `-` a 10^7, `-` a 10^8,
  `+` a 10^9) com cada ponto dentro de `1e-5` do valor de janelas livres;
- **Rigor pretendido:** R2.

## 3. Ambiente, e as 13 corridas

Windows 11 Home 10.0.26200, 12 nucleos, `g++.exe (MinGW-W64 x86_64-ucrt-posix-seh, built by
Brecht Sanders, r7) 15.2.0` (comando: `g++ --version | head -1`). Linha de compilacao do
cabecalho do proprio fonte: `g++ -O3 -march=native -std=c++17 -o m2log <copia> -lm`.

Ordem de passos: `outbox/codigo/medir-janelas-comuns.sh`, nove passos na receita de
`T-093:resultado` §2 — digest do fonte congelado (aborta se nao conferir) -> `patch` ->
grep de verificacao do patch -> copia por variante -> `sed` de cada troca -> grep de
verificacao de cada `sed` **nos dois sentidos** -> `sed` de `NW_CV`, tambem nos dois sentidos
-> `sed` de `MAX_P` -> compilacao -> execucao cronometrada com os tres digests no topo da saida.

| bloco | `NW_CV` | corridas | proposito |
|---|---|---|---|
| A | 7 | `baseline` 10^6, `ambas` 10^6, `baseline` 10^7 | controle de reproducao (§4) |
| B | 4 | `baseline` e `ambas` a 10^6, 10^7, 10^8, 10^9 | o produto (§6) |
| C | 4 | `grade` 10^7, `amostras` 10^7 | os dois nulos (§8) |

`sha256` do fonte congelado, conferido pelo passo 1 antes de **cada** uma das 13 compilacoes:
`bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` — bate com
`prova-contexto.md`. Alem disso conferi as **53** fontes do bundle contra `prova-contexto.md`
(comando: `node -e` com `crypto.createHash("sha256")` sobre `bundle/arquivos/`): **53 conferem,
0 divergem, 0 ausentes**.

**O patch reproduz o fonte refinado exatamente.** `sha256` da copia congelada + `patch` e nada
mais: `f35f49b14b25c9c9be2bdcc5bce055fdf92dd2d73a3fe2ec6f84be9238a0ac6a` — **identico** ao
digest que `T-093:resultado` §2.1 publica para a variante `baseline`. O patch foi extraido de
`bundle/instrucoes.md` por `awk` sobre as cercas de codigo, nao transcrito a mao
(`sha256` do patch: `3d5596c998654ffea8c0fe27d194592345b757b613d697960da7d0b26bf19155`).

**A edicao de `NW_CV`, e a prova de que ela toca so a funcao objetivo.** `diff -u` entre
`refinado_base.cpp` e a copia editada por `outbox/codigo/restringir-janelas.sed` da **4 linhas**:
a constante nova, mais os tres lacos de `cv_at`. O laco `wi<NW;wi++` da tabela `M2` de censo
**nao** aparece no diff. Contagens nos dois sentidos, em cada uma das 13 corridas (passo 7 do
script, que aborta se qualquer uma falhar):

| marca | antes | depois | esperado pelo bundle |
|---|---|---|---|
| `w<NW;w++` | 3 | **0** | 0 |
| `w<NW_CV;w++` | 0 | **3** | 3 |
| `wi<NW;wi++` | 1 | **1** | 1 |
| `int NW=7;` | 1 | **1** | 1 |
| `int NW_CV=<n>;` | 0 | **1** | 1 |

O `.sed` anexado reproduz byte a byte a copia que o script produziu (comando: `sed -i -f
restringir-janelas.sed` sobre `refinado_base.cpp` mais o `sed` de `MAX_P`, depois `sha256sum` —
`f3dd6823c0c145933dc6e17156fd78330657a951e3679043ed16ee4b5a53d430` nos dois).

## 4. Ground truth e o controle de reproducao — antes de qualquer `theta` ser lido

**Contagem de primos, lida da linha `Total:` de cada saida:**

| escala | esperado (`agente-cientifico.md` §3) | medido | corridas |
|---|---|---|---|
| 10^6 | `78498` | **`78498`** | 4 |
| 10^7 | `664579` | **`664579`** | 5 |
| 10^8 | `5761455` | **`5761455`** | 2 |
| 10^9 | `50847534` | **`50847534`** | 2 |

Confere nas 13. Nenhuma corrida descartada.

**Bloco A — o controle de reproducao (`NW_CV = 7`).** Este e o passo que autoriza a leitura de
todo o resto: com `NW_CV = 7` a cadeia inteira tem de ser **inerte**.

| quantidade | alvo congelado | medido | acordo |
|---|---|---|---|
| `theta_ref(baseline)` 10^6 | `0.914918165457` (`T-093` §12) | **`0.914918165457`** | **12 digitos** |
| `theta_ref(ambas)` 10^6 | `0.915582044617` (`T-093` §12) | **`0.915582044617`** | **12 digitos** |
| `alpha_refinado` `LINEAR` 10^7 `baseline` | `0.466684837411` (transcrito no bundle) | **`0.466684837411`** | **12 digitos** |

**As tres batem.** A cadeia (patch, `sed` de `NW_CV`, `sed` das trocas, `sed` de `MAX_P`,
compilacao) esta provada inerte quando `NW_CV = 7`, e **toda diferenca do bloco B e da restricao
de janelas**.

**Quarto controle, nao pedido:** `outbox/codigo/curvatura.js`, extraido por `awk` do corpo de
`T-094:resultado` §7, reproduz sobre a minha saida de 10^7 livre os numeros que T-094 publica —
`n = 800`, `c = 2.082281e+1`, `resolucao = 2.915234e-9` — **a todos os digitos publicados**.

## 5. A celula que faltava no acervo, e o no-op de 10^6

O bloco A produz de graca a celula que **nenhum documento do corpus traz**: `ambas - baseline`
a 10^6 com janelas livres, sob `LOG` e `LOGFIT`.

| escala 10^6, janelas livres | valor | estava no acervo? |
|---|---|---|
| `LINEAR` | `+6.638792e-4` | sim (`T-093` §12) — e reproduzo |
| `LOG` | **`+7.628987e-4`** | **nao — novo** |
| `LOGFIT` | **`+5.134359e-3`** | **nao — novo** |

**E a 10^6 a restricao e um no-op, o que reporto antes de interpretar.** O censo (§9) mostra 4
janelas povoadas a 10^6 (`295 / 363 / 363 / 109 / 0 / 0 / 0`), entao os lacos de `cv_at` com `NW_CV = 4` percorrem
exatamente as mesmas janelas que com `NW_CV = 7`. Consequencia medida, e nao inferida: as saidas
`nwcv7` e `nwcv4` de 10^6 sao **bit-identicas** a montante e no censo `M2`
(`outbox/tabelas/saida_diffs.txt`), e os `theta` coincidem a 12 digitos.

**Isso e limitacao do criterio, nao achado meu contra ele:** a clausula 2 do criterio de morte
**nao pode falhar a 10^6**, por construcao. Restam 3 dos 4 pontos com poder de falseamento.
Encaminhado em `outbox/propostas.md`, item 1.

## 6. O produto — a serie restrita, e o veredito do criterio de morte

Todos os `alpha_refinado` lidos da linha `REFINO LINEAR` da saida nomeada; `theta = alpha + 0.5`.
`ambas - baseline` e a diferenca dos `alpha_refinado`, que e igual a diferenca dos `theta`.

| escala | `alpha_ref(baseline)` | `alpha_ref(ambas)` | **restrito** | `sha256` das duas saidas |
|---|---|---|---|---|
| 10^6 | `0.414918165457` | `0.415582044617` | **`+6.638792e-4`** | `b892dde067e925bdd1cfa5a5b2bf16b1ebd9d470f653717530d18b803faf3168` / `2fe7dccd1f5e2d09be170caeb3cc77353e8576006471fa2f9640e0df21345a48` |
| 10^7 | `0.474195881933` | `0.471077861798` | **`-3.118020e-3`** | `04138498a0b73b1b3742bdbba4c71eb4d602276e85a8ca2b57aed20e2dcfa9d4` / `8c17444092993b2d4e2ac182a678bd74c1640a068e291dd5cf687797341ed52b` |
| 10^8 | `0.455760473621` | `0.454167687886` | **`-1.592786e-3`** | `b2faed602aa97d0699b2a1ebc7f7b236ceefab597203c0f34ea284a239cccee4` / `a6efac9de3646e45f16d2e313cc2bde587de5ce141b428262ce4a7141006051c` |
| 10^9 | `0.454876448575` | `0.456202873555` | **`+1.326425e-3`** | `709bf3eeca79f1e46ee72f30c844cab17a0b07446757ddf634730446d4faea45` / `f069647ec13664e538a06c2df20122b4ed997231304372442456d533c708e870` |

`vv` medido do censo (§9) e **4 em todas as 13 corridas** — as 4 janelas comuns tem `n > 0` em
toda escala, logo o ramo `if(vv<4)` **nunca disparou** e nenhum `alpha` foi descartado.

### 6.1 Veredito pela clausula 2 — a numerica, ponto a ponto

| escala | restrito | livre (congelado) | diferenca absoluta | em multiplos de `1e-5` | veredito |
|---|---|---|---|---|---|
| 10^6 | `+6.638792e-4` | `+6.638792e-4` | `4.000001e-11` | `4.0e-6`x | **DENTRO** (no-op, §5) |
| 10^7 | `-3.118020e-3` | `-3.050803e-3` | `6.721714e-5` | `6.7`x | **FORA** |
| 10^8 | `-1.592786e-3` | `+1.833662e-3` | `3.426448e-3` | `342.6`x | **FORA** |
| 10^9 | `+1.326425e-3` | `+4.989895e-4` | `8.274355e-4` | `82.7`x | **FORA** |

**3 pontos fora. Um ja bastaria. O criterio de morte NAO disparou.**

### 6.2 Veredito pela leitura literal do parentese — as duas lado a lado, sem escolher

O bundle mediu, contra seis fontes independentes, que o parentese do criterio da o sinal errado
a 10^8: ele diz `-` e o acervo diz `+1.833662e-3`. **Nao reescrevi o criterio** e nao escolho
qual leitura vale — isso e do `revisor-critico`. As duas, como medidas:

| leitura | o que compara | resultado |
|---|---|---|
| clausula 2 (numerica) | cada ponto restrito contra o livre, tolerancia `1e-5` | **nao dispara** (3 de 4 fora, §6.1) |
| parentese, ao pe da letra | padrao de sinal restrito contra `+ - - +` | ver abaixo |

**A divergencia e o resultado, e nao a resolvo. Ela e mais aguda do que a montagem previa.** O
bundle antecipou que a leitura literal do parentese *"nao pode disparar, porque nenhum dado
produz `-` a 10^8"*. Isso vale para a serie **livre**. Mas o padrao de sinal que medi na serie
**restrita** e `+ - - +` — que e, caractere a caractere, **o padrao que o parentese escreve**:

| serie | padrao (10^6, 10^7, 10^8, 10^9) | igual ao parentese `+ - - +`? |
|---|---|---|
| **restrita, medida aqui** | **`+ - - +`** | **sim** |
| livre, medida no acervo (`LINEAR`) | `+ - + +` | nao |

Entao as duas leituras do parentese **divergem entre si**, e nao apenas do criterio numerico:

- se *"o padrao de sinal das janelas livres"* designa o padrao que as janelas livres de fato tem
  (`+ - + +`, medido e conferido por seis fontes), a serie restrita **nao** o reproduz — nao
  morre;
- se designa o padrao **escrito** no parentese (`+ - - +`), a serie restrita **o reproduz
  exatamente** — e a primeira clausula do criterio estaria satisfeita.

**A clausula 2 desempata, e e a que governa:** ela e numerica, nao tem ambiguidade, e falha em
3 dos 4 pontos (§6.1). Sob **qualquer** das tres leituras o criterio nao chega a disparar,
porque as duas clausulas sao conjuntas (`com`) e a segunda nao se cumpre. **Registro que o
acordo de sinal existe e que ele e coincidencia de glosa, nao evidencia** — quem julga se a
coincidencia significa algo e o `revisor-critico`, nao eu.

## 7. A tabela `ambas - baseline` por modo — o eixo que `RC-T-094` declarou nao controlado

Quatro escalas, tres modos, **duas** configuracoes de janela. Custou zero corrida extra:
`cv_at` e a mesma funcao para os quatro modos. Arquivo:
`outbox/tabelas/tabela_por_modo.txt`.

| escala | modo | **restrito (`NW_CV=4`)** | livre (acervo) | livre (medido aqui, bloco A) |
|---|---|---|---|---|
| 10^6 | `LINEAR` | `+6.638792e-4` | `+6.638792e-4` | `+6.638792e-4` |
| 10^6 | `LOG` | `+7.628987e-4` | *nao medido no acervo* | **`+7.628987e-4`** |
| 10^6 | `LOGFIT` | `+5.134359e-3` | *nao medido no acervo* | **`+5.134359e-3`** |
| 10^7 | `LINEAR` | `-3.118020e-3` | `-3.050803e-3` | — |
| 10^7 | `LOG` | `-5.999175e-5` | `+4.659000e-4` | — |
| 10^7 | `LOGFIT` | `+4.733924e-3` | `+3.173213e-3` | — |
| 10^8 | `LINEAR` | `-1.592786e-3` | `+1.833662e-3` | — |
| 10^8 | `LOG` | `+9.000117e-5` | `-5.635755e-4` | — |
| 10^8 | `LOGFIT` | `+1.982132e-3` | `+1.644192e-3` | — |
| 10^9 | `LINEAR` | `+1.326425e-3` | `+4.989895e-4` | — |
| 10^9 | `LOG` | `+1.094915e-4` | `-5.103873e-4` | — |
| 10^9 | `LOGFIT` | `+1.780551e-3` | `+9.429141e-4` | — |

**Reportagem, nao conclusao.** Nao digo qual modo e o certo — e `OP-304`/`T-087`, fronteira
alheia. Registro que o sinal continua sendo propriedade do par `(modo, escala)` **tambem** sob a
funcao objetivo restrita, e que restringir as janelas **nao** alinhou os tres modos. Material
para `OP-345`, ja aberta, por `outbox/propostas.md`.

## 8. Os dois nulos com a funcao objetivo nova, e a bit-identidade a montante

`outbox/tabelas/saida_nulos.txt` e `outbox/tabelas/saida_diffs.txt`.

| par | o que mede | limiar | **medido com `NW_CV=4`** | com janelas livres (T-094) |
|---|---|---|---|---|
| `baseline` vs `grade` | troca A sobre dados bit-identicos | `1e-6` | **`4.920e-10`** | `4.458e-9` |
| `amostras` vs `ambas` | idem | `1e-6` | **`2.960e-10`** | `2.963e-9` |

**Os dois passam, e por ~1 ordem de magnitude a mais que com janelas livres.** Restringir a
funcao objetivo **nao degradou** o minimizador na bacia nova. O efeito medido em §6 (`~1e-3`)
esta **seis a sete ordens de magnitude** acima desses nulos: nao ha leitura em que ele seja
ruido do minimizador.

Bit-identidade a montante, pelos comandos de `T-094:resultado` §6:

| par | montante | censo `M2` | esperado | confere |
|---|---|---|---|---|
| `baseline` vs `grade` | IDENTICO | IDENTICO | IDENTICO | sim |
| `amostras` vs `ambas` | IDENTICO | IDENTICO | IDENTICO | sim |
| `baseline` vs `amostras` | DIFERE | DIFERE | **tem de diferir** | sim (`1162` vs `978` amostras) |

**Controle transversal que o bundle nao pediu:** as saidas `nwcv7` e `nwcv4` da mesma variante e
escala sao **bit-identicas** a montante e no censo `M2` (10^6 `baseline`, 10^6 `ambas`, 10^7
`baseline`). Prova direta de que a edicao de `NW_CV` nao tocou `NW`, nem a amostragem, nem o
detrending — so a funcao objetivo.

## 9. O censo de janelas das 13 corridas — `NW` continua 7 na impressao

`outbox/tabelas/tabela_censo_janelas.txt`, sete colunas, lidas da ultima coluna da tabela `M2`.

| corrida | `[500,5K]` / `[5K,50K]` / `[50K,500K]` / `[500K,5M]` / `[5M,50M]` / `[50M,500M]` / `[500M,1G]` |
|---|---|
| `baseline` 10^6 | 295 / 363 / 363 / 109 / 0 / 0 / 0 |
| `ambas` 10^6 | 260 / 303 / 302 / 91 / 0 / 0 / 0 |
| `baseline` 10^7 | 242 / 279 / 279 / 279 / 83 / 0 / 0 |
| `ambas` 10^7 | 212 / 232 / 232 / 233 / 69 / 0 / 0 |
| `baseline` 10^8 | 208 / 226 / 226 / 226 / 226 / 68 / 0 |
| `ambas` 10^8 | 179 / 188 / 189 / 188 / 189 / 56 / 0 |
| `baseline` 10^9 | 180 / 190 / 190 / 191 / 190 / 190 / 57 |
| `ambas` 10^9 | 154 / 159 / 158 / 159 / 158 / 159 / 47 |

A tabela **imprime 7 linhas em todas as 13 corridas** — `NW` intacto —, e as **4 primeiras tem
`n > 0` em todas**, que era a condicao que o bundle mandou conferir antes de ler qualquer
`alpha`. As contagens de 10^6, 10^7 e 10^8 reproduzem celula a celula a tabela de
`T-094:resultado` §10.

## 10. Os tres residuos que a restricao a 4 janelas **nao** iguala

O objetivo diz *"a funcao objetivo deixa de mudar com a escala"*. Restringir `CV` remove **uma**
das direcoes em que ela mudava (a contagem `vv`). Sobram tres, e eu as medi. **As tabelas
estao aqui no corpo, e nao em anexo, porque a allowlist da outbox nao tem slot para elas** —
ver §16.

**Residuo 1 — a quarta janela comum `[500K,5M]` esta truncada a 10^6.** Os alvos sao
log-espacados em `[500, MAX_P]`, entao a 10^6 essa janela so recebe pontos ate `10^6`:

| escala | `n` em `[500K,5M]`, `baseline` | `n` em `[500K,5M]`, `ambas` |
|---|---|---|
| 10^6 | **109** | **91** |
| 10^7 | 279 | 233 |
| 10^8 | 226 | 188 |
| 10^9 | 191 | 159 |

**A 10^6 a quarta janela comum nao e a mesma janela.** Nao e consertavel sem mudar o dominio.

**Residuo 2 — a densidade de amostras por janela muda com a escala.** Sao `1200` alvos para
`log10(MAX_P/500)` decadas. Amostras efetivas (`baseline`): 1130 a 10^6, 1162 a
10^7, 1180 a 10^8, 1188 a 10^9 — distribuidas sobre 3,3 / 4,3 / 5,3 / 6,3 decadas.
As mesmas 4 janelas recebem numeros de pontos diferentes em cada escala (tabela de §9).

**Residuo 3 — os coeficientes de detrending sao ajustados sobre a faixa inteira**, inclusive as
janelas altas que `CV` agora ignora. Logo `lin`, `logg` e `logfit` continuam funcoes da escala:

| corrida | `mu_linear` | `C_log` (`A`) | `B` | `R2` |
|---|---|---|---|---|
| `baseline` 10^6 | 0.12853071 | 884.0233 | -7464.7859 | 0.635000 |
| `ambas` 10^6 | 0.12853071 | 869.0340 | -7292.9908 | 0.632488 |
| `baseline` 10^7 | 0.12569862 | 4501.4136 | -41457.3163 | 0.523655 |
| `ambas` 10^7 | 0.12569862 | 4438.9403 | -40650.6975 | 0.521346 |
| `baseline` 10^8 | 0.12655748 | 26301.5938 | -261878.4494 | 0.436796 |
| `ambas` 10^8 | 0.12655748 | 26054.8506 | -258375.9578 | 0.435429 |
| `baseline` 10^9 | 0.12652340 | 166987.7708 | -1788483.4390 | 0.376120 |
| `ambas` 10^9 | 0.12652340 | 165737.4882 | -1769211.1781 | 0.375183 |

**Os tres sao explicacoes rivais que esta tarefa nao exclui.** O criterio nao disparou, e dize-lo
e o que separa medicao de tese: removi a contagem de janelas como causa **unica**, e **nao**
provei que ela e a causa. Material para `OP-332`, por `outbox/propostas.md`.

## 11. A barra de erro — pela curvatura, nao pela largura do bracket

`bracket_final` saiu `1.110223e-16` nas corridas `LINEAR` — epsilon do `double`, e **nao** e
barra de erro (`OP-339`). Vale so como diagnostico de que a secao aurea rodou (`iters = 60`,
`estado = refinado`). `OP-340` (60 iteracoes sem criterio de parada) foi **herdada sem conserto**,
por instrucao do bundle, para manter comparabilidade com T-093 e T-094.

Receita de `T-094:resultado` §7, **janela fixa em `alpha`** de `5.0e-4` (`RC-T-093` Achado 1),
`CV = c*u^2 + b*u + a0`, resolucao `sqrt(eps*CV_min/c)`. Comando:
`node outbox/codigo/curvatura.js <saida> <alpha_ref> 5.0e-4`.

| corrida (restrita) | pontos | `c` | **resolucao** |
|---|---|---|---|
| `baseline` 10^6 | 800 | `2.760845e+1` | **`2.456384e-9`** |
| `ambas` 10^6 | 750 | `2.754150e+1` | **`2.473829e-9`** |
| `baseline` 10^7 | 800 | `2.659299e+1` | **`2.230294e-9`** |
| `ambas` 10^7 | 750 | `2.688249e+1` | **`2.219460e-9`** |
| `baseline` 10^8 | 800 | `2.529285e+1` | **`2.467901e-9`** |
| `ambas` 10^8 | 750 | `2.549832e+1` | **`2.456656e-9`** |
| `baseline` 10^9 | 800 | `2.544893e+1` | **`2.449249e-9`** |
| `ambas` 10^9 | 749 | `2.552552e+1` | **`2.453888e-9`** |

A contagem de pontos difere entre `baseline` e `ambas` (800 contra 750) porque a
janela e fixa em `alpha` e a densidade da curva densa e `passo/200`, que difere entre as
variantes — comportamento pedido por `RC-T-093` Achado 1, e nao descuido.

## 12. Anomalias — reportadas antes de interpretadas

### 12.1 A curvatura `c` para de cair com a escala quando as janelas sao fixas

- **Esperado:** nada em particular. `T-094` §7 mediu, com janelas **livres** e a mesma janela de
  ajuste, `c` caindo `2.760845e+1` -> `2.082281e+1` -> `1.070548e+1` de 10^6 a 10^8 (fator `2,6`);
- **Observado:** com janelas **restritas**, `c(baseline)` vale `2.760845e+1`, `2.659299e+1`,
  `2.529285e+1`, `2.544893e+1`;
- **Por que e estranho:** a queda de `c` era um dos sintomas de "a funcao objetivo muda com a
  escala", e sob a funcao objetivo fixa ela quase desaparece. Nos tres pontos comparaveis
  (10^6, 10^7, 10^8, mesma receita de janela) a razao `max/min` de `c` cai de **`2.58x`** com
  janelas livres para **`1.09x`** com janelas restritas;
- **Teste que distingue bug de fenomeno:** a 10^6 a restricao e no-op (§5), e ali `c` restrito
  **reproduz exatamente** o `c` livre (`2.760845e+1`, o mesmo valor que `T-093` §13 item 4 e
  `T-094` §7 publicam). Se fosse bug da receita de curvatura, esse ponto tambem se moveria. Nao
  se moveu. **Nao afirmo tendencia de `c`** — sao 4 pontos, e a comparacao com o 10^9 livre de
  `T-093` usa outra receita de janela, a que `RC-T-093` mediu como contaminada.

### 12.2 O tempo de parede desta maquina nao resolve `1.21x` — medido, e e material para `OP-341`

- **Esperado:** o bundle preve que restringir de 7 para 4 janelas **reduz** o trabalho por
  avaliacao; e `OP-341` registra `1.21x` entre T-090 e T-093 como diferenca **sem causa
  atribuida**;
- **Observado:** as primeiras corridas de 10^7 deram `16.3s` com `NW_CV=7` contra `31.1s` a
  `36.8s` com `NW_CV=4` — o **contrario** da previsao;
- **Teste que distingue bug de fenomeno**, e foi rodado: 12 corridas de `baseline` 10^7
  alternando `NW_CV` 7/4, maquina sem outra carga minha, **binarios bit-identicos** dentro de
  cada configuracao (mesmo `sha256` da copia em todas). Medido:

| `NW_CV` | tempos de parede (s) | min | max | espalhamento |
|---|---|---|---|---|
| 7 | 16.3, 39.2, 16.6, 16.4, 28.8, 39.6 | `16.3` | `39.6` | **`2.43x`** |
| 4 | 31.1, 16.9, 34.3, 16.2, 23.8, 40.9 | `16.2` | `40.9` | **`2.52x`** |

**As duas distribuicoes se sobrepoem inteiramente**, e a mesma copia compilada
(`dac57bd9302e...`) deu `16.6s` e `39.6s`. O resultado **numerico** e identico em todas as
repeticoes (`REFINO LINEAR` bate a 12 digitos).

**E a 10^9 o mesmo efeito aparece na escala que `OP-341` mede, e com o sinal contrario ao que a
concorrencia previa.** Terceiro ponto da comparacao que `OP-341` abriu, corrida na mesma maquina
e na mesma linha de compilacao:

| tarefa | tempo por corrida a 10^9 | corridas simultaneas |
|---|---|---|
| T-090 | `2754.2s` a `2758.0s` | 5 |
| T-093 | `3322.6s` a `3339.0s` | 4 |
| **T-096 (esta)** | **`6064.3s` e `6063.4s`** | **2** |

**Menos concorrencia e mais tempo**, `2.20x` sobre o ponto de T-090 — e restringir `CV` de 7
para 4 janelas so pode **reduzir** trabalho por avaliacao, nunca aumenta-lo. **Leitura:** nesta
maquina o tempo de parede de uma corrida identica varia por ate `~2,5x` (a 10^7, com binario
bit-identico), e a 10^9 o espalhamento entre tarefas chega a `2.20x` sem que a concorrencia
explique o sentido. Logo **nenhuma comparacao de tempo ao nivel de `1.21x` e resolvivel aqui**, e
a previsao do bundle sobre custo nao e testavel com uma corrida por configuracao. Isto **nao**
explica `OP-341`: mede que o instrumento de que `OP-341` se serve nao tem resolucao para a
diferenca que ela registra. Material para `OP-341`, por `outbox/propostas.md`. **Nao abri
oportunidade nova.** Nao atribuo causa — nao instrumentei a maquina (frequencia, temperatura,
carga de terceiros), e faze-lo esta fora desta tarefa.

### 12.3 A saturacao do `RAW` nao mudou com `NW_CV = 4` (fronteira 3)

O bundle mandou registrar se a saturacao mudasse de comportamento. **Nao mudou:** `REFINO RAW`
sai `SATURADO-NAO-REFINADO` com `iters = 0` nas **13** corridas, com `alpha_grade = 0.700000`
nas variantes de grade original e `0.600000` nas de troca A — os tetos de grade
(`theta = 1.200` e `1.100`) que `OP-318` registra. Nada a propor para `T-089`.

## 13. Tempo de parede de cada corrida — para `OP-341`

| corrida | `NW_CV` | tempo (s) | concorrencia |
|---|---|---|---|
| `baseline` 10^6 | 7 | 2.7 | 1 |
| `ambas` 10^6 | 7 | 2.1 | 1 |
| `baseline` 10^7 | 7 | 16.3 | 1 |
| `baseline` 10^6 | 4 | 2.4 | 1 |
| `ambas` 10^6 | 4 | 2.0 | 1 |
| `baseline` 10^7 | 4 | 31.1 | 1 |
| `ambas` 10^7 | 4 | 35.9 | 1 |
| `grade` 10^7 | 4 | 36.1 | 1 |
| `amostras` 10^7 | 4 | 36.8 | 1 |
| `baseline` 10^8 | 4 | 528.0 | 1 |
| `ambas` 10^8 | 4 | 472.9 | 1 |
| `baseline` 10^9 | 4 | **6064.3** | **2** |
| `ambas` 10^9 | 4 | **6063.4** | **2** |

As duas de 10^9 rodaram **simultaneamente**, 2 concorrentes — contra 5 em T-090 e 4 em T-093 —, e
ainda assim levaram mais tempo que as corridas de qualquer uma das duas tarefas (§12.2). Leia
esta coluna **junto com §12.2**: o
espalhamento medido nesta maquina e maior que a diferenca de `1.21x` que `OP-341` registra, e
por isso os numeros desta tabela **nao** sustentam comparacao de custo entre configuracoes.

## 14. Limitacoes, e o que ficou fora do escopo

1. **Nao ha nulo a 10^9.** Custaria duas corridas de `~50min` a `~1h`. Os nulos estao medidos so
   a 10^7 (§8). **Declarado, nao silenciado**;
2. **O ponto de 10^6 nao tem poder de falseamento** (§5): a restricao e no-op ali. Sao 3 pontos
   uteis, nao 4;
3. **Os tres residuos de §10 nao estao excluidos** como explicacoes rivais da nao-monotonia.
   Removi uma direcao de variacao da funcao objetivo, nao todas;
4. **Nao ha estimativa de deslocamento tipico de `theta` sob reamostragem arbitraria.** A
   resolucao de §11 e **numerica** (localizacao do minimo), nao estatistica — `RC-T-094` Achado 2.
   Sem barra estatistica, "quanto e grande" continua sem referencia. Esta tarefa nao a produz e
   nao foi pedida a produzir;
5. **Quatro pontos nao sustentam lei de escala**, e nao ajustei nenhuma (fronteira 6). Nenhuma
   formula fechada foi proposta, entao o gate de tautologia continua **sem objeto**;
6. **Uma so maquina, uma so compilacao, um so `g++`, sem replicacao independente.** Por isso
   declaro **R2** e nao R3, apesar do controle de reproducao de §4 bater a 12 digitos;
7. **`theta` RAW nao e desta tarefa** (fronteira 3): saturacao registrada em §12.3, nao
   quantificada, nao interpretada;
8. **Nao decido qual modo de detrending e o certo** (fronteira 4), nem qual leitura do parentese
   vale (§6.2). As duas coisas sao do parecer de merito;
9. **A serie restrita e de 4 pontos e uma so maquina.** Nada aqui autoriza dizer que a
   nao-monotonia "e" da contagem de janelas nem que "nao e" — o que esta medido e que as duas
   series **diferem**, e por quanto.

## 15. Fronteiras respeitadas

| fronteira | como |
|---|---|
| 1. `R-09` retratou a soma | nenhum `theta` daqui e apresentado como medida de GRH; mede-se deslocamento de minimizador entre duas definicoes de funcao objetivo |
| 2. `C-013` retratado | nao reaberto, nao citado como valido |
| 3. `theta` RAW | saturacao registrada (§12.3), nao quantificada, nada proposto a `T-089` |
| 4. `LOG`/`LOGFIT` | reportados em tabela completa (§7), sem concluir qual e o certo |
| 5. dependencia de escala | tudo por `OP-332` via `propostas.md`; **nenhuma oportunidade nova** sobre escala; modo de detrending por `OP-345` |
| 6. lei de escala | nao ajustada; gate de tautologia sem objeto |
| 7. claim | nenhum promovido |
| 8. `legacy/` | nada escrito fora de `outbox/`; nenhuma escrita em `legacy/` |

Defeitos de rito herdados e **nao** re-registrados, por instrucao do bundle: `OP-143`
(`papel.md` ponteiro curto), `OP-157`/`OP-273`/`OP-328` (`tarefa_sha256` do pin), `OP-174`
(`.txt` fora do bundle), `OP-170`/`OP-233` (`obsidian/` -> `legacy/`), `OP-340` (60 iteracoes),
`OP-336` (fonte de tarefa bloqueada).

## 16. Saidas anexadas

| arquivo | o que e |
|---|---|
| `tabelas/saida_nwcv7_{baseline,ambas}_1e6.txt`, `saida_nwcv7_baseline_1e7.txt` | bloco A, controle de reproducao |
| `tabelas/saida_nwcv4_{baseline,ambas}_{1e6,1e7,1e8,1e9}.txt` | bloco B, o produto |
| `tabelas/saida_nwcv4_{grade,amostras}_1e7.txt` | bloco C, os nulos |
| `tabelas/tabela_por_modo.txt` | §7 |
| `tabelas/tabela_censo_janelas.txt` | §9 |
| `tabelas/saida_nulos.txt` | §8 |
| `tabelas/saida_diffs.txt` | §8 |
| `tabelas/saida_curvatura.txt` | §11 |
| `codigo/medir-janelas-comuns.sh` | a cadeia de 9 passos |
| `codigo/find_theta_refinado.patch` | o patch do refinador, extraido por `awk` |
| `codigo/restringir-janelas.sed` | a edicao de `NW_CV`, 4 linhas |
| `codigo/curvatura.js` | extraido por `awk` de `T-094:resultado` §7 |
| `propostas.md` | material para `OP-332`, `OP-345`, `OP-341`, e 1 oportunidade proposta |

Cada saida traz no topo o `sha256` do fonte congelado, o da copia editada e o do binario, e no
rodape `tempo_de_parede_s`.

### 16.1 Uma saida que a allowlist nao aceita — falha desta montagem, registrada e nao contornada

O criterio de aceitacao 7 pede os tres residuos com numero, e o 8 pede `tempo_de_parede_s` de
cada corrida. Gerei as duas coisas numa tabela unica, `tabelas/tabela_residuos_tempos.txt`.
**A allowlist nao a aceita**, e nao ha slot proximo: `bundle/outbox/MANIFESTO.md` enumera
`tabela_por_modo.txt`, `tabela_censo_janelas.txt`, `saida_curvatura.txt`, `saida_nulos.txt` e
`saida_diffs.txt`, e nenhum nome para residuos ou tempos (comando: `grep -n
'tabela_residuos_tempos\|residuos\|tempos' bundle/outbox/MANIFESTO.md` — zero acertos;
`validate-outbox --path tabelas/tabela_residuos_tempos.txt` recusa).

**Nao renomeei a saida para caber**, porque o nome passaria e a proveniencia se perderia — e a
instrucao explicita do bundle. O que fiz: **nada se perdeu**, porque as duas tabelas estao no
corpo deste documento, §10 (residuos 1, 2 e 3, com `n` por janela, `mu_linear`, `C_log`, `B` e
`R2` por corrida) e §13 (`tempo_de_parede_s` das 13 corridas), e cada numero e recomputavel das
saidas anexadas pelos comandos ali citados. O que se perde e o `.txt` conferivel por `diff`,
que era exatamente o ganho que `OP-344` pediu.

Encaminhado em `outbox/propostas.md`. E a mesma classe de `OP-344` (allowlist que enumera saidas
e recusa o controle que o executor produziu), agora numa montagem que declarou ter corrigido
`OP-344` — por isso registro em vez de silenciar.
