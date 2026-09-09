---
id: RES-T-100
tipo_documento: investigacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_id: T-100
papel: agente-cientifico
ator: agente-1
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# T-100 — o paralelismo por linha do nivel A rende `1,61x` em 12 processos, nao `12x`, e o `2x` do criterio de morte nao e alcancado: o braco 1 DISPARA, o braco 2 nao

**Estado de execucao: `falhou` pelo braco 1 do criterio de morte pre-registrado.**
**Rigor alcancado: R2** (medicao replicada, com controle contemporaneo e portao de ground
truth; nao sobe a R3 porque a maquina nao estava quiesciente — secao 3).

Nao pratico a transicao terminal. As `instrucoes.md` do bundle mandam entregar em
`resultado_entregue` declarando que a medicao disparou, e deixar o `revisor-critico`
transicionar com `--por-criterio-de-morte`. Resultado negativo tambem passa por revisao.

---

## 1. Hipotese, predicao e criterio — pre-registrados no bundle

Nao formulei hipotese nova: ela veio congelada em `tarefa.md` e em `bundle/instrucoes.md`,
e eu a executo como esta. Reescrita na forma do papel secao 2:

- **Hipotese:** se a extracao de `v_p` das `n+1` entradas de uma linha de Pascal ja montada
  for distribuida entre 12 processos, entao a parede do nivel A cai por pelo menos `2x`,
  porque essa extracao (uma divisao de inteiro grande por entrada) e o custo dominante e
  nao e sequencial em `n` — so a **montagem** da linha e.
- **Predicao:** ao rodar `p=11, m=4` com 12 processos, espera-se parede `<= 181,029 s`
  contra a rodada serial de `362,057 s` de `T-068`, com `T` identico a `150 070 250`.
- **Criterio de sucesso:** apoiada se o speedup de parede em 12 processos for `>= 2x`.
- **Criterio de morte (dois bracos, verbatim de `tarefa.md`):**
  - **braco 1** — *"falha se o speedup medido ficar abaixo de 2x com 12 processos (o custo
    sequencial da recorrencia aditiva de Pascal domina e a alavanca do bundle de T-068
    secao 4.1 nao existe na pratica)"*;
  - **braco 2** — *"falha tambem se qualquer rodada paralela devolver T diferente do T
    serial 150 070 250, caso em que o resultado e o T divergente e o numero de processos
    que o produziu"*.
- **Rigor pretendido:** R2.

O criterio estava escrito antes de eu ver qualquer numero: esta em
`research/tarefas/T-100/tarefa.md`, congelado em `bundle/tarefa.md`
(`tarefa_sha256: 0093b59b55860f4aa6ec9c4ebdf050c2db7c688782bb8f5ff31faea9722ae48d`,
`tarefa_contrato_sha256: b948013deef0373997e61186e4e414155969fc4bf6dd374b4cd5d306833a9a88`),
criado em `2026-08-21T22:33:39.785Z` — cinco dias antes desta rodada.

**Aceite (papel secao 1).** Conferi o digest antes de tocar em dado: recomputei `sha256` das
45 fontes da tabela de `prova-contexto.md` contra as copias em `bundle/arquivos/`
— **45 de 45 conferem, 0 divergentes, 0 ausentes** — e `sha256(bundle/contexto.md) =
488695106f1a781de084f39be241a3e848a1f6127186142cb374ad3bfa418d74`, identico ao
`contexto_sha256` declarado no cabecalho de `prova-contexto.md`. Objetivo unico, criterio de
morte presente, `outbox` declarada, 0 exclusoes e 0 referencias nao resolvidas no manifesto.
Aceito.

---

## 2. O que foi implementado, e por que sao dois modos e nao um

`outbox/codigo/paralelo.py`. O nivel A e preservado palavra por palavra: cada `C(n,k)` e
montado por **recorrencia aditiva de Pascal** (`row = [1, *map(add, row, islice(row,1,None)), 1]`,
o inteiro grande e formado de fato) e `v_p` sai da **divisao sucessiva desse inteiro** por `p`
ate o resto ser nao nulo. Nada usa `V(n)-V(k)-V(n-k)`, nem `(n+1)V(n)-2 sum V(k)`, nem carries
de Kummer, nem `min` sobre fatores da base.

A rotina de extracao (`extrai`) e **byte a byte a mesma nos tres modos**, de proposito: assim a
comparacao de tempo mede a distribuicao, e nao duas aritmeticas diferentes.

