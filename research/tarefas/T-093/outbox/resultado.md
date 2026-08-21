---
id: T-093:resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-093
ator: agente-1
estado_execucao: passou
rigor_alcancado: R2
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# T-093 — resultado

## 0. Resposta em uma linha

O refinamento converge: sobre dados bit-identicos, `baseline` e `grade` devolvem o mesmo
minimizador do `theta` LINEAR a **`1,679e-9`** — tres ordens abaixo do limiar de `1e-6`, logo
o criterio de morte **nao disparou**. Com ele, as duas leituras da troca B deixam de discordar
e passam a coincidir a `2,05e-9`: o deslocamento do minimizador causado pela troca de
amostragem a 10⁹ e **`+4,9899e-4`**, e o intervalo `[2,5e-4, 5,3e-4]` de `T-090` §5.4 e
substituido por esse numero. O fator ~2 entre as duas leituras de `T-090` era arredondamento
de rede, e a aritmetica que o explica fecha exata (§5.3).

## 1. Hipotese pre-registrada

- **Hipotese:** se a diferenca entre as duas leituras quantizadas da troca B (`+5,00125e-4`
  na rede original, `+2,66756e-4` na de `m2_ec_fast`) e artefato de quantizacao e nao efeito
  real, entao substituir a busca em grade de `find_theta` por um refinamento local abaixo do
  passo da rede faz as duas leituras convergirem a um unico valor, porque a rede so amostra
  uma funcao objetivo que ela nao altera.
- **Predicao:** ao rodar as quatro variantes com `find_theta` refinado, os minimizadores de
  `baseline` e `grade` (dados bit-identicos, so a grade difere) coincidem, e
  `theta_ref(amostras) − theta_ref(baseline)` iguala `theta_ref(ambas) − theta_ref(grade)`.
- **Criterio de sucesso:** apoiada se as duas leituras da troca B diferirem por menos que a
  resolucao efetiva do refinador.
- **Criterio de morte** (verbatim da proposta 3 de `T-090`, congelada em
  `research/tarefas/T-090/outbox/propostas.md`): *morre se os minimizadores refinados de
  `baseline` e de `grade` — que rodam sobre dados bit-identicos e diferem apenas na grade — se
  separarem por mais de `1e-6`, porque entao a grade estaria mudando a funcao objetivo e nao
  apenas a sua amostragem, e o argumento 1 de `T-090` §5.3 (bit-identidade a montante)
  estaria errado.*
- **Rigor pretendido:** R2.

## 2. O que foi rodado

Fonte congelado `legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp`,
`sha256 bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a` — conferido por
`sha256sum` contra `bundle/prova-contexto.md` no inicio de cada corrida, junto com
`m2_ec_fast.cpp`, `zeros_LE_v2.cpp`, `T-090:resultado` e `RC-T-090`: os cinco batem.

Ambiente: Windows 11 Home 10.0.26200, 12 nucleos, `g++ (MinGW-W64 x86_64-ucrt-posix-seh)
15.2.0`, Git Bash. Linha de compilacao do cabecalho do fonte (`m2_ec_logdetrend.cpp:11`):
`g++ -O3 -march=native -std=c++17 -o m2log <fonte> -lm`.

| corrida | troca A | troca B | `sha256` do fonte editado (10⁹) | tempo |
|---|---|---|---|---|
| `baseline` | nao | nao | `d7547f82e2ddbb9e7df3448aa1339d98c545354d65c2c3e905f3135937d8c8fd` | `3279,8s` |
| `grade` | **sim** | nao | `2e0cba361f81e628419061d428f437255e7806574e2aef62e544cab64838d7ee` | `3277,9s` |
| `amostras` | nao | **sim** | `50274bab26c5f395d668bfb0afc700493f7ff691d2622f891d2801e2077a6b34` | `3281,4s` |
| `ambas` | **sim** | **sim** | `ce21b152455206ad25f23e41cb1cd5058fe6919952cf27f0cf631f09affa8843` | `3269,3s` |

