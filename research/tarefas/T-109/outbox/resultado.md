---
id: RES-T-109
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-109
ator: agente-2
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# RES-T-109 — a cegueira ao predicado de suporte não é particularidade de `E10`: 15 dos 66 mutantes são invisíveis, e nenhum dos 8 mutantes `carry` que terminam e acusam é visível

**Estado de execução: `passou`. Rigor: R2.** `passou` significa **apenas** que a execução
satisfez o critério pré-registrado; não é hipótese provada nem claim confirmado. Não promovo
nada aqui: quem julga mérito é o `revisor-critico`, quem integra é o `revisor-integrador`.

---

## 0. O que esta tarefa perguntou, e o que ela mediu

A pergunta do `## Objetivo`: *a cegueira que `T-086` seção 7 mediu em `E10` — divergência
estritamente unilateral e concordância perfeita sobre o predicado `v > 0` — vale para a classe
dos mutantes que só tocam o valor do `carry`, ou é particular de `E10`?*

Medido: para cada um dos **66** mutantes do `CATALOGO` de
`research/tarefas/T-083/outbox/enumeracao-mutantes.py`, em `p = 7` e `p = 11`, na faixa `n` de
201 a 2000, todo `k` de 0 a `n` — **1.982.700 pares por primo**, enumeração exaustiva e
determinística, sem amostragem.

A resposta é dupla, e as duas metades importam:

1. **não é particular de `E10`.** A classe dos invisíveis tem **15** membros. `E10` é um deles;
2. **vale para a família `carry`, e vale integralmente** — dos 14 mutantes da família `carry`,
   **nenhum** é visível ao comparador de suporte: 4 não terminam, 2 não acusam, e os **8**
   restantes são todos invisíveis. Mas a cegueira **transborda** a família: 7 dos 15 invisíveis
   vêm de `val` e de `limiar`.

Comandos que geraram cada número deste documento:

```
cd research/tarefas/T-109
python outbox/codigo/visibilidade-suporte-mutantes.py > outbox/tabelas/saida-visibilidade.txt 2>&1
python outbox/codigo/verificacao-independente-classe-i.py > outbox/tabelas/saida-verificacao-independente.txt 2>&1
python outbox/codigo/verificacao-direcao-classe-i.py > outbox/tabelas/saida-verificacao-direcao.txt 2>&1
python outbox/codigo/conferencia-forte-direcao.py > outbox/tabelas/saida-conferencia-forte.txt 2>&1
```

O terceiro comando foi acrescentado na **reentrega r2** e o quarto na **reentrega r3** (ver
`Errata` ao fim desta seção); os dois primeiros e seus artefatos não foram tocados, e seus
`sha256` abaixo continuam sendo os mesmos publicados na primeira entrega. O quarto comando não
remede nada: lê os dois artefatos já congelados e os compara.

`sha256` dos artefatos (CRLF→LF, convenção declarada — política `* text=auto eol=lf` de
`.gitattributes`):

| artefato | `sha256` |
|---|---|
| `outbox/codigo/visibilidade-suporte-mutantes.py` | `6920c293c4b1bddd39954c15f71d668ea0ecb4b4f72b41205a9077a8f7bf68d0` |
| `outbox/codigo/verificacao-independente-classe-i.py` | `b708e01b74bc0e3ab3d68ede7bace6d9089a428de36d995b8a0a2fd27bcba4d0` |
| `outbox/tabelas/saida-visibilidade.txt` | `933b8944842af957ea5e6a340d6d22488d3ae1e1a30687eab9e7f4b57303598f` |
| `outbox/tabelas/saida-verificacao-independente.txt` | `53cd873e97dcf708c8b71298c4038617ad154b2b6599ab4775507dd357387bdc` |
| `outbox/tabelas/visibilidade-por-mutante.tsv` | `f9c4554aa1b4db3445361e57e005dc34826927c019927c996326fa5fa7f34963` |
| `outbox/codigo/verificacao-direcao-classe-i.py` *(reentrega r2)* | `f84792483e9afc95d4609611976dae4e80cd48bb4f5880122c79f32627ef175e` |
| `outbox/tabelas/saida-verificacao-direcao.txt` *(reentrega r2)* | `14f048c1be7f4a5d9962cead967d6d6bbb3a1ad8fedc4ba69c1b2857ca0b967b` |
| `outbox/codigo/conferencia-forte-direcao.py` *(reentrega r3)* | `f5a6a2537ca56b0aa77aed476a34cab335637a532d78fcbb3e1de48bcddc8117` |
| `outbox/tabelas/saida-conferencia-forte.txt` *(reentrega r3)* | `edd01d3bff08a8003ca9a5d986ba80b097f1cfe13f9fae5e1e23d26317e15183` |

Entradas, ambas do bundle congelado, **importadas ou parseadas e nunca transcritas**:

| entrada | `sha256` (CRLF→LF) | como foi usada |
|---|---|---|
| `bundle/arquivos/…/T-083/outbox/enumeracao-mutantes.py` | `55a17bc41f7487e5e04b70d43eed223250bffec52aeb8aa10dcd931fbb1e1c8c` | importado como módulo (`CATALOGO`, `val_de_inteiro`, `CAP`) |
| `bundle/arquivos/…/T-083/outbox/resultado.md` | `c2c9b5547c75f17e53c8c1f0f670aaa3eb6907331e047bc7d1f6d7bc04ccfd6b` | tabela 5.1 parseada — âncora (d) |

Importar em vez de transcrever é o que impede erro de cópia nas 66 definições; parsear em vez
de digitar é o que impede erro de transcrição nas 264 células da âncora (d).

### Errata — 2026-09-07, reentrega após devolução formal

`agente-1` devolveu esta entrega por defeito formal (evento `000017`), com dois defeitos
medidos, ambos no texto publicado. A ciência não foi devolvida: o revisor recomputou os 7
`sha256`, as classes 6/13/15/32, a família `carry` e a identidade `sobe + desce = div`, e todos
reproduzem. Reconferi cada defeito antes de editar (papel §9.1) e **os dois procedem**:

1. **a conclusão excedia a evidência.** A frase *"portanto a anomalia é fenômeno medido, não
   artefato do contador"* apoiava-se em `verificacao-independente-classe-i.py`, que mede
   `suporte_dif` e `div` e **não** mede `sobe`/`desce` — a grandeza de que a anomalia da seção 5
   é feita. Conferido por `grep -n "sobe\|desce"` sobre o arquivo: hit único, linha 14, dentro de
   comentário. É o achado 1 de `RC-T-109`, severidade `maior`, que não rebaixo nem reclassifico.
   **Conserto:** medi a grandeza que faltava, em vez de estreitar a frase. Escrevi
   `outbox/codigo/verificacao-direcao-classe-i.py`, que refaz a passada pela mesma rota
   independente e conta `sobe`/`desce` com controles de direção. A partição 3/11/1 e os números
   exatos de `C3` reconferem. A seção 5 traz a medição;
2. **três ponteiros de seção erravam o alvo**, e os três apontavam justamente para a
   qualificação que segura uma afirmação forte. Conferidos contra os cabeçalhos deste documento:
   "dito na seção 8" → é a **seção 9** (`Limitações`); "proposta de oportunidade (§9)" → é a
   **seção 10** (`Propostas registradas`); "seção 3, coluna `a=0`" → a coluna `a=0` só existe na
   **seção 5** (matriz 2×2); a seção 3 não a tem. Os três estão corrigidos, e na primeira também
   escrevi por extenso qual é o sentido restrito, em vez de só apontar para ele.

**Nada da faixa autenticada foi reescrito.** Os 5 `sha256` da primeira entrega continuam válidos
e recomputados (`verificacao-independente-classe-i.py` =
`b708e01b74bc0e3ab3d68ede7bace6d9089a428de36d995b8a0a2fd27bcba4d0`, idêntico ao publicado); os
dois artefatos novos entram como linhas próprias, marcadas *(reentrega r2)*. O pré-registro do
critério de morte (seção 6) não foi tocado.

### Errata r3 — 2026-09-07, reentrega após a segunda devolução formal

