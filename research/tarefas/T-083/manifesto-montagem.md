---
id: montagem:T-083:41f33035-03fd-47f5-bbc2-7bf15e95978f
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-20
atualizado_em: 2026-08-20
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-083
papel: agente-cientifico
tarefa_sha256: 25ca5a7a3b345e582579e8f83e59ce926940ef20726243edc3432565c5369301
outbox: [resultado.md, enumeracao-mutantes.py]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-083

## Instrucoes

Proposta pelo executor de T-064, confirmada por agente-2. Motivo declarado: `T-064` mediu 0 divergencias em 9.913.500 pares com controle positivo que acusa 71,5% dos pares em `p = 2`; um comparador que acha um erro presente em 7 de cada 10 pares nao foi aferido contra o erro raro, que e exatamente a classe que a extensao de faixa existia para poder encontrar. Sem esse piso, o `passou` de `T-064` sustenta "o laco nao tem erro grosseiro nesta faixa" e nao "o laco nao tem erro sutil nesta faixa", e os dois vem sendo lidos como a mesma frase. CRITERIO DE MORTE: a tarefa falha se, enumeradas todas as mutacoes de uma edicao no laco (limiar do `if`, termos de `val`, expressao do `carry`, passo de `x` e `y`, condicao do `while`), nenhuma produzir taxa de divergencia abaixo de 1% simultaneamente nos cinco primos — e nesse caso o resultado e a menor taxa alcancada, o mutante que a alcancou, e a declaracao de que a deteccao de erro sutil NAO e demonstravel com mutante de uma edicao neste laco, ficando o poder do controle limitado a erro grosseiro. NAO promover claim e nao escrever em obsidian/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Objetivo unico

Enumerar as mutacoes de **uma edicao** no laco de `12_kummer_single_carry.py` (linhas 12-22)
nos cinco loci que o criterio de morte nomeia — limiar do `if`, termos de `val`, expressao do
`carry`, passo de `x` e `y`, condicao do `while` — e medir, para cada uma, a **taxa de
divergencia** contra `v_p(binom(n,k))` nos cinco primos `{2,3,5,7,11}` com `n` de 201 a 2000 e
todo `k` de 0 a `n`. Decidir se existe mutante com taxa **abaixo de 1% simultaneamente nos
cinco primos que o comparador detecte**, e reportar o **piso** — a menor taxa alcancada e o
mutante que a alcancou.

`v_p(binom(n,k))` e obtido dividindo o inteiro exato `math.comb(n,k)` por `p` repetidamente
ate o resto ser nao nulo. E o mesmo lado (A) de `T-064`.

Conte e reporte, por primo, o numero de pares efetivamente comparados.

### Leia isto antes de qualquer outra coisa: a palavra "abaixo" no criterio de morte

**Taxa zero e taxa abaixo de 1%.** O criterio de morte, na letra, e satisfeito por um mutante
**equivalente** — um que nao difere do original em par nenhum e que, portanto, o comparador
nao detecta coisa alguma. `carry = 1` e um deles, e `RES-T-064` secao 5 ja o mediu: 0
divergencias em 9.913.500 pares, porque no ramo `val >= p` vale sempre `p <= val <= 2p-1` e
`val // p` ja e 1.

A montagem mediu mais nove como ele. **Nao entregue nenhum como resposta.**

O enunciado do objetivo tem a guarda que falta ao criterio — ele diz *"e o comparador ... o
detecta"*. Portanto a leitura conservadora, e a que voce deve usar, e:

> **apto = `0 < taxa < 1%` nos cinco primos.** Taxa estritamente positiva (senao nao ha
> deteccao) e abaixo do teto.

Isto e a mesma correcao que `OP-282` fez ao criterio de `T-064` uma tarefa atras, e esta
registrado como **`OP-292`**, congelado no bundle em
`bundle/arquivos/research/oportunidades/OP-292-*.md`. **Nao reescreva o criterio de morte** —
aperte-o, e declare no resultado qual definicao usou e por que. Nao contorne, nao afrouxe.

### O que a montagem ja mediu — reproduza, nao suponha

Tudo desta secao foi medido nesta montagem com Python 3.14.7, na sonda `n` de 201 a 400, todos
os `k`, **60.300 pares por primo** (`sum_{n=201}^{400}(n+1) = (202+401) x 200 / 2 = 60.300`),
nos cinco primos. Os dois programas estao congelados em
`bundle/arquivos/montagem/sonda-mutantes.py` e `bundle/arquivos/montagem/sonda-mutantes-2.py`.

**Isto e medicao de viabilidade de entrada, feita numa sonda de 200 linhas contra o laco
ORIGINAL. Nao e o seu resultado.** Refaca na faixa inteira, contra `v_p` via `math.comb`, e
reporte os seus numeros. Se os seus discordarem dos meus, o achado e esse e ele vem primeiro.

#### (1) 49 mutantes de uma edicao, e nenhum apto

Rodada 1 — 33 mutantes, um por locus do criterio. Rodada 2 — 16 mutantes escolhidos **de
proposito para disparar raro**, para testar se a ausencia da rodada 1 era do catalogo ou da
estrutura. Total 49. Taxas na sonda:

| mutante | locus | p=2 | p=3 | p=5 | p=7 | p=11 |
|---|---|--:|--:|--:|--:|--:|
| `while x > 0 or y > 0` | while | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| `while (x > 0 and y > 0) or carry > 0` | while | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| `while x > 0 or y > 0 or carry > 1` | while | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| `while x > 1 or y > 0 or carry > 0` | while | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| `while x > 0 or (y > 0 and carry > 0)` | while | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| `val = rx + ry` | val | 0,643284 | 0,373284 | 0,182587 | 0,183300 | 0,050166 |
| `val = rx + carry` | val | 0,875522 | 0,836418 | 0,750000 | 0,738955 | 0,671443 |
| `val = ry + carry` | val | 0,875522 | 0,836418 | 0,750000 | 0,738955 | 0,671443 |
| `val = rx - ry + carry` | val | 0,875522 | 0,836418 | 0,750000 | 0,738955 | 0,671443 |
| `val = rx + ry - carry` | val | 0,706252 | 0,511791 | 0,255688 | 0,241609 | 0,095771 |
| `val = rx * ry + carry` | val | 0,875522 | 0,704561 | 0,281625 | 0,374196 | 0,364146 |
| `val = rx + ry + carry + 1` † | val | 1,000000 | 0,807214 | 0,501658 | 0,454362 | 0,186070 |
| `val = rx + ry + carry - 1` | val | 0,875522 | 0,704561 | 0,455091 | 0,442106 | 0,177861 |
| `val = ry + rx + carry` | val | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| `val = rx + ry + carry * carry` | val | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| `val = rx + ry + carry + p` † | val | 1,000000 | 1,000000 | 1,000000 | 1,000000 | 1,000000 |
| `if val > p` (mutante de `T-062`) | limiar | 0,875522 | 0,704561 | 0,455091 | 0,442106 | 0,177861 |
| `if val >= p - 1` | limiar | 1,000000 | 0,782587 | 0,499171 | 0,452620 | 0,186070 |
| `if val >= p + 1` | limiar | 0,875522 | 0,704561 | 0,455091 | 0,442106 | 0,177861 |
| `if val > p - 1` | limiar | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| `if val <= p` | limiar | 0,964179 | 0,921177 | 0,881493 | 0,836202 | 0,883698 |
| `if val >= 2*p` | limiar | 0,875522 | 0,836418 | 0,750000 | 0,738955 | 0,671443 |
| `if val == p` | limiar | **0,403731** | 0,550448 | 0,526915 | 0,531393 | 0,567297 |
| `if val >= 2*p - 1` | limiar | 0,875522 | 0,836418 | 0,750000 | 0,738955 | 0,671443 |
| `if val > 2*p - 2` | limiar | 0,875522 | 0,836418 | 0,750000 | 0,738955 | 0,671443 |
| `carry = 1` | carry | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| `carry = 0` | carry | 0,643284 | 0,373284 | 0,182587 | 0,183300 | 0,050166 |
| `carry = val % p` | carry | 0,643284 | 0,276302 | 0,158375 | 0,208955 | 0,095041 |
| `carry = val // p + 1` † | carry | 0,875522 | 0,376020 | 0,168325 | 0,173085 | **0,045605** |
| `carry = val` † | carry | 0,875522 | 0,836418 | 0,750000 | 0,738955 | 0,671443 |
| `carry = p` † | carry | 0,875522 | 0,836418 | 0,750000 | 0,738955 | 0,671443 |
| `carry = 1 - val // p` | carry | 0,643284 | 0,373284 | 0,182587 | 0,183300 | 0,050166 |
| `else: carry = 1` † | carry | 1,000000 | 1,000000 | 1,000000 | 1,000000 | 1,000000 |
| `else: carry = val` † | carry | 1,000000 | 1,000000 | 1,000000 | 1,000000 | 1,000000 |
| `x //= p + 1` | passo | 0,787430 | 0,664212 | 0,538955 | 0,463234 | 0,197380 |
| `y //= p + 1` | passo | 0,787430 | 0,664212 | 0,538955 | 0,463234 | 0,197380 |
| `x //= p * p` | passo | 0,786036 | 0,651393 | 0,495937 | 0,476882 | 0,381990 |
| `y //= p * p` | passo | 0,786036 | 0,651393 | 0,495937 | 0,476882 | 0,381990 |
| `x //= p - 1` (p=2) † | passo | 0,996683 | 0,738955 | 0,539320 | 0,498292 | 0,219818 |
| `x, y = y // p, x // p` | passo | 0,000000 | 0,000000 | 0,000000 | 0,000000 | 0,000000 |
| `rx = x % (p + 1)` | val/rx | 0,870216 | 0,759552 | 0,645124 | 0,593151 | 0,466186 |
| `ry = y % (p + 1)` | val/ry | 0,870216 | 0,759552 | 0,645124 | 0,593151 | 0,466186 |
| `rx = x % (p * p)` | val/rx | 0,964163 | 0,915771 | 0,856385 | 0,837844 | 0,714992 |
| `rx = x // p` | val/rx | 0,972239 | 0,898673 | 0,772720 | 0,652106 | 0,555307 |
| `if val >= p and val < 2*p - 1` ‡ | limiar | 0,403731 | 0,125622 | 0,029685 | **0,007662** | **0,002736** |
| `if val >= p and rx > 0` ‡ | limiar | 0,467695 | 0,156866 | 0,039834 | 0,028275 | **0,004561** |
| `if val >= p and carry == 0` ‡ | limiar | 0,706252 | 0,543483 | 0,351575 | 0,319967 | 0,225738 |
| `if val >= p or rx == p - 1` ‡ | limiar | 0,736318 | 0,294594 | 0,087894 | 0,051725 | 0,013599 |
| `carry = val//p if val < 2*p-1 else 0` ‡ | carry | 0,208126 | 0,038358 | **0,004146** | **0,002438** | **0,000000** |

