---
id: RES-T-104
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-104
papel: agente-cientifico
ator: agente-3
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# RES-T-104 — a serie duplamente restrita NAO reproduz a serie de `T-096` em 3 dos 4 pontos: o criterio de morte nao dispara e o residuo 3 nao fica excluido

## 0. Veredito, em uma tela

| item | medido |
|---|---|
| estado de execucao | **`passou`** — as 8 corridas obrigatorias rodaram, o criterio pre-registrado foi avaliado ponto a ponto, e **nao disparou**. `passou` **nao** e hipotese provada nem claim confirmado |
| criterio de morte | **NAO disparou.** 3 dos 4 pontos fora de `1e-5`: `170.68x` a 10^6, `240.67x` a 10^8, `27.67x` a 10^9. So 10^7 ficou dentro, e por `0.99x` |
| leitura de `mu` rodada | **R2** (incremento sobre a faixa das amostras restritas), como o bundle seleciona. R1 e R3 impressas nas 12 corridas |
| o que isso diz sobre o residuo 3 | o ajuste do detrending sobre a faixa inteira **contribui**, e portanto o residuo 3 **nao fica excluido** como causa. E o que o criterio pre-registra, lido ao pe da letra |
| o que isso **nao** diz | que o residuo 3 seja **a** causa, nem que seja a unica. Mudei **duas** coisas de uma vez (a janela do ajuste de `A`/`B` **e** a leitura de `mu`), e so a 10^6 elas se separam — §5.3 |
| ground truth (papel §3) | `total_p` confere com `pi(MAX_P)` nas **8** corridas, incluindo `pi(10^9) = 50847534` |
| reproducao | corpo cientifico **bit-identico** nos 4 pares repetidos (10^6 e 10^7). §11 |
| rigor pretendido | **R2** — ver §14, e a ressalva de `OP-286` que declaro em vez de resolver |

## 1. Aceite — o que conferi antes de tocar em dado (papel §1)

| checagem | resultado |
|---|---|
| digest do fonte congelado `m2_ec_logdetrend.cpp` | `sha256sum` deu `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` — **bate** com `prova-contexto.md` |
| digest do fonte doador `m2_ec_fast.cpp` | `4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e` — **bate** |
| a tarefa tem mais de um objetivo? | nao — um objetivo, uma serie, um criterio |
| criterio de morte presente? | sim, e falseavel: quatro pontos contra quatro valores congelados, tolerancia declarada |
| inputs acessiveis? | sim; os tres `.patch`/`.sed`/`.js` sem front matter vieram **transcritos integralmente** no `instrucoes.md` (`OP-174`, ja aberta) |
| a `outbox` declara o que pode ser escrito? | sim, `bundle/outbox/MANIFESTO.md`, 13 slots obrigatorios e 16 opcionais |
| conflito bloqueante aberto? | `RC-T-096` esta **aberta** e e `maior`, contra `T-096` — **nao** contra esta tarefa. O bundle registra que os quatro `alpha_refinado` de §6 sobrevivem aos tres consertos que ela manda fazer, e sao esses que o criterio compara. Cito **numero**, nao tese |

**Aceitei.** Nenhuma condicao de recusa do papel §1 se aplicava.

## 2. Hipotese, antes de codigo (papel §2)

- **Hipotese:** se o ajuste do detrending (`mu`, `A`, `B`) for restrito as amostras da uniao das 4 janelas comuns, entao a serie `ambas - baseline` reproduzira a serie de `T-096:resultado` §6 dentro de `1e-5` nos quatro pontos, **porque** entao o unico eixo que separa as duas configuracoes seria a contagem de janelas de `CV`, que `T-096` ja fixou.
- **Predicao:** ao rodar as 8 corridas, `|dupl.restrito - restrito| <= 1e-5` nos quatro pontos.
- **Criterio de sucesso:** apoiada se os quatro pontos ficarem dentro de `1e-5`.
- **Criterio de morte (pre-registrado, verbatim da tarefa):** morre se a serie duplamente restrita reproduzir a serie de `T-096:resultado` §6 com cada um dos quatro pontos dentro de `1e-5` do valor correspondente.
- **Rigor pretendido:** R2.

**A hipotese nao foi apoiada, e o criterio de morte tambem nao disparou.** Nao sao a mesma coisa e nao se anulam: o criterio de morte pede os **quatro** pontos dentro; a hipotese pedia o mesmo. Um ponto fora ja basta para nao apoiar e para nao matar. Ficaram **tres** fora.

## 3. Ground truth primeiro (papel §3)

O programa imprime `Total: <total_p> primos`, e `total_p` **e** `pi(MAX_P)` por construcao (contador do crivo, `:165`, `:171`, `:199` do fonte congelado). Conferencia nas 8 corridas obrigatorias, contra a tabela do papel:

| escala | `total_p` impresso | `pi(MAX_P)` tabelado | confere |
|---|---|---|---|
| 10^6 | `78498` | `78498` | **sim** |
| 10^7 | `664579` | `664579` | **sim** |
| 10^8 | `5761455` | `5761455` | **sim** |
| 10^9 | `50847534` | `50847534` | **sim** |

Identico em `baseline` e `ambas` na mesma escala, como tem de ser: as duas trocas mexem na grade de `alpha` e na contagem de alvos de amostra, **nao** no crivo. A conferencia esta no **output** de cada corrida, nao num teste separado. Reproduzida em `tabelas/tabela_coeficientes.txt`, rodape.

