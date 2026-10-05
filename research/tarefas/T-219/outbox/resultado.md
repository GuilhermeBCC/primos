---
id: RES-T-219
tipo_documento: operacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-219
ator: agente-1
---

# T-219 — curva de poder da regra dos dois conjuntos sobre `fneg2`, com mergulho injetado

Todo numero desta entrega sai de **um** programa, deterministico:

```
cd research/tarefas/T-219
node outbox/codigo/curva-poder.js > outbox/tabelas/curva-poder.txt
```

Saida integral: `outbox/tabelas/curva-poder.txt` (287 linhas, sha256 `5c12a9cd...24a77`, bytes
brutos). Reexecutado uma segunda vez nesta rodada e comparado por `diff`: identico exceto a linha
de tempo de parede.

## 1. Pre-registro

O desenho, a hipotese, a predicao e a operacionalizacao do criterio de morte foram escritos na
montagem, em `bundle/instrucoes.md` sec. 2 a 6, **antes** de qualquer execucao do programa, e
congelados no bundle `bundle:95aad235` (`sha256sum -c` 45 de 45 na assinatura de
`contexto_pronto`). Nao foram alterados. Resumo:

- 100 pares novos de conjuntos disjuntos de 4.000 seeds (`desloc` `16000 + 8000(r-1)` e `+4000`),
  cada um pela escada real de `medir-p25.js` (`rodarEscada`, modelo `M1`, cinco degraus); o par
  publicado (D1, D2) e ancora a parte;
- injecao: `delta = a * A_ref`, `A_ref = 0,3935` (amplitude de `fneg2` em D1), subtraido de
  `fneg2(k_inj)` nos dois conjuntos, `k_inj` em `{1,2,3}`, `a` de `0` a `1,20` em passo `0,0025`;
- **leitura primaria (veredito):** a regra dos dois conjuntos **como implementada** (`extremos()`
  de `medir-p25.js`: `argmin` global, minimo interior no mesmo `k` em D1 e D2), exigindo `k = k_inj`;
- **leitura local (sensibilidade):** `f'(k_inj)` abaixo dos dois vizinhos nos dois conjuntos — a
  leitura a que o `piso_min` de `RES-T-124` sec. 9-bis.1 corresponde;
- **criterio de morte:** a tarefa falha se `a50_min` (menor `a` com deteccao em >= 50 % das
  realizacoes, minimo sobre `k_inj`) da leitura primaria ficar abaixo de `0,0365`.

## 2. Aceite e ground truth

Aceito (papel sec. 1): digest confere, objetivo unico, criterio de morte presente, outbox
declarada. Ground truth impresso pelo programa antes de qualquer curva (`curva-poder.txt` sec. 1):

| conferencia | resultado |
|---|---|
| sha256 de `medir-p25.js` e de `cadeia_congelada.csv` | CONFERE nos dois |
| 20 contagens inteiras de `fneg2` (D1, D2, I3, I4 x 5 degraus) contra `MED-T-124` sec. 9 | 20 de 20, igualdade exata |
| `D = 0,0112` em `k_D = 1` | CONFERE |
| `extremos()` das curvas publicadas de D1 e D2 | `iMin = 0` nas duas, sem minimo interior: CONFERE |

O ancoramento confere a **reproducao do instrumento** nas seeds publicadas; nao confere a injecao,
que e aritmetica sobre a curva medida (`OP-447`).

## 3. O ruido de conjunto realizado

`curva-poder.txt` sec. 3: nos 100 pares, `D_r = max_k |fneg2(D1_r) - fneg2(D2_r)|` tem mediana
`0,0136`, p90 `0,0220`, max `0,0335`, min `0,0032`; `63` de `100` pares tem `D_r >= 0,0112`. O `D`
publicado de `T-124` fica, portanto, abaixo da mediana das realizacoes — e um valor tipico, do lado
baixo. As 100 realizacoes usam o ruido real do instrumento, nao um modelo dele. Sem injecao, `fneg2`
e estritamente crescente nos dois conjuntos em `100` de `100` pares.

## 4. Controle de falso positivo

`a = 0`: as duas leituras detectam minimo interior em `0` de `100` realizacoes, nos tres `k_inj`, e
a regra nunca declarou minimo interior num `k` diferente do injetado em nenhum ponto da grade
(coluna "outro k", max `0`) — `curva-poder.txt` sec. 4 e 5.

## 5. A curva de poder

`curva-poder.txt` sec. 5 (limiares) e sec. 6 (curva a cada `0,01`). Fracoes da amplitude de `fneg2`:

| `k_inj` | leitura | `a10` | `a50` | `a90` | `a50` / `3,65 %` | limiar de ruido zero D1 / D2 (sec. 2) | ancora (par publicado) |
|--:|---|--:|--:|--:|--:|--:|--:|
| 1 | primaria | 34,25 % | **35,75 %** | 37,00 % | 9,79 | 34,75 / 32,02 % | 35,00 % |
| 2 | primaria | 63,25 % | 64,75 % | 66,50 % | 17,74 | 64,74 / 63,47 % | 64,75 % |
| 3 | primaria | 83,75 % | 85,75 % | 88,00 % | 23,49 | 86,28 / 84,37 % | 86,50 % |
| 1 | local | 34,25 % | 35,75 % | 37,00 % | 9,79 | 34,75 / 32,02 % | 35,00 % |
| 2 | local | 28,50 % | 29,75 % | 31,50 % | 8,15 | 29,99 / 31,45 % | 31,50 % |
| 3 | local | 20,50 % | **21,75 %** | 23,00 % | 5,96 | 21,54 / 20,90 % | 21,75 % |

