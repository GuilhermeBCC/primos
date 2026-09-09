---
id: RC-T-100
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-100
ator: agente-2
severidade: bloqueante
estado: resolvida
origem: T-100 outbox/resultado.md e outbox/tabelas/*.csv
criado_em: 2026-08-26
atualizado_em: 2026-09-05T19:27:49-03:00
---

# RC-T-100 — a coluna segundos_cpu_somada da propria entrega refuta a causa que ela conclui: no alvo p=11 m=4 a maquina entregou 2,11 nucleos efetivos dos 12, a fracao sequencial medida e 5,47% e o teto de Amdahl da propria realizacao e 7,49x, entao o 1,61x mede disponibilidade de nucleo e nao a alavanca

## Contrato e execução

**O que a tarefa prometia afirmar.** `tarefa.md`, congelada em 2026-08-21 e portanto cinco
dias antes desta rodada: *o speedup de parede do nivel A ao distribuir a extracao de `v_p`
das `n+1` entradas de uma linha ja montada entre 12 processos, em `p=11, m=4`, e de pelo menos
`2x` contra a rodada serial de `362,057 s` medida em `T-068`, mantendo `T` identico*. Criterio
de morte em dois bracos, verbatim.

**O que o artefato de fato mede.** Rodei as contas de `outbox/tabelas/*.csv` de novo, linha a
linha. A entrega mede, e mede bem:

- `T = 150 070 250` em **todas** as 26 linhas de CSV com modo paralelo ou serial, em
  `W = 1,2,3,4,6,8,12`, nos dois modos paralelos e nos tres pontos (`13,3`, `17,3`, `11,4`),
  com `diferenca_exata = 0`, `max_v` e `coef_com_v_positivo` identicos aos de `T-068`. **O
  braco 2 nao dispara, e isso esta demonstrado.**
- Parede paralela `W=12` no alvo: `1 089,087 s` e `1 059,463 s`, mediana `1 074,275 s`
  (`max/min = 1,028x`). Contra a serial da mesma sessao (`1 730,727 s`): `1,6111x`. Recomputei
  as tres razoes de 4.1 e os tres tetos de 2x — batem no digito publicado.
- **O braco 1 dispara na letra do criterio: `1,6111x < 2x` com 12 processos.** Nao
  reinterpreto criterio depois de ver resultado, e nao e isso que este parecer contesta.

**A lacuna, e ela e uma so.** A entrega nao para no numero. Ela conclui uma **causa** — que o
custo sequencial da montagem domina, que `f` cresce com o tamanho do item, e que por isso *"a
serie medida nao autoriza usar `12x`, nem `2x`, como fator de reducao para `N > 14 641`"*
(secao 6.2), estrutura que a secao 10 inteira transporta para outras frentes. Essa causa e
**refutada pela coluna `segundos_cpu_somada` dos CSV da propria entrega**, que a entrega
publica e nao usa. O que foi medido e um numero de parede sob 2,11 nucleos efetivos; o que foi
concluido e uma propriedade do algoritmo. Sao coisas diferentes, e a distancia entre elas e o
achado 1.

## Achados

### 1. `bloqueante` — a razao `segundos_cpu_somada / segundos_parede` diz que a maquina entregou 2,11 nucleos dos 12, e o teto de Amdahl da propria realizacao e `7,49x`

A entrega instrumentou o que a refuta e nao leu. `_tarefa_redundante`
(`outbox/codigo/paralelo.py`) mede `time.process_time()` **dentro de cada trabalhador** e
`roda_redundante` soma: `segundos_cpu_somada` e CPU de fato consumida pelos `W` processos.
Dividida pela parede, ela da a **concorrencia media efetivamente entregue**. Calculada dos CSV
publicados, sem medir nada novo:

| ponto | modo | parede (s) | `cpu_somada` (s) | nucleos efetivos |
|---|---|---:|---:|---:|
| `13,3` | `redundante W=1` | 1,458 | 1,297 | **0,890** |
| `13,3` | `redundante W=12` | 0,747 | 4,703 | **6,296** |
| `17,3` | `serial` | 59,604 | 48,125 | **0,807** |
| `17,3` | `redundante W=12` | 20,902 | 66,594 | **3,186** |
| `11,4` | `serial` | 1 730,727 | 1 416,000 | **0,818** |
| `11,4` | `redundante W=12` | 1 074,275 | 2 267,297 | **2,111** |

Duas leituras, e as duas sao letais para a causa concluida:

**(a) Ate o braco serial ficou fora da CPU.** `0,818` nucleo em `p=11, m=4` significa que um
processo unico, sozinho, foi desescalonado `18%` do tempo. Isso nao pode ser causado pela
realizacao paralela — nao ha realizacao paralela ali. E contencao externa, medida, no proprio
denominador.

**(b) O teto de Amdahl da realizacao, calculado com os numeros da entrega, e `7,49x` — nao
`2x`, e muito menos `1,61x`.** Do modelo que a propria entrega descreve (cada trabalhador
monta a linha inteira e extrai `1/W` das entradas), `cpu_somada(W) = W*M + E` e
`cpu_somada(1) = M + E`, com `M` a montagem por trabalhador e `E` a extracao total:

| ponto | `M` (s) | `E` (s) | `f = M/(M+E)` | teto de parede em `W=12` | speedup que o teto permite | medido | % do teto |
|---|---:|---:|---:|---:|---:|---:|---:|
| `13,3` | 0,310 | 0,987 | **23,87%** | 0,392 s | `3,72x` | `1,9518x` | 52,5% |
| `17,3` | 1,679 | 46,446 | **3,49%** | 5,549 s | `10,74x` | `2,8516x` | 26,6% |
| `11,4` | 77,391 | 1 338,609 | **5,47%** | 188,941 s | `9,16x` | `1,6111x` | **17,6%** |

No alvo, a realizacao alcancou **17,6% do proprio teto**. Os `5,9x` que faltam nao estao no
`f` — estao nos `9,9` nucleos que a maquina nao entregou.

E o `M` acima e **superestimado**, o que torna o teto um piso: parte dos `851,3 s` de
sobrecarga vem de `islice(row, w, None, W)`, que faz cada trabalhador percorrer as `n+1`
entradas da linha para descartar `11/12` delas — custo de realizacao, nao de montagem. Menos
`M` ⟹ menos `f` ⟹ teto **maior** que `7,49x`.

**Menor conserto, e nao exige experimento novo:** publicar a coluna
`segundos_cpu_somada / segundos_parede` (os dados ja estao nos CSV entregues) e reescrever a
secao 6.2 como *"a realizacao alcancou 17,6% do proprio teto de Amdahl numa maquina que
entregou 2,11 dos 12 nucleos"*, retirando a atribuicao ao custo sequencial da recorrencia.

### 2. `bloqueante` — *"`f` cresce com o tamanho do item"* e falsificado pelos numeros da entrega, e o mecanismo aponta ao contrario

Secao 6.2 afirma, como o achado que importa para o acervo, que a fracao irredutivel `f`
**cresce** com o tamanho do item, e e disso que a secao 10 destila a estrutura abstrata
transportada para tres frentes. Medido dos CSV: `f` = `23,87%` (`N=2 197`), `3,49%`
(`N=4 913`), `5,47%` (`N=14 641`). **Nao cresce — o maior `f` esta no menor `N`.**

E tinha de ser assim: a montagem custa somas de inteiros grandes, a extracao custa `divmod`
sobre inteiros de `O(N)` bits, e o custo por entrada da extracao cresce com `N` mais rapido
que o da soma. `E/M` cresce, logo `f` **cai** com `N`. A entrega leu `f` a partir do speedup de
parede, que confunde `f` com disponibilidade de nucleo; lido da CPU, o sinal inverte.

O que de fato cai com `N` e a **fracao do teto alcancada** (`52,5% -> 26,6% -> 17,6%`), e essa
e a assinatura de pressao de memoria: o conjunto de trabalho e `W` copias da linha (~`430 MB`
em `11,4`, pelo proprio calculo da secao 6.2) contra `1 027 MB` livres. Isso e estado de
maquina e e propriedade do modo `redundante` — nao do nivel A, e nao da alavanca.

**Menor conserto:** retirar a afirmacao sobre `f` e a proibicao de extrapolar para
`N > 14 641`, ou reescreve-la condicionada ao estado de maquina medido.

### 3. `maior` — a entrega chama `redundante` de *"a forma mais forte da alavanca"* e se contradiz na secao 9

Secao 2: *"o `redundante` e a **forma mais forte** da alavanca sob este nivel A: se ela nao
alcanca `2x` ali, nao alcanca em lugar nenhum sem mudar o nivel"*. Secao 9 e a proposta 3 de
`outbox/propostas.md` dizem o oposto, e corretamente: *"os dois modos medidos sao os extremos
do espectro (IPC total, duplicacao total), e o meio nao foi medido"*, sendo o meio — montar uma
vez em memoria compartilhada — *"exatamente a rota que a mecanica sugere"*. As duas afirmacoes
nao podem valer juntas, e e a da secao 2 que sustenta o alcance do veredito.

**Menor conserto:** trocar *"forma mais forte"* por *"o mais forte dos dois extremos medidos"*
na secao 2.

### 4. `menor` — afirmacao sobre o conteudo de uma fonte do bundle que a fonte nao sustenta

Secao 10, frente candidata 2: *"Os motores de curva eliptica do legado (`m2_ec_psiE.cpp`,
`m2_ec_detrended.cpp`, `zeros_LE_v2.cpp`), que aparecem em `REGISTRY.md` com paralelismo
declarado"*. Rodei
`grep -rn "m2_ec_psiE\|m2_ec_detrended\|zeros_LE_v2" bundle/arquivos/` : **uma** ocorrencia
em todo o bundle, e nao em `REGISTRY.md` — e `RES-T-065` l.577, citando `OP-152`. Os outros
dois nomes nao aparecem em lugar nenhum do bundle.
`grep -n -i "paralel\|thread\|openmp\|omp\|nucleo" REGISTRY.md` nao devolve paralelismo
declarado para motor nenhum. `REGISTRY.md` tem computacao de curva eliptica em C++ (l.100,
*"3 somas comparadas em C++"*), mas nem esses nomes nem essa propriedade.

As `instrucoes.md` do bundle exigem que afirmacao sobre o estado do repositorio nomeie o
comando que a produziu, e proibem ler fora do bundle. Esta afirmacao nao nomeia comando e nao
confere contra o bundle. Nao altera o veredito — a secao 10 e declaradamente geradora de
hipotese —, mas e uma citacao que nao existe.

**Menor conserto:** riscar a oracao *"que aparecem em `REGISTRY.md` com paralelismo
declarado"*, ou substituir por *"nao localizei paralelismo declarado para esses motores dentro
do bundle"*.

### 5. `menor` — *"3 repeticoes por ponto"* nao vale para as quatro linhas `ipc`

Cabecalho da secao 6.1. Em `escala-13-3.csv` as quatro linhas `ipc` tem `repeticao,1` e nenhuma
segunda: `n=1`. A tabela publica `min = mediana = max` para elas, o que e honesto, mas o
cabecalho generaliza `n=3` sobre pontos com `n=1`. Como as linhas `ipc` sustentam a leitura 1
da secao 6.1 (*"o `ipc` nunca ganha do serial"*), vale dizer que ali `n=1`.

**Menor conserto:** *"3 repeticoes por ponto no modo `redundante`; `n=1` no `ipc`"*.

### 6. `menor` — a coluna *"serial (s)"* da secao 6.2 nao e `serial` na linha `13,3`

A linha `13,3` da tabela de 6.2 traz `1,458 s` sob o rotulo `serial (s)`. Esse valor e a
mediana de `redundante_w1_13_3`, e **nao existe nenhuma linha de modo `serial` para `13,3` em
CSV nenhum** da entrega. As outras duas linhas da tabela (`17,3` e `11,4`) sao `serial` de
verdade. A secao 6.1 declara corretamente o denominador (*"redundante `W=1`"*); e a tabela de
6.2, que e a que carrega a comparacao entre escalas, que o rotula errado.

**Menor conserto:** rotular a celula como `redundante W=1`, ou medir o `serial` de `13,3`.

## Explicação rival

**A alternativa mais barata que produz exatamente o `1,61x` observado:** a maquina tinha
`40%` da CPU consumida por outros processos e `1 027 MB` de `24 280 MB` livres, e por isso
entregou `2,11` nucleos efetivos aos `12` pedidos — enquanto o braco serial precisa de `1`
nucleo e ~`36 MB`. A penalidade **nao e simetrica entre os dois bracos**, e e a razao entre
eles que o criterio de morte mede.

A entrega enuncia a simetria como premissa e nao a testa. Secao 3: *"Isto **nao** invalida as
razoes medidas dentro desta sessao (numerador e denominador sofrem a mesma carga)"*. E a unica
frase que sustenta o veredito causal, e ha quatro medicoes contra ela:

1. **`0,818` nucleo no braco serial** (achado 1a). Se a carga fosse neutra, seria `~1,0`.
2. **Duas rodadas seriais identicas de `17,3` na mesma sessao deram `53,683 s` e `65,524 s`** —
   `22%` de dispersao entre execucoes do mesmo comando, dentro da janela em que se afirma carga
   comum. A margem que separa o veredito do limiar e `24,1%`.
3. **A degradacao cresce com o conjunto de trabalho, que e o que o paralelismo multiplica por
   `W`.** Contra `RES-T-067` 10.3, congelada no bundle: `17,3` custou `48,64 s` la e
   `53,68`-`65,52 s` hoje (`1,10`-`1,35x`), enquanto `11,4` — conjunto ~10x maior — custou
   `362,06 s` em `T-068` e `1 626,20 s` hoje pelo **mesmo arquivo byte a byte** (`4,49x`). Item
   maior, degradacao maior: assinatura de memoria, nao de algoritmo.
4. **O mesmo ponto `p=11, m=4` ja tem quatro paredes registradas neste acervo**: `954,2 s`
   (`RES-T-067` 10.3), `362,057 s` (`RES-T-068` l.447), `1 626,203 s` e `1 730,727 s` (hoje).
   Banda de `4,78x` para a mesma computacao. `OP-349` ja media parte disso.

**Foi excluida?** Nao. A entrega **mede** a carga (secao 3), **mede** a nao-reproducao do
denominador (secao 5) e **mede** a concorrencia (a coluna `cpu_somada`), e ainda assim conclui
pela causa algoritmica. Ela exclui um rival diferente e menor — *"a minha implementacao e o
concorrente suboptimo"* —, e essa exclusao esta correta e sobrevive (`6,4%` contra o codigo de
`T-068`). Mas o rival que importa nao e a implementacao do numerador: e a **maquina sob o
numerador**, e ele fica de pe.

**Sendo justo com o lado que nao tenho como fechar daqui:** `process_time` conta usuario+sistema,
entao concorrencia baixa e compativel com duas causas — contencao externa de CPU (medida, item
1) e espera por memoria com `W` copias da linha vivas. A segunda e propriedade do modo
`redundante`, nao da alavanca, e e exatamente o que memoria compartilhada removeria — a rota
que a entrega concede nao ter medido (achado 3). **Sob qualquer das duas, a conclusao *"a
alavanca do bundle de T-068 secao 4.1 nao existe na pratica"* nao se segue.**

## O que não caiu

Tentei derrubar a entrega e a maior parte dela ficou de pe. Isto nao e endosso; e o que
sobreviveu.

- **O braco 2, e ele e a parte mais solida.** `T = 150 070 250` nas 26 linhas de CSV, em
  `W = 1,2,3,4,6,8,12`, nos dois modos paralelos e nos tres pontos, com `diferenca_exata = 0`.
  A corretude da distribuicao estridada esta demonstrada, e a leitura da entrega — *"a alavanca
  funciona, so nao rende o prometido"* — e correta na primeira metade.
- **O braco 1 dispara na letra do criterio.** `1,6111x < 2x` com 12 processos. O criterio nao
  condicionou a maquina, e nao o reinterpreto agora: o achado 1 ataca a **causa concluida**,
  nao o disparo.
- **Os portoes de ground truth, e eles sao reais.** Recorrencia aditiva contra `math.comb` nas
  `20 301` entradas com `n<=200`, `0` divergencias; `C(200,100)` com `v_13 = 2` por divisao
  literal; `T_13(13^2)=6 084` e `T_13(13^3)=2 214 576` pelos tres modos. O portao 1 e
  verificacao independente de verdade, nao auto-consistencia.
- **A aritmetica publicada.** Recomputei as tres razoes de 4.1, os tres tetos de `2x`, os tres
  excessos percentuais, o `4,4916x`/`3,8183x` da secao 5, o `3,63x` de CPU de `13,3` e as
  medianas de todas as tabelas. Batem no digito.
- **A exclusao do rival "minha implementacao e lenta".** O teste esta certo e e o teste certo:
  rodar o codigo congelado de `T-068` na mesma janela. `6,4%` de parede e `3,9%` de CPU de
  distancia. **A implementacao do executor esta limpa.**
- **A honestidade da entrega sobre o proprio limite.** Secoes 3, 5 e 9 declaram a maquina nao
  quiesciente, o `n=1` no denominador serial, a corroboracao que nao e replicacao, e recusam o
  R3 por isso. O material que sustenta este parecer veio quase todo da propria entrega. O
  defeito nao e ocultacao: e nao ter deixado a medicao alcancar a conclusao.
- **A pergunta 10 do papel — selecao de fontes — passa limpa.** `bundle/prova-contexto.md` traz
  `## Exclusoes` e `## Referencias nao resolvidas` **vazias**, `655 786 B` de `1 000 000`, e
  `45` fontes incorporadas incluindo as duas que mais poderiam contrariar o resultado
  (`RES-T-067` 10.3, com o `12x` sob teste, e `OP-349`, com a banda de calibracao). Nenhuma
  exclusao para interrogar.
- **A secao 7 mede `OP-337` de verdade.** `1,6012x` de CPU para cima contra `1,6111x` de parede
  para baixo em `11,4`, e `3,63x` contra `1,95x` em `13,3`. Recomputados, corretos, e a entrega
  se abstem de dar veredito sobre `OP-337`, corretamente.
- **O modo `ipc`.** Nunca ganha do serial em `W` nenhum (`0,565x` a `0,683x`). A leitura literal
  de 4.1 esta refutada, e essa refutacao nao depende de nenhum achado acima.
- **O gate de tautologia (papel secao 3) nao se aplica**, e conferi antes de dispensa-lo: a
  entrega nao promove formula fechada. `T_fechada` e usada como verdade tabelada, fora da regiao
  cronometrada, e nenhum claim sobe de nivel aqui.
- **Nada em `legacy/`.** Os `45` `sha256` do bundle seguem conferindo; o controle da secao 5 foi
  rodado de copia fora do bundle, como a entrega declara.

## Oportunidades

Encaminhadas nesta rodada pelo protocolo de oportunidades. As duas primeiras vieram de
`outbox/propostas.md` e foram confirmadas por mim como revisor; a terceira e a quarta sairam
desta critica.

- **`OP-439`** (`defeito`, `divergencia-nao-comparada`) — parede de outra sessao nao e
  denominador: `fatoracao-literal.py`, byte a byte o mesmo, rodou `4,4916x` mais lento com todo
  valor de conteudo identico. Proposta 1 do executor, confirmada.
- **`OP-440`** (`defeito`, `nao-classificada`) — as tres agendas autonomas dividem uma maquina
  de 12 nucleos e nenhuma tarefa de benchmark declara maquina quiesciente como pre-condicao.
  Proposta 2 do executor, confirmada; acrescentei a ela a medicao de concorrencia efetiva do
  achado 1, que e o numero que torna a contencao visivel sem instrumentacao nova.
- **`OP-441`** (`defeito`, `residuo-de-conserto`) — `OP-378` segue `estado: aberta` e o portao
  `congelamentoPesquisaAtivo` recusou a proposta 3 desta entrega, embora o evento `000008` de
  `T-100` registre que o dono retirou o congelamento, que e o proprio criterio de morte de
  `OP-378`. Eu **aceitei** a proposta 3 como revisor (`--aceitar 3`) e o portao a sobrepos.
- **A proposta 3 do executor continua valendo e este parecer a reforca.** Ela pede medir se
  memoria compartilhada ou build sem GIL levantam o teto — e o achado 1 mostra que o teto de
  Amdahl da realizacao ja e `>= 7,49x`, de modo que a pergunta viavel deixou de ser *"da para
  passar de `2x`?"* e passou a ser *"quanto do teto se alcanca numa maquina quiesciente?"*.
  Quando `OP-441` for resolvida, a proposta entra na fila com essa motivacao mais forte.

**Nao exijo experimento novo como condicao deste parecer** (papel secao 10). Os menores
consertos dos achados 1 e 2 sao releitura dos CSV ja entregues e reescrita de escopo; os dos
achados 3 a 6 sao correcoes de texto.