## 4. A cadeia de edicao, e a verificacao nos dois sentidos

Tres passos, na ordem que o bundle fixa. Comandos exatos em `codigo/medir-duplamente-restrito.sh`.

| passo | o que faz | digest depois |
|---|---|---|
| 1 — `find_theta_refinado.patch` | extrai `cv_at`, secao aurea, bloco `REFINO`, curva densa | `f35f49b14b25c9c9be2bdcc5bce055fdf92dd2d73a3fe2ec6f84be9238a0ac6a` |
| 2 — `restringir-janelas.sed` | `int NW_CV=4;` e `w<NW_CV;w++` nos 3 lacos de `cv_at` | — |
| 3 — `restringir-detrending.sed` | 3a: filtra o laco do `Log fit` a `[5e2, 5e6]`; 3b: substitui `mu` pelo bloco das tres leituras | `1f79b07729f8a31b21ee24fcacdf07a99fb33a6a64f3cd9fa56a456cf6516bf9` |

**O passo 1 reproduziu `SHA_REFINADO_BASE`.** O bundle registra que esse digest *"e citado por `T-096/outbox/codigo/medir-janelas-comuns.sh` como `SHA_REFINADO_BASE` e **nao foi reproduzido por esta montagem**"*. **Foi reproduzido aqui**, bit a bit, aplicando o patch transcrito sobre o fonte congelado com `patch --no-backup-if-mismatch -p0 refinado.cpp < find_theta_refinado.patch` seguido de `sha256sum refinado.cpp`. Isso fecha uma incerteza que a montagem deixou aberta — **e um resultado, e nao um detalhe de processo**: significa que a transcricao integral do `.patch` no `instrucoes.md` e fiel ao arquivo de `T-096`, e que a cadeia desta tarefa parte exatamente de onde `T-096` partiu.

**Verificacao obrigatoria do bundle, `grep -c -F` sobre a copia editada, nos dois sentidos:**

| checagem | esperado | obtido |
|---|---|---|
| `double mu = S2 / total_p;  // linear drift per prime` | `0` | **`0`** |
| `double mu = mu_R2;` | `1` | **`1`** |
| `MU_R2_incremento` | `1` | **`1`** |
| `if(s.X<5e2||s.X>5e6)continue;` | `1` | **`1`** |
| `w<NW;w++` | `0` | **`0`** |
| `w<NW_CV;w++` | `3` | **`3`** |
| `wi<NW;wi++` | `1` | **`1`** (tabela M2 **nao** tocada) |
| `int NW=7;` | `1` | **`1`** |

Conferencias que acrescentei, porque a lista do bundle nao as cobre: `printf("  mu_linear = %.8f` aparece **1** vez (nao 2 — a linha original foi removida junto com a de `mu`); o laco original `for(auto&s:samples){lxs.push_back` aparece **0** vezes; o delta de linhas de `refinado.cpp` para `dd.cpp` e **`+24`** (`415` -> `439`), que e o esperado: `+23` do bloco de `mu` (25 linhas no lugar de 2) e `+1` do `int NW_CV=4;`.

Por variante, antes de compilar, conferi tambem as duas trocas (`ti<3000`, `alpha=-0.2+0.8*ti/2999.0`, `i<1000`, `*i/999.0`): `1` cada em `ambas`, `0` cada em `baseline`, e o literal de `MAX_P` da escala `1` em todas. A cadeia aborta se qualquer contagem divergir (`chk()` em `codigo/medir-duplamente-restrito.sh`).

## 5. `mu`: qual leitura rodou, e o que ela custou

### 5.1 Rodei **R2**, como o bundle seleciona — e concordo com a selecao

O bundle mede que `mu` nao le `samples` (e `S2/total_p`, acumuladores do crivo), logo *"ajustado somente sobre as amostras dessas 4 janelas"* nao tem leitura unica para `mu`, e nomeia tres. **Rodei R2** (`mu = (s2r_ultima - s2r_primeira) / (pi_x_ultima - pi_x_primeira)` sobre as amostras com `5e2 <= X <= 5e6`), e **as tres estao impressas nas 12 corridas** (`MU_R1_intacta`, `MU_R2_incremento`, `MU_R3_media_de_razoes`).

**Nao discordo da leitura.** R2 e a unica das tres que satisfaz *"ajustado"* e *"somente sobre as amostras dessas 4 janelas"* sem trocar o objeto de `mu` de drift-por-primo para media-de-razoes. Registro isto explicitamente porque o bundle pediu que a discordancia, se houvesse, viesse com a medicao ao lado.

### 5.2 `mu_R1` reproduz `mu_linear` de `T-096` — o controle que autoriza ler o resto

Se a leitura R1 impressa nao reproduzisse o `mu` de `T-096`, nada nesta entrega seria comparavel com aquela. Reproduz, nas 8 corridas, ate o ultimo digito publicado:

| corrida | `mu_R1` (aqui) | `mu_linear` (`T-096` §10) | delta |
|---|---|---|---|
| `baseline`/`ambas` 10^6 | `0.12853071` | `0.12853071` | `2.57e-9` |
| `baseline`/`ambas` 10^7 | `0.12569862` | `0.12569862` | `-5.55e-10` |
| `baseline`/`ambas` 10^8 | `0.12655748` | `0.12655748` | `-4.30e-9` |
| `baseline`/`ambas` 10^9 | `0.12652340` | `0.12652340` | `-3.58e-10` |

