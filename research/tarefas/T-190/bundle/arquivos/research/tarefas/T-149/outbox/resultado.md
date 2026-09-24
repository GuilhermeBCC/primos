---
id: RES-T-149
tipo_documento: operacao.resultado
estado_documental: em_revisao
criado_em: 2026-09-15
atualizado_em: 2026-09-15
tarefa_id: T-149
papel: agente-cientifico
ator: agente-3
bundle_id: bundle:39ad81b2-32f8-4447-bfb7-2afbdde4856c
estado_execucao: inconclusivo
rigor: R2
---

# T-149 — o expoente de amplitude sobrevive ao criterio pre-registrado, mas com uma anomalia de regime que a Secao 7 do papel manda declarar

## 0. Uma linha

Medi o expoente de amplitude do erro k-livre por regressao em janelas deslizantes de
`log x` (metodo pedido pela tarefa, novo em relacao ao bin fixo usado antes no lab): para
`k=2` o expoente ajustado (`0,229`–`0,290` conforme largura de janela e recorte de
dominio) fica dentro de `[0,20; 0,30]` em **todas** as variantes testadas, e o expoente de
`k=3` (`0,092`–`0,223`) e **sempre menor** que o de `k=2` na mesma variante — as duas
clausulas do criterio de morte **nao disparam**. Mas os valores absolutos de `k=3` e
`k=4` ficam bem abaixo de `1/(2k)` quando medidos no dominio inteiro (`0,092` contra
`0,167` previsto; `0,024` contra `0,125`), e uma robustez de posicao que rodei por
iniciativa propria (nao pedida pelo criterio, mas exigida pela Secao 7 — anomalia nao se
silencia) mostra que isso e **efeito de regime pre-assintotico**: excluindo `x` pequeno o
expoente medido sobe monotonicamente em direcao a previsao nos tres `k`. **Nao promovo
claim e nao decido o desfecho do lab**; a barra e `AGENTS.md` 2.5 e quem a atravessa e o
`revisor-integrador`, o merito e do `revisor-critico`.

## 1. Hipotese, predicao e criterios — pre-registrados, congelados no bundle

Vieram no `tarefa.md` do bundle (`OP-591`, secao "Criterio de morte"), antes de qualquer
medicao minha. Nao alterei uma virgula.

- **Hipotese:** se os inteiros `k`-livres tem serie de Dirichlet `zeta(s)/zeta(ks)`, entao
  o modulo do erro `E_k(x) = Q_k(x) - x/zeta(k)`, nas frequencias `gamma_n/k`, cresce como
  `x^{1/(2k)}` — porque os termos oscilatorios vem dos polos de `1/zeta(ks)` em
  `s = 1/(2k) + i*gamma/k`, e a parte real do polo e a taxa de crescimento.
- **Predicao:** o expoente ajustado por regressao de `log|E_k(x)|` contra `log x`, em
  janelas deslizantes, aproxima `1/(2k)` e decresce com `k`.
- **Criterio de sucesso (implicito, do objetivo):** o expoente medido para `k=2` cai perto
  de `0,25` e a ordenacao `1/(2k)` decrescente aparece entre `k=2` e `k=3`.
- **Criterio de morte, verbatim:** *"falha se o expoente ajustado para k=2 cair fora de
  [0,20; 0,30] (previsto 0,25) com intervalo de confianca que exclua 0,25, ou se o
  expoente de k=3 nao for menor que o de k=2"*.
- **Rigor pretendido:** R2 (medicao propria, com ground truth, controle de metodo e
  variacao de parametros — nao R3, porque nao ha segunda implementacao independente desta
  medicao especifica).

## 2. Ambiente, e o que ele autoriza a concluir

| item | valor | como foi obtido |
|---|---|---|
| maquina | 23,71 GB RAM total, 8 nucleos / 12 logicos | `Get-CimInstance Win32_OperatingSystem` / `Win32_Processor` |
| memoria livre antes | 10,52 GB | idem, 2026-09-14T22:02:08-03:00 |
| carga de CPU antes | 17% | idem |
| Python / NumPy | 3.14.7 / 2.4.4 | `python -c "import numpy,sys; print(...)"` |
| tempo de parede | `expoente-amplitude.py` 5,1 s; `convergencia-dominio.py` 2,2 s | `time.time()` dentro dos proprios scripts |