Quatro simultaneas em nucleos distintos. As quatro rodaram com o `find_theta` **refinado**;
nenhuma foi citada de `T-090`. Os tempos ficaram `~19%` acima dos `2754,2s`–`2758,0s` de
`T-090` §2 (`+523s` a `+527s`); o refinamento acrescenta `120` avaliacoes de `CV` por modo
sobre `4000` (`~3%`) e a curva densa mais `1201` de um modo so, o que nao explica `19%`. A
diferenca esta no crivo, nao em `find_theta`: as linhas de progresso mostram `2500s` para
`83,9%` ja na primeira, antes de `find_theta` rodar. Atribuo a carga da maquina, nao ao
refinamento — e nao instrumentei para separar, entao registro como nao explicado.

Pre-checagem a 10⁶ antes de pagar as corridas longas: `9,1s` de relogio para montar,
verificar, compilar e rodar as quatro (`time bash refinar-minimizador.sh ... 1e6`).

## 3. Ground truth — conferido antes de qualquer `theta` ser lido

| quantidade | alvo | `baseline` | `grade` | `amostras` | `ambas` |
|---|---|---|---|---|---|
| `pi(10⁹)` | `50847534` | `50847534` | `50847534` | `50847534` | `50847534` |
| `S2` a 10⁹ | `6433402.87` | `6433402.87` | `6433402.87` | `6433402.87` | `6433402.87` |
| `mu` a 10⁹ | `0.12652340` | `0.12652340` | `0.12652340` | `0.12652340` | `0.12652340` |
| amostras | `1188`/`994` | `1188` | `1188` | `994` | `994` |
| `pi(10⁶)` | `78498` | `78498` | `78498` | `78498` | `78498` |
| `S2` a 10⁶ | `10089.40` | `10089.40` | `10089.40` | `10089.40` | `10089.40` |
| amostras 10⁶ | `1130`/`956` | `1130` | `1130` | `956` | `956` |

As quatro passam nas duas escalas, e reproduzem `T-090` §4.1 e §4.2. O `Log fit` tambem:
`166987.7708 * ln(X) + (-1788483.4390)`, `R2=0.376120` em `baseline` e `grade`;
`165737.4882 * ln(X) + (-1769211.1781)`, `R2=0.375183` em `amostras` e `ambas`.

**Bit-identidade a montante, conferida por `diff`** (o que `RC-T-090` fez e que o criterio de
morte pressupoe). Comando: recorte de cada saida ate a linha `RESULTADO: theta_EC`, sem as
linhas de relogio, e `diff`:

```
lim(){ sed -n '1,/RESULTADO: theta_EC/p' saida_$1.txt | grep -v '^#' | grep -v 'Tempo' \
       | sed 's/| [0-9]*s (ETA [0-9]*s)//'; }
lim baseline > a.txt; lim grade > b.txt; diff a.txt b.txt
```

Unica diferenca: a linha do `sha256` do fonte editado. Todo o resto — crivo, amostragem,
intervalo, `mu`, `S2`, `Log fit`, `R2` — e byte a byte identico. O mesmo vale para
`amostras` × `ambas`. A tabela `M2`, a jusante, tambem sai identica (`diff` vazio).

## 4. As medicoes

### 4.1 A 10⁹ — `theta` LINEAR, o unico eixo da tarefa

Fonte de todos os numeros: `tabelas/saida_<variante>.txt`, bloco `MEDICAO — escala 10^9`,
linhas `LINEAR (mu*pi)` das secoes `RESULTADO` e `[T-093] find_theta refinado`.

| variante | `theta` da rede | `k` | `theta` refinado | rede − refinado |
|---|---|---|---|---|
| `baseline` | `0.8934233558` | `2773` | `0.8934126473` | `+1,070850e-5` |
| `grade` | `0.8935311771` | `2225` | `0.8934126490` | `+1,185281e-4` |
| `amostras` | `0.8939234809` | `2775` | `0.8939116372` | `+1,184370e-5` |
| `ambas` | `0.8937979326` | `2226` | `0.8939116368` | `−1,137042e-4` |

As quatro colunas `theta` da rede e os quatro `k` reproduzem `T-090` §5.2 digito a digito
(`0.893423356`, `0.893531177`, `0.893923481`, `0.893797933`; `k = 2773, 2225, 2775, 2226`).
E o controle de regressao: nada a montante de `find_theta` mudou, e nada mudou.

`alpha` refinado com 12 casas, do diagnostico de cada saida (`theta = alpha + 0.5`):

