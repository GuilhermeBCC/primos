---
id: RES-T-064
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-064
papel: agente-cientifico
ator: agente-1
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# T-064 — o acordo carries × binomial exato fora da faixa de T-062, com controle positivo não degenerado nos cinco primos

Todo número deste documento vem de `outbox/verificacao-kummer-estendida.py`, rodado **uma
vez**, de `research/tarefas/T-064/` com `python outbox/verificacao-kummer-estendida.py`
(saída integral transcrita na seção 10). Os rótulos entre colchetes — `[0]` a `[7]` — são as
etiquetas da própria saída do programa.

O programa também aceita um argumento opcional que reduz o fim da faixa. **A entrega usou o
default (2000)** e a saída da seção 10 não traz o aviso de faixa reduzida, que o programa
imprime na primeira linha quando o argumento é usado.

## 0. Estado de execução e rigor

- **Estado: `passou`.** Em **9.913.500** pares `(n,k)` comparados — 1.982.700 por primo, nos
  cinco primos `{2, 3, 5, 7, 11}`, `n` de 201 a 2000 — houve **0** divergências entre
  `v_p(binom(n,k))` por divisão inteira do `math.comb` exato e a contagem de carries do laço
  de `12_kummer_single_carry.py`. `[4]`.
- **`passou` significa apenas isso.** A execução satisfez o critério pré-registrado. Não é
  teorema provado, não é claim confirmado, e **não promove nem rebaixa `C-093`, `F-08`, nem
  nenhum dos vereditos de `T-060`**. Quem julga mérito é o `revisor-critico`.
- **Rigor alcançado: R3** — validado no escopo e reproduzido conforme a norma. Não sobe a R4,
  e os dois motivos estão na seção 7: a faixa continua finita, e a circularidade de
  `RES-T-062` seção 6.4 **não** é tocada por esta tarefa.
- **Critério de morte NÃO acionado**, nas duas metades. `[5]`.
- **Ambiente:** Python 3.14.7 (`sys.version`, impresso pelo programa), `sys.platform =
  win32`, processo único, sem dependência externa — só `hashlib`, `math`, `os`, `re`, `sys`,
  `time`, todos da biblioteca padrão.
- **Custo de parede: 71,32 s** para o programa inteiro (1,19 min), dos quais 70,28 s são a
  passada principal. Método: `time.perf_counter()`. Seção 6.

## 1. Hipótese pré-registrada

- **Hipótese:** se o laço de carries de `12_kummer_single_carry.py` implementa corretamente o
  Teorema de Kummer, então para todo `(n,k)` com `p` em `{2,3,5,7,11}` e `201 <= n <= 2000` a
  contagem de carries de `k + (n-k)` na base `p` coincide com `v_p(binom(n,k))` obtida por
  divisão inteira do binomial exato, porque as duas quantidades são a mesma pelo teorema — e
  o acordo medido em `T-062` para `n <= 200` não era artefato da faixa curta nem dos três
  primos.
- **Predição:** ao rodar o comparador na faixa acima, espera-se **0** divergências em
  1.982.700 pares por primo, 9.913.500 no total.
- **Critério de sucesso:** apoiada se o número de divergências for 0 nos cinco primos, **com
  o controle positivo tendo acusado divergência e não sendo constante em nenhum dos cinco
  primos na mesma rodada**.
- **Critério de morte (verbatim do cabeçalho da tarefa):** *a tarefa falha se aparecer ao
  menos um par `(n,k)` divergente — e o resultado e o menor par e os dois valores —, ou se
  nenhum mutante nao degenerado for construivel para `p = 2`, caso em que o controle positivo
  em `p = 2` fica declarado como demonstracao de poder fraca e nao como forte.*
- **Rigor pretendido:** R3.

**Resultado: hipótese apoiada. Critério de morte não acionado nas duas metades.**

## 2. As duas computações comparadas

| lado | função em `verificacao-kummer-estendida.py` | o que faz |
|---|---|---|
| (A) | `val_de_inteiro(math.comb(n,k), p)` | monta o inteiro exato `math.comb(n,k)` e divide por `p` enquanto o resto for 0, contando as divisões. Não usa a base `p`, não usa Kummer, não usa Legendre |
| (B) | `val_p(n,k,p)` | transcrição verbatim das linhas 6-22 de `12_kummer_single_carry.py`. Conta carries somando `k` e `n-k` na base `p` |

A transcrição de (B) omite apenas o comentário da linha 7 do original; nenhuma outra
alteração. Os `sha256` dos seis arquivos congelados foram remedidos por este programa em
`[6]` e conferem com os de `RES-T-062` seção 7 — `12` continua em `89aef4d7998652f2`, e o
digest do bloco normalizado continua `c57ae019a81ab0326bf8` nos cinco que têm laço.

### 2.1 Uma decisão de desenho, declarada e medida — `[0b]`

`T-062` chamava `math.comb(n,k)` uma vez por `(par, primo)`. Aqui o binomial exato é
construído **uma vez por par** e o mesmo inteiro é dividido pelos cinco primos.

**Isto não é troca de método.** Não há recorrência multiplicativa, não há fórmula fechada,
não há reuso de valoração entre primos: é o mesmo `math.comb` e a mesma divisão inteira
repetida de `T-062`, só sem reconstruir o inteiro cinco vezes. A instrução da tarefa proíbe
substituir `math.comb` por recorrência dentro da linha, e essa proibição continua respeitada.

O programa **mede a alternativa** e confere que as duas vias dão o mesmo valor, em `[0b]`,
amostra `n = 1000` inteira (1.001 pares, cinco primos, só o lado (A)):

