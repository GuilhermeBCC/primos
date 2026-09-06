---
id: RES-T-108
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-2
tarefa_id: T-108
criado_em: 2026-09-06
atualizado_em: 2026-09-06
---

# T-108 — o piso de taxa baixa em `p=3` e `p=5`

> **Este arquivo foi escrito em duas etapas, e a ordem importa.** As seções 1 e 2
> (pré-registro e predição) foram gravadas **enquanto a passada principal ainda rodava**,
> antes de qualquer número desta rodada existir. O resto foi escrito depois. A predição da
> seção 2 está aqui para poder **errar**; se ela errasse, a divergência seria o achado.

## 1. Pré-registro — o que foi fixado antes de medir

**O critério de morte não foi escrito por mim e não foi reescrito nesta rodada.** Ele está no
front matter de `bundle/tarefa.md`, restaurado byte a byte da proposta congelada de `T-086`
em 2026-08-31 (evento `000008`), **antes** desta montagem (2026-09-06T13:39:45Z) e antes de
qualquer medição minha. Conferi nesta rodada que os campos `objetivo` e `criterio_de_morte`
do front matter são íntegros contra a proposta congelada
(`sha256 f4bfaccb312fdb33222b1cf32a3a413ba40f59ca44519e0dd4e66d88c8a48cca`): são, e a
medição está na seção 9.

- **Hipótese:** se o piso de taxa de divergência do comparador de carries é *primo-dependente*
  — e não uma propriedade uniforme do catálogo —, então existe mutante de **uma** edição com
  taxa no intervalo aberto `(0; 0,01)` em `p=3` e em `p=5`, porque `T-083` já mediu que
  `{7, 11}` admite um mutante **comum** nessa faixa e um subconjunto de tamanho 1 não é
  excluído por um máximo de tamanho 2.
- **Predição:** ao enumerar os 66 mutantes do catálogo de `T-083` contra o lado (A) na faixa
  `n` de 201 a 2000, todos os `k`, denominador `1.982.700` por primo, espera-se encontrar ao
  menos um mutante com `0 < taxa < 0,01` em `p=3` e ao menos um em `p=5`.
- **Critério de sucesso:** apoiada se existir tal mutante nos **dois** primos, sob a leitura
  estrita (`ed=1`) que o contrato nomeia.
- **Critério de morte (pré-registrado, verbatim do front matter):** *falha se, para `p=3`
  **ou** para `p=5`, nenhum mutante de uma edição do catálogo ficar em `(0; 0,01)`; nesse caso
  o resultado é a **menor taxa estritamente positiva** medida em cada um dos dois primos, a
  contagem absoluta que a produz, o denominador `1.982.700`, e a declaração de que o piso de
  taxa baixa é primo-dependente e não alcança `p=3` nem `p=5`.*
- **Rigor pretendido:** R3 — enumeração exaustiva e determinística sobre domínio fechado, com
  ground truth no output e reprodução célula a célula de uma tabela publicada e revisada.

**Modelo nulo: não se aplica, e a razão fica escrita.** Esta tarefa não propõe estatística
candidata e não mede dependência. É enumeração **exaustiva e determinística** sobre um domínio
fechado — `1.982.700` pares por primo, sem amostragem, sem seed, sem aleatoriedade. Os
controles da seção 4 do papel (shuffle, jitter, sensibilidade a binning) e o piso de 20 seeds
não têm objeto aqui: não há realização a repetir, o domínio é o universo. O que substitui o
nulo é a reprodução das colunas já publicadas — etapa `[2b]`, seção 4 deste documento.

## 2. Predição registrada antes da medição, e de onde ela veio

A tabela da seção 5.1 de `RES-T-083` está congelada neste bundle e eu a **li antes de rodar**.
Isso não é vício: ela é o ground truth que `bundle/instrucoes.md` item 6 manda **reproduzir**,
e esconder que a li tornaria a reprodução impossível de auditar. O que seria vício é *concordar*
com ela sem reexecutar — e é exatamente contra isso que esta seção existe: escrevo aqui, antes
do resultado, o que a tabela publicada me faz esperar, para que a minha medição possa
**contradizê-la** de forma visível.

Lendo as colunas `p=3` e `p=5` de `RES-T-083` seção 5.1, espero:

| leitura | `p=3` | `p=5` |
|---|---|---|
| menor divergência estritamente positiva, `ed=1` | `E11` = 409.392 (taxa 0,206482) | `E10` = 71.496 (taxa 0,036060) |
| menor divergência estritamente positiva, os 66 | `C9` = 106.218 (taxa 0,053572) | `C9` = 14.650 (taxa 0,007389) |
| algum mutante em `(0; 0,01)`, `ed=1` | espero **nenhum** | espero **nenhum** |
| algum mutante em `(0; 0,01)`, os 66 | espero **nenhum** | espero **`C9`**, e só ele |

Se a predição se confirmar, **o critério de morte dispara**: `p=3` não tem mutante em
`(0; 0,01)` em leitura nenhuma, e `p=5` não tem sob a leitura estrita que o contrato nomeia.
Disparar não é execução inválida — é **resultado**, com saída prescrita pelo próprio critério,
e é o que as seções 5 e 6 publicam.