**Escolha deliberada de `N = 10^8`, nao `10^9`.** `T-148`/`OP-591` usaram `N = 10^9` nesta
mesma linha, mas esta maquina roda tres agendas autonomas concorrentes (`OP-440`) e so
tinha 10,52 GB livres no instante de arrancar; `cumsum(int64)` de `N = 10^9` sozinho pesa
8 GB, e o pico medido em `T-148` foi 10,88 GB so para o crivo — proximo demais do total
livre para rodar com seguranca ao lado de outras agendas. `N = 10^8` pesa ~10x menos
(cumsum ~0,8 GB) e ainda cobre `11,5` unidades de `log x` (~5 decadas, de `10^3` a
`10^8`), amplo o bastante para uma regressao log-log. **Isto significa que os numeros
aqui NAO sao comparaveis em escala aos de `T-148`**, e a Secao 8 discute exatamente o
que essa escolha custou (o regime pre-assintotico em `k=3`/`k=4` teria menos peso relativo
com mais decadas disponiveis).

**Nao publico `segundos_cpu_somada / segundos_parede`** (pedido por `OP-440` para tempo
que vira base de custo de outra tarefa): os tempos de parede aqui sao 2-5 segundos,
irrelevantes como base de custo, e nao instrumentei CPU por processo. Declarado por
completude, nao porque o numero importe aqui.

## 3. Ground truth — antes de interpretar qualquer coisa

Dois ancoramentos independentes, ambos no output bruto (`outbox/tabelas/expoente-amplitude.txt`):

| ancoramento | esperado | obtido | diferenca |
|---|---|---|---|
| `pi(10.000)` (crivo de primos, base de tudo) | `1229` | `1229` | exato |
| densidade `k`-livre, `k=2` | `1/zeta(2) = 0,607927102` | `0,607926940` | `-1,62e-07` |
| densidade `k`-livre, `k=3` | `1/zeta(3) = 0,831907373` | `0,831907270` | `-1,03e-07` |
| densidade `k`-livre, `k=4` | `1/zeta(4) = 0,923938403` | `0,923938390` | `-1,29e-08` |

**Declaracao exigida por `OP-447`** (grandeza nova ancorada em tabela de grandeza
diferente): a densidade `Q_k(N)/N` e uma unica contagem no extremo do intervalo — funcao
do **fecho** da sequencia. A grandeza que este trabalho de fato le e o **expoente de
crescimento do erro no interior do intervalo**, funcao de como `E_k(x)` se comporta para
`x` bem menor que `N`. Existe perturbacao que muda o expoente sem mudar a densidade final
(qualquer redistribuicao local de `E_k` que preserve `E_k(N)`), entao o ancoramento de
densidade valida o **crivo** (a contagem esta certa), nao o **expoente** (a forma como o
erro cresce). O que valida a leitura do expoente e o controle da Secao 5.

## 4. Metodo

`outbox/codigo/expoente-amplitude.py`. Escrito nesta etapa — nao reaproveita bytes de
`research/labs/unificacao-fine-structure-alpha/codigo/expoente-amplitude-k-livre.py`
(excluido do bundle; ver `bundle/prova-contexto.md`, secao Exclusoes, e a razao: o
proprio cabecalho daquele arquivo pede "quem usar isto deve REPRODUZIR, nao confiar", e o
metodo dele — bins fixos — diverge do que esta tarefa pede). O crivo `k`-livre (marcar
`p^k, 2p^k, 3p^k, ...` como nao-livre, depois `cumsum`) segue o mesmo padrao ja auditado
em `outbox/codigo/espectro-k-livre-gamma-sobre-k.py` de `T-148` (frozen neste bundle, sha256
reconferido contra a errata `OP-594`), cuja reproducao exata em `T-148` (tres placares
identicos digito a digito) e a razao para confiar na **construcao** do crivo.

**Passos:**

1. `x`: grade log-uniforme de `2^18` pontos entre `X_MIN=10^3` e `N=10^8`, deduplicada
   para inteiros unicos (`212.750` pontos).
2. `E_k(x) = Q_k(x) - x/zeta(k)`, sem normalizar por nenhuma potencia de `x` assumida —
   o expoente e o que a regressao mede, nao o que a normalizacao pressupoe.