| modo | quem monta a linha | quem extrai | o que paga |
|---|---|---|---|
| `serial` | o proprio processo | o proprio processo | nada (denominador) |
| `ipc` | so o mestre | `W` trabalhadores | serializar cada inteiro grande para os filhos |
| `redundante` | **cada** trabalhador monta a mesma linha | cada um extrai a fatia `k ≡ w (mod W)` | montagem duplicada `W` vezes; zero IPC por entrada |

Medi os dois porque medir so o `ipc` seria benchmark injusto (papel secao 5: *concorrente
suboptimo* e uma das quatro causas a descartar antes de documentar). O `redundante` e
**o mais forte dos dois extremos medidos** da alavanca sob este nivel A: se ela nao alcanca
`2x` ali, nao alcanca no outro extremo medido sem mudar o nivel. O meio do espectro —
montar uma vez em memoria compartilhada — **nao foi medido**, e a secao 9 e a proposta 3 da
outbox dizem isso; esta secao nao afirma nada sobre ele. Todo o veredito abaixo usa o `redundante` — o modo que
**favorece** a hipotese.

A fatia e **estridada** (`k, k+W, k+2W, ...`), nao contigua em blocos: as entradas do meio da
linha sao as maiores, e um corte em blocos produziria desbalanceamento de carga que nada tem
a ver com a alavanca.

---

## 3. Ground truth primeiro, e o estado da maquina

**Portoes, antes de qualquer medicao** (`python outbox/codigo/paralelo.py portoes`, papel
secao 3). Nao ha tabela de `pi(x)`/`psi(x)` neste objeto; o valor tabelado do nivel A e
`T_p(p^m)`:

| portao | o que confere | resultado |
|---|---|---|
| 1 | recorrencia aditiva contra `math.comb`, **todas** as `20 301` entradas com `n<=200` | `0` divergencias — PASSOU |
| 2 | extracao literal: `C(200,100)` inteiro completo, 3 passos de divisao, `v_13 = 2` | PASSOU |
| 3 | `T_13(13^2) = 6 084` e `T_13(13^3) = 2 214 576` pelos **tres** modos | `1` valor distinto por ponto — PASSOU |

Nenhum resultado deste arquivo valeria se qualquer um falhasse.

**O estado da maquina, e ele nao e neutro.** Medido com
`Get-CimInstance Win32_PerfFormattedData_PerfOS_Processor` e `Win32_OperatingSystem`, as
`2026-08-26T06:44Z`, no meio da bateria:

```
%CPU total: 40
RAM livre MB: 1027 de 24280
```

**A maquina estava a 40% de CPU e com 1,0 GB livre de 24 GB antes de eu iniciar qualquer
rodada.** `Get-Process` lista oito processos `claude` entre os de maior CPU acumulada — o
proprio fluxo autonomo roda tres agentes na mesma maquina. Isto **nao** invalida as razoes
medidas dentro desta sessao (numerador e denominador sofrem a mesma carga), mas invalida
qualquer comparacao com parede registrada em outro dia, e e o que a secao 5 mede.

**Ambiente** (impresso por toda rodada): CPython `3.14.7`, `Windows-11-10.0.26200-SP0`,
`os.cpu_count() = 12`, `multiprocessing` start method `spawn`, `sys.flags.optimize = 0`,
sem `-O`. Execucao deterministica: nao ha semente, nao ha dado sintetico nem aleatorio, e
por isso o piso de 20 seeds do papel secao 4 nao se aplica — o que se replica aqui e o
**tempo**, e ele esta replicado onde o custo permitiu.

---

## 4. O alvo: `p=11, m=4`, 12 processos

`N = 14 641`, `107 186 761` coeficientes, `257 257 011` divisoes realizadas (contador
nomeado, `OP-152`). Toda linha abaixo saiu de `outbox/codigo/paralelo.py` e esta em
`outbox/tabelas/alvo-11-4.csv`, uma linha por repeticao.

| rodada | modo | proc | `T` medido | parede (s) | CPU somada (s) |
|---|---|---:|---:|---:|---:|
| esta sessao, rep 1 | `serial` | 1 | **150 070 250** | 1 730,727 | 1 416,000 |
| esta sessao, rep 1 | `redundante` | 12 | **150 070 250** | 1 089,087 | 2 267,844 |
| esta sessao, rep 2 | `redundante` | 12 | **150 070 250** | 1 059,463 | 2 266,750 |
| **controle**: `fatoracao-literal.py` de `T-068`, congelado, rodado hoje | `serial` | 1 | **150 070 250** | 1 626,203 | 1 363,438 |
| `T-068` publicado (`RES-T-068` l.447) | `serial` | 1 | 150 070 250 | 362,057 | 357,078 |