| variante | `alpha` da rede | `alpha` refinado | bracket final | iteracoes |
|---|---|---|---|---|
| `baseline` | `0.393423355839` | `0.393412647283` | `1,110223e-16` | `60` |
| `grade` | `0.393531177059` | `0.393412648962` | `1,110223e-16` | `60` |
| `amostras` | `0.393923480870` | `0.393911637180` | `1,110223e-16` | `60` |
| `ambas` | `0.393797932644` | `0.393911636808` | `1,110223e-16` | `60` |

### 4.2 A 10⁶ — a pre-checagem

| variante | `theta` da rede | `theta` refinado |
|---|---|---|
| `baseline` | `0.9149287322` | `0.9149181655` |
| `grade` | `0.9148716239` | `0.9149181615` |
| `amostras` | `0.9156789197` | `0.9155820432` |
| `ambas` | `0.9156718906` | `0.9155820446` |

Os quatro valores da rede batem com `T-090` §4.2 no valor impresso a 4 casas
(`0.9149`, `0.9149`, `0.9157`, `0.9157`) e com `RC-T-090` Achado 4 nos pontos exatos
(`0.914928732` e `0.914871624`).

## 5. O resultado

### 5.1 Criterio de morte — nao disparou

O criterio mede se o refinamento funciona: dois seeds de grade diferentes, sobre dados
bit-identicos (§3), tem de convergir ao mesmo minimo.

| par | separacao a 10⁹ | limiar | veredito |
|---|---|---|---|
| `ref(baseline) − ref(grade)` | `−1,679e-9` | `1e-6` | **nao dispara** |
| `ref(amostras) − ref(ambas)` | `+4,0e-10` | `1e-6` | **nao dispara** |

A 10⁶: `+4,0e-9` e `−1,4e-9`. Os quatro pares ficam entre `250` e `2500` vezes abaixo do
limiar. O argumento 1 de `T-090` §5.3 — bit-identidade a montante — sobrevive.

O mesmo vale nos outros dois modos interiores, que a tarefa nao mede mas que rodam pela mesma
lambda: `LOG` separa `1,5e-9` entre as duas grades a 10⁹ (`0.5464798659` × `0.5464798674`) e
`LOGFIT` separa `9e-10` (`0.6284591951` × `0.6284591960`). Contexto, sem conclusao.

### 5.2 O produto — a troca B como quantidade continua

| leitura | seed de grade | valor refinado | valor quantizado em `T-090` |
|---|---|---|---|
| 1 | original | **`+4,989899e-4`** | `+5,00125e-4` |
| 2 | de `m2_ec_fast` | **`+4,989878e-4`** | `+2,66756e-4` |
| — | `|leitura 1 − leitura 2|` | **`2,051e-9`** | `2,33e-4` |

**As duas leituras coincidem.** O deslocamento do minimizador do `theta` LINEAR causado pela
troca B a 10⁹ e `+4,9899e-4`, e substitui o intervalo `[2,5e-4, 5,3e-4]` de `T-090` §5.4.

Quantas casas desse numero sao digito medido esta em §6: a resolucao efetiva e `~2e-9`, logo
`+4,98989e-4` tem sentido e `+4,989899e-4` nao — a ultima casa impressa e ruido.

A troca A sozinha, refinada, da `+1,7e-9` (sem troca B) e `−4,0e-10` (com), isto e, nada
acima do ruido do refinador. E o terceiro sinal que `RC-T-090` Achado 4 pediu: a 10⁶ a
diferenca quantizada entre `baseline` e `grade` era `−5,71e-5` (e nao "exatamente zero", como
`T-090` §5.5 escreveu e `RC-T-090` derrubou); refinada, ela e `+4,0e-9`. **Nao e exatamente
zero**: e zero dentro da resolucao do instrumento, que e coisa diferente e mensuravel.

### 5.3 Por que as duas leituras quantizadas discordavam — a aritmetica fecha

O argmin da rede e o ponto de rede mais proximo do minimo verdadeiro, e o arredondamento pode
mover a leitura ate meio passo em qualquer direcao. Medido, em passos da rede de cada variante:

| variante | rede − refinado | passo da rede | em passos |
|---|---|---|---|
| `baseline` | `+1,070850e-5` | `2,500625e-4` | `+0,0428` |
| `grade` | `+1,185281e-4` | `2,667556e-4` | `+0,4443` |
| `amostras` | `+1,184370e-5` | `2,500625e-4` | `+0,0474` |
| `ambas` | `−1,137042e-4` | `2,667556e-4` | `−0,4262` |