3. **Janela deslizante** em `u = log x`: para cada largura `w` (em unidades de `u`),
   varre com passo `w/4` (75% de sobreposicao), calcula a **mediana de `|E_k|`** dentro
   da janela (robusta a zeros de `E_k`) se a janela tiver `>=30` pontos, registra
   `(u_centro, log(mediana))`.
4. Ajusta reta por `polyfit` de grau 1 nos pontos de janela: a inclinacao **e** o expoente.
5. **Intervalo de confianca por bootstrap em blocos**: as janelas se sobrepoem, entao sao
   autocorrelacionadas por construcao — reamostrar ponto a ponto subestimaria o erro.
   Particiono os centros em blocos de largura `~w` (a mesma largura da janela), reamostro
   blocos inteiros com reposicao (2000 reamostras), reajusto a reta em cada uma, e tomo o
   percentil `[2,5%, 97,5%]` das inclinacoes como IC95.

## 5. Controle do metodo — antes de confiar em qualquer numero real

**Nao uso o controle de embaralhamento** (`shuffle` de `OP-087`/`T-148`): embaralhar um
multiconjunto de tamanho **fixo** produz uma **ponte browniana**, nao um passeio
aleatorio livre — o erro e forcado a `Q(N) = Q_original(N)` no extremo, e isso enviesa o
expoente medido (achado ja documentado em
`research/labs/unificacao-fine-structure-alpha/codigo/controle-expoente-bernoulli.py`,
lido na montagem mas nao congelado — ver Exclusoes do bundle). Uso em vez disso um
**controle Bernoulli independente**: cada `n` e sorteado livre com probabilidade
`1/zeta(2)` **sem fixar o total**, o que da um passeio aleatorio genuino, cujo expoente
teorico e `0,5000`.

```
densidade obtida do controle: 0,607916 (alvo 0,607927); total NAO fixado,
diferenca final Q(N) - N*p = -1112,2
  largura_u=1,00  a=+0,4591  IC95=[0,3603; 0,5583]
  largura_u=1,50  a=+0,4428  IC95=[0,3440; 0,5446]
  largura_u=2,00  a=+0,4422  IC95=[0,3493; 0,5334]
```

**O metodo passa no controle**: as tres larguras dao `IC95` que **contem** `0,5000`
(o ponto central fica `0,44`–`0,46`, um vies pequeno e consistente com o custo de usar
mediana de janela sobreposta em vez de um unico ajuste sobre o dominio inteiro — o
`0,4997` que `controle-expoente-bernoulli.py` publicou usa bins fixos, nao janela
deslizante, entao os dois numeros nao sao a mesma medicao e nao deveriam bater
exatamente). O metodo **mede** expoente; o proximo passo e o real.

## 6. Resultado — `k=2`, `k=3`, `k=4`, dominio inteiro

`outbox/tabelas/expoente-amplitude.txt`.

| `k` | previsto `1/(2k)` | `a` (largura=1,0) | `a` (largura=1,5) | `a` (largura=2,0) | `R2` (largura=1,5) |
|---|---|---|---|---|---|
| 2 | 0,2500 | 0,2255 | 0,2290 | 0,2295 | 0,9751 |
| 3 | 0,1667 | 0,0958 | 0,0924 | 0,0963 | 0,8174 |
| 4 | 0,1250 | 0,0249 | 0,0244 | 0,0265 | 0,5083 |

`IC95` (largura=1,5): `k=2` `[0,2001; 0,2491]`; `k=3` `[0,0413; 0,1455]`; `k=4`
`[0,0115; 0,0360]`.

**A ordenacao prevista aparece nos tres `k`**: `a(k=2) > a(k=3) > a(k=4)`, decrescente,
como `1/(2k)` manda. **Em valor absoluto**, `k=2` fica proximo da previsao (dentro do
`IC95` nas tres larguras); `k=3` e `k=4` ficam **substancialmente abaixo** — quase metade
para `k=3`, um quinto para `k=4`. O `R2` tambem cai de `k=2` (`0,95`–`0,98`) para `k=4`
(`0,36`–`0,73`, instavel entre larguras): o ajuste linear log-log fica **pior** conforme
`k` cresce, no dominio inteiro.