Os deltas sao residuo do arredondamento a 8 casas com que `T-096` publicou; `mu_R1` sai a 12 casas nas minhas saidas. **A cadeia esta provada inerte sobre `mu` quando lida em R1.**

### 5.3 A previsao do bundle sobre `baseline` x `ambas` confirmou-se, e ela e o que torna o ponto de 10^6 legivel

O bundle previu (e marcou como previsao, nao medicao) que sob R2 a igualdade `mu(baseline) = mu(ambas)` na mesma escala **poderia deixar de valer**, porque `mu` passa a depender das amostras e a troca B muda a contagem de alvos. **Deixou de valer, nas quatro escalas:**

| escala | `mu_R2` `baseline` | `mu_R2` `ambas` | diferenca | sob R1 |
|---|---|---|---|---|
| 10^6 | `0.12826263` | `0.12833856` | `+7.593e-5` | `0` exato |
| 10^7 | `0.12606137` | `0.12606409` | `+2.72e-6` | `0` exato |
| 10^8 | `0.12613622` | `0.12600010` | `-1.3612e-4` | `0` exato |
| 10^9 | `0.12603971` | `0.12603961` | `-1.0e-7` | `0` exato |

**E o ponto de 10^6 e o unico dos quatro em que as duas mudancas se separam.** Medido, nao inferido: a 10^6 as `1130`/`956` amostras estao **todas** dentro de `[5e2, 5e6]` (`uniao/amostras = 100.0%`, `tabelas/tabela_censo_janelas.txt`), logo o filtro de 3a e no-op e `A`, `B` e `R2` saem **bit-identicos** aos de `T-096` §10:

| corrida | `A` aqui | `A` `T-096` | `B` aqui | `B` `T-096` | `R2` aqui | `R2` `T-096` |
|---|---|---|---|---|---|---|
| `baseline` 10^6 | `884.0233` | `884.0233` | `-7464.7859` | `-7464.7859` | `0.635000` | `0.635000` |
| `ambas` 10^6 | `869.0340` | `869.0340` | `-7292.9908` | `-7292.9908` | `0.632488` | `0.632488` |

**Consequencia:** a 10^6 a **unica** diferenca desta corrida para a corrida `nwcv4` de 10^6 de `T-096` e a leitura de `mu` (R1 -> R2). E essa diferenca sozinha desloca o contraste em `1.706775e-3` e o nivel em `6.6710e-3`. **O ponto de 10^6 mede o efeito da leitura de `mu`, isolado, e nao mede nada do residuo 3.** Isto e o oposto do que aconteceria sob R1, em que aquele ponto seria bit-identico e nao poderia falhar (o defeito estrutural que `OP-364` mede) — e e a razao metodologica pela qual o bundle mandou rodar R2.

## 6. A serie duplamente restrita, e o veredito do criterio de morte ponto a ponto

`alpha_refinado` da linha `REFINO LINEAR`, 12 digitos, como o criterio de aceitacao 3 pede. `theta = alpha + 0.5`.

| escala | `alpha_ref` `baseline` | `alpha_ref` `ambas` | `ambas - baseline` |
|---|---|---|---|
| 10^6 | `0.421589136822` | `0.420546241113` | **`-1.042896e-3`** |
| 10^7 | `0.466648459047` | `0.463540331370` | **`-3.108128e-3`** |
| 10^8 | `0.462246921987` | `0.463060808141` | **`+8.138862e-4`** |
| 10^9 | `0.462649210549` | `0.463698927340` | **`+1.049717e-3`** |

**Veredito, contra a tabela de `T-096:resultado` §6 transcrita no bundle, em multiplos de `1e-5`, sem reescrever o criterio:**

| escala | duplamente restrito | restrito (`T-096` §6) | diferenca absoluta | em multiplos de `1e-5` | veredito |
|---|---|---|---|---|---|
| 10^6 | `-1.042896e-3` | `+6.638792e-4` | `1.706775e-3` | **`170.68x`** | **FORA** |
| 10^7 | `-3.108128e-3` | `-3.118020e-3` | `9.892323e-6` | **`0.99x`** | **DENTRO** |
| 10^8 | `+8.138862e-4` | `-1.592786e-3` | `2.406672e-3` | **`240.67x`** | **FORA** |
| 10^9 | `+1.049717e-3` | `+1.326425e-3` | `2.767082e-4` | **`27.67x`** | **FORA** |

**Tres pontos fora. Um ja bastaria. O criterio de morte NAO disparou.**

Leitura literal do que o criterio pre-registra: *"porque entao o ajuste do detrending sobre a faixa inteira nao contribui e o residuo 3 fica excluido como causa"*. A serie **nao** reproduziu, logo o antecedente e falso, logo **o residuo 3 nao fica excluido**. E o que a medicao autoriza dizer, e nada alem disso.