Os quatro respeitam `|.| < 0,5`, como tem de ser. E dai sai tudo:

- **rede original:** deslocamento verdadeiro `= 4,989899e-4 / 2,500625e-4 = 1,99546` passos.
  Os dois arredondamentos sao pequenos e quase iguais (`+0,0428` e `+0,0474`), quase se
  cancelam, e a leitura sai `2,0000` passos. Erro de `+0,0045` passos;
- **rede de `fast`:** deslocamento verdadeiro `= 4,989878e-4 / 2,667556e-4 = 1,87058` passos.
  Aqui os dois arredondamentos sao grandes e de **sinais opostos** (`+0,4443` e `−0,4262`),
  somam `0,8705` passos, e comem quase um passo inteiro do deslocamento:
  `1,87058 − 0,8705 = 1,00008`. A leitura sai `1,0000` passos.

`1,00008` contra `1,0000` lido — a conta fecha em `8e-5` de passo. **O fator ~2 de `T-090`
§5.4 era inteiramente isso.** Nao havia efeito dependente da grade a explicar: havia duas
rodagens de arredondamento que por acaso se cancelaram numa rede e se somaram na outra.

## 6. Unimodalidade e resolucao — o que a curva do `CV` mostra

`RC-T-090` Achado 3 (`menor`) diz que o limite de meio passo supoe unimodalidade do `CV` que
`T-090` nao mediu, e nomeia esta tarefa como quem a testa. Sem isso, a leitura alternativa do
criterio de morte fica aberta: os dois bracos poderiam coincidir (ou nao) por estrutura fina
da bacia, e nao por propriedade da grade.

`tabelas/curva_cv.txt` traz oito varreduras densas de `CV(alpha)` no modo LINEAR — quatro
variantes × duas escalas — cada uma com `1201` pontos sobre o argmin da rede `± 3` passos
(`200,2` pontos por passo; espacamento `1,25e-6` na rede original, `1,33e-6` na de `fast`),
com `CV` em 15 casas. Analise por:

```
node analisar-curva.js tabelas/curva_cv.txt   # ver §10 para o script, que conta minimos
                                              # locais e ajusta parabola ao fundo da bacia
```

**Resultado: uma so bacia.** Minimos locais interiores contados nas oito curvas: `1`, `1`,
`1`, `1`, `1`, `1`, `1`, `1`. Na janela de `± 3` passos onde o refinamento opera, o `CV` e
unimodal nas quatro variantes e nas duas escalas. A pressuposicao da secao aurea vale ali, e
a leitura alternativa do criterio de morte fica fechada **nessa janela** (limitacao em §9).

**A largura do bracket nao e a barra de erro** — e este e o achado metodologico da entrega.
O bundle instrui a declarar a largura final do bracket como barra de erro do numero
entregue. Medida, ela e `1,110223e-16` nas quatro variantes. **Ela subestima o erro real por
sete ordens de magnitude**, e ha tres medicoes independentes que dizem isso:

1. **o controle de efeito nulo.** `baseline` e `grade` minimizam a *mesma* funcao sobre dados
   identicos; a resposta certa e `0`. O refinador devolve `1,679e-9`. Esse numero e o piso de
   ruido do instrumento, medido e nao estimado;
2. **a curvatura.** A parabola ajustada ao fundo da bacia da `k = 58,769` a 10⁹
   (`d²CV/dalpha² / 2`). Com ruido de `CV` da ordem de `1e-15` — plausivel para uma soma de
   `1188` termos com `pow()` sobre valores `~0,68` —, a resolucao em `alpha` e
   `sqrt(1e-15 / 58,769) = 4,1e-9`. Bate com a medicao 1;
3. **um segundo estimador.** Ajuste parabolico por minimos quadrados sobre os `101` pontos
   centrais da curva densa — metodo independente da secao aurea — concorda com ela dentro de
   `2,3e-9` a `4,6e-9` nas quatro variantes.

O mecanismo: a secao aurea decide cada passo por **uma** comparacao `f1 < f2`. Chegando ao
piso de ruido ela nao converge, passa a caminhar aleatoriamente, e o bracket continua
contraindo por construcao — `0,618` por iteracao — sem que o ponto medio ganhe informacao. A
parabola, ao contrario, faz media sobre `101` pontos e derruba o ruido: as suas duas leituras
da troca B concordam a `1,46e-11` contra `2,05e-9` da secao aurea.