<!-- A partir daqui, escrito DEPOIS da passada principal terminar. -->

## 3. O que rodou, e sob que edições

**Instrumento.** `enumeracao-mutantes.py` de `T-083`, congelado neste bundle
(`sha256 55a17bc41f7487e5e04b70d43eed223250bffec52aeb8aa10dcd931fbb1e1c8c`, conferido contra
`bundle/manifesto-montagem.md` **e** contra `RES-T-086` §2, que publica o mesmo valor por via
independente). A cópia editada é `outbox/codigo/enumeracao-mutantes-p3p5.py`, e as **quatro**
edições estão declaradas no cabeçalho dela, como `bundle/instrucoes.md` item 2 manda.

Auditável por `diff` contra a fonte congelada: **9 linhas removidas** — o bloco que lê as
sondas, mais um `print` — e o resto são acréscimos. Nenhuma linha da fonte foi alterada no
lugar.

| edição | o que faz | por quê |
|---|---|---|
| `[E1]` | **`PRIMOS` não foi alterado**: continua `[2, 3, 5, 7, 11]` | o briefing autorizava restringir a `[3, 5]` por custo; **não restringi**, porque rodar os cinco primos permite reproduzir as **66×5** células já publicadas, e não só as duas colunas perguntadas. Isso importa mais nesta rodada por causa de `[E2]` |
| `[E2]` | etapa `[2]`: a metade que lê as sondas congeladas **não roda**, e a etapa **declara isso** em vez de abortar inteira | ver §4.2 |
| `[E3]` | etapa `[2b]` **nova**: reprodução célula a célula de `RES-T-083` §5 e §5.1 | ver §4.3 |
| `[E4]` | etapa `[5b]` **nova**: o veredito de `T-108`, por primo, nas duas leituras e nas duas decomposições; mais CPU/parede no custo | o `[5]` original mede "apto nos **cinco** primos simultaneamente"; esta tarefa pergunta por `p=3` e `p=5` **separadamente** |

**Comando executado, uma vez:**

```
python -u outbox/codigo/enumeracao-mutantes-p3p5.py > outbox/tabelas/saida-enumeracao-p3p5.txt 2>&1
```

Saída integral (620 linhas) em `outbox/tabelas/saida-enumeracao-p3p5.txt`, `exit=0`. Toda
citação numérica abaixo dá o número da linha nesse arquivo.

## 4. Ground truth — o que o programa conferiu antes de produzir

### 4.1 Âncoras — etapa `[1]`

14 âncoras, **todas OK** (linha 84: `veredito: TODAS OK`). O esperado de cada uma vem da
**fatoração declarada**, e o programa confere que a fatoração reconstrói o binomial — não vem
de nenhum dos dois lados da comparação. As duas do primo `p=3` (`v_3(binom(729,1)) = 6`,
`v_3(binom(1001,2)) = 0`) e as duas do `p=5` (`v_5(binom(625,1)) = 4`,
`v_5(binom(2000,1)) = 3`) são âncoras **dos primos que esta tarefa mede**.

**Âncora de equivalência** (linha 199): o mutante `C1` (`carry = 1`) sai com `0,0,0,0,0`
divergências nos cinco primos, sobre os mesmos 9.913.500 pares. Se ele acusasse qualquer
divergência o comparador estaria errado e nenhum número desta rodada valeria; o programa
aborta com `erro` nesse caso, e **não abortou**.

### 4.2 A metade da etapa `[2]` que NÃO rodou, e por quê — declarado, não silenciado

A etapa `[2]` do instrumento tem **duas** metades, e só uma delas pôde rodar aqui:

- **rodou** — a *premissa*: o laço original é igual a `v_p` na faixa `201..400`.
  **0 divergências em 301.500 comparações** (linhas 98-99), veredito `CONFERE` (linha 103).
  Essa metade não depende de arquivo nenhum;
- **não rodou** — a comparação **por mutante** contra os números congelados das duas sondas
  (`sonda-saida.txt` e `sonda-saida-2.txt`). Esses arquivos vivem em
  `research/tarefas/T-083/bundle/arquivos/montagem/`, e o manifesto **deste** bundle exclui em
  bloco os bundles das três tarefas de origem — *"em bloco e por inteiro (49 + 9 + 46 = 104
  arquivos)"*. Ler fora do bundle congelado é violação de escopo (papel `agente-cientifico`
  §10), então **não os li**.

O instrumento original abortava a etapa **inteira** com `return False` ao não achar os
arquivos, o que levaria junto a metade autossuficiente. A edição `[E2]` separa as duas: a
saída diz `METADE POR MUTANTE: NAO EXECUTADA` e, textualmente, *"NAO leia isto como
'conferiu': leia como 'nao foi medido aqui'"*.