`diferenca_exata = 0` em todas. `max_v = 3` e `coef_com_v_positivo = 88 212 025` em todas —
identicos aos de `T-068`. `entradas_invalidas = 0`.

Mediana da parede paralela em 12 processos: **`1 074,275 s`** (n=2, `max/min = 1,028x`).

### 4.1 Braco 1 — DISPARA, sob os tres denominadores possiveis

Razoes recomputadas dos tempos acima por `outbox/codigo/derivadas.py`, que nao mede nada:
so le os CSV e divide.

| denominador | parede (s) | speedup contra `1 074,275 s` | `>= 2x`? |
|---|---:|---:|---|
| (a) **mesma implementacao, mesma sessao** | 1 730,727 | `1 730,727 / 1 074,275 =` **`1,6111x`** | **nao** |
| (b) codigo de `T-068`, congelado, rodado hoje | 1 626,203 | `1 626,203 / 1 074,275 =` **`1,5138x`** | **nao** |
| (c) **denominador pre-registrado** (`T-068`, 21/ago) | 362,057 | `362,057 / 1 074,275 =` **`0,3370x`** | **nao** |

Para alcancar `2x`, a parede paralela teria de cair a `865,364 s` sob (a), a `813,101 s` sob
(b) ou a `181,029 s` sob (c). O medido excede esses tetos por `24,1%`, `32,1%` e `493,4%`.

**A margem contra a variabilidade.** O numerador paralelo replicou com `max/min = 1,028x`. O
denominador (a) tem `n=1`, mas e corroborado por (b), que e uma implementacao independente
medida na mesma janela e da o **mesmo lado** do limiar. Para o braco 1 nao disparar sob (a),
a parede serial teria de ser `>= 2 148,550 s` — `24,1%` acima do que duas implementacoes
distintas mediram hoje. Nao e excluido, e por isso o rigor fica em R2, mas a leitura
conservadora e que o `2x` nao foi alcancado.

### 4.2 Braco 2 — NAO dispara

`T = 150 070 250` em **todas** as rodadas paralelas, em todo `W` testado
(`1, 2, 3, 4, 6, 8, 12`), nos dois modos paralelos, e nos dois pontos auxiliares. Nenhum `T`
divergente foi produzido; nao ha, portanto, "o `T` divergente e o numero de processos que o
produziu" a reportar. A corretude da distribuicao esta demonstrada; **e so a promessa de
tempo que cai.**

Esta separacao e o valor central da entrega: a alavanca **funciona** — ela so **nao rende o
que foi afirmado**.

---

## 5. Anomalia, reportada antes de interpretada: o denominador pre-registrado nao reproduz

**O que era esperado.** Que `362,057 s` fosse uma propriedade do codigo de `T-068` no ponto
`p=11, m=4`, reutilizavel como denominador cinco dias depois. O criterio de morte foi escrito
sobre essa premissa.

**O que foi observado.** Copiei `fatoracao-literal.py` do bundle para fora do bundle (sem
tocar no congelado: `sha256` do original e da copia sao ambos
`52fe26f46afe0e3bf2355da808bbd14b5f214ddf170fcd87b7b523cc8ab02b71`, identico ao registrado
no manifesto) e rodei `portao5` sem alterar um byte. Saida:

```
parede = 1626.203 s   cpu = 1363.438 s   6.5912e+04 coef/s
T_medido = 150070250   diferenca_exata = 0   max_v = 3   coef_com_v_positivo = 88212025
PORTAO 5: PASSOU
```

**Todo valor de conteudo e identico ao de `T-068`. So o tempo nao e:**
`1 626,203 / 362,057 = 4,4916x` de parede, `1 363,438 / 357,078 = 3,8183x` de CPU.

**Por que e estranho.** O mesmo arquivo, no mesmo ponto, na mesma maquina, sob o mesmo
interpretador, e `4,49x` mais lento. O numero `362,057 s` nao autentica o codigo: autentica
o **estado da maquina** em `2026-08-21`.

**O teste que distingue bug de fenomeno, e ele foi feito.** Se a lentidao fosse da *minha*
implementacao, o codigo de `T-068` teria rodado rapido hoje. Rodou lento tambem. E, medidos
lado a lado na mesma janela, os dois estao a `6,4%` de distancia:

```
parede  1730,727 / 1626,203 = 1,0643x
cpu     1416,000 / 1363,438 = 1,0386x
```

Logo: a minha implementacao **nao** e o concorrente suboptimo — o custo extra dela e `6,4%`
de parede, e nao os `378%` observados contra o numero publicado. **A carga da maquina
responde por essencialmente toda a diferenca.**

**A consequencia para o veredito, e ela e explicita.** O braco 1 do criterio, lido ao pe da
letra (denominador (c)), compara uma parede medida hoje contra uma parede medida em outro dia
— e isso mede estado de maquina, nao paralelismo. **Eu declaro o disparo pela leitura (a)**,
que e a unica que isola a alavanca, e registro que (b) e (c) dao o mesmo veredito. As tres
concordam; se discordassem, eu teria de bloquear a tarefa em vez de decidir sozinho qual vale.

Isto e a mesma anatomia que `OP-349` ja registra contra a banda `870,1 s`–`954,2 s` de
`T-068`, e generaliza: **nao e a banda que nao discrimina; e o tempo de parede que nao e
comparavel entre sessoes nesta maquina.** Proponho a oportunidade correspondente na secao 8.

**Segunda anomalia, menor, mesma familia.** O modo `ipc` em `p=13, m=3, W=4` mediu `8,222 s`
dentro do comando `portoes` e `2,316 s` no comando `bench` dedicado — `3,55x` para uma
execucao deterministica identica. Registro sem interpretar; e consistente com o `2,20x` que
`OP-402` mede sobre `verificacao-kummer-estendida.py`.

---

**Correcao datada de 2026-09-08 (`OP-623`, sobre os achados 3 a 6 de `RC-T-100`).** O
conserto de 2026-09-01 fechou os dois achados `bloqueante` e parou ali; `OP-623` reverificou
em 2026-09-05 que os outros quatro seguiam verbatim. Foram consertados agora, e o escopo foi
**rotulo e alcance de frase**: nenhum numero, tabela, portao ou veredito mudou, e o braco 2
do criterio de morte de `OP-623` proibia que mudasse.

| achado | onde | o que dizia | o que passa a dizer | reconferido em 2026-09-08 |
|---|---|---|---|---|
| 3 `maior` | secao 2 | `redundante` era chamado do superlativo absoluto da alavanca, contra a secao 9 e a proposta 3 | `o mais forte dos dois extremos medidos`, e a secao passa a dizer explicitamente que o meio nao foi medido | l.386-387 e proposta 3 do bundle: as duas afirmam os extremos, e agora a secao 2 concorda com elas |
| 4 `menor` | secao 10, frente 2 | os tres motores `.cpp` `apareceriam` em `REGISTRY.md` com paralelismo declarado | `nao localizei paralelismo declarado dentro do bundle` | `grep` dos tres nomes no bundle congelado: **1** ocorrencia fora deste arquivo e do proprio parecer, em `RES-T-065` l.609 (era l.577 em 26/ago; +32 linhas dos blocos aditivos de 2026-08-31), nenhuma em `REGISTRY.md`; `grep -i` de `paralel/thread/openmp/nucleo` em `REGISTRY.md` devolve **0** |
| 5 `menor` | cabecalho 6.1 | `3 repeticoes por ponto`, generalizando `n=3` sobre as quatro linhas `ipc` | `3 repeticoes por ponto no modo redundante; n=1 no ipc` | `escala-13-3.csv`: `redundante` tem `n=3` nos 7 valores de `W`; `ipc` tem `n=1` nos 4 |
| 6 `menor` | tabela 6.2 | a coluna rotulava `serial (s)` a celula `1,458` de `13,3` | coluna `denominador (s)`, com nota de rodape dizendo que `13,3` e `redundante W=1` | nos tres CSV as unicas linhas `modo=serial` sao `11,4` (`1 730,727`) e as duas de `17,3` (`53,683` e `65,524`); `13,3` nao tem nenhuma. `1,458` e a mediana exata de `[1,482; 1,424; 1,458]` |

Fonte de cada reconferencia: `bundle:8cb2c13e-d272-416a-9068-e210507f8e10`, que congelou
`RC-T-100.md`, `OP-623.md`, os tres CSV e `propostas.md` desta outbox antes de qualquer
edicao — o `resultado.md` de `26 174 B` (`sha256` LF `3684aca3...`) tambem esta congelado
la, e e contra ele que o braco *"nenhum digito muda"* foi medido.

## 6. Por que a alavanca nao rende: a montagem nao e paralelizavel, e ela nao e pequena