**Resolucao efetiva adotada nesta entrega: `2e-9`**, do controle de efeito nulo — a mais
conservadora das tres. O limiar `1e-6` do criterio de morte fica `~500` vezes acima dela, e
portanto e mensuravel por propriedade dos dados e nao do refinador, que era a exigencia que
`OP-330` deixou.

Pelos dois estimadores, o produto de §5.2:

| estimador | leitura 1 | leitura 2 | `|l1 − l2|` |
|---|---|---|---|
| secao aurea (60 it) | `+4,989899e-4` | `+4,989878e-4` | `2,05e-9` |
| parabola (`±50` pts) | `+4,989876e-4` | `+4,989876e-4` | `1,46e-11` |

Os dois concordam em `+4,9899e-4`.

## 7. Anomalias e coisas que nao foram silenciadas

1. **O bracket mente sobre a precisao, por sete ordens.** Esperado: bracket de `1,1e-16`
   significa minimizador bom a `1,1e-16`. Observado: dois pares que deveriam dar `0` dao
   `1,7e-9` e `4,0e-10`, e um segundo estimador discorda em `~3e-9`. Estranho porque a
   instrucao do bundle nomeia o bracket como a barra de erro. O teste que distingue bug de
   fenomeno ja foi rodado e diz **fenomeno**: as tres medicoes independentes de §6 convergem
   a `~2e-9` a `4e-9`, e o mecanismo (decisao por comparacao unica sob ruido) e generico de
   secao aurea, nao especifico deste codigo. **Nao corrigi o refinador** — 60 iteracoes e o
   que o bundle manda e o que `zeros_LE_v2.cpp` usa —, mas nao adotei o bracket como barra de
   erro. Vai para `propostas.md`;
2. **`theta` RAW satura nas quatro corridas e o refinador recusou refinar**, como previsto.
   `ki = 3999` de `NT = 4000` em `baseline`/`amostras` (`theta = 1.2000000000`) e `ki = 2999`
   de `NT = 3000` em `grade`/`ambas` (`theta = 1.1000000000`); bracket `0`, `0` iteracoes,
   marca `SATURADO: argmin no extremo da varredura, NAO refinado`. Nenhum digito foi
   fabricado para o RAW. Escopo de `T-089` (`OP-318`, `OP-198`);
3. **A troca A move `LOG` e `LOGFIT` na rede, e nao no valor refinado.** `LOG` a 10⁹ le
   `0.5465866467` (`baseline`) contra `0.5464821607` (`grade`) na rede — `1,04e-4` de
   diferenca —, e refinado le `0.5464798659` contra `0.5464798674`, `1,5e-9`. Mesma historia
   de quantizacao de §5.3, em outro eixo. `T-090` §7 item 4 mediu e nao concluiu; idem aqui;
4. **Os tempos subiram `~19%` sobre `T-090`** (§2), e o aumento aparece antes de `find_theta`
   rodar. Nao explicado, nao instrumentado, registrado;
5. **O efeito da troca B e maior a 10⁶ que a 10⁹**, refinado: `+6,638804e-4` contra
   `+4,989888e-4`. Nao concluo nada — sao dois pontos, e a fronteira 5 do bundle e explicita.
   Material para `OP-332`, em `propostas.md`.

## 8. Gate de tautologia — nao aplicavel, e por que

`OP-286` registra entregas que subiram a R2+ sem rodar o gate de tautologia
(`revisor-critico.md` §3) nem citar que ja fora rodado. Declarando para nao repetir a
omissao: o gate e obrigatorio antes de qualquer **formula fechada que pretenda descrever
quantidade aritmetica** subir a R2+. Esta entrega nao propoe formula fechada nenhuma — ela
mede o deslocamento do minimizador de uma funcao objetivo fixa entre duas configuracoes do
mesmo programa congelado. Nao ha expressao em `p` para avaliar em `p` nao-primo, negativo ou
zero. O gate nao tem objeto aqui.

Pelo mesmo motivo o bundle dispensou modelo nulo, e os dois controles que ocupam esse lugar
foram cumpridos: **ground truth antes de interpretar** (§3, oito corridas) e **o controle de
efeito nulo, que e o proprio criterio de morte** (§5.1, com a bit-identidade conferida por
`diff` em §3).