**Isto é uma lacuna do bundle, e eu a declaro como tal.** `bundle/instrucoes.md` item 6 manda
rodar as etapas `[1]` a `[3]`; a montagem congelou o instrumento sem congelar duas entradas de
que ele depende. Não bloqueei a tarefa por isso — a pergunta do contrato é integralmente
respondível com o que está no bundle, e existe substituto **mais forte** dentro dele (§4.3) —
mas o achado não morre nesta pasta: está proposto em `outbox/propostas.md`.

### 4.3 O substituto, que cobre faixa maior — etapa `[2b]`, nova

`RES-T-083` está congelado neste bundle e publica, nas §5 e §5.1, a tabela de **66 mutantes ×
5 primos** sobre a faixa **inteira** (`201..2000`), com divergências absolutas, saídas
distintas e estouros do teto. As sondas cobriam `201..400`; esta tabela cobre 33 vezes mais
pares, e é a mesma que `bundle/instrucoes.md` item 6 manda tratar como ground truth **a
reproduzir**.

A etapa `[2b]` **parseia** essa tabela do arquivo congelado em tempo de execução — nenhum
número de referência é transcrito à mão — e imprime o `sha256` do que leu:
`cc279c8f6a95b72a377ef9220401ce03fefe9ba6200ed6586094ce7cebc23436`, **idêntico ao pino** de
`bundle/manifesto-montagem.md`.

| conferência | resultado | linha |
|---|---|--:|
| coerência **interna** da fonte: taxa da §5 == div da §5.1 / 1.982.700 | 330 células, **0 incoerentes** | 211-212 |
| coluna `ed` da §5 == campo `nedit` do `CATALOGO` do programa | 66 mutantes, **0 divergentes** | 214-215 |
| **divergências absolutas**, medidas aqui × publicadas | **330 de 330** batem | 216 |
| **saídas distintas**, medidas aqui × publicadas | **330 de 330** batem | 217 |
| **estouros do teto**, medidos aqui × publicados | **330 de 330** batem | 218 |
| **total** | **990 de 990 células** | 219 |

Veredito impresso na linha 221: `REPRODUZ EXATO nos tres campos, nos cinco primos`.

**A conferência com `RES-T-083` bate.** Se não batesse, a divergência seria o achado e viria
antes de qualquer interpretação; não houve nenhuma.

**Sobre `OP-447` / `RC-T-107` — ancorar grandeza nova contra tabela de grandeza antiga.** A
declaração por escrito que o item 6 do briefing exige: **aqui a grandeza é a mesma dos dois
lados**. Taxa = divergências ÷ 1.982.700, mesma faixa `n` 201..2000, todos os `k`, mesmo lado
(A) por `math.comb`, mesmo catálogo de 66, mesma definição de divergência. Não existe
perturbação da entrada que mova a minha leitura e deixe a publicada fixa — é a mesma função
dos mesmos argumentos —, então o ancoramento cobre exatamente o objeto novo, e o risco que
`RC-T-107` mediu (uma perturbação de 17% num valor interior movia `Q` e deixava `A` intacto)
não tem análogo nesta comparação.

### 4.4 Auditoria do espaço de estados — etapa `[3]`

As duas vias de cada mutante de corpo concordam nos **6.900 casos** (46 mutantes × 5 primos ×
30 pares), linha 164. Fecha a brecha de o molde por locus esconder um erro de transcrição.

### 4.5 O denominador, conferido e não suposto

`1.982.700` pares por primo, recomputável: `sum_{n=201}^{2000}(n+1) = (202+2001) × 1800 / 2`.
O programa **conta** os pares efetivamente comparados e confere contra o esperado, primo a
primo: `CONFERE` nos cinco, total `9913500` (linha 190). O teto de 64 iterações ficou **6×**
acima do pior caso terminante observado (`p=2: 11` iterações).

## 5. A medição — `p=3` e `p=5`

Denominador `1.982.700` por primo. Taxa = divergências ÷ 1.982.700, recomputável de cada
contagem absoluta com os mesmos algarismos. As seis menores divergências **estritamente
positivas** de cada primo, medidas nesta rodada (bloco de enumeração da saída, linhas
307-372):

**`p = 3`**

| mutante | edição | `ed` | divergências | taxa | estouros |
|---|---|:--:|--:|--:|--:|
| `C9` | `carry = val // p if val < 2*p-1 else 0` | 2 | 106.218 | 0,053572 | 0 |
| `T10` | `if val >= p and val < 2*p - 1` | 2 | 362.955 | 0,183061 | 0 |
| **`E11`** | **`carry = val % 2`** | **1** | **409.392** | **0,206482** | **0** |
| `T11` | `if val >= p and rx > 0` | 2 | 411.108 | 0,207348 | 0 |
| `E9` | `carry = val // (p + 1)` | 1 | 688.836 | 0,347423 | 0 |
| `C3` | `carry = val % p` | 1 | 709.154 | 0,357671 | 0 |

**`p = 5`**