† **nao termina** em parte do dominio. Ver item (3) — e um perigo operacional real.
‡ sao **duas** edicoes, incluidas de proposito para mostrar que nem afrouxando a regra o piso
desce ate 1% nos cinco. Elas **nao** satisfazem o criterio de morte, que pede uma edicao.

**O veredito da sonda, e ele e a expectativa pre-registrada desta tarefa:**

- **`0 < taxa < 1%` nos cinco primos: NENHUM mutante, entre os 49.** Nem entre as edicoes
  duplas;
- **`taxa < 1%` na letra: 10 mutantes, todos com taxa exatamente 0** — os cinco do `while`,
  `if val > p - 1`, `carry = 1`, `val = ry + rx + carry`, `val = rx + ry + carry * carry`, e
  `x, y = y // p, x // p`. Sao os equivalentes de que fala a secao anterior;
- **o piso, entre os que acusam, e `if val == p`:** 0,4037 em `p = 2` e **0,5673** como maxima
  sobre os cinco primos. A barra do criterio e 0,01. O piso esta **56 vezes** acima dela — nao
  perto, nao a um ajuste de distancia.

Portanto o ramo de falha do criterio de morte tem expectativa pre-registrada de **ser
acionado**, e o criterio ja diz o que entregar nesse caso: a menor taxa alcancada, o mutante
que a alcancou, e a declaracao de que a deteccao de erro sutil **nao** e demonstravel com
mutante de uma edicao neste laco. **Isso e resultado, nao acidente**, e e a entrega mais
provavel desta tarefa. Nao a trate como fracasso e nao force um `passou`.

#### (2) A causa e estrutural, e vale a pena voce a testar em vez de herda-la

Leitura da montagem, **nao** medicao isolada: o estado de um passo do laco e `(rx, ry, carry)`
com `rx, ry` em `[0, p-1]` e `carry` em `{0,1}`. Em `p = 2` sao **8** estados possiveis, e
qualquer predicado de uma edicao sobre eles muda comportamento numa fracao grande deles. E o
par `(n,k)` diverge se **qualquer** uma das suas ~`log_p(n)` posicoes de digito disparar — o
que **amplifica** a taxa por digito em vez de atenua-la. Nao existe evento raro em base 2 ao
alcance de uma edicao.

Observe na tabela que a taxa cai forte com `p` — `if val >= p and val < 2*p - 1` chega a
0,0027 em `p = 11` — e que **`p = 2` e sempre quem prende**. Se voce quiser testar esta
leitura, o teste barato e reportar as taxas por primo separadas e olhar a coluna de `p = 2`.
**Nao afirme a causa se nao a medir**; reporte-a como leitura da montagem que voce confirmou
ou nao.

#### (3) Cinco dos mutantes NAO TERMINAM, e sem teto de iteracoes o seu programa trava

Medido: `carry = val`, `carry = p`, `else: carry = 1`, `else: carry = val` e
`val = rx + ry + carry + p` entram em laco infinito em parte ou em todo o dominio, porque
`carry` deixa de ser limitado a `{0,1}` e a condicao `carry > 0` do `while` nunca fecha.
`carry = val // p + 1`, `val = rx + ry + carry + 1` e `x //= p - 1` nao terminam **so em
`p = 2`**.

As sondas da montagem tratam isso com um teto de **200 iteracoes por par** e contam o estouro
como divergencia. **Ponha um teto no seu programa antes de rodar o primeiro mutante**, e
reporte quantos pares estouraram, por mutante e por primo — um mutante que nao termina nao e
um mutante de taxa 1,000, e a diferenca precisa aparecer no resultado. A escolha do teto e sua;
declare-a.

#### (4) O custo, medido nesta montagem — voce nao precisa de funil

Esta e a medicao que muda o desenho do seu programa, entao ela vem com o metodo.
`time.perf_counter()`, amostragem de 18 linhas (`n` = 250, 350, ..., 1950) na faixa 201-2000,
media por par, integrada sobre `sum_{n=201}^{2000}(n+1) = 1.982.700` pares por primo:

| trecho | custo por par | na faixa inteira |
|---|--:|--:|
| lado (A): `math.comb(n,k)` uma vez, dividido pelos **cinco** primos | 21,1 us | **41,9 s** |
| lado (B): **um** contador de carries, nos cinco primos | 3,5 us | **6,9 s** |
| lado (B): os **49** mutantes, nos cinco primos | 171 us | **339 s** (5,6 min) |

**Consequencia, e ela e sua:** enumerar os 49 mutantes contra `v_p` na faixa inteira custa
`41,9 + 339 = ~381 s`, cerca de **6,3 min** de parede — se voce computar `math.comb(n,k)`
**uma vez por par** e passar o mesmo inteiro por todos os contadores na mesma varredura. E o
desenho de `RES-T-064` secao 2.1, que mediu 3,95x de ganho por compartilhar `math.comb` entre
os cinco primos.

Ou seja: **voce nao precisa de funil, e nao deve usar um.** Um funil que roda a sonda barata
contra o laco original e so promove os sobreviventes para `math.comb` seria mais rapido e
**mais fraco**, porque a pergunta da tarefa e a taxa contra `v_p`, nao contra o laco. Meça
contra `v_p` direto. Se por algum motivo voce escolher outro desenho, meça a alternativa e
mostre o numero.

*Conferencia contra `T-064`:* `RES-T-064` secao 6 mediu 70,28 s para a passada principal com
**tres** contadores. O modelo acima preve `41,9 + 3 x 6,9 = 62,6 s` — 11% abaixo do medido, o
que e a folga esperada de uma extrapolacao por amostragem de 18 linhas. A montagem de `T-064`
tinha estimado ~3,2 min so para o lado (A), **sem** o compartilhamento; com ele o valor cai
para 41,9 s, razao 4,65x contra os 3,95x que `RES-T-064` secao 2.1 mediu. As duas medicoes nao
se contradizem — sao a mesma aritmetica sobre desenhos e amostras diferentes — mas a diferenca
esta declarada em vez de omitida.

#### (5) Portao de precedencia — o que a montagem olhou

Busca por constante e termo tecnico exato, nao por tema.

Em `legacy/brain/.research/RETRACTIONS.md` (2.593 B), contagem case-insensitive de cada uma
das grafias `Kummer`, `kummer`, `carry`, `carries`, `binom`, `valuation`, `v_p`, `C-093`,
`F-08`, `\binom`, `v_{p}`, `mutante`, `mutant`, `taxa de deteccao`, `single_carry`,
`12_kummer`: **zero em todas as 16**. As duas grafias LaTeX cobrem o furo que `OP-093`
registra; as quatro ultimas sao desta tarefa e nao existiam na varredura de `T-064`. Nenhum
claim retratado toca isto.

Em `legacy/brain/REGISTRY.md` (31.670 B), `grep -in "kummer"` devolve 5 linhas: a fronteira
**F-08** (linhas 67, 199), a lista de artefatos de F-08 (linha 72), a nota de auditoria
**P-012** (linha 70) e o claim **C-093** (linha 208), amarelo sub-R3, artefato citado
`16_kummer_cumulative_valuation.py`. A auditoria P-012 ja atribui os itens 1-2 ao **Teorema de
Kummer (1852)** e 3-4 a **Legendre** como conhecidos, e diz "nao promover sem forma fechada".

`grep -in "mutant\|controle positivo\|positive control\|mutation"` em `REGISTRY.md`:
**zero linhas**. Mutacao e poder de controle positivo nao sao objeto de claim nenhum no
registro.

Portanto: **esta tarefa nao afirma novidade matematica.** Ela mede uma propriedade
metodologica — o poder de deteccao de um comparador — sobre codigo que ja e conferencia
interna. Nada aqui promove nem rebaixa `C-093`.

Limite declarado desta varredura, e ele e real: ela mede **simbolo**, nao **forma** — `OP-247`
registra uma colisao que so aparecia por forma e passou por uma varredura de simbolo. Kummer
(1852) e Legendre sao referencias externas citadas como prosa; nenhuma copia esta congelada e
nenhuma tem hash (`OP-265`). A literatura de **mutation testing** (Lipton/DeMillo/Sayward,
1978, e o conceito de *equivalent mutant*) **nao** foi varrida: nao ha copia dela no
repositorio, e a montagem nao tem lista canonica de repositorios externos (`OP-266`). O
conceito de mutante equivalente que este bundle usa foi **medido aqui**, nao importado — mas
ele tem nome na literatura, e quem for promover qualquer coisa desta linha precisa saber
disso.

### Onde o legado mora agora — leia antes de procurar arquivo

O commit `425706c` (2026-08-18) renomeou `obsidian/` para `legacy/`, rename puro de 3.695
arquivos. O texto da tarefa que voce recebeu ainda diz "nao escrever em obsidian/" porque foi
escrito antes; a pasta com esse nome **nao existe mais no repositorio**. Dentro do bundle as
copias congeladas estao sob `bundle/arquivos/legacy/...`. A proibicao continua valendo com o
nome novo: nao escreva em `legacy/`. Registrado em `OP-233`, e o motivo de ele estar aqui e
que em `T-045` procurar um caminho `obsidian/` e nao achar ficou indistinguivel do negativo
limpo que um criterio de morte mandava registrar.