**O ponto de 10^7 esta a `0.99x` da tolerancia.** Nao arredondo isso para "dentro" sem dizer: o veredito daquele ponto e decidido por uma margem de `1.1e-7` em `alpha`, contra uma barra de erro do minimizador de `~2.4e-9` (§10). A barra de erro **nao** explica a margem — ela e ~90x menor —, mas a margem e de 1% do limiar, e um limiar escolhido com outro criterio (`5e-6`, `2e-5`) inverteria aquele ponto. **Reporto; nao reescrevo o criterio.** Material para `outbox/propostas.md`.

**Padrao de sinal**, para comparar com o que `T-096` §6.2 mediu (nao para decidir nada):

| serie | padrao (10^6, 10^7, 10^8, 10^9) |
|---|---|
| **duplamente restrita (aqui)** | **`- - + +`** |
| restrita (`T-096`) | `+ - - +` |
| livre (acervo) | `+ - + +` |

Os tres sao distintos entre si. **Nao concluo sobre isso** — o parentese do criterio de `T-096`/`T-098` e objeto de `OP-347`, e o criterio **desta** tarefa e puramente numerico, sem clausula de sinal.

## 7. Os coeficientes — o achado central, e o que a tarefa existia para deslocar

`tabelas/tabela_coeficientes.txt`, integral. O recorte que responde a pergunta, nas tres escalas **onde a restricao e ativa** (10^7, 10^8, 10^9 — a 10^6 e no-op, §5.3):

| variante | `A` com o ajuste restrito (aqui) | razao max/min | `A` com a faixa inteira (`T-096`) | razao max/min |
|---|---|---|---|---|
| `baseline` | `2717.2145`, `2661.1909`, `2649.5747` | **`1.026x`** | `4501.4136`, `26301.5938`, `166987.7708` | **`37.1x`** |
| `ambas` | `2681.2180`, `2631.8700`, `2628.0437` | **`1.020x`** | `4438.9403`, `26054.8506`, `165737.4882` | **`37.3x`** |

| variante | `B` com o ajuste restrito | razao | `B` com a faixa inteira | razao |
|---|---|---|---|---|
| `baseline` | `-24359.7220`, `-23691.5787`, `-23506.7590` | **`1.036x`** | `-41457.3163`, `-261878.4494`, `-1788483.4390` | **`43.1x`** |
| `ambas` | `-23902.1975`, `-23333.2574`, `-23234.7996` | **`1.029x`** | `-40650.6975`, `-258375.9578`, `-1769211.1781` | **`43.5x`** |

**Anomalia, reportada antes de interpretada (papel §7).**

- **O que era esperado:** o bundle e a proposta registram que *"os tres coeficientes continuam funcoes da escala depois da restricao"* de `T-096`, e que esta tarefa deslocaria a tabela. Esperava-se que `A` e `B` mudassem; nada foi pre-registrado sobre **quanto** a dependencia de escala deles cairia.
- **O que foi observado:** com o ajuste restrito a `[5e2, 5e6]`, `A` e `B` deixam de crescer com a escala. `A` varia `2.6%` sobre tres ordens de magnitude, contra `37x` com a faixa inteira. `R2` do ajuste tambem estabiliza: `0.552650`, `0.549894`, `0.547943` (aqui) contra `0.523655`, `0.436796`, `0.376120` (`T-096`).
- **Por que e estranho:** e uma queda de tres ordens de grandeza na dispersao, muito maior do que a que a restricao de `CV` produziu em `T-096`, e maior do que o deslocamento que ela produz na serie que o criterio mede.
- **O teste que distingue bug de fenomeno:** e **exatamente o que se espera de um ajuste cujo dominio ficou fixo.** Com o filtro `5e2 <= X <= 5e6`, o conjunto de amostras que entra em `lsq_fit` cobre o **mesmo intervalo em `X`** nas quatro escalas; so a densidade muda (`1130`, `1079`, `886`, `751` amostras em `baseline` — `tabela_censo_janelas.txt`). Um ajuste `S2 ~ A ln X + B` sobre o mesmo intervalo de `X` nao tem por que depender de `MAX_P`. **A leitura conservadora e que isto e consequencia aritmetica da restricao, e nao descoberta sobre a serie.** O teste que separaria as duas hipoteses e refazer o ajuste sobre janelas de largura fixa **deslocadas** em `X` — nao e desta tarefa, e vai como proposta.
- **O que eu nao afirmo:** que `A` seja constante, que `~2650` seja um valor com significado, que a dependencia de escala de `theta` tenha sido "explicada". Sao 3 pontos, e a fronteira 6 do bundle proibe ajustar lei de escala — nao ajustei nenhuma.

`mu` nao acompanha esse colapso: a amplitude sobre as quatro escalas e `2.832e-3` (R1), `2.223e-3` (R2) e `1.735e-3` (R3), em `baseline`. **Restringir o dominio do ajuste estabiliza `A` e `B`; nao estabiliza `mu` em nenhuma das tres leituras.**

## 8. O nivel — criterio de aceitacao 6, por `RC-T-096` Achado 1

`RC-T-096` mede que restringir `CV` desloca o **nivel** de 35x a 112x mais do que desloca o contraste, e que a entrega de `T-096` nunca o mediu. **Meco o mesmo contraste num terceiro eixo, entao anexo o nivel.** Tabela integral em `tabelas/tabela_comparacao_t096.txt`; fonte da coluna `livre`: tabela de nivel de `RC-T-096`, `theta - 0.5`.