| mutante | edição | `ed` | divergências | taxa | estouros |
|---|---|:--:|--:|--:|--:|
| **`C9`** | **`carry = val // p if val < 2*p-1 else 0`** | **2** | **14.650** | **0,007389** | **0** |
| **`E10`** | **`carry = val // (p - 1)`** | **1** | **71.496** | **0,036060** | **0** |
| `T10` | `if val >= p and val < 2*p - 1` | 2 | 88.050 | 0,044409 | 0 |
| `T11` | `if val >= p and rx > 0` | 2 | 110.298 | 0,055630 | 0 |
| `E9` | `carry = val // (p + 1)` | 1 | 205.290 | 0,103541 | 0 |
| `T13` | `if val >= p or rx == p - 1` | 2 | 206.460 | 0,104131 | 0 |

**As duas decomposições da divergência dão o mesmo resultado, e isso foi medido, não suposto.**
`RES-T-083` §5.1 e §8.2 registram que a taxa publicada é `(resposta errada + não terminou) ÷
pares` — um mutante pode ter taxa positiva **só** por não terminar. A etapa `[5b]` publica as
duas: `COM estouros` (a grandeza da tabela publicada, e a do veredito) e `SEM estouros`
(`div − estouros`, só resposta errada). **Nenhum dos mutantes que realizam os mínimos em `p=3`
ou `p=5` estoura o teto nesses primos** — a coluna `estouros` acima é toda zero —, então os
dois mínimos são idênticos nas duas decomposições (linhas 512 e 532 para `p=3` estrita, 522 e
542 para `p=3` ampla, 553 e 574 para `p=5` estrita, 564 e 585 para `p=5` ampla). O veredito
usa a decomposição **COM estouros**, porque é a grandeza que a tabela reproduzida mede.

## 6. Veredito — as duas leituras, lado a lado

O contrato diz "mutante de **uma edição** do catálogo". A `ed` separa as duas leituras que
`bundle/instrucoes.md` item 4 manda publicar **ambas**, sem escolher entre elas:

| leitura | mutantes | `p=3`: algum em `(0; 0,01)`? | `p=5`: algum em `(0; 0,01)`? |
|---|--:|---|---|
| **ESTRITA** (`ed=1`, a letra do contrato) | 61 | **NENHUM** | **NENHUM** |
| **AMPLA** (os 66, `ed=1` e `ed=2`) | 66 | **NENHUM** | **1** — `C9`, taxa 0,007389 |

Linhas 595-596 da saída. O único mutante do catálogo inteiro que cai no intervalo aberto, em
qualquer dos dois primos, é `C9` (`carry = val // p if val < 2*p-1 else 0`) em `p=5`, e ele
tem **duas** edições — exatamente a classe que `T-083` manteve fora do veredito estrito, pela
mesma razão.

### A declaração que o critério de morte pede, verbatim do que ele manda declarar

O critério de morte pré-registrado **dispara** (linha 597), pela leitura estrita que ele mesmo
nomeia: para `p=3` **e** para `p=5`, nenhum mutante de uma edição do catálogo fica em
`(0; 0,01)`. Ele prescreve quatro coisas a declarar, e aqui estão as quatro:

**(a) a menor taxa estritamente positiva medida em cada um dos dois primos** — leitura estrita
(`ed=1`), que é a do critério:

- `p = 3`: **0,206482**
- `p = 5`: **0,036060**

**(b) a contagem absoluta que a produz:**

- `p = 3`: **409.392** divergências, mutante `E11` (`carry = val % 2`)
- `p = 5`: **71.496** divergências, mutante `E10` (`carry = val // (p - 1)`)

**(c) o denominador: `1.982.700`** pares por primo. Recomputável:
`409392 / 1982700 = 0,206482` e `71496 / 1982700 = 0,036060`.

**(d) a declaração:** *o piso de taxa baixa é **primo-dependente** e não alcança `p=3` nem
`p=5`.* A medição sustenta essa declaração: `T-083` mediu que `{7, 11}` admite um mutante
comum em `(0; 0,01)`, e esta rodada mede que nem `{3}` nem `{5}` admitem um mutante **próprio**
de uma edição nessa faixa. O piso estrito medido está **20,6×** acima da barra de `0,01` em
`p=3` e **3,6×** acima dela em `p=5` — e a ordenação `p=3 > p=5 > {7, 11}` é ela mesma a
primo-dependência: o piso **cai** com o primo, e a barra é atravessada só a partir de `p=7`.

**O que isto NÃO estabelece.** Não é prova de que nenhum mutante de uma edição possa ficar em
`(0; 0,01)` em `p=3` ou `p=5`: é ausência **dentro do catálogo de 66 sob a gramática declarada
por `T-083`** (§8.1 daquele documento, onde está a lista do que ela deixa de fora). Outra
gramática pode produzir outro mutante. O denominador desta ausência é *estes 66 mutantes*,
nunca *"as mutações de uma edição"*.

## 7. Anomalias — reportadas antes de interpretar

### 7.1 O mesmo programa determinístico custou 2,22× o tempo de `T-083`, e **não foi contenção de CPU**

**Esperado:** a passada principal é determinística, o código é o mesmo (`diff` de 9 linhas
removidas, nenhuma delas no laço), o Python é o mesmo (3.14.7), a faixa e o catálogo são os
mesmos. `RES-T-083` §9 mediu **1.379,5 s** na passada principal.