### 6.1 A curva de escala em `p=13, m=3` (3 repeticoes por ponto no modo `redundante`; `n=1` no `ipc`)

Denominador: `redundante W=1`, mediana `1,458 s`. Fonte: `outbox/tabelas/escala-13-3.csv`.

| modo | `W` | min (s) | mediana (s) | max (s) | speedup |
|---|---:|---:|---:|---:|---:|
| `redundante` | 1 | 1,424 | 1,458 | 1,482 | `1,0000x` |
| `redundante` | 2 | 0,890 | 0,938 | 1,148 | `1,5544x` |
| `redundante` | 3 | 0,656 | 0,672 | 0,676 | `2,1696x` |
| `redundante` | 4 | 0,580 | 0,594 | 0,653 | **`2,4545x`** |
| `redundante` | 6 | 0,579 | 0,624 | 0,688 | `2,3365x` |
| `redundante` | 8 | 0,626 | 0,631 | 0,638 | `2,3106x` |
| `redundante` | 12 | 0,736 | 0,747 | 0,810 | `1,9518x` |
| `ipc` | 2 | 2,581 | 2,581 | 2,581 | `0,5649x` |
| `ipc` | 4 | 2,316 | 2,316 | 2,316 | `0,6295x` |
| `ipc` | 8 | 2,179 | 2,179 | 2,179 | `0,6691x` |
| `ipc` | 12 | 2,134 | 2,134 | 2,134 | `0,6832x` |

Duas leituras:

1. **O `ipc` nunca ganha do serial.** Em nenhum `W`. Serializar o inteiro grande para o filho
   custa mais que dividi-lo. A leitura literal de `4.1` — *um montador, `W` extratores* — e a
   pior realizacao possivel da alavanca.
2. **O `redundante` satura em `W=4` (`2,45x`) e PIORA de `W=6` em diante.** Em `W=12` ja
   perdeu para `W=3`. A curva nao e a de Amdahl com fracao serial fixa: e a de Amdahl **mais**
   um termo que cresce com `W`, porque cada processo monta a linha inteira e o conjunto de
   trabalho total e multiplicado por `W`.

### 6.2 O speedup em 12 processos cai com o tamanho da linha

| `p,m` | `N` | coeficientes | denominador (s) | `W=12` (s) | speedup |
|---|---:|---:|---:|---:|---:|
| `13,3` | 2 197 | 2 414 503 | 1,458 † | 0,747 | `1,9518x` |
| `17,3` | 4 913 | 12 071 241 | 59,603 | 20,901 | **`2,8516x`** |
| `11,4` | **14 641** | 107 186 761 | 1 730,727 | 1 074,275 | **`1,6111x`** |

† O denominador de `13,3` **nao e `serial`**: nao existe linha de modo `serial` para `13,3`
em CSV nenhum da entrega (conferido nos tres: `alvo-11-4.csv`, `escala-13-3.csv` e
`escala-17-3.csv` — as unicas linhas `serial` sao `11,4` e as duas de `17,3`). A celula e a
mediana de `redundante W=1`, como a secao 6.1 ja declarava. As linhas `17,3` e `11,4` sao
`serial` de verdade.

Em `13,3` o `1,95x` e piso artificial: a rodada inteira dura `1,4 s` e o start-up do pool
(`spawn`, ~`0,3 s`) come `20%` dela. O ponto limpo do meio e `17,3`, com `2,85x` e
repeticoes (`n=2` de cada lado; serial `min 53,683 / max 65,524`, paralelo
`min 20,659 / max 21,144`).

**E aqui esta o achado que importa para o acervo: a alavanca vai na direcao errada.** Ela
rende `2,85x` em `N=4 913` e **`1,61x` em `N=14 641`** — cai `43%` quando a linha triplica.
A causa e estrutural e mensuravel: em `p=11, m=4` a maior entrada `C(14640,7320)` tem
~`14 640` bits (~`1 830 B`), o conjunto de trabalho de **um** processo e ~2 linhas (~`36 MB`),
e com 12 processos isso e ~`430 MB` de linhas vivas simultaneas — numa maquina com `1,0 GB`
livre. O trabalho por entrada cresce com `N`, mas o custo de manter `W` copias da linha
cresce junto, e o segundo vence.