### Entradas congeladas

Em `bundle/arquivos/legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/`:

- **`12_kummer_single_carry.py`** — **o alvo**. `val_p` na linha 6, o laco nas linhas 12-22.
  Os cinco loci do criterio de morte sao: linha 12 (condicao do `while`), linha 15 (termos de
  `val`), linha 16 (limiar do `if`), linhas 18 e 20 (expressao do `carry`, nos dois ramos),
  linhas 21-22 (passo de `x` e `y`);
- `13_kummer_general_carry.py`, `14_kummer_row_carry.py`, `15_kummer_valuation_sum.py`,
  `16_kummer_cumulative_valuation.py` — **o mesmo laco sob outros nomes**. Os numeros abaixo
  sao a linha do `while`, nao a da definicao da funcao (em `13` a funcao esta na linha 6 e o
  laco na 11): `val_p` linha 11, `get_exact_row_carries` linha 46,
  `get_row_valuation_sum_exact` linha 28, `sum_valuations_brute` linha 12. Estao aqui porque o que voce medir sobre o laco vale para
  as quatro copias, e porque `16` e o artefato que `REGISTRY` linha 208 cita para `C-093`;
- `17_kummer_asymptotic_valuation.py` — congelado para conferir e **nao** para mutar:
  `grep -c carries` devolve 0, ele so avalia forma fechada. Nao ha laco de carries nele.

Em `bundle/arquivos/research/tarefas/T-064/outbox/resultado.md` (`RES-T-064`): **a origem
declarada desta tarefa**. Leia a secao 7.2, que e o achado que a motivou (taxa 0,715 em
`p = 2`), a secao 4 (o controle positivo e as duas propriedades), a secao 5 (`carry = 1`
equivalente, com a causa aritmetica), a secao 6 (custo real) e a secao 7.5 (a circularidade
que continua de pe).

Em `bundle/arquivos/research/tarefas/T-062/outbox/resultado.md` (`RES-T-062`): o avo desta
linha. Entra por causa da secao 6.2 — o mutante degenerado em `p = 2` — que e o inicio da
serie de limitacoes que `T-064` fechou pela metade e que esta tarefa mede pela outra metade.

Em `bundle/arquivos/research/oportunidades/`: `OP-282` (o criterio de `T-064` admitia
equivalente por constancia), `OP-284` (a pergunta que originou esta tarefa: falta a TAXA como
terceira propriedade) e **`OP-292`** (o achado desta montagem sobre o criterio de morte
**desta** tarefa). Os tres estao congelados por inteiro porque `OP-271` registra que citar
achado por caminho de pasta de tarefa nao e superficie permanente.

Em `bundle/arquivos/montagem/`: tres programas desta montagem — `sonda-mutantes.py` (rodada 1,
33 mutantes), `sonda-mutantes-2.py` (rodada 2, 16 mutantes) e `custo.py` (o modelo de custo do
item 4). **Voce pode copiar deles.** Eles chegaram por copia direta e nao pela tabela de
Arquivos; o motivo esta em `prova-contexto.md` e em Referencias nao resolvidas.

Em `bundle/arquivos/research/tarefas/T-064/outbox/verificacao-kummer-estendida.py`
(`COD-T-064-VERIFICACAO-ESTENDIDA`): **o comparador que o objetivo desta tarefa nomeia.** O
enunciado diz *"e o comparador de `verificacao-kummer-estendida.py` o detecta"* — este e ele.
Ele tambem chegou por copia direta (`OP-174`). **Voce pode e deve copiar dele**: o lado (A), a
ancoragem de ground truth e a estrutura de etapas ja estao la, medidos e revisados. Estender e
melhor que reescrever.

`research/migracao/propriedade.md` esta congelado em `bundle/arquivos/` e tem 188.923 B. Ele
**esta presente**, e aparece so nas Fontes — em `T-063` um manifesto o listou nas Exclusoes e
nas Fontes ao mesmo tempo e o executor o leu como ausente (`OP-175`).

### Permissoes

Voce **pode e deve rodar codigo**. Python 3.14.7 medido como disponivel nesta montagem
(`python --version`); `math.comb` e biblioteca padrao desde 3.8.

O programa que voce rodar e **entrega obrigatoria**: grave-o como
`outbox/enumeracao-mutantes.py`. Numero sem fonte regeneravel e nao-verificado.

Escreva **somente** em `outbox/`. A allowlist do bundle esta em `bundle/outbox/MANIFESTO.md` e
a entrega e resolvida em `outbox/` — escrever no caminho errado e indistinguivel de outbox
vazia (`OP-179`). Obrigatorios: `resultado.md` e `enumeracao-mutantes.py`. Opcional:
`propostas.md`, que e o canal de proposta do seu papel; use `propor.js` se tiver o que propor.

### Ground truth no output

O programa comeca conferindo valor conhecido, e a conferencia aparece no output, nao num teste
separado. Reuse as ancoras de `T-064` — `v_2(binom(4,2)) = v_2(6) = 1` e
`v_5(binom(10,5)) = v_5(252) = 0` — e acrescente ao menos **uma dentro da faixa** `201..2000`
e **nos primos novos** (7 e 11), porque ancora fora da faixa nao afere a faixa. Falhou a
ancora, nenhum numero daquela rodada vale, e o estado e `erro`.