**Observado:** **3.058,6 s** (linha 606). Razão **2,22**.

**Por que é estranho, e por que a explicação pronta não serve:** `OP-440` registra que tempo de
parede de outra sessão não é denominador, porque esta máquina roda agendas concorrentes — e
mandou publicar `cpu / parede` justamente para tornar a contenção visível. **Publiquei, e ela
não explica isto.** O programa é single-thread, então `cpu/parede` tem teto 1,000; medi
**0,894** (linhas 615-617): apenas 10,6% da parede foi perdida com o processo fora da CPU. Os
**2.736,5 segundos de CPU** que este processo consumiu já são, sozinhos, **1,98×** a parede
inteira de `T-083`. Ou seja: máquina disputada explica ~11% da diferença; o resto é o processo
**queimando praticamente o dobro de CPU** para trabalho bit-idêntico.

Os marcos por faixa de `n` mostram a instabilidade dentro da própria rodada: o segmento
`n = 1401..1600` custou **2,456 µs por par** e o seguinte, `n = 1601..1800`, custou **0,896 µs
por par** — variação de **2,7×** entre dois segmentos consecutivos do mesmo laço.

**Teste que distinguiria defeito de fenômeno, e que eu NÃO rodei:** medir `cpu/parede` **por
segmento** em vez de só no total, e correlacioná-lo com a frequência efetiva do processador —
escalonamento térmico ou de energia move CPU-segundos sem mover `cpu/parede`. Não rodei: está
fora do escopo desta tarefa e consumiria a faixa de dados dela. **Não afirmo a causa.** O fato
medido é: `2,22×` de parede, `1,98×` de CPU-segundos, `cpu/parede = 0,894`, e `2,7×` de
variação entre segmentos vizinhos. Registrado como proposta de oportunidade em
`outbox/propostas.md`.

**Nada disso toca o resultado científico:** o portão desta tarefa testa **valor**, não tempo, e
o valor reproduziu 990 de 990 células. Tempo aqui é número informativo, como
`bundle/instrucoes.md` item 9 exige.

### 7.2 Não-monotonicidade entre primos: 5 dos 66, e a de `RES-T-064` §7.3 **não** é uma delas

`bundle/instrucoes.md` item 11 pôs `RES-T-064` §7.3 no bundle para eu **reconhecer** o padrão.
Reconheço, e a leitura é a que aquele documento já dá: a inversão que ele registrou (`p=5`
dando 11.010 contra 11.053 de `p=7`) é do mutante `V1` **na sonda** `201..400`, e **some na
faixa inteira**. Minha medição confirma que some: `V1` na faixa inteira dá
`0,469678 / 0,241897 / 0,114562` em `p = 3 / 5 / 7` — monótona.

**O que eu observo, e que é o mesmo formato num lugar diferente:** na faixa inteira, **5 dos
66** mutantes têm taxa não monotônica ao longo de `p = 2, 3, 5, 7, 11`:

| mutante | `p=2` | `p=3` | `p=5` | `p=7` | `p=11` |
|---|--:|--:|--:|--:|--:|
| `C3` `carry = val % p` | 0,714947 | 0,357671 | **0,214342** | **0,232941** | 0,170147 |
| `V6` `val = rx * ry + carry` | 0,922977 | 0,788507 | 0,344007 | **0,290019** | **0,443905** |
| `E8` `val = rx * rx + ry + carry` | 0,000000 | 0,553861 | 0,687954 | **0,800255** | **0,706073** |
| `T5` `if val <= p` | 0,974001 | 0,934757 | 0,889905 | **0,840885** | **0,885596** |
| `E4` `if val < p` | 0,936608 | 0,896346 | 0,876739 | **0,753989** | **0,921583** |

`C3` inverte **exatamente entre `p=5` e `p=7`** — a mesma fronteira de `RES-T-064` §7.3, mas na
faixa **inteira**, onde lá a inversão desaparecia.

**Por que é estranho:** carries ficam mais raros em base maior, então a expectativa ingênua é
queda monótona.

**O que distingue defeito de fenômeno, e o que já é conhecido:** estes cinco conjuntos de
valores são **idênticos** aos publicados em `RES-T-083` §5.1 — a etapa `[2b]` conferiu as 990
células, e a inversão de `C3` está nas duas medições, feitas por processos separados. Isso
descarta erro de acumulador **desta** rodada. **Não afirmo a causa**, e não testei nenhuma:
seria trabalho fora do escopo. Registro que a não-monotonicidade está no dado publicado e não é
nomeada como anomalia em `RES-T-083` §7 — proposto como oportunidade em `outbox/propostas.md`.

**Nenhum dos cinco realiza mínimo em `p=3` ou `p=5`**, então isto não toca o veredito.

## 8. Custo — número informativo, nunca condição de aprovação

Método: `time.perf_counter()` em volta da passada principal; `time.process_time()` para os
segundos de CPU do processo. Interpretador único, sem threads.