| escala | `alpha_ref` dupl. restrito | restrito (`T-096`) | livre | dupl. − restrito | dupl. − livre |
|---|---|---|---|---|---|
| 10^6 `baseline` | `0.421589136822` | `0.414918165457` | `0.414918165` | `+6.6710e-3` | `+6.6710e-3` |
| 10^7 `baseline` | `0.466648459047` | `0.474195881933` | `0.466684837` | `-7.5474e-3` | **`-3.6378e-5`** |
| 10^8 `baseline` | `0.462246921987` | `0.455760473621` | `0.336419593` | `+6.4864e-3` | `+1.2583e-1` |
| 10^9 `baseline` | `0.462649210549` | `0.454876448575` | `0.393412647` | `+7.7728e-3` | `+6.9237e-2` |

**Anomalia, reportada antes de interpretada.**

- **Esperado:** nada em particular; o bundle nao pre-registra comportamento do nivel.
- **Observado:** a 10^7 o nivel duplamente restrito cai a `3.6e-5` do nivel **livre** (`9.4e-5` em `ambas`), enquanto o nivel restrito de `T-096` esta `7.5e-3` fora. **Naquela escala, restringir tambem o detrending desfaz quase exatamente o deslocamento de nivel que restringir `CV` tinha produzido.** A 10^8 e 10^9 nao ha nada disso: o nivel duplamente restrito fica a `1.26e-1` e `6.9e-2` do livre, e perto do restrito.
- **Por que e estranho:** o efeito nao e monotono na escala e nao tem sinal constante.
- **Teste que distingue bug de fenomeno:** a 10^7 apenas `7.1%` das amostras caem fora da uniao (`1079` de `1162`), contra `24.9%` a 10^8 e `36.8%` a 10^9 (`tabela_censo_janelas.txt`). A coincidencia de 10^7 pode ser consequencia de a restricao mal morder ali. Distinguir exige escalas intermediarias — fora desta tarefa.
- **Nao concluo sobre o nivel.** O criterio de aceitacao 6 diz reportar, e `OP-365` (relocacao do minimo como explicacao rival) segue **viva**: esta tarefa nao a exclui.

**Amplitude do nivel sobre as quatro escalas** — material para `OP-332`, que e de `curador`:

| variante | livre | restrito | **dupl. restrito** | livre/dupl | restrito/dupl |
|---|---|---|---|---|---|
| `baseline` | `0.130265` | `0.059278` | **`0.045059`** | `2.89x` | `1.32x` |
| `ambas` | `0.125381` | `0.055496` | **`0.043153`** | `2.91x` | `1.29x` |

Encaminho o numero; **nao abro oportunidade nova sobre dependencia de escala** (fronteira 5).

## 9. Tabela por modo — reportar, nao concluir (fronteira 4)

Integral em `tabelas/tabela_por_modo.txt`, os 4 modos x 8 corridas. O detrending restrito muda `lin`, `logg` e `logfit` os tres, porque `A` e `B` entram nos tres; `RAW` nao depende de `mu` nem de `A`/`B`.

`theta` por modo, `baseline`:

| escala | `RAW` | `LINEAR` | `LOG` | `LOGFIT` |
|---|---|---|---|---|
| 10^6 | `1.2000000000` | `0.9215891368` | `0.5021360083` | `0.6659910904` |
| 10^7 | `1.2000000000` | `0.9666484590` | `0.5405921619` | `0.5971210909` |
| 10^8 | `1.2000000000` | `0.9622469220` | `0.5407849925` | `0.6013453135` |
| 10^9 | `1.2000000000` | `0.9626492105` | `0.5411134334` | `0.6032111807` |

**Nao concluo qual modo e o certo** — e `OP-304`, `T-087` e fronteira alheia.

**Fronteira 3, `RAW`, conferida:** `SATURADO-NAO-REFINADO` com `iters = 0` nas **12** corridas, `alpha_grade = 0.700000` nas de grade original e `0.600000` nas de troca A — os tetos de grade que `OP-318` registra. **A saturacao nao mudou de comportamento com o detrending restrito**, e portanto **nao ha nada a propor para `T-089`** por este caminho. Registro a marca e sigo; nao inventei digito.

## 10. Barra de erro — pela curvatura da bacia, nao pela largura do bracket (`OP-339`)

`bracket_final` saiu `1.110223e-16` em **todas** as corridas — epsilon do `double`, e **nao** barra de erro. Usei `curvatura.js` de `T-096`, janela **fixa** em `alpha` de `5.0e-4` (`RC-T-093` Achado 1). Integral em `tabelas/saida_curvatura.txt`.

| corrida | `n` pontos | `c` (curvatura) | **resolucao (barra de erro)** | `bracket_final` (nao usar) |
|---|---|---|---|---|
| `baseline` 10^6 | `799` | `27.422874707271045` | **`2.4463603736e-9`** | `1.110223e-16` |
| `baseline` 10^7 | `800` | `25.10941316673868` | **`2.3776663524e-9`** | `1.110223e-16` |
| `baseline` 10^8 | `799` | `25.39662382741293` | **`2.3767291575e-9`** | `1.110223e-16` |
| `baseline` 10^9 | `800` | `25.810982112231773` | **`2.3319543026e-9`** | `1.110223e-16` |