## 9. Limitacoes e o que ficou fora

- **Nenhuma conclusao sobre o valor de `theta_EC`.** `R-09` de `RETRACTIONS.md` (17/mai/2026)
  retratou "Σa_p/√p e soma correta para M₂ EC", e todo `theta` desta entrega e calculado
  sobre essa soma. **Um `theta` com dez casas continua sendo um `theta` sobre uma soma
  retratada.** Mais digitos nao promovem nada: nada aqui conclui que a soma e a certa, que
  `theta_lin` perto de `0,89` mede GRH, ou que `0,503` esta ao alcance;
- **`C-013` continua retratado.** `F-02_curvas_elipticas.md:30` retrata a interpretacao
  ("θ_EC = 0.894 mede GRH"). Esta entrega mede deslocamento de minimizador entre duas
  configuracoes — pergunta que sobrevive a retratacao e nao a reabre;
- **A unimodalidade foi medida na janela de `± 3` passos, nao no dominio inteiro.** Fora dela
  o `CV` pode ter outras bacias, e a varredura em grade continua sendo o que escolhe qual
  bacia refinar. O que esta medido e que *o refinamento nao inventa minimo dentro do bracket
  que a grade lhe entrega* — nao que o minimo global esteja ali;
- **`theta` RAW e escopo de `T-089`**, e o refinador se recusa a produzir digito para ele
  (§7 item 2);
- **`LOG` e `LOGFIT` foram reportados como contexto** (§5.1, §7 item 3), sem conclusao;
- **Duas escalas, nao um varrimento.** 10⁶ e 10⁹. A magnitude `+4,9899e-4` e a medicao a 10⁹;
- **Sem repeticao com seed.** Os programas sao deterministas — comando
  `grep -cnE 'rand|srand|mt19937|random'` devolve `0` no fonte congelado e `0` no refinado —,
  logo o piso de 20 realizacoes do papel §4 nao se aplica: nao ha realizacao a variar. Duas
  corridas da mesma variante devolvem os mesmos digitos;
- **A pre-checagem a 10⁶ esta anexada nos mesmos quatro `saida_<variante>.txt`**, em bloco
  proprio rotulado `PRE-CHECAGEM — escala 10^6`, e nao em arquivos proprios: a allowlist da
  outbox nao declara `saida_<variante>_1e6.txt`. Idem `curva_cv.txt`, que traz os oito blocos
  num arquivo so pelo mesmo motivo;
- **`analisar-curva.js` nao esta na outbox** porque a allowlist nao o declara. O script inteiro
  esta transcrito em §10 e roda sobre `tabelas/curva_cv.txt` sem mais nada.

## 10. Reproducao

As quatro corridas, com montagem, verificacao por `grep` de cada `sed`, compilacao e execucao:

```
./outbox/codigo/refinar-minimizador.sh <fonte_congelado.cpp> <bloco_novo.cpp> <1e6|1e9> <dir_saida>
```

O `<bloco_novo.cpp>` e o corpo novo de `find_theta`; ele esta embutido em
`outbox/codigo/find_theta_refinado.patch`, que e o diff unificado contra o fonte congelado.
Aplicado com `patch`, o diff reconstroi o fonte refinado exato — conferido:

```
cp m2_ec_logdetrend.cpp verifica.cpp
patch -s verifica.cpp < outbox/codigo/find_theta_refinado.patch
sha256sum verifica.cpp     # -> d7547f82e2ddbb9e7df3448aa1339d98c545354d65c2c3e905f3135937d8c8fd
```

O script mantem o passo de `grep` de verificacao de cada `sed` — o que impede `sed` silencioso
— e para com `exit 1` se qualquer alvo aparecer um numero de vezes diferente do esperado. Os
cinco alvos de edicao sao unicos no fonte refinado (conferido por `grep -cF`, um acerto cada):
`const int NT=4000;`, `return -0.3+1.0*ti/3999.0;` (troca A), `for(int i=0;i<1200;i++){`,
`*i/1199.0;` (troca B) e `const i64 MAX_P=1000000000LL` (escala).

O que mudou em `m2_ec_logdetrend.cpp`, e so isso:

1. o corpo do laco de `find_theta` (linhas `263-275`) virou `CV(alpha, mode)`, verbatim, sem
   reordenar operacao — com `bool ok` explicito em vez de sentinela, porque `CV = 0` e valor
   legitimo do codominio (mesma classe de defeito de `OP-152` e `OP-288`);
2. a varredura virou estagio de **bracketing** e continua inteira; o seu vencedor e reportado
   como `theta_grade`;
3. secao aurea de 60 iteracoes sobre `[alpha(k−1), alpha(k+1)]`, no padrao de
   `zeros_LE_v2.cpp:176-190`, com `gr = (sqrt(5)−1)/2`;
4. argmin no extremo da varredura (`k = 0` ou `k = NT−1`) **nao e refinado**: devolve o valor
   da rede com marca `SATURADO`;
5. impressao de `theta` e `CV` a `%.10f` no bloco `[T-093]`, com `k`, `alpha` da rede, `alpha`
   refinado, largura final do bracket e numero de iteracoes por modo. **O bloco de 4 casas
   original foi mantido intacto**, e tudo a jusante de `find_theta` (tabela `M2`, diagnostico,
   veredito) continua ligado ao valor **da rede**, para que a reproducao de `T-090` seja
   verificavel digito a digito;
6. `int main()` virou `int main(int argc, char** argv)`; com `argv[1]`, grava a curva densa.

Analise da curva (`analisar-curva.js`, citado em §6 — conta minimos locais interiores, ajusta
parabola ao fundo da bacia e estima a resolucao a partir da curvatura). Roda sobre um bloco de
`tabelas/curva_cv.txt`:

```js
const fs=require('fs');
const pts=fs.readFileSync(process.argv[2],'utf8').split(/\r?\n/)
  .filter(l=>l&&!l.startsWith('#')&&!l.startsWith('@'))
  .map(l=>l.trim().split(/\s+/).map(Number))
  .filter(r=>r.length===4&&r[3]===1).map(r=>({a:r[0],cv:r[2]}));
let mins=0; for(let i=1;i<pts.length-1;i++)
  if(pts[i].cv<pts[i-1].cv&&pts[i].cv<pts[i+1].cv)mins++;
let bi=0; for(let i=1;i<pts.length;i++) if(pts[i].cv<pts[bi].cv) bi=i;
const w=50, lo=Math.max(0,bi-w), hi=Math.min(pts.length-1,bi+w), a0=pts[bi].a;
let S=[0,0,0,0,0], T=[0,0,0];
for(let i=lo;i<=hi;i++){ const x=pts[i].a-a0, y=pts[i].cv; let xp=1;
  for(let k=0;k<5;k++){S[k]+=xp;xp*=x;} T[0]+=y;T[1]+=y*x;T[2]+=y*x*x; }
const M=[[S[0],S[1],S[2]],[S[1],S[2],S[3]],[S[2],S[3],S[4]]], v=[T[0],T[1],T[2]];
for(let c=0;c<3;c++){ let p=c;
  for(let r=c+1;r<3;r++) if(Math.abs(M[r][c])>Math.abs(M[p][c])) p=r;
  [M[c],M[p]]=[M[p],M[c]]; [v[c],v[p]]=[v[p],v[c]];
  for(let r=0;r<3;r++){ if(r===c)continue; const f=M[r][c]/M[c][c];
    for(let k=c;k<3;k++) M[r][k]-=f*M[c][k]; v[r]-=f*v[c]; } }
const b=v[1]/M[1][1], a=v[2]/M[2][2], alpha=a0-b/(2*a);
console.log('minimos_locais_interiores:',mins);
console.log('alpha_parabola:',alpha.toFixed(15),' theta:',(alpha+0.5).toFixed(15));
console.log('curvatura_k:',a.toExponential(6),
            ' resolucao(ruido 1e-15):',Math.sqrt(1e-15/a).toExponential(3));
```

Saidas brutas verbatim, com `sha256` do fonte editado e a linha do `g++` no topo de cada
bloco, e os dois blocos de escala em cada arquivo:

- `tabelas/saida_baseline.txt`, `tabelas/saida_grade.txt`, `tabelas/saida_amostras.txt`,
  `tabelas/saida_ambas.txt` — bloco `MEDICAO — escala 10^9` e bloco `PRE-CHECAGEM — escala 10^6`;
- `tabelas/curva_cv.txt` — oito blocos, `4` variantes × `2` escalas, `1201` pontos cada.