`agente-1` devolveu a reentrega r2 por defeito formal (evento `000023`). O rito passou nos itens
1 a 6 — os 7 `sha256` recomputados sob CRLF→LF, as classes 6/13/15/32, a família `carry`, a
partição 3/11/1 e os números de `C3` reconferidos direto do TSV bruto — e reprovou no item 7,
**linguagem epistemológica**, por defeito **diferente** do da primeira devolução.

**O defeito, e ele procede.** A frase de veredito da seção 6 declarava a qualificação
**exaustiva** (*"O sentido é esse e só esse"*) enumerando apenas a restrição de **domínio**,
quando esta mesma entrega mede uma **segunda** restrição, que não é de domínio: a seção 5 e a
limitação 5 da seção 9 registram que o mecanismo de `T-086` §7 é *"suficiente e não necessário"*
e *"cobre 3 dos 15"*. O ponteiro para a seção 9 continuava certo, mas o *"e só esse"* fechava a
lista antes que a segunda restrição entrasse — e quem lesse só a seção do veredito levaria
*"§7 generaliza"* com a única ressalva sendo o domínio. É o achado 1 de `RC-T-109-r2`,
severidade `maior`, que não rebaixo nem reclassifico.

**Reconferi a premissa antes de editar (papel §9.1), e não pela leitura do parecer.** Li a
seção 7 da cópia **congelada** de `T-086` no bundle e recomputei o digest dela:

```
bundle/arquivos/research/tarefas/T-086/outbox/resultado.md
sha256 (CRLF→LF) = 3a42125be8db8dd36d31fa8389d1bc73c5d5e2e9aecad4699fe6e616191ccc46
```