Acrescente uma segunda classe de ancora, que esta tarefa exige e as anteriores nao: **o
mutante `carry = 1` tem de sair com 0 divergencias no seu programa, nos cinco primos.** Ele e
o equivalente ja medido em `RES-T-064` secao 5 sobre os mesmos 9.913.500 pares. Se ele acusar
qualquer divergencia no seu programa, o seu comparador de mutantes esta errado — e nenhum
outro numero da rodada vale.

### Criterios de aceitacao

1. o numero de pares comparados aparece no resultado, **por primo**, e e recomputavel da faixa
   declarada — a conta e `sum_{n=201}^{2000}(n+1) = (202+2001) x 1800/2 = 1.982.700` por primo
   e `9.913.500` no total, e ela aparece no output do proprio programa. (`OP-283` registra o
   rotulo errado que a montagem de `T-064` cometeu exatamente aqui — nao o repita);
2. o veredito e um dos quatro de `passou | falhou | inconclusivo | erro`, com o rigor
   alcancado;
3. as ancoras de ground truth aparecem no output do proprio programa, incluindo ao menos uma
   na faixa `201..2000` e nos primos 7 e 11, **e** a ancora de equivalencia de `carry = 1`;
4. a **enumeracao** aparece no resultado como tabela, com **uma linha por mutante** e, para
   cada um: o locus, a edicao exata, as cinco taxas, as cinco contagens absolutas de
   divergencia, o numero de saidas distintas por primo, e o numero de pares que estouraram o
   teto de iteracoes. A enumeracao que voce rodar tem de **conter** os 49 mutantes desta
   montagem — pode conter mais, nunca menos, e mutante que voce acrescentar entra com a mesma
   ficha;
5. o resultado declara **explicitamente** a definicao de "apto" que usou, e ela e
   `0 < taxa < 1%` nos cinco primos, ou uma mais rigorosa. Se voce usar outra, justifique
   contra `OP-292`, que esta no bundle;
6. o **piso** e reportado: a menor taxa alcancada entre os mutantes que acusam nos cinco
   primos, o mutante que a alcancou, e — porque "menor taxa" e ambiguo em cinco numeros — a
   metrica de ordenacao que voce usou (a montagem usou a **maxima sobre os cinco primos**, que
   e a que o criterio mede; declare a sua);
7. o custo real medido aparece (tempo de parede, com o metodo), contra as estimativas do item
   (4) desta montagem;
8. os mutantes que **nao terminam** aparecem identificados como tal, com o teto de iteracoes
   declarado e a contagem de estouros — e nao dissolvidos em taxa 1,000;
9. todo numero nomeia o script que o gerou, e o script esta em
   `outbox/enumeracao-mutantes.py`;
10. o resultado declara o que a enumeracao **nao** cobre. "Todas as mutacoes de uma edicao"
    nao e conjunto finito sem uma gramatica de operadores declarada; a sua enumeracao e um
    catalogo, nao um universo, e o resultado tem de dizer qual gramatica de operadores usou e
    o que fica fora dela.

### Criterio de morte, verbatim do cabecalho da tarefa

a tarefa falha se, enumeradas todas as mutacoes de uma edicao no laco (limiar do `if`, termos
de `val`, expressao do `carry`, passo de `x` e `y`, condicao do `while`), nenhuma produzir taxa
de divergencia abaixo de 1% simultaneamente nos cinco primos — e nesse caso o resultado e a
menor taxa alcancada, o mutante que a alcancou, e a declaracao de que a deteccao de erro sutil
NAO e demonstravel com mutante de uma edicao neste laco, ficando o poder do controle limitado
a erro grosseiro.

Leia com cuidado, e leia junto com `OP-292`:

- **"falha" aqui e resultado, nao acidente.** O ramo de falha entrega uma declaracao sobre o
  limite do metodo, e pela sonda desta montagem ele tem expectativa pre-registrada de ser
  acionado. Nao e um `passou` degradado;
- **"abaixo de 1%" precisa da guarda `> 0`**, senao um mutante equivalente satisfaz o criterio
  sem que o comparador detecte nada. `OP-292`;
- **"todas as mutacoes de uma edicao" nao e conjunto finito.** Declare a sua gramatica de
  operadores — criterio de aceitacao 10.

### Limites conhecidos que voce vai encontrar — nao os registre como achado novo

- **`OP-174`**: `montar-contexto.js` nao congela `.py` de outbox de tarefa concluida pela via
  normal, porque o resolvedor exige metadado (`id:` no front matter) que arquivo `.py` nao tem.
  Como `verificacao-kummer-estendida.py` e os tres programas da montagem chegaram a este bundle
  esta descrito em `prova-contexto.md`. Se o caminho parecer irregular, e porque e — o achado
  ja esta na fila;
- **`OP-143`**: `bundle/papel.md` e um ponteiro curto, nao o papel integral. O seu papel
  integral esta em `bundle/arquivos/research/governanca/papeis/agente-cientifico.md`. Leia
  esse;