## 7. Robustez — largura de janela, posicao no dominio, escala

**Largura de janela (resolucao)**: 3 valores (`1,0`, `1,5`, `2,0` em unidades de `log x`).
Nos tres `k`, o expoente muda pouco entre larguras (`k=2`: `0,2255`–`0,2295`; `k=3`:
`0,0924`–`0,0963`; `k=4`: `0,0244`–`0,0265`) — a estimativa nao e artefato da largura
escolhida.

**Escala**: o dominio cobre `11,5` unidades de `log x` (~5 decadas, `10^3` a `10^8`),
satisfazendo a exigencia de 2+ ordens de magnitude do papel (Secao 4, "constante
numerica").

**Posicao — e aqui que a anomalia aparece.** Dividi o dominio em metade inicial e metade
final de `log x` e repeti a regressao (largura=1,5) em cada metade, para `k=2` e `k=3`:

| `k` | metade inicial `a` (`R2`) | metade final `a` (`R2`) | previsto |
|---|---|---|---|
| 2 | 0,2254 (0,8955) | 0,2614 (0,9253) | 0,2500 |
| 3 | **0,0099 (0,0252)** | 0,1422 (0,7296) | 0,1667 |

`k=2` e razoavelmente estavel entre as duas metades (`0,225` a `0,261`, previsto `0,25`
no meio). **`k=3` nao e**: a metade inicial nao tem sinal nenhum (`a=0,0099`,
`R2=0,0252` — a reta explica 2,5% da variancia, essencialmente ruido), e a metade final
sobe para `0,1422`, muito mais perto do `0,1667` previsto. Isto e uma **anomalia que a
Secao 7 do papel manda nao silenciar**: o ajuste no dominio inteiro (`0,0924`) e uma
media que mistura um regime sem sinal com um regime que se aproxima da previsao, e
reportar so o numero do dominio inteiro esconderia isso.

## 8. Achado pos-hoc — convergencia por dominio (exploratorio, fora do criterio de morte)

Motivado pela Secao 7, rodei `outbox/codigo/convergencia-dominio.py`: ajustei o expoente
em tres recortes aninhados do dominio (completo, metade final, terco final) para os tres
`k`. **Isto e exploratorio e posterior ao pre-registro** — nao substitui nem redefine o
criterio de morte da Secao 1, que ja foi aplicado no dominio inteiro (Secao 6). E uma
caracterizacao adicional, nao um segundo teste da hipotese.

`outbox/tabelas/convergencia-dominio.txt`:

| `k` | recorte | decadas de `u` | `a` | `R2` | `n` janelas | `IC95` | previsto |
|---|---|---|---|---|---|---|---|
| 2 | dominio completo | 11,51 | 0,2290 | 0,9751 | 27 | [0,2001; 0,2491] | 0,2500 |
| 2 | metade final | 5,76 | 0,2614 | 0,9253 | 12 | [-0,0421; 0,3886] | 0,2500 |
| 2 | terco final | 3,84 | 0,2841 | 0,6680 | 8 | [-0,0753; 0,6207] | 0,2500 |
| 3 | dominio completo | 11,51 | 0,0924 | 0,8174 | 27 | [0,0413; 0,1455] | 0,1667 |
| 3 | metade final | 5,76 | 0,1422 | 0,7296 | 12 | [-0,0266; 0,2641] | 0,1667 |
| 3 | terco final | 3,84 | **0,2225** | 0,6816 | 8 | [-0,0665; 0,7210] | 0,1667 |
| 4 | dominio completo | 11,51 | 0,0244 | 0,5083 | 27 | [0,0115; 0,0360] | 0,1250 |
| 4 | metade final | 5,76 | 0,0543 | 0,5861 | 12 | [-0,0100; 0,0568] | 0,1250 |
| 4 | terco final | 3,84 | 0,0740 | 0,3409 | 8 | [-0,2016; 0,2996] | 0,1250 |

**Nos tres `k`, o expoente medido sobe monotonicamente conforme `x` pequeno e excluido do
ajuste**, aproximando-se de `1/(2k)`. `k=3` no terco final (`0,2225`) chega a **superar**
a previsao (`0,1667`), o que combinado com a subida monotonica e mais consistente com
"o sinal verdadeiro esta la e o dominio inteiro o dilui com contaminacao de `x` pequeno"
do que com "a previsao esta errada para `k=3`". **Mas a confianca cai junto**: o `terco
final` tem so `8` janelas e `3` blocos de bootstrap, e o `IC95` fica largo demais para
ser decisivo (`k=3`: `[-0,07; 0,72]`, cobre quase todo o intervalo fisicamente plausivel).
**Isto nao prova convergencia — e consistente com ela, e insuficiente para decidi-la.**
Resolver exigiria `N` maior (mais decadas de `log x` na regiao "limpa"), o que volta a
esbarrar na escolha de `N=10^8` da Secao 2.

## 9. Aplicacao do criterio de morte — duas leituras, a mesma nas duas

O texto: *"falha se o expoente ajustado para k=2 cair fora de [0,20; 0,30] ... com
intervalo de confianca que exclua 0,25, ou se o expoente de k=3 nao for menor que o de
k=2"*.

**Leitura A (literal, conjuntiva)** — a clausula de `k=2` exige as **duas** condicoes
juntas: o ponto **fora** de `[0,20; 0,30]` **e** o `IC95` excluindo `0,25`. Em nenhuma das
seis medicoes de `k=2` (3 larguras no dominio inteiro + 3 recortes de dominio) o ponto
cai fora de `[0,20; 0,30]`: os oito valores vao de `0,2020` a `0,2841`. A clausula nunca
dispara, porque a primeira metade da condicao nunca e verdadeira.

**Leitura B (o `IC95` decide sozinho)** — le a clausula como "falha se o `IC95` excluir
`0,25`", tratando o intervalo numerico como contexto motivacional. Sob esta leitura, das
seis medicoes: `largura=1,0` (dominio inteiro) inclui `0,25`; `largura=1,5` (dominio
inteiro) **exclui**, por uma margem de `0,0009` (`IC95` superior `0,2491`); `largura=2,0`
inclui; os tres recortes de dominio (metade final, terco final) tem `IC95` largos demais
e sempre incluem `0,25`. Ou seja, **1 das 6 medicoes** (por uma margem que o proprio
`SE_boot` de `0,0149` torna estatisticamente insignificante — a diferenca e menor que 1
erro padrao) excluiria `0,25` sob esta leitura; as outras 5 nao.

**As duas leituras dao o mesmo veredito para a clausula de `k=2`: nao dispara.** A
Leitura A nao dispara porque a primeira metade nunca e verdadeira. A Leitura B nao
dispara porque a maioria (5 de 6) das medicoes inclui `0,25`, e a unica excecao esta
dentro de 1 erro padrao de incluir.

**Clausula de `k=3` (ordenacao)**: em **todas** as medicoes emparelhadas (dominio inteiro
nas 3 larguras, metade inicial, metade final, terco final), `a(k=3) < a(k=2)` — a menor
diferenca e `0,209` contra `0,092` (terco final, onde `k=3` mais se aproxima de `k=2` e
ainda assim fica `0,062` abaixo). A clausula nunca dispara.

**Veredito: o criterio de morte nao disparou, sob nenhuma das duas leituras.**

## 10. Classificacao da saida

`estado_execucao: inconclusivo`. Nao `passou`, apesar do criterio pre-registrado
sobreviver limpo (Secao 9), porque a pergunta que a hipotese faz — o erro cresce como
`x^{1/(2k)}` — so fica bem apoiada para `k=2`. Para `k=3` e `k=4` o dominio inteiro
mostra um expoente **substancialmente** abaixo da previsao (quase metade e um quinto,
respectivamente), e so a analise pos-hoc de convergencia (Secao 8), que **nao** decide
nada por ter poucas janelas nos recortes mais estreitos, sugere que a diferenca e regime
pre-assintotico. Chamar isso de `passou` esconderia a Secao 6/7 atras do texto estreito
do criterio; chamar de `falhou` contrariaria a Secao 9, que mediu e nao achou disparo.
`inconclusivo` e o que sobra quando o criterio pre-registrado nao falha mas a evidencia de
apoio tambem nao fecha.

`rigor: R2` — medicao propria, com ground truth (Secao 3), controle de metodo validado
por caminho independente (Secao 5, Bernoulli em vez do shuffle enviesado), e variacao de
parametros em tres eixos (largura, posicao, escala — Secao 7). Nao `R3`: nao ha segunda
implementacao independente desta medicao especifica, e a propria Secao 8 deixa uma
pergunta aberta sem decidir.

## 11. Transferencia

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.** A estrutura e:
"expoente de escala extraido por regressao robusta (mediana) em janelas deslizantes de
`log x`, com controle de metodo por um processo aleatorio de expoente teorico conhecido
(nao por embaralhamento de multiconjunto fixo, que enviesa via ponte), e checagem de
convergencia por recorte progressivo de dominio antes de aceitar o expoente do dominio
inteiro como definitivo."

- **Frentes candidatas**: qualquer termo de erro de contagem com previsao assintotica de
  expoente vinda de polos/zeros conhecidos — por exemplo o proprio `Δ(x)` de Dirichlet
  (`LAB` correlato, se existir), ou o erro de `pi(x) - Li(x)` normalizado por
  `sqrt(x)/log(x)`, onde a mesma armadilha de regime pre-assintotico e de controle
  enviesado por embaralhamento fixo pode se repetir.
- **Custo real de testar**: baixo — o metodo (janela deslizante + bootstrap em blocos +
  controle Bernoulli) e ~150 linhas de Python reaproveitaveis quase inteiras, e o custo
  dominante e o crivo/contagem de cada objeto especifico, ja pago onde esses objetos ja
  tem crivo implementado.
- **Risco de falsa analogia**: o controle Bernoulli funciona porque o objeto tem uma
  densidade limite bem definida (`1/zeta(k)` aqui) que permite construir um analogo
  aleatorio de mesma densidade — objetos sem densidade limite fechada (ou cuja densidade
  dependa de `x`) exigiriam um controle nulo diferente, e aplicar este verbatim seria
  falsa analogia.

## 12. O que fica fora do escopo, e uma proposta

**Fora do escopo desta tarefa**: resolver se o regime pre-assintotico de `k=3`/`k=4`
realmente converge para `1/(2k)` em `N` maior. A Secao 8 e evidencia consistente com
convergencia, nao prova — e decidir isso exigiria rodar em `N` maior (mais decadas
"limpas"), o que esta tarefa evitou deliberadamente por seguranca de memoria
compartilhada (Secao 2).

Registro uma proposta em `outbox/propostas.md` para uma tarefa nova que teste
especificamente a convergencia com `N` maior e/ou com um estimador que separe o termo de
`gamma_1/k` (a frequencia dominante conhecida) do resto, em vez de usar so a mediana
agregada — o que deveria reduzir a contaminacao de regime pre-assintotico sem precisar de
`N` muito maior.

## 13. Artefatos, e como reproduzir

Todos em `research/tarefas/T-149/outbox/`:

| arquivo | sha256 (bruto/CRLF na arvore) | sha256 (LF, reproduzivel por checkout) |
|---|---|---|
| `codigo/expoente-amplitude.py` | `f3a57fa869c0f61c...` | igual (arquivo nasceu sem `CR`) |
| `codigo/convergencia-dominio.py` | `9c6db9609e0b7347...` | igual (arquivo nasceu sem `CR`) |
| `tabelas/expoente-amplitude.txt` | `12fc40bc82326f28...` | `e885557fe2842164...` (declarado desde a primeira entrega, sem esperar errata) |
| `tabelas/convergencia-dominio.txt` | `3d4841b09d009c7c...` | `82e4b09d894bfa35...` (idem) |

Convencao: `.gitattributes` deste repositorio declara `* text=auto eol=lf`; as duas
tabelas `.txt` nasceram em `CRLF` porque `print()` do Python em stdout redirecionado no
Windows converte `\n -> \r\n`; os dois `.py` nasceram em `LF` (escritos diretamente, sem
passar por stdout do Windows). O digest **LF** e o que um checkout limpo reproduz.

**Como regenerar:**

```
python research/tarefas/T-149/outbox/codigo/expoente-amplitude.py
python research/tarefas/T-149/outbox/codigo/convergencia-dominio.py
```

Ambos deterministicos (seed fixa `20260915`); reexecutar deve reproduzir os numeros desta
entrega digito a digito.