confere com o valor que a devolução cita. E a seção 7 daquele arquivo de fato **amarra as
duas** coisas: publica a cegueira (*"um comparador que aferisse só o predicado `v > 0` seria
cego a este mutante em 100 % dos pares"*) **e** a dominação monótona como predição
(*"`desce = 0` é **predição** do mecanismo, não coincidência"*). **Nenhuma divergência entre a
minha medição e a premissa da devolução**: o defeito é o que ela demonstra.

**Conserto.** A frase da seção 6 passa a enumerar as **duas** restrições, e o *"e só esse"* sai.
Adotei a sugestão não vinculante do parecer no conteúdo — nomear que generaliza a **cegueira** e
não o **mecanismo** — em vez da alternativa de voltar a delegar a lista inteira à seção 9,
porque a seção 6 é a seção do veredito e é ela que o leitor apressado leva; delegar devolveria
o mesmo risco que a primeira devolução apontou. A lista fecha remetendo à seção 9 para as demais
limitações, sem declarar exaustividade sobre elas. **Nenhuma medição nova foi necessária para
este item, e nenhum número mudou.**

**Os dois achados `menores` de `RC-T-109-r2`, que a devolução deixou à minha escolha, também
estão tratados:**

- **achado 2 (título).** O título afirmava *"nenhum mutante da família `carry` é visível"*,
  contando dentro de uma afirmação de **visibilidade** os 4 que não terminam (`C5`–`C8`) e os 2
  que não acusam (`C1`, `E12`) — e para esses 6 "visível ao comparador de suporte" não está
  definido pelas definições desta entrega (`suporte_dif` só é contado sobre terminantes, seção
  3; a classificação usa `div > 0`, seção 4). O título agora diz **"nenhum dos 8 mutantes
  `carry` que terminam e acusam é visível"**. O corpo já fazia a decomposição correta nas seções
  0 e 4.2 e não mudou;
- **achado 3 (força da reconferência).** Consertado **medindo**, não estreitando a frase.
  `outbox/codigo/conferencia-forte-direcao.py` compara valor a valor as 34 linhas contra o TSV
  da passada principal: **136 números, zero divergência**, com ground truth próprio que exige
  que o comparador acuse a perturbação que o achado descreve. A seção 5 traz a medição.
  **Não alterei `verificacao-direcao-classe-i.py`**: o `sha256` dele já está publicado, e faixa
  autenticada não se reescreve depois da medição (papel §9.1) — a conferência entra como
  artefato próprio, com digest próprio.

**Nada da faixa autenticada foi reescrito nesta volta tampouco.** Recomputei os **7** `sha256`
anteriores sob CRLF→LF e os sete reproduzem, idênticos aos publicados; os dois artefatos de r3
entram como linhas próprias. O pré-registro do critério de morte (seção 6) continua intocado —
o que mudou na seção 6 é a oração de **veredito**, que está fora do pré-registro.

---

## 1. Portão de calibração — VALOR, impresso ANTES do resultado principal

`saida-visibilidade.txt` seção `[3]`. O tempo **não** é condição deste portão; ele está na
seção 7, à parte.

### 1.1 Ground truth do lado (A), antes de tudo — `[1]`

O papel §3 manda todo programa novo começar conferindo tabela conhecida, no próprio output.
As âncoras de `π(x)` do papel **não se aplicam**: este programa não conta primos. O que ele
precisa ancorar é o lado (A), `v_p(C(n,k))`, e a via independente é **Legendre**, que não
constrói o inteiro e não divide por `p`. **16 de 16 células conferem**, incluindo
`v_7(C(243,6)) = 1` e `v_11(C(240,10)) = 1`, que são os dois pares que reaparecem nas células
(a) e (b) abaixo.

### 1.2 Células (a) e (b) — `E10`, a única âncora **independente**

| célula | grandeza | obtido | esperado | |
|---|---|---|---|---|
| (a) | `div` em `p=7` | 13.320 | 13.320 | **PASS** |
| (a) | `sobe` em `p=7` | 13.320 | 13.320 | **PASS** |
| (a) | `desce` em `p=7` | 0 | 0 | **PASS** |
| (a) | `suporte_dif` em `p=7` | 0 | 0 | **PASS** |
| (a) | menor par divergente `p=7` | `(243, 6)`: `1 → 2` | `(243, 6)`: `1 → 2` | **PASS** |
| (b) | `div` em `p=11` | 3.690 | 3.690 | **PASS** |
| (b) | `sobe` em `p=11` | 3.690 | 3.690 | **PASS** |
| (b) | `desce` em `p=11` | 0 | 0 | **PASS** |
| (b) | `suporte_dif` em `p=11` | 0 | 0 | **PASS** |
| (b) | menor par divergente `p=11` | `(240, 10)`: `1 → 2` | `(240, 10)`: `1 → 2` | **PASS** |

**Força desta âncora: independente.** `RC-T-086-r2` recomputou estes dez números por terceira
via — lado (A) por Legendre/soma de dígitos, mutante retranscrito — e não releu a entrega de
`T-086`.

### 1.3 Célula (c) — denominador recomputado no output

`sum(n+1 for n in range(201, 2001)) = 1.982.700`, e os pares efetivamente comparados fecham
**1.982.700 em cada primo**. **PASS** nas três subcélulas.

### 1.4 Célula (d) — os 264 valores contra a tabela 5.1 de `RES-T-083`

**264 de 264 células conferem** (66 mutantes × 2 primos × {`div`, `estouro`}).

**E este placar NÃO é validação independente, e a diferença de força vai declarada aqui em vez
de sumir atrás do número.** `RC-T-086-r2` achado 1 mede que `RC-T-083` **não executou**
`enumeracao-mutantes.py` — o cabeçalho da tabela daquele parecer é *"Recomputei, do próprio
documento, e bate"*, isto é, recomputação da **razão** a partir da contagem já publicada, não
da contagem. Logo a tabela 5.1 é **uma corrida só**, e reproduzi-la é conferência contra si
mesma de outra sessão. Não leia "264 de 264" como duas execuções independentes.

### 1.5 Placar

**PORTÃO DE CALIBRAÇÃO: PASS** em (a), (b), (c) e (d).

---

## 2. O portão próprio do contador de suporte, e o limite do ancoramento

**Obrigatório escrever, e a razão é `OP-447`.** `div` e `estouro` são grandezas **antigas**,
publicadas por `T-083`. `suporte_dif` é grandeza **nova**: nenhuma tarefa desta linha a mediu
para o catálogo inteiro — `T-086` a mediu só para `E10`.

**O que a tabela 5.1 valida:** que este programa reproduz as contagens de divergência e de
estouro de `T-083` nos dois primos, nos 66 mutantes.

**O que ela não valida:** o contador de suporte. Existe perturbação que troca **quais** pares
divergem preservando **quantos** — o que move `suporte_dif` e deixa `div` fixo. Reproduzir os
66 `div` não toca no que o contador de suporte lê. Por isso o contador tem portão próprio,
com os dois sinais.

**Controle negativo:** `E10`, `suporte_dif = 0` nos dois primos (células (a) e (b)) — **PASS**.

**Controle positivo:** `E2` (`if val > 0`) e `E4` (`if val < p`), **nomeados antes de rodar**,
com o mecanismo aritmético escrito: ambos mudam o ramo que incrementa `carries` em pares onde
o original não incrementa nenhuma vez, logo levam `a = 0` a `M > 0` e **obrigam** o suporte a
se mover. A **taxa** vai reportada porque *"acusa e não é constante"* não basta (`OP-284`: um
controle que dispara em 100 % dos pares prova pouco):

| controle | `p` | `suporte_dif` | terminantes | taxa |
|---|---|---|---|---|
| `E2` | 7 | 411.581 | 1.982.700 | **0,207586** |
| `E2` | 11 | 425.868 | 1.982.700 | **0,214792** |
| `E4` | 7 | 420.842 | 1.982.700 | **0,212257** |
| `E4` | 11 | 542.360 | 1.982.700 | **0,273546** |

**PORTÃO DO CONTADOR DE SUPORTE: PASS nos dois sinais.** As quatro taxas estão entre 0,21 e
0,28 — nem zero nem 1,000, que são os dois modos de um controle não provar nada.

**Uma leitura honesta da taxa de `E2`, que o número bruto esconde.** `E2` acusa
`suporte_dif = 411.581` em `p = 7`, e 411.581 é exatamente a população de pares com `a = 0`
naquele primo (**seção 5**, matriz 2×2: os 15 têm `(a=0,M=0) = 411.581` e `(a=0,M>0) = 0`, logo
a coluna `a = 0` soma 411.581 — a seção 3 não tem coluna `a=0`). Isto é, **sobre a população
que o predicado de suporte pode discriminar, `E2` erra em 100 % dos casos** — a taxa 0,207586 é baixa só porque o
denominador é o total de pares. `E2` é portanto um controle positivo *forte* no sentido de
`OP-284` só sob o denominador global; sob o denominador relevante ele é o caso saturado que
`OP-284` diz provar pouco. `E4` não tem esse problema: ele acusa nas duas direções
(`a=0,M>0` = 411.581 e `a>0,M=0` = 9.261 em `p = 7`), e é o controle que de fato demonstra
que a matriz do contador sabe sair da diagonal pelos **dois** lados.

---

## 3. Tabela por mutante e por primo — as classes são recomputáveis daqui

Seis colunas por linha, conforme pedido. Também em
`outbox/tabelas/visibilidade-por-mutante.tsv` (com a coluna `edicao` completa) e em
`outbox/tabelas/saida-visibilidade.txt` seção `[5]`.

**Definições, e a armadilha do sentinela.** As funções do catálogo devolvem `None` ao estourar
`CAP = 64`. Em Python `None != a` é verdadeiro e `None == 0` é falso, então um mutante que
**não termina** seria contado como divergente em todo par e como discordante de suporte em
todo par com `a == 0` — e nada disso seria propriedade aritmética do mutante. Por isso:

- `div` **inclui** os não terminantes, porque é assim que a tabela 5.1 de `T-083` define a
  coluna que serve de âncora (*"A divergência soma resposta errada e não-terminação"*, §5.1
  daquela entrega). Comparar sob outra definição invalidaria a âncora;
- `sobe`, `desce` e `suporte_dif` são contados **somente sobre pares terminantes**;
- `estouro` é coluna própria.

Consequência aritmética a conferir na tabela: para todo mutante **terminante**,
`sobe + desce = div`. Para os 6 da classe N, `div = estouro` e `sobe = desce = 0`.

<!-- tabela gerada de outbox/tabelas/visibilidade-por-mutante.tsv -->

| id | família | edição | classe | `p` | pares | div | sobe | desce | suporte_dif | estouro |
|---|---|---|---|---|---|---|---|---|---|---|
| `W1` | while | `while x > 0 or y > 0` | **0** | 7 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| | | | | 11 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| `W2` | while | `while (x > 0 and y > 0) or carry > 0` | **0** | 7 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| | | | | 11 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| `W3` | while | `while x > 0 or y > 0 or carry > 1` | **0** | 7 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| | | | | 11 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| `W4` | while | `while x > 1 or y > 0 or carry > 0` | **0** | 7 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| | | | | 11 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| `W5` | while | `while x > 0 or (y > 0 and carry > 0)` | **0** | 7 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| | | | | 11 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| `V1` | val | `val = rx + ry` | **I** | 7 | 1.982.700 | 227.143 | 0 | 227.143 | 0 | 0 |
| | | | | 11 | 1.982.700 | 154.880 | 0 | 154.880 | 0 | 0 |
| `V2` | val | `val = rx + carry` | **V** | 7 | 1.982.700 | 1.571.119 | 0 | 1.571.119 | 1.571.119 | 0 |
| | | | | 11 | 1.982.700 | 1.556.832 | 0 | 1.556.832 | 1.556.832 | 0 |
| `V3` | val | `val = ry + carry` | **V** | 7 | 1.982.700 | 1.571.119 | 0 | 1.571.119 | 1.571.119 | 0 |
| | | | | 11 | 1.982.700 | 1.556.832 | 0 | 1.556.832 | 1.556.832 | 0 |
| `V4` | val | `val = rx - ry + carry` | **V** | 7 | 1.982.700 | 1.571.119 | 0 | 1.571.119 | 1.571.119 | 0 |
| | | | | 11 | 1.982.700 | 1.556.832 | 0 | 1.556.832 | 1.556.832 | 0 |
| `V5` | val | `val = rx + ry - carry` | **I** | 7 | 1.982.700 | 397.747 | 0 | 397.747 | 0 | 0 |
| | | | | 11 | 1.982.700 | 284.130 | 0 | 284.130 | 0 | 0 |
| `V6` | val | `val = rx * ry + carry` | **V** | 7 | 1.982.700 | 575.021 | 352.361 | 222.660 | 179.611 | 0 |
| | | | | 11 | 1.982.700 | 880.130 | 809.666 | 70.464 | 277.468 | 0 |
| `V7` | val | `val = rx + ry + carry + 1` | **V** | 7 | 1.982.700 | 677.138 | 677.138 | 0 | 221.585 | 0 |
| | | | | 11 | 1.982.700 | 462.770 | 462.770 | 0 | 161.084 | 0 |
| `V8` | val | `val = rx + ry + carry - 1` | **V** | 7 | 1.982.700 | 639.649 | 0 | 639.649 | 293.736 | 0 |
| | | | | 11 | 1.982.700 | 447.130 | 0 | 447.130 | 193.900 | 0 |
| `V9` | val | `val = ry + rx + carry` | **0** | 7 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| | | | | 11 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| `V10` | val | `val = rx + ry + carry * carry` | **0** | 7 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| | | | | 11 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| `V11` | val | `val = rx + ry + carry + p` | **N** | 7 | 1.982.700 | 1.982.700 | 0 | 0 | 0 | 1.982.700 |
| | | | | 11 | 1.982.700 | 1.982.700 | 0 | 0 | 0 | 1.982.700 |
| `T1` | limiar | `if val > p` | **V** | 7 | 1.982.700 | 639.649 | 0 | 639.649 | 293.736 | 0 |
| | | | | 11 | 1.982.700 | 447.130 | 0 | 447.130 | 193.900 | 0 |
| `T2` | limiar | `if val >= p - 1` | **V** | 7 | 1.982.700 | 675.563 | 675.563 | 0 | 221.585 | 0 |
| | | | | 11 | 1.982.700 | 462.275 | 462.275 | 0 | 161.084 | 0 |
| `T3` | limiar | `if val >= p + 1` | **V** | 7 | 1.982.700 | 639.649 | 0 | 639.649 | 293.736 | 0 |
| | | | | 11 | 1.982.700 | 447.130 | 0 | 447.130 | 193.900 | 0 |
| `T4` | limiar | `if val > p - 1` | **0** | 7 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| | | | | 11 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| `T5` | limiar | `if val <= p` | **V** | 7 | 1.982.700 | 1.667.223 | 1.478.439 | 188.784 | 414.956 | 0 |
| | | | | 11 | 1.982.700 | 1.755.872 | 1.320.075 | 435.797 | 482.950 | 0 |
| `T6` | limiar | `if val >= 2*p` | **V** | 7 | 1.982.700 | 1.571.119 | 0 | 1.571.119 | 1.571.119 | 0 |
| | | | | 11 | 1.982.700 | 1.556.832 | 0 | 1.556.832 | 1.556.832 | 0 |
| `T7` | limiar | `if val == p` | **V** | 7 | 1.982.700 | 1.317.667 | 0 | 1.317.667 | 952.963 | 0 |
| | | | | 11 | 1.982.700 | 1.381.132 | 0 | 1.381.132 | 1.120.772 | 0 |
| `T8` | limiar | `if val >= 2*p - 1` | **V** | 7 | 1.982.700 | 1.571.119 | 0 | 1.571.119 | 1.571.119 | 0 |
| | | | | 11 | 1.982.700 | 1.556.832 | 0 | 1.556.832 | 1.556.832 | 0 |
| `T9` | limiar | `if val > 2*p - 2` | **V** | 7 | 1.982.700 | 1.571.119 | 0 | 1.571.119 | 1.571.119 | 0 |
| | | | | 11 | 1.982.700 | 1.556.832 | 0 | 1.556.832 | 1.556.832 | 0 |
| `T10` | limiar | `if val >= p and val < 2*p - 1` | **I** | 7 | 1.982.700 | 27.804 | 0 | 27.804 | 0 | 0 |
| | | | | 11 | 1.982.700 | 6.600 | 0 | 6.600 | 0 | 0 |
| `T11` | limiar | `if val >= p and rx > 0` | **I** | 7 | 1.982.700 | 34.339 | 0 | 34.339 | 0 | 0 |
| | | | | 11 | 1.982.700 | 14.630 | 0 | 14.630 | 0 | 0 |
| `T12` | limiar | `if val >= p and carry == 0` | **I** | 7 | 1.982.700 | 721.182 | 0 | 721.182 | 0 | 0 |
| | | | | 11 | 1.982.700 | 658.132 | 0 | 658.132 | 0 | 0 |
| `T13` | limiar | `if val >= p or rx == p - 1` | **V** | 7 | 1.982.700 | 79.769 | 79.769 | 0 | 38.975 | 0 |
| | | | | 11 | 1.982.700 | 32.325 | 32.325 | 0 | 16.794 | 0 |
| `C1` | carry | `carry = 1` | **0** | 7 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| | | | | 11 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| `C2` | carry | `carry = 0` | **I** | 7 | 1.982.700 | 227.143 | 0 | 227.143 | 0 | 0 |
| | | | | 11 | 1.982.700 | 154.880 | 0 | 154.880 | 0 | 0 |
| `C3` | carry | `carry = val % p` | **I** | 7 | 1.982.700 | 461.853 | 402.318 | 59.535 | 0 | 0 |
| | | | | 11 | 1.982.700 | 337.350 | 311.731 | 25.619 | 0 | 0 |
| `C4` | carry | `carry = val // p + 1` | **I** | 7 | 1.982.700 | 209.475 | 209.475 | 0 | 0 | 0 |
| | | | | 11 | 1.982.700 | 147.345 | 147.345 | 0 | 0 | 0 |
| `C5` | carry | `carry = val` | **N** | 7 | 1.982.700 | 1.571.119 | 0 | 0 | 0 | 1.571.119 |
| | | | | 11 | 1.982.700 | 1.556.832 | 0 | 0 | 0 | 1.556.832 |
| `C6` | carry | `carry = p` | **N** | 7 | 1.982.700 | 1.571.119 | 0 | 0 | 0 | 1.571.119 |
| | | | | 11 | 1.982.700 | 1.556.832 | 0 | 0 | 0 | 1.556.832 |
| `C7` | carry | `else: carry = 1` | **N** | 7 | 1.982.700 | 1.982.700 | 0 | 0 | 0 | 1.982.700 |
| | | | | 11 | 1.982.700 | 1.982.700 | 0 | 0 | 0 | 1.982.700 |
| `C8` | carry | `else: carry = val` | **N** | 7 | 1.982.700 | 1.982.700 | 0 | 0 | 0 | 1.982.700 |
| | | | | 11 | 1.982.700 | 1.982.700 | 0 | 0 | 0 | 1.982.700 |
| `C9` | carry | `carry = val // p if val < 2*p-1 else 0` | **I** | 7 | 1.982.700 | 2.205 | 0 | 2.205 | 0 | 0 |
| | | | | 11 | 1.982.700 | 605 | 0 | 605 | 0 | 0 |
| `C10` | carry | `carry = 1 - val // p` | **I** | 7 | 1.982.700 | 227.143 | 0 | 227.143 | 0 | 0 |
| | | | | 11 | 1.982.700 | 154.880 | 0 | 154.880 | 0 | 0 |
| `R1` | rx/ry | `rx = x % (p + 1)` | **V** | 7 | 1.982.700 | 1.269.195 | 783.126 | 486.069 | 448.660 | 0 |
| | | | | 11 | 1.982.700 | 1.111.416 | 653.751 | 457.665 | 402.185 | 0 |
| `R2` | rx/ry | `ry = y % (p + 1)` | **V** | 7 | 1.982.700 | 1.269.195 | 783.126 | 486.069 | 448.660 | 0 |
| | | | | 11 | 1.982.700 | 1.111.416 | 653.751 | 457.665 | 402.185 | 0 |
| `R3` | rx/ry | `rx = x % (p * p)` | **V** | 7 | 1.982.700 | 1.768.354 | 1.768.354 | 0 | 404.379 | 0 |
| | | | | 11 | 1.982.700 | 1.619.559 | 1.619.559 | 0 | 415.061 | 0 |
| `R4` | rx/ry | `rx = x // p` | **V** | 7 | 1.982.700 | 1.542.079 | 1.418.827 | 123.252 | 413.653 | 0 |
| | | | | 11 | 1.982.700 | 1.234.800 | 890.483 | 344.317 | 436.448 | 0 |
| `S1` | passo | `x //= p + 1` | **V** | 7 | 1.982.700 | 1.012.956 | 535.064 | 477.892 | 375.599 | 0 |
| | | | | 11 | 1.982.700 | 819.250 | 411.000 | 408.250 | 295.203 | 0 |
| `S2` | passo | `y //= p + 1` | **V** | 7 | 1.982.700 | 1.012.956 | 535.064 | 477.892 | 375.599 | 0 |
| | | | | 11 | 1.982.700 | 819.250 | 411.000 | 408.250 | 295.203 | 0 |
| `S3` | passo | `x //= p * p` | **V** | 7 | 1.982.700 | 1.000.321 | 147.140 | 853.181 | 393.109 | 0 |
| | | | | 11 | 1.982.700 | 965.547 | 99.330 | 866.217 | 395.883 | 0 |
| `S4` | passo | `y //= p * p` | **V** | 7 | 1.982.700 | 1.000.321 | 147.140 | 853.181 | 393.109 | 0 |
| | | | | 11 | 1.982.700 | 965.547 | 99.330 | 866.217 | 395.883 | 0 |
| `S5` | passo | `x //= p - 1` | **V** | 7 | 1.982.700 | 1.102.484 | 615.538 | 486.946 | 386.864 | 0 |
| | | | | 11 | 1.982.700 | 855.508 | 393.159 | 462.349 | 291.647 | 0 |
| `S6` | passo | `x, y = y // p, x // p` | **0** | 7 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| | | | | 11 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| `E1` | limiar | `if val >= p - 2` | **V** | 7 | 1.982.700 | 1.415.948 | 1.415.948 | 0 | 363.281 | 0 |
| | | | | 11 | 1.982.700 | 812.870 | 812.870 | 0 | 267.294 | 0 |
| `E2` | limiar | `if val > 0` | **V** | 7 | 1.982.700 | 1.982.700 | 1.982.700 | 0 | 411.581 | 0 |
| | | | | 11 | 1.982.700 | 1.982.700 | 1.982.700 | 0 | 425.868 | 0 |
| `E3` | limiar | `if rx + ry >= p` | **I** | 7 | 1.982.700 | 227.143 | 0 | 227.143 | 0 | 0 |
| | | | | 11 | 1.982.700 | 154.880 | 0 | 154.880 | 0 | 0 |
| `E4` | limiar | `if val < p` | **V** | 7 | 1.982.700 | 1.494.933 | 1.237.305 | 257.628 | 420.842 | 0 |
| | | | | 11 | 1.982.700 | 1.827.222 | 1.217.215 | 610.007 | 542.360 | 0 |
| `E5` | val | `val = rx + ry + carry * p` | **N** | 7 | 1.982.700 | 1.571.119 | 0 | 0 | 0 | 1.571.119 |
| | | | | 11 | 1.982.700 | 1.556.832 | 0 | 0 | 0 | 1.556.832 |
| `E6` | val | `val = rx + ry + 2*carry` | **I** | 7 | 1.982.700 | 216.678 | 216.678 | 0 | 0 | 0 |
| | | | | 11 | 1.982.700 | 147.785 | 147.785 | 0 | 0 | 0 |
| `E7` | val | `val = rx + ry * carry` | **V** | 7 | 1.982.700 | 1.571.119 | 0 | 1.571.119 | 1.571.119 | 0 |
| | | | | 11 | 1.982.700 | 1.556.832 | 0 | 1.556.832 | 1.556.832 | 0 |
| `E8` | val | `val = rx * rx + ry + carry` | **V** | 7 | 1.982.700 | 1.586.666 | 1.586.666 | 0 | 357.745 | 0 |
| | | | | 11 | 1.982.700 | 1.399.930 | 1.399.930 | 0 | 372.780 | 0 |
| `E9` | carry | `carry = val // (p + 1)` | **I** | 7 | 1.982.700 | 66.465 | 0 | 66.465 | 0 | 0 |
| | | | | 11 | 1.982.700 | 28.655 | 0 | 28.655 | 0 | 0 |
| `E10` | carry | `carry = val // (p - 1)` | **I** | 7 | 1.982.700 | 13.320 | 13.320 | 0 | 0 | 0 |
| | | | | 11 | 1.982.700 | 3.690 | 3.690 | 0 | 0 | 0 |
| `E11` | carry | `carry = val % 2` | **I** | 7 | 1.982.700 | 101.143 | 0 | 101.143 | 0 | 0 |
| | | | | 11 | 1.982.700 | 72.050 | 0 | 72.050 | 0 | 0 |
| `E12` | carry | `else: carry = val // p` | **0** | 7 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| | | | | 11 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| `E13` | while | `while x > 0 and y > 0 or carry > 0` | **0** | 7 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| | | | | 11 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| `E14` | while | `while x > 0 or y > 1 or carry > 0` | **0** | 7 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| | | | | 11 | 1.982.700 | 0 | 0 | 0 | 0 | 0 |
| `E15` | rx/ry | `ry = y % (p * p)` | **V** | 7 | 1.982.700 | 1.768.354 | 1.768.354 | 0 | 404.379 | 0 |
| | | | | 11 | 1.982.700 | 1.619.559 | 1.619.559 | 0 | 415.061 | 0 |
| `E16` | rx/ry | `ry = y // p` | **V** | 7 | 1.982.700 | 1.542.079 | 1.418.827 | 123.252 | 413.653 | 0 |
| | | | | 11 | 1.982.700 | 1.234.800 | 890.483 | 344.317 | 436.448 | 0 |
| `E17` | passo | `y //= p - 1` | **V** | 7 | 1.982.700 | 1.102.484 | 615.538 | 486.946 | 386.864 | 0 |
| | | | | 11 | 1.982.700 | 855.508 | 393.159 | 462.349 | 291.647 | 0 |

---

## 4. Contagem por classe — os 66 somados sem sobra

| classe | definição | quantos | quais |
|---|---|---|---|
| **N** | não terminante: `estouro > 0` em `p=7` ou `p=11` | **6** | `V11`, `C5`, `C6`, `C7`, `C8`, `E5` |
| **0** | não acusa: terminante e `div == 0` nos dois primos | **13** | `W1`, `W2`, `W3`, `W4`, `W5`, `V9`, `V10`, `T4`, `C1`, `S6`, `E12`, `E13`, `E14` |
| **I** | **invisível ao suporte**: terminante, `div > 0` em ao menos um primo, `suporte_dif == 0` nos **dois** | **15** | `V1`, `V5`, `T10`, `T11`, `T12`, `C2`, `C3`, `C4`, `C9`, `C10`, `E3`, `E6`, `E9`, `E10`, `E11` |
| **V** | visível ao suporte: terminante, `div > 0`, `suporte_dif > 0` em algum primo | **32** | `V2`, `V3`, `V4`, `V6`, `V7`, `V8`, `T1`, `T2`, `T3`, `T5`, `T6`, `T7`, `T8`, `T9`, `T13`, `R1`, `R2`, `R3`, `R4`, `S1`, `S2`, `S3`, `S4`, `S5`, `E1`, `E2`, `E4`, `E7`, `E8`, `E15`, `E16`, `E17` |

**Soma = 66. CONFERE.**

### 4.1 A partição dos não terminantes reproduziu a de `T-083` §8.2 — não houve anomalia aqui

A montagem pré-registrou que em `p = 7` e `p = 11` a população não terminante já estava medida
por `T-083`: `V11`, `C7` e `C8` estouram em todo o domínio nos cinco primos, e `C5`, `C6` e
`E5` em parte do domínio nos cinco primos — **6 dos 66**. Os outros 6 estouros de `T-083`
(`V7`, `C4`, `E6`, `E10`, `S5`, `E17`) são exclusivos de `p = 2` e não alcançam esta faixa.
**A partição reproduziu exatamente**, e é por isso que `C4`, `E6` e `E10` aparecem aqui como
terminantes e classificáveis. Não há anomalia a reportar nesta seção.

### 4.2 A classe por família — e é aqui que a pergunta do objetivo é respondida

| família | N | 0 | I | V | total |
|---|---|---|---|---|---|
| `while` | 0 | 7 | 0 | 0 | 7 |
| `val` | 2 | 2 | **3** | 8 | 15 |
| `limiar` | 0 | 1 | **4** | 12 | 17 |
| **`carry`** | 4 | 2 | **8** | **0** | 14 |
| `rx/ry` | 0 | 0 | 0 | 6 | 6 |
| `passo` | 0 | 1 | 0 | 6 | 7 |
| **total** | 6 | 13 | **15** | 32 | 66 |

**A célula que responde ao objetivo é a `carry` × `V` = 0.** Dos 14 mutantes que editam o
valor do `carry`, **nenhum é visível** ao comparador de suporte: 4 não terminam nesta faixa
(`C5`, `C6`, `C7`, `C8`), 2 não acusam (`C1`, `E12`), e os 8 que acusam — `C2`, `C3`, `C4`,
`C9`, `C10`, `E9`, `E10`, `E11` — são **todos** invisíveis. A cegueira que `T-086` §7 mediu em
`E10` vale para a família inteira, sem exceção, nesta faixa e nestes dois primos.

**E ela não para na família.** 7 dos 15 invisíveis vêm de fora: `V1`, `V5` e `E6` (família
`val`) e `T10`, `T11`, `T12` e `E3` (família `limiar`). A propriedade não é da edição do
`carry`; a edição do `carry` é apenas suficiente para produzi-la.

---

## 5. Anomalia — reportada **antes** de interpretada (papel §7)

**O que era esperado.** `T-086` §7 apresentou a cegueira de `E10` amarrada a uma segunda
propriedade — divergência **estritamente unilateral**, *"o mutante nunca subestima"* — e ofereceu
um mecanismo que liga as duas: como `val // (p-1) >= val // p` para `val >= 0` e `p >= 2`, o
carry mutado domina o original em todo dígito, a contagem mutada domina a original, logo
`{v > 0} ⊆ {v_M > 0}`, e daí mais a igualdade das duas contagens de `v = 0` sai
`discordam em v > 0 = 0`. Sob esse mecanismo, esperava-se que os invisíveis fossem justamente
os que **só sobem**.

**O que foi observado** (`saida-visibilidade.txt` `[5]`, decomposto de
`visibilidade-por-mutante.tsv`):

| sentido da divergência | quantos dos 15 | quais |
|---|---|---|
| só **sobe** (`desce = 0` nos dois primos) | **3** | `C4`, `E6`, `E10` |
| só **desce** (`sobe = 0` nos dois primos) | **11** | `V1`, `V5`, `T10`, `T11`, `T12`, `C2`, `C9`, `C10`, `E3`, `E9`, `E11` |
| **os dois sentidos** | **1** | `C3` |

`C3` (`carry = val % p`) é o caso mais nítido: em `p = 7` ele **sobe em 402.318 pares e desce
em 59.535**, e ainda assim `suporte_dif = 0`; em `p = 11`, 311.731 e 25.619, e `suporte_dif = 0`
de novo.

**Por que é estranho.** O mecanismo de dominação monótona explica **3** dos 15 e não pode
explicar os outros 12: para um mutante que só desce, a inclusão é `{v_M > 0} ⊆ {v > 0}`, que é a
direção oposta; e para `C3`, que diverge nos dois sentidos, **não existe dominação em direção
nenhuma**. A cegueira ao suporte, portanto, **não requer** unilateralidade — as duas propriedades
que `T-086` §7 apresentou juntas vêm separadas nos dados desta faixa.

**O teste que distingue bug de fenômeno, e ele foi executado.** Se `suporte_dif = 0` para 12
divergentes não-unilaterais fosse defeito do contador, o defeito mais provável seria um contador
preso na diagonal — que devolvesse zero por construção. `outbox/codigo/verificacao-independente-classe-i.py`
mede exatamente isso, por rota independente em três eixos:

- lado (A) por **Legendre/soma de dígitos**, `v_p(C(n,k)) = (s_p(k) + s_p(n-k) - s_p(n))/(p-1)`,
  sem `math.comb` e sem divisão repetida do inteiro;
- os 15 mutantes **retranscritos à mão**, não importados de `enumeracao-mutantes.py`;
- o contador reescrito para publicar a **matriz 2×2 inteira** — `(a=0,M=0)`, `(a=0,M>0)`,
  `(a>0,M=0)`, `(a>0,M>0)` — em vez de só a diagonal, com `E2` e `E4` incluídos para forçar
  células fora dela.

Resultado (`saida-verificacao-independente.txt`), sobre os mesmos 1.982.700 pares por primo:

- **os 15 reconferem**: `fora_da_diagonal = 0` nos dois primos, para todos;
- a matriz dos 15 é a **mesma** em todos eles: `(a=0,M=0) = 411.581` e `(a>0,M>0) = 1.571.119` em
  `p = 7`; `425.868` e `1.556.832` em `p = 11`. Os 15 concordam com o lado (A) sobre **onde** o
  conjunto-zero está, par a par, e discordam só sobre o valor;
- os `div` dos 15 reconferem também, pela rota que não usa `math.comb`;
- **o contador não está preso na diagonal**: `E2` dá `fora_da_diagonal` = 411.581 e 425.868, e
  `E4` dá 420.842 e 542.360, com células nos **dois** lados fora da diagonal (`E4`, `p=7`:
  `a=0,M>0` = 411.581 e `a>0,M=0` = 9.261);
- zero estouros entre os 17 alvos, como esperado — nenhum deles é da classe N.

**Mas esse programa cobre só metade da anomalia, e a metade que ele cobre não é a que importa
mais.** A anomalia desta seção tem duas metades: (i) os 15 têm `suporte_dif = 0`; e (ii) 12 dos
15 **não** são estritamente unilaterais. `verificacao-independente-classe-i.py` mede `suporte_dif`
e `div`, e **não computa `sobe` nem `desce` em lugar nenhum** — a única ocorrência dos dois termos
naquele arquivo é um comentário na linha 14, e o cabeçalho de `[3]` em
`saida-verificacao-independente.txt` declara `(a=0,M=0) (a=0,M>0) (a>0,M=0) (a>0,M>0) |
fora_da_diagonal | div`, sem as duas colunas. E a identidade `sobe + desce = div` prende a
**soma**, nunca a divisão entre as parcelas: um contador que trocasse os dois lados devolveria o
mesmo `div`. A metade (ii) — que é a que contradiz `T-086` §7 — ficava, portanto, medida por uma
rota só. **Isso foi um defeito da primeira entrega, apontado pela devolução formal de `agente-1`
(evento `000017`) e pelo achado 1 de `RC-T-109`, e o consertei medindo, não estreitando a frase.**

`outbox/codigo/verificacao-direcao-classe-i.py` refaz a passada pela **mesma rota independente**
— Legendre/soma de dígitos, mutantes retranscritos à mão — e conta `sobe = (r > a)` e
`desce = (r < a)` sobre pares terminantes, com a mesma definição da passada principal. Controles
de direção: `E2` e `E4` **obrigam** `sobe` a se mexer (se `sobe` estivesse morto, "11 só descem"
não distinguiria fenômeno de contador quebrado, exatamente como "tudo na diagonal" não distinguia
no programa anterior); `C4` (só sobe) e `C2` (só desce) aferem os dois sentidos dentro da própria
classe medida. Resultado (`saida-verificacao-direcao.txt`):

- `sobe + desce + estouro = div` confere nas **34** linhas (17 alvos × 2 primos), sem exceção;
- controles vivos: `E2` dá `sobe` = 1.982.700 nos dois primos, `E4` dá 1.237.305 (`p=7`) e
  1.217.215 (`p=11`); `C4` dá `sobe` = 209.475 / 147.345 com `desce` = 0, e `C2` dá `sobe` = 0
  com `desce` = 227.143 / 154.880. Os **dois** contadores se mexem;
- **a partição de direção reconfere exatamente**: 3 só sobem (`C4`, `E6`, `E10`), 11 só descem,
  1 nos dois sentidos (`C3`) — os mesmos conjuntos, membro a membro;
- **`C3` reconfere no número exato**: `sobe`/`desce` = 402.318 / 59.535 em `p = 7` e
  311.731 / 25.619 em `p = 11`, idênticos aos publicados acima;
- zero estouros entre os 17 alvos.

**A reconferência é de valor exato, nas 34 linhas — não de sinal.** Isto foi fortalecido na
reentrega r3: `outbox/codigo/conferencia-forte-direcao.py` faz o `join` entre o bloco `[3]` de
`saida-verificacao-direcao.txt` (rota independente) e `visibilidade-por-mutante.tsv` (passada
principal) e compara `div`, `sobe`, `desce` e `estouro` célula a célula — **17 alvos × 2 primos
× 4 grandezas = 136 números, zero divergência**
(`saida-conferencia-forte.txt` `[3]`). Antes disso, o artefato provava sozinho o **balde** dos
14 alvos que não são `C3` e o **valor** só de `C3`; agora prova o valor dos 17. O programa
começa pelo seu próprio ground truth (`[1]`): injeta em memória a perturbação que um
comparador de sinal não pegaria — `V5`/`p = 7` com `desce` e `div` alterados em 1 e `sobe`
intacto em 0, que **não** muda o balde — e exige que o comparador a acuse; ele acusa as 2
células. Comparador que não pega a discrepância plantada não vale para atestar a ausência dela.

**Portanto a anomalia é fenômeno medido, não artefato do contador — agora nas duas metades.**
`suporte_dif` e `div` reconferem em `saida-verificacao-independente.txt`; `sobe` e `desce`
reconferem em `saida-verificacao-direcao.txt`, no valor exato conferido por
`saida-conferencia-forte.txt`. O que ela mostra é que o
mecanismo de `T-086` §7 é **suficiente e não necessário** para a cegueira. Registro isto como
observação, não como demonstração: não afirmo saber qual é o mecanismo que cobre os 12
restantes, e formular essa hipótese seria trabalho de outra tarefa. O que a medição sustenta é
que a explicação publicada em `T-086` §7 cobre 3 dos 15 casos desta faixa.

---

## 6. As duas leituras do critério de morte — e o veredito sob cada uma

**Pré-registro.** A montagem (volta 2, evento `000011`) registrou que o `criterio_de_morte`
gravado admite duas leituras, **não escolheu entre elas**, e pré-registrou que a entrega
publicasse `|classe I|` e `|classe I sem E10|` **lado a lado, na mesma tabela**, para que o
mesmo número decidisse as duas e nenhuma fosse escolhida depois de ver o resultado. É o que
esta seção faz.

O critério gravado, verbatim: *"falha se **todo** mutante do catalogo que diverge do lado (A)
tambem discordar do predicado `v > 0` em pelo menos um par, em `p=7` ou `p=11`, na faixa `n` de
201 a 2000; nesse caso `E10` e caso isolado, o resultado e a contagem de mutantes por classe de
visibilidade, e a secao 7 de `T-086` nao generaliza."*

| grandeza | valor | membros |
|---|---|---|
| `\|classe I\|` | **15** | `V1`, `V5`, `T10`, `T11`, `T12`, `C2`, `C3`, `C4`, `C9`, `C10`, `E3`, `E6`, `E9`, `E10`, `E11` |
| `\|classe I sem E10\|` | **14** | os mesmos, sem `E10` |

**Leitura A (literal).** O "todo" quantifica sobre **todos** os mutantes divergentes, `E10`
inclusive. `E10` diverge (13.320 pares em `p=7`, 3.690 em `p=11`) e **não** discorda de `v > 0`
(0 e 0, medido nas células (a) e (b)). O antecedente é falso — e já era antes de a tarefa
começar, por medição congelada em `T-086` `[3c]` e reproduzida em `RC-T-086-r2`.
→ **NÃO DISPARA.** E não podia disparar: sob esta leitura a tarefa não pode falhar pelo próprio
critério, o que o papel §0.4 não admite. É defeito do campo, e está registrado como proposta de
oportunidade (**seção 10** deste documento).

**Leitura B (consequente).** O "todo" quantifica sobre os divergentes **exceto** `E10` — a única
leitura sob a qual a oração *"nesse caso `E10` é caso isolado"* faz sentido. Dispara se e somente
se a classe I tiver `E10` como único membro. A classe I sem `E10` tem **14** membros.
→ **NÃO DISPARA.**

**As duas leituras concordam, e concordam pelo lado que não era garantido.** Sob a leitura A o
critério nunca poderia disparar; sob a leitura B ele poderia, e não disparou porque a medição
achou 14 outros invisíveis. O veredito de "não disparou" é, portanto, **substantivo sob a
leitura B** e vazio sob a leitura A. **Aplico a leitura B**, e declaro que a leitura A existe e
o que ela daria, conforme o pré-registro manda.

Consequência declarada pelo próprio critério, que é preciso ler ao contrário: como ele **não**
disparou, `E10` **não** é caso isolado, e a seção 7 de `T-086` **generaliza** — no sentido
restrito que esta medição autoriza. Duas restrições qualificam essa palavra, não uma, e a lista
inteira das limitações desta entrega está na **seção 9** (`Limitações e o que ficou fora do
escopo`):

1. **de domínio** — **para os 66 mutantes deste catálogo, em `p = 7` e `p = 11`, na faixa `n` de
   201 a 2000**. Fora dessa faixa, desse catálogo e desses dois primos a medição não diz nada;
2. **de objeto** — o que generaliza é a **cegueira** que `T-086` §7 relatou, **não o mecanismo**
   que §7 ofereceu para explicá-la. A seção 7 de `T-086` amarra as duas coisas: publica a
   cegueira (*"um comparador que aferisse só o predicado `v > 0` seria cego a este mutante em
   100 % dos pares"*) e a unilateralidade estrita com a dominação monótona que a prediz
   (*"`desce = 0` é **predição** do mecanismo, não coincidência"*). Esta medição as separa: a
   cegueira vale para 15 dos 66; a dominação monótona **não** — ela é suficiente e não
   necessária, e cobre **3 dos 15** (seção 5, e seção 9 limitação 5). Dizer "§7 generaliza" sem
   esta segunda restrição admitiria a leitura *"cegueira mais mecanismo"*, que é exatamente o
   que a seção 5 mede ao contrário.

**O sentido é esses dois.** Não declaro exaustiva nenhuma lista maior que esta: as duas
restrições acima são as que qualificam a palavra "generaliza", e as demais limitações da
seção 9 continuam valendo sem estarem reproduzidas aqui.

---

## 7. Custo — número informativo, **fora** do portão de calibração

| grandeza | valor |
|---|---|
| tempo de parede da passada principal | **419,6 s** |
| segundos de CPU do processo | **415,2 s** |
| razão `segundos_cpu_somada / segundos_parede` | **0,9895** |
| tempo total do programa (inclui `[1]` e o parser) | 423,6 s |
| passada de reconferência independente (suporte/`div`) | 59,9 s |
| passada de reconferência de direção (`sobe`/`desce`, reentrega r2) | 59,5 s |
| conferência forte valor-a-valor (reentrega r3) | 0,05 s |

Estado da máquina, amostrado pelo próprio programa (`Get-CimInstance`, sem instrumentação nova):

| instante | CPU em uso | memória livre |
|---|---|---|
| início | 7 % | 11,33 GiB de 23,71 GiB |
| fim | 13 % | 11,19 GiB de 23,71 GiB |

Ambiente: Python 3.14.7, `C:\Python314\python.exe`, `Windows-11-10.0.26200-SP0`, processo único
de thread única, sem `Pool`.

**A passada de direção não tem razão cpu/parede medida** — `verificacao-direcao-classe-i.py` não
amostra o estado da máquina, e nesse ponto ele é igual a `verificacao-independente-classe-i.py`.
Logo os **59,5 s** são parede-de-uma-sessão-só e **não servem de base de custo** para outra
tarefa (`OP-440`, papel §5). Ficam aqui só como ordem de grandeza, e a coincidência com os
59,9 s da outra reconferência é esperada: os dois programas percorrem os mesmos 17 alvos × 2
primos × 1.982.700 pares, com o mesmo `_laco`, diferindo apenas nos contadores acumulados.

**Por que os dois últimos números estão aqui (`OP-440`, papel §5).** Esta máquina roda três
agendas autônomas que dividem os mesmos núcleos, e tempo de parede de outra sessão não é
denominador. A razão cpu/parede de **0,9895** diz que este processo teve o núcleo praticamente
todo o tempo em que esteve rodando: os 419,6 s são custo do código, não contenção. Se a razão
tivesse vindo bem abaixo de 1, o número de parede seria parede-de-uma-sessão-só.

**Contra o teto declarado na montagem.** O teto era 2/5 de 1.379,5 s = **552 s**, declarado
como teto e não como estimativa central, porque os três primos descartados contêm os estouros
mais caros. Medido: 419,6 s, **76,0 % do teto**. Não modelei o custo pelo laço original —
`OP-300` mede que fazer isso subestimou `T-083` por 2,77×. O limite de parada do papel §5 (acima
de 1.379,5 s, procurar erro de implementação antes de documentar) **não** foi alcançado.

**O tempo não é condição de aprovação de nada aqui**, e a razão é `OP-349`: uma banda de tempo
construída sobre corridas anteriores não separa "implementação mais rápida" de "implementação
que mede outra coisa", e as corridas de referência de `T-083` não estão declaradas na mesma
máquina, mesma carga e mesma linha de compilação que esta.

---

## 8. Controles do papel §4 — aplicabilidade declarada, não omitida

Os controles de §4 (`shuffle`, `jitter σ=0,1`, sensibilidade a binning; piso de ≥20 seeds;
variação de todos os parâmetros para constante numérica) **não se aplicam** a esta medição, e a
razão vai escrita em vez de a seção sumir:

- **não há medição de dependência.** Não computo informação mútua, correlação, R² nem
  qui-quadrado. Os números são contagens de pares num domínio fechado;
- **não há dado sintético, aleatório ou simulado.** A enumeração é exaustiva e determinística
  sobre 1.982.700 pares `(n,k)` por primo — todo `n` de 201 a 2000, todo `k` de 0 a `n` — sem
  amostragem e sem seed. Rodar de novo dá o mesmo inteiro por construção, e a variabilidade que
  o piso de 20 seeds mede não existe aqui. A reconferência independente da seção 5 é confirmação
  disso: rota aritmética diferente, mesmos inteiros;
- **não há constante numérica** comparada a tabela de constantes.

---

## 9. Limitações e o que ficou fora do escopo

Preservadas em vez de aparadas:

1. **Dois primos, não cinco.** A medição é `p = 7` e `p = 11`. E a escolha **não é neutra para o
   resultado**: são os dois primos onde a população não terminante é a **menor** (6 dos 66, contra
   12 em `p = 2`, medido por `T-083` tabela 5.1 e reproduzido no portão (d)). Logo a classe N desta
   rodada é a menor possível e a classe I é a **maior possível**. Três dos 15 invisíveis — `C4`,
   `E6` e `E10` — estouram o teto em `p = 2` e nem chegariam a ser classificados lá. `|classe I| = 15`
   é um número desta faixa e destes dois primos, não da base `p` em geral. Proposta de oportunidade
   registrada (§10, proposta 3);
2. **Faixa `n` de 201 a 2000.** Nada aqui autoriza extrapolação para `n` fora dela;
3. **Um comparador, não "o" comparador.** "Invisível ao suporte" significa invisível a um
   comparador que afere **exatamente** o predicado `v > 0`. Um comparador que aferisse `v mod 2`,
   ou `v >= 2`, ou a distribuição de `v`, teria outra cegueira, e esta tarefa não a mediu;
4. **A âncora (d) é execução única**, e isso está dito na seção 1.4. As únicas células com
   segunda via independente são (a) e (b), que cobrem `E10`. Os outros 65 mutantes têm `div` e
   `estouro` conferidos contra uma corrida só de `T-083` — mais a reconferência por rota
   independente que a seção 5 fez para os 15 da classe I, que **é** segunda via para esses 15,
   e desde a reentrega r3 é segunda via **no valor exato** para os 17 alvos daquela passada
   (136 números, `saida-conferencia-forte.txt`), não só no balde;
5. **Não meço mecanismo.** A seção 5 mede que a explicação de `T-086` §7 cobre 3 dos 15; não
   proponho a explicação dos outros 12, e não afirmo que exista uma só;
6. **`sobe`/`desce`/`suporte_dif` só sobre terminantes**, por desenho. Os 6 da classe N ficam
   fora do alcance do critério, porque "diverge do lado (A)" não está definido para quem não
   termina;
7. **O corpo `## Instrucoes` de `tarefa.md` continua truncado.** O reescopo de `OP-452` reparou
   só o front matter. Não editei `tarefa.md` — está fora da outbox. Proposta de oportunidade
   registrada (§10, proposta 1).

---

## 10. Propostas registradas

Em `outbox/propostas.md`, para o revisor confirmar ou recusar. Não julgo o que propus.

1. **oportunidade / defeito / `residuo-de-conserto`** — o reescopo de `OP-452` deixou o corpo
   `## Instrucoes` de `tarefa.md` truncado (356 B, três fragmentos concatenados, costura medida
   no offset 248), e possivelmente o mesmo em `T-089`, `T-105`, `T-106` e `T-108`;
2. **oportunidade / defeito / `passivo-cientifico`** — o critério de morte tem duas leituras e a
   literal não pode disparar, com `OP-292` e `OP-596` como precedentes da mesma anatomia;
3. **oportunidade / pesquisa** — `suporte_dif` nunca foi medido nos cinco primos, e a
   extrapolação de `p=7`/`p=11` para `p=2` não está autorizada pelos dados (limitação 1 acima).

**Estado na reentrega r3.** As três foram **encaminhadas** por `agente-3` em 2026-09-07
(bloco `Decisão` de `propostas.md`), e as duas primeiras já voltaram como oportunidades abertas
roteadas para esta ordem: `OP-645` (proposta 1) e `OP-646` (proposta 2). Nenhuma delas é ato
meu — não julgo o que propus, e não crio oportunidade. Registro o estado porque a proposta 1
descreve um defeito que **continua de pé** nesta pasta: o corpo `## Instrucoes` de `tarefa.md`
segue truncado, e `tarefa.md` está fora da outbox. Não abri proposta nova nesta volta.

---

## 11. Transferência — a estrutura abstrata se aplica a outra frente?

**Sim.**

**A estrutura abstrata.** Um instrumento de verificação que compara uma **projeção** da saída —
aqui, o predicado booleano `v > 0` extraído do inteiro `v` — tem um núcleo de cegueira que **não
é o conjunto dos erros pequenos**, e sim o conjunto dos erros que **preservam a fibra da
projeção**. A medição aqui separa as duas coisas de forma limpa: `T12` erra em 721.182 pares de
1.982.700 (36,4 %) e é invisível; `C9` erra em 2.205 (0,11 %) e também é invisível; `E1` erra e é
visível. Tamanho do erro não prediz visibilidade — **compatibilidade com a projeção** prediz. E a
cegueira é fechada por família quando a família inteira mexe na coordenada que a projeção
descarta (aqui, `carry`: 8 de 8, zero visíveis).

**Frentes candidatas nesta linha, e por que cada uma.**

- **qualquer verificação por predicado grosseiro sobre grandeza numérica** — "é primo / não é",
  "converge / não converge", "resíduo abaixo do limiar". Se o instrumento reduz um número a um
  booleano, existe uma classe de implementações erradas que ele não pode distinguir da correta,
  e essa classe é caracterizável **antes** de rodar, pela pergunta "que coordenada a projeção
  descarta?";
- **os portões de calibração deste próprio fluxo**, que é a frente mais barata e a mais
  desconfortável. Um portão que confere "`N` de `N` células conferem" contra uma tabela é um
  comparador de valor; um portão que confere só "acusou / não acusou" é um comparador de
  suporte, e `OP-284` já mede exatamente essa perda de resolução do outro lado. A pergunta
  transferida é: **quais defeitos de instrumento passam pelos portões que este fluxo usa hoje?**;
- **`OP-447`**, que já está no bundle e diz a mesma coisa em outra linguagem: ancorar grandeza
  nova `f` contra tabela de grandeza antiga `g` só valida `f` se `g` depender dos mesmos
  argumentos que `f` lê. "Erro que preserva a fibra da projeção" e "perturbação que move `f` e
  deixa `g` fixa" são a mesma estrutura vista de dois lados.

**O custo real de testar.** Baixo por frente e conhecido para esta: 419,6 s de máquina única
para 66 implementações × 2 primos × 1.982.700 pares, mais o tempo de escrever o par de
contadores. O que **não** é barato é a etapa que a torna informativa — nomear o controle
positivo com o mecanismo escrito **antes** de rodar, e reportar a taxa dele. Sem isso a medição
devolve zeros que não se distinguem de contador quebrado, que é a razão de a seção 2 existir.

**O risco de falsa analogia, e ele é concreto.** Esta medição é sobre um domínio **fechado,
finito e exaustivamente enumerável** — 1.982.700 pares, sem amostragem. Numa frente onde a
população só é acessível por amostra, "invisível ao comparador" vira "não observado na amostra",
que é afirmação de força completamente diferente e exige o denominador declarado. Transferir a
estrutura sem transferir essa distinção produziria exatamente a frase que o papel §6 proíbe:
zero por lista lido como zero na população. **Transferência gera hipótese, não prova.**