- **`OP-232`**: `--reservar` nao adquire lease em todo degrau. Se voce encontrar sinal de duas
  montagens concorrentes nesta pasta, e esse defeito e nao corrupcao;
- **`RES-T-062` secao 6.4 e `RES-T-064` secao 7.5 continuam de pe e esta tarefa nao as
  resolve.** Medir o piso de deteccao responde *"o comparador so pega erro de taxa alta"*. Nao
  responde a circularidade: se os dois lados comparados sao a mesma identidade classica, erro
  zero era garantido de antemao. **Um piso de deteccao alto nao e evidencia contra a
  circularidade, e um piso baixo tambem nao seria.** Sao perguntas diferentes. Nao escreva que
  esta tarefa reduz aquele problema;
- **a montagem nao desenhou o teste.** A escolha da gramatica de operadores, do teto de
  iteracoes e da metrica de ordenacao do piso e sua. O que a montagem entrega e a medicao de
  viabilidade, o modelo de custo e o criterio pelo qual julgar.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 66a2fc0d49eca0ff1044cb763f7f240fbc4e929ec5138ff223935dcad9562864 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 7d48ba5dcc613a7e44342ae89e4d8f56b92d2254e5de90b935cf7866b6f3d4ff | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | efe2bff40086d9312a1d738f4ad499511d849bc53113ee449210d07e53a26aea | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 6107f18ff7e9f251bfda77aab1bdd6710c756fa4625070c65fc77d3ae940ab92 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 4e115eae6c177ec711ae809634e3706345c22d245834b12510ea4b912a909e1a | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| LEG-EXP-12-KUMMER-SINGLE-CARRY | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/12_kummer_single_carry.py | 89aef4d7998652f2667e1297468b322dab2b1846f5b9fc0d4ecd87ac62479dc9 | ALVO da mutacao: val_p na linha 6, laco nas linhas 12-22. Os cinco loci do criterio de morte sao as linhas 12, 15, 16, 18/20 e 21-22 |