| via | tempo | soma de controle |
|---|---:|---:|
| `math.comb` uma vez por par, dividido pelos 5 primos | 0,0155 s | 12163 |
| `math.comb` uma vez por `(par, primo)` — 5× construções | 0,0613 s | 12163 |

Razão **3,95×**, somas de controle idênticas. O programa aborta com `erro` se elas
divergirem (`return 2` em `main`).

## 3. Ground truth no output — `[1]`

Impresso pelo programa antes de qualquer outra medição, e o programa aborta com estado `erro`
se qualquer âncora falhar — a existência das seções seguintes na saída já é evidência de que
passaram.

**Método das âncoras, e por que ele é mais forte que o de `T-062`:** o valor esperado de cada
âncora vem de uma **fatoração declarada** do binomial, e o programa confere que essa fatoração
**reconstrói** o binomial antes de usá-la. O esperado não vem de nenhum dos dois lados
comparados, nem de tabela transcrita à mão.

| âncora | `binom` | fatoração declarada | esperado | (A) divisão | (B) carries | veredito |
|---|---:|---|---:|---:|---:|---|
| `v_2(binom(4,2))` — reusada de `T-062` | 6 | `2 × 3` | 1 | 1 | 1 | OK |
| `v_5(binom(10,5))` — reusada de `T-062` | 252 | `2² × 3² × 7` | 0 | 0 | 0 | OK |
| `v_2(binom(1024,1))` | 1024 | `2¹⁰` | 10 | 10 | 10 | OK |
| `v_3(binom(729,1))` | 729 | `3⁶` | 6 | 6 | 6 | OK |
| `v_5(binom(625,1))` | 625 | `5⁴` | 4 | 4 | 4 | OK |
| `v_7(binom(343,1))` | 343 | `7³` | 3 | 3 | 3 | OK |
| `v_11(binom(1331,1))` | 1331 | `11³` | 3 | 3 | 3 | OK |
| `v_2(binom(1001,2))` | 500500 | `2² × 5³ × 7 × 11 × 13` | 2 | 2 | 2 | OK |
| `v_3(binom(1001,2))` | 500500 | `2² × 5³ × 7 × 11 × 13` | 0 | 0 | 0 | OK |
| `v_5(binom(1001,2))` | 500500 | `2² × 5³ × 7 × 11 × 13` | 3 | 3 | 3 | OK |
| `v_7(binom(1001,2))` | 500500 | `2² × 5³ × 7 × 11 × 13` | 1 | 1 | 1 | OK |
| `v_11(binom(1001,2))` | 500500 | `2² × 5³ × 7 × 11 × 13` | 1 | 1 | 1 | OK |
| `v_2(binom(2000,1))` | 2000 | `2⁴ × 5³` | 4 | 4 | 4 | OK |
| `v_5(binom(2000,1))` | 2000 | `2⁴ × 5³` | 3 | 3 | 3 | OK |

**14 âncoras, 12 com `n` dentro da faixa nova `[201, 2000]`, e os dois primos novos (7 e 11)
cobertos.** A exigência da instrução — *"acrescente ao menos uma dentro da faixa nova e nos
primos novos, porque âncora fora da faixa não afere a faixa"* — é atendida por
`binom(1001,2)`, que sozinha cobre `n` na faixa e os cinco primos com uma única fatoração, e
por `binom(2000,1)`, no topo exato da faixa.

**Todas passaram.**

## 4. O controle positivo — `[2]` e `[3]`

Este é o objeto que a tarefa existe para corrigir, e ele tem duas partes: escolher o mutante
por um critério medido, e medir o mutante escolhido na faixa inteira.

### 4.1 A definição que usei, e por quê