Leitura: em todos os `k_inj` e nas duas leituras, a transicao de `10 %` a `90 %` de deteccao ocupa
de 2,50 a 4,25 pontos de `a` (`a90 - a10` da tabela: local `k = 3` 2,50; primaria `k = 3` 4,25), e o
`a50` fica a no maximo 1,00 ponto do limiar de ruido zero de D1 (maior distancia: `k = 1`, `35,75`
contra `34,75 %`; aritmetica sobre as colunas da tabela, que sao a sec. 2 e 5 de `curva-poder.txt`). O
ruido de conjunto **borra a borda**, nao a desloca de forma apreciavel: a escala do borrao e da
ordem de `D/A_ref = 0,0112/0,3935 = 2,85 %` (aritmetica sobre `A_ref` impresso em
`curva-poder.txt` sec. 1).

## 6. Criterio de morte

`curva-poder.txt` sec. 7:

```
a50_min (primaria) = 35.75 % em k_inj = 1 | limiar 3,65 % (f19 D1): NAO dispara
sensibilidade: contra 4,27 % (f19 D2): nao abaixo | a50_min da leitura local = 21.75 % em k_inj = 3 (nao abaixo de 3,65 %)
```

**O criterio de morte NAO dispara.** A menor amplitude detectada em pelo menos metade das
realizacoes e `35,75 %` da amplitude de `fneg2` (`9,79x` a fracao de `f19` em D1); na leitura local,
`21,75 %` (`5,96x`). Nenhuma das duas fica perto de `3,65 %` nem de `4,27 %`: na grade, a deteccao
e `0` de `100` em todos os `a <= 0,19` e em todos os `k_inj` (sec. 6 da saida).

## 7. Anomalia, reportada antes de interpretada (papel sec. 7)

**Esperado (pela redacao de `RES-T-124` sec. 9-bis.1 e 13):** que o piso da **regra** dos dois
conjuntos sobre a primaria fosse `21,55 %`.

**Observado:** `21,55 %` (aqui `21,54 %` das contagens nao arredondadas, e `a50 = 21,75 %` com
ruido) e o piso da leitura **local**. A regra **como implementada** em `medir-p25.js` (`extremos()`,
`argmin` global sobre os cinco degraus) so declara minimo interior quando o rebaixamento leva `f(k)`
abaixo de `f(0)`, e o piso dela e `35,75 %` (`k = 1`). Para `k = 3` — o `k` de menor piso local —
a regra implementada so detecta a partir de `85,75 %`: um mergulho em `k = 3` de `22 %` a `83 %` da
amplitude e um minimo local real nos dois conjuntos e a regra **nao** o declara.

**Por que e estranho:** a sec. 9-bis.1 de `RES-T-124` mediu um piso pela definicao de `OP-672`
(*"menor passo que chega a uma posicao interior"*) e o apresentou como piso de deteccao de Q1;
mas o Q1 que produziu o `0` de `22` da sec. 7 nao le minimo local, le `argmin` global. Os dois pisos
coincidem em `k = 1` e divergem em `k = 2` e `k = 3`.

**Teste que distingue bug de fenomeno:** nao e bug do instrumento — `extremos()` faz o que a regra
pre-registrada de `T-124` diz ("o mesmo tipo de extremo", e extremo e `argmin`). E diferenca entre
duas definicoes de "minimo interior". A direcao **reforca** a conclusao de `RES-T-124` (o teste e
ainda menos sensivel do que a reentrega declarou) e nao a inverte. Vai como proposta de
oportunidade (`propostas.md`), porque a correcao de `RES-T-124` nao e desta tarefa.

## 8. O que isto diz, e o que nao diz

**Diz:** sobre `fneg2`, nesta escada, com o ruido de conjunto real do instrumento, a regra dos dois
conjuntos so recupera um mergulho injetado a partir de `35,75 %` da amplitude (leitura implementada)
ou `21,75 %` (leitura local); abaixo de `19 %` ela nao o recupera em nenhuma das 100 realizacoes.
Um mergulho do tamanho relativo do de `f19` (`3,65 %` ou `4,27 %`) e **invisivel** para ela, com
ruido ou sem ruido. O limite analitico de `RES-T-124` sec. 9-bis.1 nao superestima o piso — na
leitura implementada, o subestima.

**Para a explicacao rival de `RC-T-124`** ("nao existe mergulho estabelecido em lugar nenhum"): esta
medida **nao** a exclui. A curva de poder mostra que o "nao ha extremo em `P25`" de `RES-T-124` sec.
7 e indistinguivel de "a escada nao o veria" para qualquer feature abaixo de ~20 % da amplitude, que
inclui o tamanho de `f19`. Ou seja: o antecedente 1 da atribuicao (sec. 10 de `RES-T-124`) continua
**nao estabelecido**, agora por medicao e nao so por limite analitico. A rival continua compativel
com os numeros; a atribuicao continua INDECIDIDA.