| trecho | medido | linha |
|---|--:|--:|
| passada principal (66 mutantes + lado A, 9.913.500 comparações) | **3.058,6 s** | 606 |
| programa inteiro, todas as etapas | **3.059,6 s** | 615 |
| segundos de CPU do processo (usuário + sistema) | **2.736,5 s** | 616 |
| `cpu / parede` | **0,894** | 617 |

**Estado da máquina, medido fora do programa** (`Get-CimInstance Win32_OperatingSystem` e
`Win32_Processor`, como `OP-440` pede):

| instante | `cpu_load_percent` | memória livre |
|---|--:|--:|
| antes da rodada, `2026-09-06T14:33:27Z` | 0 (amostra instantânea) | 11.876,1 MB de 24.279,9 |
| durante, três amostras a 3 s | 13 / 27 / 25 | ~11.800 MB |
| depois, `2026-09-06T15:26:42Z` | 36 | 9.246,7 MB de 24.279,9 |

Processador: `13th Gen Intel(R) Core(TM) i5-13420H`, 8 núcleos físicos, 12 processadores
lógicos. Um processo single-thread satura ~8,3% da carga total, então amostras de 13-36%
indicam **outro trabalho na máquina** além deste — o que `cpu/parede = 0,894` quantifica como
10,6% de perda, e o que a §7.1 mostra ser insuficiente para explicar a razão 2,22.

**Não usei a banda de `T-083` como portão.** `bundle/instrucoes.md` item 9 é explícito, e a
razão fica medida na §7.1: comparação de parede entre sessões separadas por dias não distingue
implementação lenta de máquina diferente. O portão desta tarefa testou **valor** — 990 de 990
células — e o tempo está aqui como número informativo.

## 9. Todo número cita a fonte

- **script que gera cada número:** `outbox/codigo/enumeracao-mutantes-p3p5.py`, execução única,
  saída integral em `outbox/tabelas/saida-enumeracao-p3p5.txt` (620 linhas, `exit=0`). Cada
  citação acima dá o número da linha;
- **conferência dos digests do bundle:** `outbox/codigo/conferir-digests.js` — **48 de 48**
  fontes da tabela `## Arquivos` de `bundle/manifesto-montagem.md` batem o `sha256`, `0`
  divergentes, `0` ausentes; e os dois digests conferíveis contra um terceiro documento
  (`RES-T-086` §2) conferem: `enumeracao-mutantes.py = 55a17bc4...1e1c8c` e
  `T-064/verificacao-kummer-estendida.py = e326f0f9...dec847`;
- **integridade do contrato:** medida por leitura de `bundle/tarefa.md` contra
  `bundle/arquivos/research/tarefas/T-086/outbox/propostas.md`
  (`sha256 f4bfaccb312fdb33222b1cf32a3a413ba40f59ca44519e0dd4e66d88c8a48cca`, o valor pinado no
  manifesto): `objetivo` e `criterio_de_morte` do **front matter** estão íntegros; o corpo
  `## Instrucoes` **não** está — 643 B de origem, 83 B sobreviventes, 560 B perdidos (87%),
  corte no primeiro newline, prefixo estrito. Proposto como oportunidade;
- **quantidades, explicitamente:** as taxas são **razões adimensionais** (divergências ÷
  1.982.700), não porcentagens; as divergências são **contagens absolutas** de pares `(n, k)`;
  os estouros são **contagens absolutas** de pares que excederam `CAP = 64` iterações. Nenhum
  valor absoluto aparece com o símbolo `%`. A barra do critério é `0,01` — a razão —, e "1%" no
  texto de `T-083` nomeia a mesma barra;
- **convenção de digest** dos artefatos textuais novos desta entrega: `CRLF → LF` normalizado
  antes do cálculo, como a política `* text=auto eol=lf` de `.gitattributes` pede. Os valores
  estão na §13.

## 10. Critérios de aceitação — conferência item a item

| # | critério | onde | resultado |
|---|---|---|---|
| 1 | etapas de ground truth rodaram e o output as exibe, com veredito próprio | saída 84, 98-103, 164, 199 | **cumprido**, com uma ressalva declarada: metade da `[2]` não pôde rodar (§4.2), e o output diz isso em vez de fingir que conferiu |
| 2 | taxas de `p=3` e `p=5` **medidas** por execução própria, não copiadas, e a comparação com `RES-T-083` publicada | §4.3, saída 205-221 | **cumprido** — 990 de 990 células batem; a conferência é `bate` |
| 3 | veredito sobre `(0; 0,01)` nas **duas** leituras | §6, saída 595-596 | **cumprido** |
| 4 | menor taxa estritamente positiva de cada primo, com contagem absoluta, denominador, **com e sem** estouros | §5, §6(a)-(c), saída 512-585 | **cumprido** |
| 5 | todo número cita script e linha; razões recomputáveis das contagens | §9 | **cumprido** |
| 6 | estado de execução e rigor declarados, limitações preservadas | §11, §12 | **cumprido** |
| 7 | oportunidade sobre o `## Instrucoes` truncado proposta | `outbox/propostas.md` | **cumprido**, e a medição foi **refeita por mim**, não herdada do briefing |