`OP-282` registra que o critério de morte, na letra, nomeia **uma** propriedade ("nenhum
mutante não degenerado"), que é a de não ser constante. **Usei a definição conservadora: as
duas propriedades, simultaneamente, nos cinco primos.**

1. **acusa divergência** — divergências > 0 contra o lado (A). Sem isso o mutante não aferiu
   o comparador coisa nenhuma;
2. **não é constante** — mais de uma saída distinta. Sem isso o alvo detectado é o contador
   que nunca conta, o mais fácil que existe, que é a limitação que `RES-T-062` seção 6.2
   registrou.

As duas são independentes, e a sonda mostra isso na prática: cada uma das duas é falhada por
um candidato diferente. Um mutante que satisfaz as duas satisfaz o critério literal **e mais
um pouco** — não contorno o critério, aperto-o. Não reescrevi o critério de morte.

### 4.2 A sonda dos candidatos — `[2]`, `n` de 201 a 400, 60.300 pares por primo

| mutante (uma edição no laço) | métrica | p=2 | p=3 | p=5 | p=7 | p=11 | apto |
|---|---|--:|--:|--:|--:|--:|:--:|
| `carry = 1` — sugerido pela instrução | divergências | **0** | **0** | **0** | **0** | **0** | **não** |
| | saídas distintas | 9 | 6 | 4 | 4 | 3 | |
| `if val > p` — mutante de `T-062` | divergências | 52.794 | 42.485 | 27.442 | 26.659 | 10.725 | **não** |
| | saídas distintas | **1** | 6 | 4 | 4 | 3 | |
| `val = rx + ry` — perde o carry de entrada | divergências | 38.790 | 22.509 | 11.010 | 11.053 | 3.025 | **sim** |
| | saídas distintas | 8 | 6 | 4 | 4 | 3 | |
| `if val >= p - 1` — limiar deslocado | divergências | 60.300 | 47.190 | 30.100 | 27.293 | 11.220 | **sim** |
| | saídas distintas | 9 | 6 | 4 | 4 | 3 | |

**Dois candidatos aptos.** A segunda metade do critério de morte — *"se nenhum mutante não
degenerado for construível para `p = 2`"* — **não** foi acionada, e por margem: dois mutantes
de uma única edição satisfazem as duas propriedades em `p = 2`.

**Escolhi `val = rx + ry`** porque ele é o primeiro apto na ordem declarada em `CANDIDATOS`:
essa é a regra implementada por `escolhido_rot = aptos[0]` em
`outbox/verificacao-kummer-estendida.py` linha 546. A seção 4.4 mostra, depois da escolha,
que ele também tem a menor taxa de divergência entre os dois aptos; isso é uma observação
sobre o candidato selecionado, não o critério usado para selecioná-lo.

**Os 20 números desta tabela reproduzem exatamente os da tabela da montagem**
(`bundle/instrucoes.md` linhas 121-129), sem uma única diferença — mas o **denominador** que a
montagem declara para eles não fecha. Seção 7.1.

### 4.3 O controle na faixa inteira — `[3]`, mutante `val = rx + ry`

| primo | pares | divergências acusadas | taxa | saídas distintas | degenerado | menor par divergente |
|---|---:|---:|---:|---:|:--:|---|
| 2 | 1.982.700 | 1.417.526 | 0,715 | **10** | não | `(n=201, k=2)`: divisão = 2, mutante = 1 |
| 3 | 1.982.700 | 931.230 | 0,470 | **7** | não | `(n=207, k=1)`: divisão = 2, mutante = 1 |
| 5 | 1.982.700 | 479.610 | 0,242 | **5** | não | `(n=201, k=2)`: divisão = 2, mutante = 1 |
| 7 | 1.982.700 | 227.143 | 0,115 | **4** | não | `(n=201, k=6)`: divisão = 2, mutante = 1 |
| 11 | 1.982.700 | 154.880 | 0,078 | **4** | não | `(n=242, k=1)`: divisão = 2, mutante = 1 |

As taxas são razões, recomputáveis das duas colunas anteriores com os mesmos algarismos
(`1.417.526 / 1.982.700 = 0,715`); não estão no output do programa, que imprime os dois
absolutos, e não carregam símbolo `%`.

**O controle acusa nos cinco primos e não é constante em nenhum deles.** O critério de
aceitação 4 pede exatamente isto, com a contagem de saídas distintas por primo e o menor par
divergente — estão acima. O programa aborta com `erro` se o controle não acusar (`return 3`)
e com `falhou` se ele for constante (`return 1`); nenhum dos dois disparou.

A distribuição completa das saídas do mutante por primo está em `[3]` da saída integral —
por exemplo `p = 2`: `v=0:152714 v=1:440917 v=2:580570 v=3:458483 v=4:239510 v=5:85829
v=6:21001 v=7:3349 v=8:314 v=9:13`.

**O que isto corrige, exatamente:** `RES-T-062` seção 6.2 declarou que em `p = 2` o controle
era a função constante zero, e que ali a demonstração de poder era fraca. Aqui, em `p = 2`, o
mutante tem **10** saídas distintas e ainda assim é detectado em 1.417.526 pares. A limitação
que motivou esta tarefa está fechada nos cinco primos.

**O que isto não corrige:** seção 7.2.

### 4.4 `if val >= p - 1` é apto e mesmo assim eu não o escolhi

Ele acusa **60.300 divergências em 60.300 pares** em `p = 2` na sonda — taxa 1,000, todo par.
Um contador que erra em *todo* par prova pouco pelo motivo espelhado do contador constante: o
comparador só precisou estar aceso para detectá-lo. As duas propriedades atuais não separam
esse caso, e isso é achado desta rodada, não critério que eu tenha aplicado retroativamente —
está na seção 7.3 e proposto em `outbox/propostas.md`.

## 5. A mutação sugerida pela instrução é equivalente ao original — `[3b]`

Critério de aceitação 5, respondido com medição na faixa inteira e não por herança da
montagem.

| primo | divergências contra o lado (A) | saídas distintas | pares em que difere de `val_p` |
|---|---:|---:|---:|
| 2 | **0** | 11 | **0** |
| 3 | **0** | 7 | **0** |
| 5 | **0** | 5 | **0** |
| 7 | **0** | 4 | **0** |
| 11 | **0** | 4 | **0** |

A terceira coluna é a medição decisiva, e ela não existia na tabela da montagem: `carry = 1`
não difere do original **em nenhum** dos 9.913.500 pares. Não é um mutante que erra pouco —
é o mesmo programa.

**Causa aritmética:** dentro do ramo `val >= p` tem-se `rx, ry <= p-1` e `carry` em `{0,1}`,
logo `p <= val <= 2p-1`, logo `val // p` **já vale 1** sempre que aquele ramo executa.

**Ela não serve como controle positivo, e o critério de morte na letra não a rejeitaria** —
ela tem 11 saídas distintas em `p = 2` e passaria por "não degenerada". É o defeito de
formulação registrado em `OP-282`, e é o motivo de eu ter exigido as duas propriedades.

Note que as saídas distintas de `carry = 1` (11, 7, 5, 4, 4) são exatamente as do lado (A) na
seção 8 — como têm de ser, já que é o mesmo programa.

## 6. Custo real medido — `[7]`, e a instrução herdou um número que não é desta faixa

Critério de aceitação 6.

| trecho | pares × contadores | tempo | método |
|---|---|---:|---|
| programa inteiro, início ao fim | — | **71,32 s** (1,19 min) | `time.perf_counter()` |
| passada principal (faixa inteira, 3 contadores × 5 primos) | 9.913.500 pares | **70,28 s** | `time.perf_counter()` |
| sonda dos 4 candidatos (`n` 201-400) | 301.500 pares | 0,953 s | `time.perf_counter()` |

**Contra os "0,092 s" da instrução.** Aquele número é real, mas é de `T-062`: trecho `[4]`
apenas, `n <= 200`, três primos, 60.903 pares, **um** contador. Não é comparável de frente com
os 71,32 s, que cobrem cinco primos, 163× mais pares, e três contadores por par. As duas
quantidades comparáveis são:

- **por par:** `70,28 s / 9.913.500 = 7,09 µs` aqui, contra `0,092 s / 60.903 = 1,51 µs` em
  `T-062`. Razão **4,69×** por par, e a causa é `math.comb(n,k)` crescer com `n`
  (`math.comb(2000,1000)` tem cerca de 600 dígitos) mais os três contadores em vez de um;
- **de trabalho total:** `70,28 / 0,092 = 764×`.

**A afirmação da instrução — "estender a faixa é caro em nada" — está errada como razão e
certa como absoluto.** É quase três ordens de grandeza mais trabalho, e ainda assim 1,19 min
de parede. A montagem já havia medido isto e estimado ~3,2 min para o lado (A) sozinho; o
valor medido ficou **abaixo** da estimativa dela, e a causa é a seção 2.1 — compartilhar
`math.comb` entre os cinco primos rende 3,95× em `[0b]`, e a estimativa da montagem foi feita
sem esse compartilhamento. Não é discordância de medição: é a mesma medição sobre desenhos
diferentes.

## 7. Anomalias e limitações — reportadas antes de interpretar

### 7.1 A montagem declara 40.500 pares por primo e a própria tabela dela acusa 60.300 divergências

**Esperado:** que o denominador declarado para a sonda de mutantes fosse consistente com as
contagens que ele rotula.

**Observado:** `bundle/instrucoes.md` linha 117 diz *"sonda `n` de 201 a 400, todos os `k`
(40.500 pares por primo)"*, e a linha 128 registra **60.300** divergências acusadas por
`val >= p-1` em `p = 2`. Divergência é subconjunto dos pares comparados; 60.300 de 40.500 é
impossível.

**Por que é estranho:** um dos dois números tem de estar errado, e a leitura de todas as taxas
daquela tabela depende de qual.

**Teste que distingue defeito de fenômeno, e o que ele deu:** refazer a sonda com a contagem
recomputada da faixa. A conta é `sum_{n=201}^{400}(n+1) = (202+401) × 200 / 2 = **60.300**`
pares por primo, e o programa a imprime em `[2]` junto com os pares efetivamente comparados
(`p=2:60300 p=3:60300 p=5:60300 p=7:60300 p=11:60300`). Nessa contagem, **os 20 números da
tabela da montagem reproduzem exatamente** — divergências e saídas distintas dos quatro
candidatos nos cinco primos, sem uma única diferença.

**Conclusão da medição:** o defeito é só o rótulo. As medições da montagem valem; o
denominador declarado para elas não. Isto importa para além desta pasta, porque o critério de
aceitação 1 desta mesma tarefa exige contagem de pares recomputável da faixa declarada, e
este rótulo não é. Registrado como proposta de oportunidade em `outbox/propostas.md`.

### 7.2 O controle acusa 71,5% dos pares em `p = 2` — poder demonstrado contra erro grosseiro, não contra erro sutil

**Esperado:** que trocar o mutante degenerado por um não degenerado fechasse a limitação de
`RES-T-062` seção 6.2 por inteiro.

**Observado:** fecha a metade que a tarefa nomeava (constância), e deixa aberta uma que
ninguém tinha medido — a **taxa**. O mutante escolhido diverge em 1.417.526 de 1.982.700
pares em `p = 2`, taxa 0,715. O outro apto, `val >= p-1`, diverge em 60.300 de 60.300 na
sonda, taxa 1,000.

**Por que é estranho:** a instrução pedia um mutante que testasse *"o comparador contra um
erro sutil em vez de um contador morto"*. Não é o que a taxa mostra. Um erro presente em 7 de
cada 10 pares não é sutil; é um erro diferente do contador morto, e mais informativo que ele,
mas ainda grosseiro.

**Teste que distingue:** enumerar as mutações de uma edição no laço e medir a taxa de cada
uma, procurando alguma abaixo de 1% nos cinco primos. **Não foi feito nesta tarefa** — está
fora do escopo declarado, que pedia um mutante não degenerado e não um mutante de taxa baixa.
Proposto como tarefa em `outbox/propostas.md`, com critério de morte.

**Alcance exato do `passou` desta tarefa, portanto:** o laço não tem, na faixa medida, erro
que este comparador detecte — e o comparador está demonstrado capaz de detectar erros
grosseiros (constante, e de taxa 0,08 a 1,00), não erros raros.

### 7.3 Não-monotonicidade nas divergências do mutante entre `p = 5` e `p = 7`, que some na faixa inteira

**Esperado:** que as divergências acusadas caíssem monotonicamente com `p`, já que carries
ficam mais raros em base maior.

**Observado:** na sonda (`n` 201-400), `p = 5` dá 11.010 e `p = 7` dá **11.053** — inversão.
Nos outros pares de primos a queda é monótona, e na faixa inteira a inversão **não existe**:
`p = 5` dá 479.610 contra 227.143 de `p = 7`.

**Por que é estranho:** inversão isolada num único par de primos costuma ser bug de índice ou
de acumulador compartilhado antes de ser fenômeno.

**Teste que distingue defeito de fenômeno, e o que ele deu:** os dois números vêm de
acumuladores separados por primo no mesmo laço, e o mesmo laço produz a série monótona na
faixa inteira — o que descarta acumulador trocado. A explicação compatível é de faixa: em
`201 <= n <= 400`, `n` tem 4 dígitos na base 5 e 3 na base 7, e a fronteira `343 = 7³` cai
dentro da sonda, então a comparação entre esses dois primos naquela janela não é sobre
tamanho de base e sim sobre onde a janela cai relativamente às potências de cada primo.
**Isto é leitura, não medição** — não rodei um teste que a isole, e não afirmo a causa. O
fato medido é a inversão na sonda e a ausência dela na faixa inteira.

### 7.4 A faixa continua finita e não há extrapolação

`201 <= n <= 2000` e `p` em `{2,3,5,7,11}`, porque foi o escopo declarado. Nada aqui mede
`n > 2000` nem `p > 11`, e nenhuma afirmação deste documento se estende além da faixa rodada.
O acordo observado é consistente com o Teorema de Kummer (1852), mas **verificação em faixa
finita não é prova**, e este resultado não afirma nem tenta afirmar o teorema.

### 7.5 A circularidade de `RES-T-062` seção 6.4 continua de pé, e esta tarefa não a reduz

Declarado porque a instrução manda declarar, e porque é o limite mais fácil de ler errado.

Estender a faixa responde *"o laço conta carries corretamente em muito mais pares"*. **Não**
responde a circularidade: se os dois lados comparados são corretos e são a mesma identidade
clássica, erro zero era garantido de antemão, e 9.913.500 pares com erro zero não são mais
evidência contra essa objeção do que 60.903 eram. **A extensão de faixa não reduz aquele
problema**, e nada neste documento deve ser lido como se reduzisse.

### 7.6 Uma frase da instrução contradiz `RES-T-060`, e o achado já está na fila

A instrução desta tarefa diz que uma divergência *"derrubaria o lado medido dos cinco
vereditos de `sustenta` de `T-060`"*. `RES-T-060` seção 9 diz, sobre o descompasso que mediu,
*"Isto nao rebaixa os cinco vereditos de 'sustenta'"*. É a mesma contradição que **`OP-167`**
já registra para o texto de `T-062`, agora reaparecendo no texto de `T-064`. **Não registro
achado novo** — cito `OP-167`, que continua aberto. Não é minha competência decidir qual das
duas leituras vale: quem julga é o `revisor-critico`.

## 8. A distribuição da valoração — `[4b]`

O acordo não está concentrado em `v = 0`. Contado sobre o lado (A), mesma faixa:

| primo | distribuição de `v_p` | pares com `v > 0` | de | valoração máxima |
|---|---|---:|---:|---:|
| 2 | `v=0`:152.714 `v=1`:179.123 `v=2`:237.288 `v=3`:275.513 `v=4`:286.962 `v=5`:269.247 `v=6`:227.209 `v=7`:169.635 `v=8`:109.006 `v=9`:56.439 `v=10`:19.564 | 1.829.986 | 1.982.700 | 10 |
| 3 | `v=0`:211.122 `v=1`:333.480 `v=2`:428.694 `v=3`:425.700 `v=4`:328.986 `v=5`:189.108 `v=6`:65.610 | 1.771.578 | 1.982.700 | 6 |
| 5 | `v=0`:311.175 `v=1`:551.625 `v=2`:591.900 `v=3`:391.800 `v=4`:136.200 | 1.671.525 | 1.982.700 | 4 |
| 7 | `v=0`:411.581 `v=1`:711.652 `v=2`:615.657 `v=3`:243.810 | 1.571.119 | 1.982.700 | 3 |
| 11 | `v=0`:425.868 `v=1`:773.575 `v=2`:603.077 `v=3`:180.180 | 1.556.832 | 1.982.700 | 3 |

**8.401.040 dos 9.913.500 pares têm valoração não nula** (soma da coluna `v > 0`), e o acordo
cobre valorações de 0 a 10. Não é um teste que bate porque quase tudo vale zero dos dois
lados. Em `T-062` a valoração máxima alcançada era 7, em `p = 2`; aqui chega a 10.

## 9. `17_kummer_asymptotic_valuation.py` — continua não comparável — `[6]`

Critério de aceitação 8, **remedido neste programa** e não herdado de `RES-T-062`.

| script | `sha256` (16) | ocorrências de `carries` | bloco normalizado (20) |
|---|---|---:|---|
| `12_kummer_single_carry.py` | `89aef4d7998652f2` | 4 | `c57ae019a81ab0326bf8` |
| `13_kummer_general_carry.py` | `ec3afd1923df7ba1` | 3 | `c57ae019a81ab0326bf8` |
| `14_kummer_row_carry.py` | `d758f6cd591a8045` | 6 | `c57ae019a81ab0326bf8` |
| `15_kummer_valuation_sum.py` | `b0fc5509b301fdba` | 3 | `c57ae019a81ab0326bf8` |
| `16_kummer_cumulative_valuation.py` | `6557425506267779` | 3 | `c57ae019a81ab0326bf8` |
| `17_kummer_asymptotic_valuation.py` | `3ffa442a03b92358` | **0** | **sem laço** |

`17` tem 0 ocorrências de `carries` e `extrai_bloco()` devolve `None` — não existe o laço.
**Ele não conta carries, não foi comparado, e não entra como sexto acordo.**

**Alcance exato, e ele é estreito, como em `T-062`:** o que foi **executado** foi a
transcrição do bloco de `12`. Os outros quatro scripts **não foram executados** nesta tarefa;
o que os alcança é a identidade textual do bloco normalizado, medida acima. Isso é afirmação
sobre o **texto** dos cinco blocos, não sobre o comportamento dos cinco scripts. Os acordos
medidos são 9.913.500 pares contra **um** laço.

## 10. Saída integral do programa

Transcrita verbatim da execução única descrita na seção 0. Regenerar com
`python outbox/verificacao-kummer-estendida.py` a partir de `research/tarefas/T-064/`.

```
=== T-064: valoracao por divisao inteira x contagem de carries, faixa estendida ===
[0] FAIXA E CONTAGEM DE PARES
    Python 3.14.7
    plataforma: win32
    faixa: p em {2, 3, 5, 7, 11}, n de 201 a 2000, k de 0 a n (todos os pares)
    pares por primo = sum_{n=201}^{2000} (n+1) = (202 + 2001) x 1800 / 2 = 1982700
    total nos 5 primos = 1982700 x 5 = 9913500

[0b] CUSTO DO COMPARTILHAMENTO DE math.comb -- a alternativa, medida
     amostra: a linha n = 1000 inteira (1.001 pares), os cinco primos,
     so o lado (A). Cronometro: time.perf_counter().
     math.comb uma vez por par, dividido pelos 5 primos : 0.0155 s
     math.comb uma vez por (par, primo) -- 5x construcoes: 0.0613 s
     razao = 3.95x ; soma de controle identica nos dois: SIM (12163)
     -> as duas vias dao o MESMO valor. A escolha e de custo, nao de metodo.

[1] GROUND TRUTH -- ancoras conferidas pelo proprio programa
    o esperado de cada ancora vem da FATORACAO declarada, nao de nenhum
    dos dois lados; o programa confere que a fatoracao reconstroi o binomial.
    T-062: v_2(binom(4,2)) = v_2(6)              binom = 6        [6 = 2 x 3]
        fatoracao reconstroi o binomial = SIM  esperado = 1  divisao = 1  carries = 1  -> OK
    T-062: v_5(binom(10,5)) = v_5(252)           binom = 252      [252 = 2^2 x 3^2 x 7]
        fatoracao reconstroi o binomial = SIM  esperado = 0  divisao = 0  carries = 0  -> OK
    NOVA/faixa: v_2(binom(1024,1)) = v_2(1024)   binom = 1024     [1024 = 2^10]
        fatoracao reconstroi o binomial = SIM  esperado = 10  divisao = 10  carries = 10  -> OK
    NOVA/faixa: v_3(binom(729,1)) = v_3(729)     binom = 729      [729 = 3^6]
        fatoracao reconstroi o binomial = SIM  esperado = 6  divisao = 6  carries = 6  -> OK
    NOVA/faixa: v_5(binom(625,1)) = v_5(625)     binom = 625      [625 = 5^4]
        fatoracao reconstroi o binomial = SIM  esperado = 4  divisao = 4  carries = 4  -> OK
    NOVA/faixa+primo: v_7(binom(343,1)) = v_7(343) binom = 343      [343 = 7^3]
        fatoracao reconstroi o binomial = SIM  esperado = 3  divisao = 3  carries = 3  -> OK
    NOVA/faixa+primo: v_11(binom(1331,1)) = v_11(1331) binom = 1331     [1331 = 11^3]
        fatoracao reconstroi o binomial = SIM  esperado = 3  divisao = 3  carries = 3  -> OK
    NOVA/faixa: v_2(binom(1001,2)) = v_2(500500) binom = 500500   [500500 = 2^2 x 5^3 x 7 x 11 x 13]
        fatoracao reconstroi o binomial = SIM  esperado = 2  divisao = 2  carries = 2  -> OK
    NOVA/faixa: v_3(binom(1001,2)) = v_3(500500) binom = 500500   [500500 = 2^2 x 5^3 x 7 x 11 x 13]
        fatoracao reconstroi o binomial = SIM  esperado = 0  divisao = 0  carries = 0  -> OK
    NOVA/faixa: v_5(binom(1001,2)) = v_5(500500) binom = 500500   [500500 = 2^2 x 5^3 x 7 x 11 x 13]
        fatoracao reconstroi o binomial = SIM  esperado = 3  divisao = 3  carries = 3  -> OK
    NOVA/faixa+primo: v_7(binom(1001,2)) = v_7(500500) binom = 500500   [500500 = 2^2 x 5^3 x 7 x 11 x 13]
        fatoracao reconstroi o binomial = SIM  esperado = 1  divisao = 1  carries = 1  -> OK
    NOVA/faixa+primo: v_11(binom(1001,2)) = v_11(500500) binom = 500500   [500500 = 2^2 x 5^3 x 7 x 11 x 13]
        fatoracao reconstroi o binomial = SIM  esperado = 1  divisao = 1  carries = 1  -> OK
    NOVA/topo da faixa: v_2(binom(2000,1)) = v_2(2000) binom = 2000     [2000 = 2^4 x 5^3]
        fatoracao reconstroi o binomial = SIM  esperado = 4  divisao = 4  carries = 4  -> OK
    NOVA/topo da faixa: v_5(binom(2000,1)) = v_5(2000) binom = 2000     [2000 = 2^4 x 5^3]
        fatoracao reconstroi o binomial = SIM  esperado = 3  divisao = 3  carries = 3  -> OK
    ancoras: 14 no total, 12 com n dentro da faixa nova [201, 2000],
             e os primos novos [7, 11] cobertos.
    veredito das ancoras: TODAS OK

[2] SONDA DOS CANDIDATOS A CONTROLE POSITIVO -- n de 201 a 400
    pares por primo nesta sonda = sum_{n=201}^{400}(n+1) = (202 + 401) x 200 / 2 = 60300
    um controle positivo util precisa das DUAS propriedades ao mesmo tempo:
      (1) ACUSA  -- divergencias > 0 contra o lado (A); senao nao afere o comparador;
      (2) NAO E CONSTANTE -- mais de uma saida distinta; senao o alvo e trivial.

    pares efetivamente comparados por primo: p=2:60300 p=3:60300 p=5:60300 p=7:60300 p=11:60300

    mutante (uma edicao no laco)                         metrica                p=2        p=3        p=5        p=7        p=11     
    carry = 1              (sugerido pela instrucao)     divergencias           0          0          0          0          0        
                                                         saidas distintas       9          6          4          4          3        
                                                         veredito               acusa nos 5 = NAO    nao-constante nos 5 = SIM    APTO = NAO

    if val > p             (mutante de T-062)            divergencias           52794      42485      27442      26659      10725    
                                                         saidas distintas       1          6          4          4          3        
                                                         veredito               acusa nos 5 = SIM    nao-constante nos 5 = NAO    APTO = NAO

    val = rx + ry          (perde carry de entrada)      divergencias           38790      22509      11010      11053      3025     
                                                         saidas distintas       8          6          4          4          3        
                                                         veredito               acusa nos 5 = SIM    nao-constante nos 5 = SIM    APTO = SIM

    if val >= p - 1        (limiar deslocado)            divergencias           60300      47190      30100      27293      11220    
                                                         saidas distintas       9          6          4          4          3        
                                                         veredito               acusa nos 5 = SIM    nao-constante nos 5 = SIM    APTO = SIM

    tempo da sonda: 0.953 s (time.perf_counter())
    candidatos aptos (as duas propriedades, nos cinco primos): val = rx + ry          (perde carry de entrada), if val >= p - 1        (limiar deslocado)

    CONTROLE ESCOLHIDO: val = rx + ry          (perde carry de entrada)
    (primeiro apto na ordem declarada de CANDIDATOS; a escolha e do executor)

[3]/[3b]/[4]/[4b] PASSADA PRINCIPAL -- faixa inteira, uma so varredura
    math.comb calculado uma vez por par e reaproveitado pelos 5 primos.
    Na mesma passada: comparacao real, controle positivo, mutacao sugerida
    pela instrucao, e distribuicao de v_p. Aguarde.

    tempo da passada principal: 70.28 s (time.perf_counter())

[3] CONTROLE POSITIVO na faixa inteira -- mutante: val = rx + ry          (perde carry de entrada)
    p = 2  pares = 1982700  divergencias acusadas = 1417526
           saidas distintas = 10  [v=0:152714 v=1:440917 v=2:580570 v=3:458483 v=4:239510 v=5:85829 v=6:21001 v=7:3349 v=8:314 v=9:13]  degenerado: nao
           menor par divergente = (n=201, k=2): divisao = 2, mutante = 1
    p = 3  pares = 1982700  divergencias acusadas = 931230
           saidas distintas = 7  [v=0:211122 v=1:577722 v=2:651426 v=3:388125 v=4:129573 v=5:23031 v=6:1701]  degenerado: nao
           menor par divergente = (n=207, k=1): divisao = 2, mutante = 1
    p = 5  pares = 1982700  divergencias acusadas = 479610
           saidas distintas = 5  [v=0:311175 v=1:754685 v=2:650540 v=3:236300 v=4:30000]  degenerado: nao
           menor par divergente = (n=201, k=2): divisao = 2, mutante = 1
    p = 7  pares = 1982700  divergencias acusadas = 227143
           saidas distintas = 4  [v=0:411581 v=1:846920 v=2:587699 v=3:136500]  degenerado: nao
           menor par divergente = (n=201, k=6): divisao = 2, mutante = 1
    p = 11 pares = 1982700  divergencias acusadas = 154880
           saidas distintas = 4  [v=0:425868 v=1:870980 v=2:569802 v=3:116050]  degenerado: nao
           menor par divergente = (n=242, k=1): divisao = 2, mutante = 1
    -> acusa nos cinco primos: SIM ; nao-constante nos cinco primos: SIM
    -> o comparador sabe reprovar, e o alvo detectado NAO e trivial.

[3b] A MUTACAO SUGERIDA PELA INSTRUCAO -- 'carry = val // p' -> 'carry = 1'
     medida contra o lado (A) e contra o proprio original val_p:
     p = 2  divergencias contra o lado (A) = 0       saidas distintas = 11  pares em que difere de val_p = 0
     p = 3  divergencias contra o lado (A) = 0       saidas distintas = 7   pares em que difere de val_p = 0
     p = 5  divergencias contra o lado (A) = 0       saidas distintas = 5   pares em que difere de val_p = 0
     p = 7  divergencias contra o lado (A) = 0       saidas distintas = 4   pares em que difere de val_p = 0
     p = 11 divergencias contra o lado (A) = 0       saidas distintas = 4   pares em que difere de val_p = 0
     -> equivalente ao original nos cinco primos: SIM
        Causa aritmetica: no ramo 'val >= p' vale rx,ry <= p-1 e carry em {0,1},
        logo p <= val <= 2p-1, logo val // p ja e 1. Ela NAO serve como controle.
        Referencia do defeito de formulacao: OP-282.

[4] COMPARACAO REAL -- val_p verbatim de 12_kummer_single_carry.py
    p = 2  pares comparados = 1982700  divergencias = 0  menor par divergente = nenhum
    p = 3  pares comparados = 1982700  divergencias = 0  menor par divergente = nenhum
    p = 5  pares comparados = 1982700  divergencias = 0  menor par divergente = nenhum
    p = 7  pares comparados = 1982700  divergencias = 0  menor par divergente = nenhum
    p = 11 pares comparados = 1982700  divergencias = 0  menor par divergente = nenhum
    total: 9913500 pares, 0 divergencias
    contagem esperada da faixa declarada: 1982700 por primo, 9913500 no total -> CONFERE

[4b] DISTRIBUICAO DA VALORACAO -- contada sobre o lado (A), mesma faixa
     p = 2  v=0:152714 v=1:179123 v=2:237288 v=3:275513 v=4:286962 v=5:269247 v=6:227209 v=7:169635 v=8:109006 v=9:56439 v=10:19564
            pares com v > 0 = 1829986 de 1982700 ; valoracao maxima = 10
     p = 3  v=0:211122 v=1:333480 v=2:428694 v=3:425700 v=4:328986 v=5:189108 v=6:65610
            pares com v > 0 = 1771578 de 1982700 ; valoracao maxima = 6
     p = 5  v=0:311175 v=1:551625 v=2:591900 v=3:391800 v=4:136200
            pares com v > 0 = 1671525 de 1982700 ; valoracao maxima = 4
     p = 7  v=0:411581 v=1:711652 v=2:615657 v=3:243810
            pares com v > 0 = 1571119 de 1982700 ; valoracao maxima = 3
     p = 11 v=0:425868 v=1:773575 v=2:603077 v=3:180180
            pares com v > 0 = 1556832 de 1982700 ; valoracao maxima = 3

[5] VEREDITO DO CRITERIO DE MORTE
    nenhum par divergente em 9913500 comparacoes.
    primeira metade do criterio de morte: NAO acionada.
    segunda metade ('nenhum mutante nao degenerado construivel para p = 2'):
      NAO acionada -- 2 candidato(s) apto(s), controle usado: val = rx + ry          (perde carry de entrada)
    ESTADO: passou

[6] NAO COMPARADO -- remedido neste programa, nao herdado de T-062
    criterio: existe o laco 'while x > 0 or y > 0 or carry > 0:' no arquivo?
    12_kummer_single_carry.py              sha256 = 89aef4d7998652f2  'carries' =  4  bloco norm = c57ae019a81ab0326bf8
    13_kummer_general_carry.py             sha256 = ec3afd1923df7ba1  'carries' =  3  bloco norm = c57ae019a81ab0326bf8
    14_kummer_row_carry.py                 sha256 = d758f6cd591a8045  'carries' =  6  bloco norm = c57ae019a81ab0326bf8
    15_kummer_valuation_sum.py             sha256 = b0fc5509b301fdba  'carries' =  3  bloco norm = c57ae019a81ab0326bf8
    16_kummer_cumulative_valuation.py      sha256 = 6557425506267779  'carries' =  3  bloco norm = c57ae019a81ab0326bf8
    17_kummer_asymptotic_valuation.py      sha256 = 3ffa442a03b92358  'carries' =  0  -> SEM laco: NAO COMPARAVEL
    17_kummer_asymptotic_valuation.py nao conta carries, nao foi comparado,
    e NAO entra como sexto acordo. Ele avalia so a forma fechada.

[7] CUSTO REAL DE PAREDE
    programa inteiro, do inicio ao fim: 71.32 s (1.19 min)
    passada principal (faixa inteira, 3 contadores x 5 primos): 70.28 s
    metodo: time.perf_counter() em volta dos trechos.
    contraste declarado na instrucao da tarefa: 0,092 s, que sao de T-062
    (n <= 200, tres primos, 60.903 pares) e nao desta faixa.
```

## 11. Critérios de aceitação — conferência item a item

| # | exigência | onde | atendido |
|---:|---|---|:--:|
| 1 | pares comparados por primo, recomputável da faixa, no output do programa | `[0]` e `[4]`; seção 0 e 4.3 | sim |
| 2 | veredito entre os quatro, com rigor alcançado | `[5]`; seção 0 | sim |
| 3 | âncoras no output, ao menos uma na faixa nova | `[1]`; seção 3 — 12 das 14 na faixa nova, primos 7 e 11 cobertos | sim |
| 4 | controle acusa e não é constante nos cinco primos, com saídas distintas e menor par | `[3]`; seção 4.3 | sim |
| 5 | `carry = 1` testada e declarada equivalente, com `OP-282` | `[3b]`; seção 5 | sim |
| 6 | custo real medido, com método, contra os "0,092 s" | `[7]`; seção 6 | sim |
| 7 | todo número nomeia o script, e o script está na outbox | `outbox/verificacao-kummer-estendida.py` | sim |
| 8 | `17_kummer_asymptotic_valuation.py` continua não comparável | `[6]`; seção 9 | sim |

## 12. Fora de escopo — não feito, deliberadamente

- **julgar as Rotas 16 a 21** (foi `T-060`) e **reexecutar `n <= 200`** (foi `T-062`, e o
  número dela não foi refeito — está citado, não recomputado);
- **executar os outros quatro scripts com laço.** O que os alcança é a identidade textual do
  bloco normalizado, medida em `[6]`. Seção 9;
- **enumerar todas as mutações de uma edição e medir a taxa de cada uma.** É o que a seção
  7.2 pede e o que a proposta de tarefa registra; não era escopo desta;
- **promover ou rebaixar claim, inclusive `C-093`.** Nada aqui afirma novidade: é conferência
  interna estendida sobre tema que `REGISTRY` linha 208 já atribui a Kummer (1852) e a
  Legendre via a auditoria `P-012`;
- **tocar em `legacy/`** — só leitura das cópias congeladas do bundle;
- **escrever fora de `outbox/`.** As três entregas são `resultado.md`,
  `verificacao-kummer-estendida.py` e `propostas.md`, os três da allowlist de
  `bundle/outbox/MANIFESTO.md`.