**A extrapolacao que isso proibe.** `RES-T-067` 10.3 usa o `12x` para trazer `p=17, m=4`
(`N = 83 521`, `3 487 920 481` coeficientes) *"para a casa da hora"*. Os alvos nao alcancados
tem `N` **maior** que o `N = 14 641` onde eu medi `1,61x`, e a serie medida e decrescente
nessa direcao. Nao meco `p=17, m=4` e nao afirmo o valor la; afirmo que **a serie medida nao
autoriza usar `12x`, nem `2x`, como fator de reducao para `N > 14 641`** — e que o piso de
`1,40 h` de `RES-T-067` 10.3, dividido por `12`, e uma conta sem lastro medido.

**Correcao datada de 2026-09-01 (`OP-444`, sobre os achados 1 e 2 bloqueantes de
`RC-T-100`) — a causa acima e a direcao de `f` estao erradas; a proibicao de extrapolar
sobrevive, por outro motivo.** Nao apago o texto acima (`AGENTS.md` §2.4): ele fica como
registro do que a entrega concluiu primeiro. O que segue e releitura dos mesmos CSV, sem
experimento novo, usando a coluna `segundos_cpu_somada` que os proprios arquivos ja trazem.

*A tabela que faltava, calculada dos CSV publicados:*

| `p,m` | `N` | modo | parede (s) | `cpu_somada` (s) | nucleos efetivos |
|---|---:|---|---:|---:|---:|
| `11,4` | 14 641 | serial | 1 730,727 | 1 416,000 | `0,818` |
| `11,4` | 14 641 | redundante `W=12` | 1 074,275 | 2 267,297 | `2,111` |
| `17,3` | 4 913 | serial | 59,604 | 48,125 | `0,807` |
| `17,3` | 4 913 | redundante `W=12` | 20,902 | 66,594 | `3,186` |
| `13,3` | 2 197 | redundante `W=1` | 1,458 | 1,297 | `0,890` |
| `13,3` | 2 197 | redundante `W=12` | 0,747 | 4,703 | `6,296` |

**(a) Ate o braco serial ficou fora da CPU** — `0,818` nucleo em `11,4` — e nao ha realizacao
paralela nesse braco. Isso e contencao externa medida no proprio denominador, nao efeito do
algoritmo.

**(b) `f`, calculado por `M = (cpu_somada(12) - cpu_somada(1))/11` e `E = cpu_somada(1) - M`,
NAO cresce com `N`: cai.** `f` = `23,87%` (`N=2 197`), `3,49%` (`N=4 913`), `5,47%`
(`N=14 641`, recalculo aqui: `M = (2267,297-1416,000)/11 = 77,391 s`,
`E = 1416,000-77,391 = 1338,609 s`, `f = 77,391/1416,000 = 5,47%`). O maior `f` esta no
**menor** `N` — o oposto do que a secao acima afirma. A leitura original tirou `f` do
speedup de **parede**, que confunde `f` com disponibilidade de nucleo; lida da CPU, o sinal
inverte, porque a extracao custa `divmod` sobre inteiros de `O(N)` bits e cresce com `N`
mais rapido que as somas da montagem (`E/M` cresce, `f = M/(M+E)` cai).

**(c) O teto de Amdahl da propria realizacao em `W=12`, no alvo, e
`1/(f+(1-f)/12) = 1/(0,0547+0,9453/12) = 7,49x`.** Nao `2x`, e muito menos o `1,61x` medido. **A realizacao alcancou `17,6%` do proprio teto de
Amdahl numa maquina que entregou `2,11` dos `12` nucleos pedidos.** Os `5,9x` que faltam nao
estao em `f` — estao nos `9,9` nucleos que a maquina nao entregou. `M` acima esta
superestimado (`islice(row, w, None, W)` faz cada trabalhador percorrer as `n+1` entradas da
linha para descartar `11/12` delas, custo de realizacao e nao de montagem), o que torna o
teto um **piso**: o teto real e maior ainda.

**O que de fato cai com `N` e a fracao do proprio teto alcancada** (`52,5% -> 26,6% ->
17,6%`), assinatura de pressao de memoria (`W` copias da linha, ~`430 MB` em `11,4`, contra
`1 027 MB` livres na sessao) — propriedade do modo `redundante` sob esta maquina, nao do
nivel A nem da alavanca em si.

**A proibicao de extrapolar sobrevive, mas nao pela causa escrita acima.** Nao e que `f`
cresca com o item — cai. E que a serie medida nao isola a alavanca da disponibilidade de
nucleo: `1,61x` e um numero de maquina em `2,11` nucleos efetivos, nao de algoritmo em
`12`. Ate se medir em maquina quiescente (fora do escopo deste conserto, ver `OP-440`), a
pergunta viavel deixou de ser *"da para passar de `2x`?"* — o teto ja e `>= 7,49x` — e
passou a ser *"quanto do teto se alcanca numa maquina quiesciente?"*.