**Nenhum destes foi satisfeito concordando com número já gravado.** O item 2 é o teste dessa
regra, e a medição veio primeiro: a etapa `[2b]` compara execução contra tabela, e se
divergisse a divergência seria o achado.

## 11. Limitações, e o que ficou fora do escopo

1. **A metade por mutante da etapa `[2]` não rodou** — sondas ausentes do bundle (§4.2). O
   substituto cobre faixa 33× maior, mas não é a mesma conferência: as sondas foram escritas
   por composição de `lambda`, e a concordância entre **duas implementações diferentes** é uma
   evidência que esta rodada não tem. O que tenho é concordância entre **duas execuções
   separadas do mesmo desenho** (a minha e a de `T-083`), mais a auditoria `[3]` de duas vias
   internas;
2. **o denominador da ausência é o catálogo de 66 sob a gramática de `T-083` §8.1** — não "as
   mutações de uma edição". O que a gramática deixa de fora está listado lá e não foi medido
   aqui;
3. **faixa finita**: `n` de 201 a 2000. Nada aqui extrapola para `n` maior;
4. **a causa da razão de custo 2,22 não foi investigada** (§7.1) — medida, não explicada;
5. **a causa das cinco não-monotonicidades não foi investigada** (§7.2) — medida, não
   explicada, e presente também no dado publicado;
6. **não conferi o corpo `## Instrucoes` de nenhuma outra tarefa**: só as fontes desta tarefa
   estão no meu bundle. O denominador da família de defeito é desconhecido, e é por isso que a
   proposta pede a varredura;
7. **não promovi claim, não integrei esta entrega, não escrevi fora da `outbox/`.**

## 12. Fechamento

**Estado de execução: `falhou` — por critério de morte, e isso é RESULTADO, não execução
inválida.** A execução foi válida em toda parte: âncoras OK, denominador conferido, âncora de
equivalência OK, 990 de 990 células reproduzidas, `exit=0`. O que falhou é a **hipótese**: a
medição disparou o critério de morte pré-registrado, e o critério prescrevia exatamente o que
publicar nesse caso — publicado na §6(a)-(d).

**Eu não transiciono a tarefa para `falhou`.** Entrego em `resultado_entregue`; a transição
terminal com `--por-criterio-de-morte` é do `revisor-critico`. Resultado negativo também passa
por revisão.

**Rigor alcançado: R3.** Enumeração exaustiva e determinística sobre domínio fechado, com
critério de morte pré-registrado antes da montagem, ground truth no próprio output, e
reprodução célula a célula de uma tabela publicada e já revisada (`RC-T-083`). Não sobe a R4
porque falta o que a §11.1 nomeia: reprodução por **implementação independente**, e não por
segunda execução do mesmo desenho.

### A estrutura abstrata deste resultado se aplica a outra frente? **Sim.**

**A estrutura abstrata:** *um piso de detectabilidade medido sobre um conjunto de perturbações
enumeradas exaustivamente é função do parâmetro do sistema, e não constante do conjunto — de
modo que "nenhuma perturbação é sutil o bastante" pode ser verdade num regime do parâmetro e
falso noutro.* Aqui o parâmetro é `p`, e o piso cai monotonicamente com ele até atravessar a
barra em `p=7`.

**Frentes candidatas:** (a) `T-109`, que lê o **mesmo** catálogo contra um comparador de
suporte — se o piso de detectabilidade também for primo-dependente lá, a estrutura transfere
dentro da própria linhagem, e é o teste mais barato; (b) qualquer outro comparador do acervo
cujo poder tenha sido declarado sobre uma faixa de parâmetro sem que o piso fosse medido em
cada valor dela.

**Custo real de testar (b):** montar um bundle e uma rodada de enumeração por comparador — a
desta gastou 3.059,6 s de parede e 2.736,5 s de CPU numa máquina compartilhada, para 9.913.500
comparações. É caro por comparador e não paraleliza sozinho.

**Risco de falsa analogia, e ele é concreto:** o piso aqui cai com `p` por uma razão
**específica deste objeto** — carries ficam mais raros em base maior, então uma edição errada
tem menos oportunidade de errar. Um comparador cujo parâmetro não controle a *raridade do
evento detectado* não tem por que exibir a mesma monotonia, e coincidência de formato não é
evidência de mecanismo comum. **Transferência gera hipótese, não prova**, e nenhuma frente
acima foi medida por esta tarefa.

## 13. Artefatos desta entrega

Digests em forma **LF** (convenção `* text=auto eol=lf`; ver §9):