A barra de erro real e `~2.4e-9`, **~7 ordens de grandeza** maior que a largura do bracket. As diferencas que o criterio de morte mede (`2.8e-4` a `2.4e-3`) estao 5 a 6 ordens acima dela: **a resolucao do minimizador nao explica nenhum dos tres pontos FORA.** A contagem `n` difere entre variantes (`799`/`800` contra `750`) porque a janela e fixa em `alpha` e a densidade da curva densa e `passo/200`, que difere entre as variantes — comportamento pedido pelo bundle, e nao descuido. **`OP-340` (60 iteracoes sem criterio de parada) foi herdada sem conserto, de proposito**, para manter comparabilidade com `T-093`, `T-094` e `T-096`.

## 11. Reproducao — criterio de aceitacao 2

Rodei o par obrigatorio de 10^6 **e** o par opcional de 10^7 (slots existem; custo `~75s`). Cada repeticao refez a cadeia inteira do zero: copia nova, `sed` de novo, **compilacao nova, binario novo**. Integral em `tabelas/saida_diffs.txt`.

| par | sha da copia editada | diff do corpo cientifico |
|---|---|---|
| `baseline` 10^6 | identico (`2e8b2147...`) | **VAZIO — bit-identico** |
| `ambas` 10^6 | identico (`c318aa71...`) | **VAZIO — bit-identico** |
| `baseline` 10^7 | identico (`e0e92823...`) | **VAZIO — bit-identico** |
| `ambas` 10^7 | identico (`5d5a31f8...`) | **VAZIO — bit-identico** |

"Corpo cientifico" = a saida sem o cabecalho `#` e sem linha alguma que contenha `tempo`. **O `diff` bruto NAO e vazio, e digo o que ha nele**, porque o bundle mandou nao esconder: (a) `binario_sha256`, (b) a linha de compilacao (nome do `-o` difere), (c) o elapsed que o proprio programa imprime (`Tempo total: 1.5s` contra `1.4s` em `ambas` 10^6). **Nenhuma quantidade publicada difere** — `alpha_refinado`, `mu_R1/R2/R3`, `A`, `B`, `R2`, os 1201 pontos de `CURVA_CV` e o censo `M2` sao byte a byte iguais.

**Anomalia (a), medida e nao contornada: `binario_sha256` nao e reproduzivel nesta toolchain.**

- **Esperado:** fonte identica + mesma linha de compilacao -> binario identico, que e o que a exigencia de por o sha do binario no cabecalho pressupoe.
- **Observado:** `src_b6.cpp` e `src_b6r.cpp` tem o **mesmo** sha (`2e8b2147...`) e produziram binarios de shas **diferentes**. Compilando a **mesma** fonte duas vezes com o **mesmo** nome de saida: `a62c1b01...` e `e0d00fd4...`.
- **Por que e estranho:** invalidaria a leitura de que dois cabecalhos com shas de binario distintos rodaram codigo distinto.
- **Teste que distingue bug de fenomeno, e o resultado:** `cmp -l` da **exatamente 2 bytes** divergentes, nas posicoes `137` e `217`. `e_lfanew` (offset 60) vale `128`, logo o `TimeDateStamp` do cabecalho COFF ocupa os bytes `137..140`. Lidos como `u4`, valem `1787619489` e `1787619492` — **3 segundos de diferenca, que e o intervalo entre as duas compilacoes.** E carimbo de tempo do PE, nao codigo.
- **Leitura:** o `sha` do **fonte** identifica a corrida; o `sha` do **binario**, nesta plataforma, nao. Reporto o campo como o bundle pediu, e digo que ele nao sustenta a inferencia que parece sustentar. Material para `outbox/propostas.md`; **e defeito de instrumento de registro, nao de medicao** — nenhum numero desta entrega depende dele.

## 12. Tempos de parede — criterio de aceitacao 10, ponto novo de `OP-341`

| corrida | tempo (s) | concorrencia |
|---|---|---|
| `baseline` 10^6 | `2.5` | 1 |
| `ambas` 10^6 | `2.1` | 1 |
| `baseline` 10^6 repro | `2.3` | 1 |
| `ambas` 10^6 repro | `2.1` | 1 |
| `baseline` 10^7 | `36.8` | 1 |
| `ambas` 10^7 | `38.2` | 1 |
| `baseline` 10^7 repro | `37.3` | 1 |
| `ambas` 10^7 repro | `38.3` | 1 |
| `baseline` 10^8 | `501.7` | 1 |
| `ambas` 10^8 | `485.2` | 1 |
| **`baseline` 10^9** | **`5625.3`** | **2** |
| **`ambas` 10^9** | **`5626.2`** | **2** |

Ambiente: `g++ (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0`, `-O3 -march=native -std=c++17`, single-thread, `nproc = 12`, Windows 11. As duas de 10^9 rodaram **simultaneamente**, 2 concorrentes — **a mesma concorrencia que `T-096` usou**, de proposito, para que o ponto seja comparavel.

**Quarto ponto da comparacao que `OP-341` abriu:**

| tarefa | tempo por corrida a 10^9 | corridas simultaneas |
|---|---|---|
| T-090 | `2754.2s` a `2758.0s` | 5 |
| T-093 | `3322.6s` a `3339.0s` | 4 |
| T-096 | `6064.3s` e `6063.4s` | 2 |
| **T-104 (esta)** | **`5625.3s` e `5626.2s`** | **2** |