---

## 7. As duas leituras de "horas de CPU" divergem, e agora com numero

`OP-337` afirma que o paralelismo *empurra a metrica de CPU para cima enquanto divide a
parede*, e que as duas leituras dao vereditos opostos. Ate hoje era previsao com um `+30%`
suposto. Medido, em `p=11, m=4`:

| leitura | serial | `redundante W=12` | efeito |
|---|---:|---:|---|
| (a) parede | `1 730,727 s` | `1 074,275 s` | **dividida por `1,6111x`** |
| (b) CPU somada | `1 416,000 s` | `2 267,297 s` | **multiplicada por `1,6012x`** |

E em `p=13, m=3` o efeito e mais bruto: CPU somada vai de `1,297 s` (`W=1`) a `4,703 s`
(`W=12`) — `3,63x` — enquanto a parede so cai `1,95x`.

O `+30%` de sobrecarga que `OP-337` supoe e otimista por um fator de 2 no modo `redundante`,
porque ali a sobrecarga nao e sincronizacao: e a montagem inteira da linha, feita `W` vezes.
A tabela de vereditos opostos de `OP-337` continua valida e a faixa de divergencia e **mais
larga** do que ela estima. Nao promovo isso a veredito sobre `OP-337` — nao e minha tarefa
—, registro a medicao.

---

## 8. Propostas

Escritas em `outbox/propostas.md`. Nao as julgo nem as crio: quem cria e o revisor, ao
confirmar. Sao duas oportunidades e uma tarefa; a tarefa leva criterio de morte.

---

## 9. Limitacoes e o que ficou fora do escopo

- **A maquina nao estava quiesciente** (`40%` de CPU, `1,0 GB` livres de `24 GB`). As razoes
  intra-sessao sao validas; os valores absolutos de parede nao sao comparaveis com os de
  outras sessoes. E por isso que o rigor fica em **R2** e nao sobe.
- **`n=1` no denominador serial de `p=11, m=4`.** Cada repeticao custa ~29 min de parede.
  Corroborei com uma implementacao independente (o codigo congelado de `T-068`) na mesma
  janela, em vez de repetir a minha; e corroboracao, nao replicacao.
- **Nao medi `p=13, m=4` nem `p=17, m=4`.** Fora do objetivo unico, que nomeia `p=11, m=4`.
  A secao 6.2 diz o que a serie medida **nao** autoriza extrapolar, e nao afirma valor la.
- **Nao testei paralelismo por thread** (build sem GIL, PEP 703). O interpretador desta
  maquina e o padrao, com GIL, e `divmod` de inteiro grande o segura. E a proposta 3.
- **Nao testei memoria compartilhada** para eliminar a duplicacao da montagem — os dois modos
  medidos sao os extremos do espectro (IPC total, duplicacao total), e o meio nao foi medido.
- **Nao promovo claim, e nao integro esta entrega.** O veredito de merito e do
  `revisor-critico`; a transicao terminal por criterio de morte tambem.
- Nao escrevi em `legacy/` nem fora de `outbox/`. O bundle nao foi alterado: os `sha256` das
  45 fontes seguem conferindo.

---

## 10. A estrutura abstrata se aplica a outra frente?

**Sim.**

**A estrutura abstrata.** *Uma alavanca de paralelismo e cotada pelo numero de unidades de
execucao (`12` processos → `12x`) quando a parte sequencial do algoritmo nao pode ser
compartilhada, e portanto tem de ser ou transmitida (custo de IPC por item) ou refeita por
trabalhador (custo de duplicacao × `W`). O ganho real e limitado por `1/f`, com `f` a fracao
irredutivel, e — a diferenca que este resultado acrescenta — `f` **cresce com o tamanho do
item**, de modo que a curva de speedup contra o tamanho do problema tem maximo interior e
**decresce** exatamente na faixa onde a alavanca foi invocada como solucao.*