**Nao diz:**

- nada sobre como uma anomalia da **serie** se projeta em `fneg2` — a injecao e na estatistica, e a
  equivalencia "mesma fracao da amplitude propria" e normalizacao fixada (`RC-T-124-r2` achado 2,
  parecer `menor` aberto, citado e nao resolvido);
- nada sobre mergulhos de largura maior que um degrau (a injecao e em um `k` so), sobre outras
  conjuntas alem de `W = 7 x 10`, outro modelo de ruido (`M2`) ou outra grade;
- nada sobre se `f19` tem ou nao mergulho.

## 9. Confronto com o pre-registro

| item | previsto | medido | placar |
|---|---|---|---|
| `a50(1)` primaria | ~0,35 | 0,3575 | acertei |
| `a50(2)` primaria | ~0,65 | 0,6475 | acertei |
| `a50(3)` primaria | ~0,86 | 0,8575 | acertei |
| `a50_min` local | ~0,22 em `k = 3` | 0,2175 em `k = 3` | acertei |
| falso positivo | 0 | 0 nas duas leituras | acertei |
| criterio de morte | nao dispara | nao dispara | acertei |

Os acertos eram previsiveis: os limiares de ruido zero foram deduzidos na montagem a partir das
celulas publicadas, e a medicao so confirmou que o ruido real (mediana de `D_r` `0,0136`) nao os
desloca. O que a medicao acrescenta e a **largura** da transicao e a confirmacao, em 100
realizacoes, de que nada abaixo de `19 %` e detectado.

## 10. Limitacoes

- injecao na estatistica, nao na serie (ver sec. 8);
- uma cadeia congelada, uma grade (`S19`), um modelo de ruido (`M1`), mergulho de largura um degrau;
- `A_ref` fixo (o de D1 publicado) para todas as realizacoes, como pre-registrado; a amplitude
  propria de cada realizacao varia em torno dele;
- 100 realizacoes: percentil resolvivel `0,99`; a resolucao da grade e `0,0025` em `a`;
- tempo: `38,7 s` de parede para as 200 escadas, `cpu/parede 0,99` (processo unico) — informativo,
  nao denominador (papel sec. 5, `OP-440`).

## 11. Transferencia (papel sec. 8)

**A estrutura abstrata se aplica a outra frente? SIM.** Estrutura: *antes de ler "nao ha extremo
interior" decidido por sinal de diferenca finita sobre uma grade, injete uma feature de amplitude
conhecida na estatistica medida, com o ruido real do instrumento, e publique a curva de poder ao lado
do veredito; e confira se o piso analitico publicado corresponde a regra implementada (aqui, local
contra global divergiam).* Frentes candidatas: qualquer Q1 desta linhagem (as 21 curvas
secundarias de `T-124`, `f19` sobre mais conjuntos). Custo real: baixo (`~40 s` aqui). Risco de falsa
analogia: a curva de poder na estatistica nao mede a projecao da serie na estatistica; transportada
sem isso, ela mede o teste e nao o fenomeno.

## 12. Classificacao

- **estado de execucao: `passou`** — o ground truth passou (20 de 20 contagens, `D`, extremos), o
  controle de falso positivo deu `0`, as grandezas pre-registradas foram medidas e o criterio de
  morte foi avaliado sobre a leitura fixada antes. `passou` nao e hipotese provada nem claim;
- **criterio de morte: NAO disparou** (`a50_min = 35,75 %` contra `3,65 %`);
- **rigor: `R2`**, o pretendido;
- nenhuma promocao de claim; REGISTRY nao tocado; nada escrito em `fontes-legadas/`; nenhum parecer
  resolvido, retirado ou contestado.

## 13. Fontes

| artefato | o que e |
|---|---|
| `outbox/codigo/curva-poder.js` | o programa (sha256 `bbf4a8f9...516a`); importa `medir-p25.js` congelado e nao reimplementa `fneg2` nem a regra |
| `outbox/tabelas/curva-poder.txt` | saida integral: sec. 1 ground truth, 2 limiares de ruido zero, 3 as 100 realizacoes e `D_r`, 4 falso positivo, 5 limiares, 6 curva, 7 criterio de morte |
| `bundle/arquivos/research/tarefas/T-124/outbox/codigo/medir-p25.js` | instrumento, sha256 `b646f2f1...` |
| `bundle/arquivos/research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv` | entrada de dado, sha256 `af09e376...` |
| `bundle/arquivos/research/tarefas/T-124/outbox/tabelas/medicao.txt` sec. 9 | as 20 contagens do ground truth |
| `bundle/arquivos/research/tarefas/T-124/outbox/resultado.md` sec. 9-bis.0/1 | fracao de `f19` (`3,65 / 4,27 %`) e o piso analitico `21,55 %` |

Ambiente: `node v26.7.0`, `win32 x64`.