**Reporto, nao explico.** Contra `T-096`, mesma concorrencia e mesma maquina, `0.93x` — `~7%` mais rapido, com a cadeia de patches **maior** (o bloco de `mu` acrescenta trabalho, ainda que fora dos lacos caros). `T-096` §12.2 mediu que nesta maquina o tempo de parede de uma corrida identica varia por ate `~2.5x` (a 10^7, com binario bit-identico); `7%` esta muito dentro desse espalhamento e **nao e resolvivel**. Nao atribuo causa: nao instrumentei a maquina (frequencia, temperatura, carga de terceiros), e faze-lo esta fora desta tarefa. Material para `OP-341`, por `outbox/propostas.md`. **Nao abri oportunidade nova.**

Meus proprios pares repetidos dao espalhamento pequeno (`2.5`/`2.3` a 10^6; `36.8`/`37.3` e `38.2`/`38.3` a 10^7), o que **nao** contradiz `T-096` §12.2 — sao 2 repeticoes contra 6, e o percentil que 2 realizacoes resolvem e trivial.

## 13. Anomalias — indice

Todas reportadas antes de interpretadas, nas secoes indicadas.

| # | anomalia | onde | interpretei? |
|---|---|---|---|
| 1 | `A` e `B` perdem a dependencia de escala sob o ajuste restrito (`37x` -> `1.03x`) | §7 | leitura conservadora: consequencia aritmetica do dominio fixo; teste que separaria as hipoteses nomeado e **nao** executado |
| 2 | a 10^7 o nivel duplamente restrito cai a `3.6e-5` do nivel **livre**; a 10^8/10^9 nao | §8 | nao — teste nomeado, exige escalas intermediarias |
| 3 | `binario_sha256` nao e reproduzivel (PE `TimeDateStamp`) | §11 | sim, ate a causa: 2 bytes, `137..140`, carimbo de tempo |
| 4 | o ponto de 10^7 do criterio fica a `0.99x` da tolerancia | §6 | nao — reporto a margem e a barra de erro ao lado |
| 5 | sob R2 `mu(baseline) != mu(ambas)`, o que sob R1 e `0` exato | §5.3 | sim — e a previsao do bundle, confirmada |
| 6 | `instrucoes.md` cita `:236-238` para o laco do `Log fit`; a linha real e `:234` | abaixo | sim — deriva de citacao, sem efeito |

**Anomalia 6, medida:** o bundle da o alvo do passo 3a como estando em `:236-238`, e o `grep -n` sobre o fonte congelado poe `for(auto&s:samples){lxs.push_back(...)}` em **`:234`**. As demais citacoes conferem (`mu` em `:229-230`, exato; `S2+=ap/sqrt` em `:170` e `:198`, dentro das faixas citadas; `Win wins[]` em `:252`; os 1200 alvos em `:157`). **Sem efeito sobre esta entrega**, porque o bundle deu tambem o **texto verbatim** do alvo e foi contra o texto que casei, com contagem `grep -c -F` nos dois sentidos. Registro porque a anatomia e a que o papel §6 nomeia — codigo certo, documentacao errada — e porque a linha citada e justamente a que define a edicao.

## 14. Rigor, limitacoes e o que ficou fora

**Rigor declarado: R2.** As corridas sao deterministas e reproduzidas (§11), o ground truth confere (§3), o criterio era pre-registrado e foi avaliado sem reescrita (§6), e todo numero cita o script e a quantidade exata (§15).

**O gate de tautologia nao foi rodado, e digo por que e digo o que isso arrisca.** O bundle, fronteira 6, registra que o gate *"nesta tarefa nao tem objeto e deve continuar sem ter"*: nao propus formula fechada, nao ajustei lei de escala, nao declarei constante. **Mas `OP-286` esta aberta e mede exatamente que o gate e obrigatorio antes de R2+ e que tres entregas seguidas desta linha nao o rodaram.** Nao resolvo a tensao — **declaro-a**, e a decisao de rigor e do `revisor-critico`. Se a leitura de `OP-286` prevalecer, este resultado desce a R1 sem que nenhum numero mude.

**Limitacoes, em ordem de peso:**

1. **Duas mudancas de uma vez.** Esta corrida difere de `T-096` na janela do ajuste de `A`/`B` **e** na leitura de `mu`. Elas so se separam a 10^6, onde a primeira e no-op (§5.3). Nos outros tres pontos — os tres que decidiram o veredito — as duas causas seguem confundidas. **O criterio pre-registrado nao pedia a separacao, e eu nao a inventei; mas ela nao esta feita**, e proponho a tarefa que a faz.
2. **`OP-365` segue viva.** O contraste e avaliado no minimo de cada curva, e os minimos se deslocam (§8). Esta tarefa nao exclui a relocacao do minimo como explicacao.
3. **Quatro pontos.** Nenhuma tendencia em escala e sustentavel com quatro pontos, e nao ajustei nenhuma (fronteira 6).
4. **`mu` sob R1 e R3 nao foi rodada como serie.** As tres leituras estao **impressas** em toda corrida, mas so R2 gerou serie de `alpha_refinado`. R1 e R3 exigiriam 8 corridas cada.
5. **Reproducao so a 10^6 e 10^7.** Os slots de 10^8 e 10^9 existem; nao os usei, porque custariam `~16m` e `~1h34m` a mais e o orcamento declarado era `~2h` (a campanha inteira levou `~1h53m`). **Digo o que deixei de fora em vez de deixar a ausencia falar.**
6. **Tempo de parede nao e resolvivel nesta maquina** ao nivel de `~7%` (§12).