| LEG-EXP-13-KUMMER-GENERAL-CARRY | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/13_kummer_general_carry.py | ec3afd1923df7ba16b5900d930e8a5ab036b330cd964781f44393124ea2fdb07 | segunda definicao de val_p (linha 6, laco na 11): o mesmo laco sob outro nome, congelado para conferencia textual e nao para execucao |
| LEG-EXP-14-KUMMER-ROW-CARRY | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/14_kummer_row_carry.py | d758f6cd591a8045886a98b6c443c648c7a292c9643e8436e4652002266ca160 | mesmo laco sob o nome get_exact_row_carries (laco na linha 46) |
| LEG-EXP-15-KUMMER-VALUATION-SUM | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/15_kummer_valuation_sum.py | b0fc5509b301fdba4b3314ec80692e9e975356e3e54d12b925cb654f46a39307 | mesmo laco sob o nome get_row_valuation_sum_exact (laco na linha 28) |
| LEG-EXP-16-KUMMER-CUMULATIVE-VALUATION | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/16_kummer_cumulative_valuation.py | 65574255062677798446531f2b30747fa6a0bfc7eafe2ce340feb041866e6481 | mesmo laco sob o nome sum_valuations_brute (laco na linha 12). E o artefato que REGISTRY linha 208 cita para o claim C-093 |
| LEG-EXP-17-KUMMER-ASYMPTOTIC-VALUATION | legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/17_kummer_asymptotic_valuation.py | 3ffa442a03b92358495ed06f04ade87d2f4ee7e6e2da03e7c26901aad1831a4f | o sexto script, congelado para conferir e NAO para mutar: grep -c carries devolve 0, nao ha laco de carries nele |
| RES-T-064 | research/tarefas/T-064/outbox/resultado.md | b8b20f496deb052637213d264787fa402e48dfd14d65738a65aa0f235a84473a | origem declarada desta tarefa: secao 7.2 e o achado que a motivou (taxa 0,715 em p=2), secao 4 traz as duas propriedades do controle positivo, secao 5 mede carry = 1 como equivalente sobre 9.913.500 pares, secao 6 traz o custo real, secao 7.5 a circularidade que continua de pe |
| RES-T-062 | research/tarefas/T-062/outbox/resultado.md | 494a1b7703cd8f401f294ad21575bb1c589c02dc97029cef197fad2d9753a431 | avo da linha: a secao 6.2 registra o mutante degenerado em p=2, que e o inicio da serie de limitacoes que T-064 fechou pela metade e esta tarefa mede pela outra |
| OP-282 | research/oportunidades/OP-282-o-mutante-que-a-instrucao-de-t-064-manda-usar-e-equivalente-.md | c626d5ea97e826b8416a88bd2155f6ce113d374204a9dbb114bc8d814d91d8e9 | precedente do defeito: o criterio de morte de T-064 admitia mutante equivalente pela definicao de nao degenerado. E o mesmo formato do defeito registrado nesta montagem |
| OP-284 | research/oportunidades/OP-284-a-aptidao-de-um-controle-positivo-e-medida-por-duas-propried.md | a22b587d3d7390d19010a2bf0a763416f318669a058918d1a1c726f37d925990 | a pergunta que originou esta tarefa: falta a TAXA como terceira propriedade de aptidao de um controle positivo. A medicao desta montagem a responde pelo lado de baixo da faixa |
| OP-292 | research/oportunidades/OP-292-o-criterio-de-morte-de-t-083-e-satisfeito-na-letra-por-mutan.md | a2a93017f5d6244870f9b30b14e3170e904ccbb5c8cb5b8c1483bd40453eb91a | o achado desta montagem sobre o criterio de morte DESTA tarefa: 10 dos 49 mutantes tem taxa 0 e satisfazem a letra do criterio sem serem detectados; nenhum com taxa > 0 fica abaixo de 1% nos cinco primos |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-060/outbox/resultado.md (RES-T-060) | T-064 o congelou por causa da secao 9 (circularidade) e da secao 10 (os cinco vereditos de sustenta). Esta tarefa nao mede o laco contra v_p — mede MUTANTES do laco — e portanto nao alcanca aqueles vereditos nem por confirmacao nem por derrubada. A circularidade que a secao 9 nomeia esta transcrita em RES-T-064 secao 7.5, que esta congelado aqui. Incluir RES-T-060 conviria a escopo que a tarefa nao tem |
| legacy/labs_archive/relacao_primo_quadrado_avancado/16_Rota_Teorema_Carry_Unico_Kummer.md e as outras cinco Rotas 16 a 21 | fora de escopo: se o texto da Rota descreve bem o metodo foi decidido em T-060. Esta tarefa mede taxa de divergencia de mutantes, nao le prosa |
| legacy/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_single_carry.csv e as outras cinco saidas CSV | a comparacao e math.comb contra os mutantes do laco, recomputada do zero pelo executor; as CSV publicadas nao contem mutante nenhum |
| legacy/labs_archive/relacao_primo_quadrado_avancado/22_Rota_Teorema_Soma_Valoracoes_Central_Kummer.md e experiments/18_kummer_central_valuation_sum.py | mesma exclusao de T-062 e T-064: o 18 nao esta entre os seis e a Rota 22 nao esta entre 16 e 21 |
| research/tarefas/T-064/outbox/propostas.md | a proposta que originou esta tarefa ja esta transcrita verbatim no campo Instrucoes de tarefa.md; incluir o arquivo duplicaria texto. As duas propostas de oportunidade que ela carrega viraram OP-283 e OP-284, e OP-284 esta congelada aqui |
| research/tarefas/T-064/bundle/ (o bundle inteiro de T-064) | as fontes que importam dele estao congeladas aqui a partir da origem autoritativa, com hash reconferido. Congelar bundle de outra tarefa apontaria o executor para pasta de tarefa, que nao e superficie permanente (OP-271) |
| OP-283 (o rotulo 40.500 contra 60.300 da sonda de T-064) | a medicao completa dele esta em RES-T-064 secao 7.1, que esta congelado aqui, e o criterio de aceitacao 1 desta tarefa ja carrega a instrucao que ele produz. Congelar o documento acrescentaria bytes sem acrescentar medicao |
| Kummer (1852), Legendre, e a literatura de mutation testing (Lipton/DeMillo/Sayward 1978, equivalent mutant) | referencias externas; nenhuma copia esta no repositorio e portanto nenhuma tem hash. A precedencia desta tarefa e decidida por fonte interna (REGISTRY, RETRACTIONS), e o limite disso esta declarado nas Instrucoes item (5) — OP-265 e OP-266 |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| COD-T-064-VERIFICACAO-ESTENDIDA (research/tarefas/T-064/outbox/verificacao-kummer-estendida.py) | OP-174: o resolvedor de montar-contexto.js exige que o arquivo tenha `id:` em front matter, o que arquivo .py de outbox nao tem, entao ele nao pode entrar pela tabela de Arquivos. A copia foi congelada em bundle/arquivos/research/tarefas/T-064/outbox/ por copia direta apos o build, com sha256 e326f0f99bf7d15b1dc9a79b2d7518f84305ead8dcfc52ae261087fb81dec847 registrado em prova-contexto.md e em manifesto.md. Declarado aqui, e nao omitido, porque o digest dele nao e coberto pelo digest automatico do bundle. E fonte necessaria: o objetivo da tarefa nomeia este arquivo |
| MON-T-083-SONDA-1 (sonda-mutantes.py desta montagem) | mesmo motivo (OP-174): programa .py sem front matter. Produzido NESTA montagem, portanto sem caminho de origem permanente antes do bundle. Congelado por copia direta em bundle/arquivos/montagem/sonda-mutantes.py; sha256 registrado em prova-contexto.md. E a fonte dos 33 numeros da rodada 1 da tabela das Instrucoes, e sem ele aquela tabela seria numero sem fonte regeneravel |
| MON-T-083-SONDA-2 (sonda-mutantes-2.py desta montagem) | idem, para os 16 mutantes da rodada 2 |
| MON-T-083-CUSTO (custo.py desta montagem) | idem, para o modelo de custo do item (4) das Instrucoes |