| arquivo | papel | `sha256` (LF) |
|---|---|---|
| `outbox/resultado.md` | esta entrega | — (o próprio arquivo) |
| `outbox/codigo/enumeracao-mutantes-p3p5.py` | o instrumento editado, 4 edições no cabeçalho | ``fbfbbea63a500ebbfce2e57b502a136591fd015a02e5725d0fc035d929f551f1`` |
| `outbox/codigo/conferir-digests.js` | a conferência de aceite, 48 de 48 | ``d687d6ab8d96e6abb5cb2d694ff0c3888aba3361226b3bf75a90a978fc6ef79b`` |
| `outbox/tabelas/saida-enumeracao-p3p5.txt` | a saída integral, 620 linhas, `exit=0` | ``f4bd6e024271dd8b889e5efd22438b099e1947ee504db9b9aa292905ac023995`` |
| `outbox/propostas.md` | três propostas de oportunidade | ``28baa5fe24b97deb4bcf99866ba465e9511d5c81f92776688fe9e51f1131574d`` |

**Nota sobre `conferir-digests.js`.** A primeira versão deste script era um programa de linha
reta, sem `module.exports`. A transição para `resultado_entregue` foi **recusada** por
`CODIGO_SEM_INTERFACE` (`tarefas.js`, regra de `OP-482`: artefato de `outbox/codigo` é fonte da
tarefa seguinte e precisa expor interface reutilizável, com o executável sob
`if (require.main === module)`). Reescrevi o arquivo em funções exportadas
(`lerTabelaArquivos`, `canonicaliza`, `conferirDigests`, `conferirAncorasCruzadas`,
`relatorio`) e **reexecutei**: mesma saída, `48 de 48`, `0` divergentes, `0` ausentes, as duas
âncoras cruzadas `CONFERE`, `exit=0`. O `sha256` da tabela acima é o da versão reescrita — a
que está na outbox. O digest da versão anterior não foi publicado em lugar nenhum, então não
há pino histórico a preservar.

## 14. Propostas — `outbox/propostas.md`

Quatro oportunidades propostas, nenhuma criada por mim (§9.5 do papel: eu proponho, quem cria é
o revisor):

1. **o corpo `## Instrucoes` de `T-108/tarefa.md` continua truncado** — o reparo de `OP-452`
   cobriu os dois campos do front matter e não o corpo. Medido por mim: 643 B → 83 B, 560 B
   perdidos (87%). Exigida por `bundle/instrucoes.md`, critério de aceitação 7;
2. **o bundle desta tarefa congelou um instrumento sem duas entradas de que ele depende** —
   a etapa `[2]` do instrumento lê as sondas de `T-083`, que a exclusão em bloco dos bundles de
   origem deixou de fora (§4.2). Achado desta rodada;
3. **a razão de custo 2,22× não é explicada por contenção, e `cpu/parede` mede isso** (§7.1).
   Achado desta rodada, e ele **estreita** `OP-440` em vez de repeti-la: `OP-440` atribuiu a
   variação de parede à máquina disputada, e o relógio duplo que ela mesma mandou publicar
   mostra que a disputa responde por ~11% de uma diferença de 122%;
4. **`npm run research:preflight` está vermelho desde 2026-09-06T11:16Z por causa alheia** —
   `research/evidencias/brain/C-020/evidencia.md` nasceu `confirmado_no_escopo` com `rigor: R2`,
   e o mesmo commit deixou `research/migracao/propriedade.md` com digest fora do protocolo.
   Ver §15.

## 15. Preflight de encerramento — falhou, e não por nada que eu escrevi

`DESPERTAR.md` §6 manda rodar `npm run research:preflight` antes de encerrar, consertar o que
for meu e **registrar oportunidade** para o que não for. Rodei. Saída literal:

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

**Nenhum dos dois arquivos é meu, e a datação prova, não a minha palavra.**

| conferência | comando | resultado |
|---|---|---|
| quando `C-020` foi tocado | `git log -1 --format="%h %ad" --date=iso -- research/evidencias/brain/C-020/evidencia.md` | `cbb821fd 2026-09-06 11:16:58 -0300` |
| ele **nasceu** nesse commit? | `git show --stat cbb821fd -- .../C-020/evidencia.md` | `1 file changed, 48 insertions(+)` — sim, arquivo novo |
| quando `propriedade.md` foi tocado | `git log -1 ... -- research/migracao/propriedade.md` | `cbb821fd`, o **mesmo** commit |
| o que a minha árvore altera | `git status --porcelain research/tarefas/T-108 ...` | só `research/tarefas/T-108/outbox/` |

`2026-09-06T11:16:58-03:00` é **3h08 antes** de esta rodada reservar a ordem
(`2026-09-06T14:25:17Z`). O portão já estava vermelho quando eu acordei.

**Não consertei**, porque `DESPERTAR.md` §6 diz para não consertar o que não é meu nesta
rodada, e porque a escolha do conserto de `C-020` — rebaixar o `estado_epistemico` ou elevar o
rigor — é juízo epistêmico, que não é do executor. Está proposto em `outbox/propostas.md`,
quarta oportunidade, com a medição acima.

**O que isto não invalida:** o preflight não conferiu nada desta entrega porque nada desta
entrega chegou a ser conferido — o erro está noutro arquivo, noutra frente, e o validador
falha global. Os controles que **valem** para esta entrega são os das §4 e §9: 48 de 48
digests do bundle, 14 âncoras, âncora de equivalência, 6.900 casos de duas vias, e 990 de 990
células reproduzidas.