**Fora do escopo, por fronteira do bundle, e nao por falta de dado:** promover claim (fronteira 7); concluir qual modo de detrending e o certo (fronteira 4); concluir sobre o nivel (criterio 6); concluir sobre `theta` RAW (fronteira 3); qualquer leitura de `theta_lin ~ 0.89` como medida de GRH — `R-09` retratou a soma `Sigma a_p/sqrt(p)`, e **nada aqui promove nada**: meco deslocamento de minimizador entre duas definicoes de funcao objetivo, e so. **Nao escrevi em `legacy/`** e **nao promovi claim.**

## 15. Onde cada numero foi gerado (papel §6)

| numero | script que o gera | quantidade exata |
|---|---|---|
| `alpha_refinado` | `m2log_<tag>.exe`, linha `REFINO LINEAR`, coluna 4 | argmin de `CV(alpha)` apos secao aurea; **nao** e `theta` (`theta = alpha + 0.5`) |
| `ambas - baseline` | diferenca dos dois `alpha_refinado` da mesma escala | **diferenca absoluta** em `alpha`; nao razao, nao percentual |
| `mu_R1/R2/R3` | linhas `MU_R1_intacta`/`MU_R2_incremento`/`MU_R3_media_de_razoes` | R1: `S2/total_p` (media por primo, faixa inteira). R2: razao de **incrementos** sobre `[5e2,5e6]`. R3: media de **razoes** cumulativas |
| `A`, `B`, `R2` | linha `Log fit: S2 ~ A * ln(X) + (B)  R2=` | coeficientes de `lsq_fit` sobre as amostras com `5e2 <= X <= 5e6` |
| `total_p` | linha `Total: N primos` | **contagem** de primos ate `MAX_P`, isto e `pi(MAX_P)` |
| `n`, `c`, `resolucao` | `node codigo/curvatura.js <saida> <alpha_ref> 5.0e-4` | `c` = coeficiente quadratico do ajuste local; `resolucao = sqrt(eps*CV_min/c)`, em unidades de `alpha` |
| censo por janela | coluna `n` da tabela `M2` impressa pelo programa | **contagem** de amostras por janela |
| `tempo_de_parede_s` | `date +%s.%N` antes e depois, em `codigo/medir-duplamente-restrito.sh` | segundos de parede da corrida, **excluindo** compilacao |
| `1.026x`, `37.1x`, `2.89x`, `0.93x` | razoes recomputadas dos valores tabelados ao lado | **razoes** max/min, recomputaveis com os mesmos algarismos significativos |

Nenhum valor absoluto foi escrito com o simbolo `%`; onde uso `%` (`100.0%`, `92.9%`, `2.6%`, `7%`) e razao adimensional declarada como tal.

## 16. Indice da outbox

| arquivo | conteudo |
|---|---|
| `resultado.md` | este documento |
| `tabelas/saida_dd_{baseline,ambas}_{1e6,1e7,1e8,1e9}.txt` | as **8 corridas obrigatorias**, com os tres digests, a linha de compilacao e `tempo_de_parede_s` |
| `tabelas/saida_dd_{baseline,ambas}_1e6_repro.txt` | controle de reproducao obrigatorio |
| `tabelas/saida_dd_{baseline,ambas}_1e7_repro.txt` | controle de reproducao opcional (slot existente, usado) |
| `tabelas/tabela_coeficientes.txt` | criterio 5: `mu_R1/R2/R3`, `A`, `B`, `R2` das 8 corridas contra `T-096` §10; conferencia de `mu_R1`; ground truth |
| `tabelas/tabela_comparacao_t096.txt` | criterio 6: o **nivel** nos tres eixos, e o veredito do criterio de morte ponto a ponto |
| `tabelas/tabela_por_modo.txt` | criterio 8: `RAW`, `LINEAR`, `LOG`, `LOGFIT` x 8 corridas |
| `tabelas/tabela_censo_janelas.txt` | censo por janela, `vv`, e a fracao de amostras dentro da uniao |
| `tabelas/saida_curvatura.txt` | criterio 9: barra de erro pela curvatura |
| `tabelas/saida_diffs.txt` | criterio 2: os `diff` de reproducao, brutos e do corpo cientifico |
| `codigo/medir-duplamente-restrito.sh` | a cadeia inteira: preparar, conferir nos dois sentidos, compilar, rodar |
| `codigo/restringir-detrending.sed` | passo 3 (3a e 3b). **Precisa de `mu_bloco.txt`**, cujo conteudo e o bloco transcrito verbatim em `bundle/instrucoes.md` §"3b — `mu`" — nao ha slot de outbox para ele |
| `codigo/restringir-janelas.sed`, `codigo/find_theta_refinado.patch`, `codigo/curvatura.js` | passos 1 e 2 e a ferramenta do criterio 9, como usados |
| `propostas.md` | criterio 12: material para `OP-332`, `OP-341`, `OP-345`, `OP-364` e `OP-365`, e as propostas novas |

**Nao promovo claim, nao integro esta entrega e nao emito decisao estrategica.** Quem julga merito e o `revisor-critico`; quem integra e o `revisor-integrador`.