**Correcao datada de 2026-09-01 (`OP-444`):** a frase acima erra a direcao de `f`, pela mesma
causa corrigida na secao 6.2 — `f` foi lido do speedup de parede, que confunde `f` com
disponibilidade de nucleo. Lido de `cpu_somada`, `f` **cai** com `N` (`23,87% -> 3,49% ->
5,47%`), nao cresce. O que de fato cai com `N`, e sustenta o maximo interior observado na
curva de parede, e a **fracao do teto de Amdahl alcancada** (`52,5% -> 26,6% -> 17,6%`),
assinatura de pressao de memoria (`W` copias da linha vivas contra a RAM livre da sessao) e
nao da recorrencia em si. A estrutura abstrata precisa ser lida assim: *"o ganho real e
limitado por `1/f` com `f` decrescente, e a fracao desse teto que a maquina entrega cai com o
tamanho do item porque o conjunto de trabalho (`W` copias) cresce junto"* — nao *"`f`
cresce"*. As tres frentes candidatas abaixo herdam essa correcao onde citam `f` crescente.

**Frentes candidatas neste acervo, e o que cada uma tem em comum com esta:**

1. **Qualquer alvo do nivel A com `N > 14 641`** (`p=13,m=4`; `p=17,m=4`; `p=19,m=4`;
   `p=13,m=5`, todos listados em `RES-T-067` 10.3). Mesma recorrencia, mesmo `f`, itens
   maiores. **Custo real de testar:** o piso e o proprio tempo serial do alvo — `>= 1,4 h`
   para `p=13,m=4`, `>= 12 h` para `p=17,m=4` (`RES-T-067` 10.3). **Risco de falsa
   analogia: baixo** — e o mesmo codigo, mesmo nivel, so muda `N`. O que pode quebrar a
   analogia e a maquina: com mais RAM livre o termo de duplicacao encolhe e o maximo interior
   desloca para `N` maior.
2. **Os motores de curva eliptica do legado** (`m2_ec_psiE.cpp`, `m2_ec_detrended.cpp`,
   `zeros_LE_v2.cpp`), para os quais **nao localizei paralelismo declarado dentro do
   bundle**. **Custo real
   de testar:** alto — sao C++, fora do bundle, e exigiriam montagem propria. **Risco de
   falsa analogia: alto** — ali o item por trabalhador e um primo `p`, de tamanho ~constante,
   e o `f` que cresce com o item pode simplesmente nao existir. A estrutura so transfere se a
   parte sequencial for proporcional ao item, e isso precisa ser medido antes, nao assumido.
3. **Toda tarefa cujo orcamento de tempo foi escrito dividindo um piso serial por um fator de
   paralelismo nao medido.** Aqui a transferencia nao e do mecanismo, e do **defeito de
   metodo**: `RES-T-067` 10.3 e `OP-337` fazem exatamente essa conta. **Custo real de
   testar: baixo** — e varredura documental, nao experimento. **Risco de falsa analogia:
   baixo**, porque o que transfere e a exigencia de lastro, nao o valor `1,61x`.

**Transferencia gera hipotese, nao prova.** Nada acima esta medido fora de `p=11, m=4`,
`p=13, m=3` e `p=17, m=3`, e o `1,61x` e desses pontos e desta maquina.

---

## 11. Como reproduzir

Da pasta `research/tarefas/T-100`:

```
python outbox/codigo/paralelo.py portoes
python outbox/codigo/paralelo.py bench --p 11 --m 4 --modo serial     --workers 1  --repeticoes 1 --csv outbox/tabelas/alvo-11-4.csv
python outbox/codigo/paralelo.py bench --p 11 --m 4 --modo redundante --workers 12 --repeticoes 2 --csv outbox/tabelas/alvo-11-4.csv
python outbox/codigo/paralelo.py bench --p 17 --m 3 --modo serial     --workers 1  --repeticoes 2 --csv outbox/tabelas/escala-17-3.csv
python outbox/codigo/paralelo.py bench --p 17 --m 3 --modo redundante --workers 12 --repeticoes 2 --csv outbox/tabelas/escala-17-3.csv
python outbox/codigo/derivadas.py
```

O controle da secao 5 e `fatoracao-literal.py portao5` executado **de uma copia fora do
bundle** — o script grava `fatoracao-literal.csv` e `progresso.csv` ao lado de si mesmo, e
roda-lo de dentro de `bundle/arquivos/` teria escrito no congelado e quebrado o digest.
Conferi que a copia e byte a byte identica por `sha256` antes de executar.

Artefatos: `outbox/codigo/paralelo.py`, `outbox/codigo/derivadas.py`,
`outbox/tabelas/alvo-11-4.csv`, `outbox/tabelas/escala-13-3.csv`,
`outbox/tabelas/escala-17-3.csv`, `outbox/tabelas/derivadas.txt`, `outbox/propostas.md`.
