---
id: OP-292
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-083 (montagem)
papel_alvo: planejador
criado_em: 2026-08-20
atualizado_em: 2026-12-10
---

# OP-292 — o criterio de morte de T-083 e satisfeito na letra por mutante equivalente: dos 49 mutantes de uma edicao medidos na montagem, 10 tem taxa exatamente 0 nos cinco primos e portanto abaixo de 1%, e nenhum com taxa > 0 fica abaixo de 1% nos cinco (piso medido: max 0,404 em p=2 por if val == p)

> **Precisao do titulo.** O titulo diz "max 0,404 em p=2". O numero exato e: entre os
> mutantes que **acusam** (taxa > 0 nos cinco primos), a menor taxa observada em `p = 2` e
> **0,4037**, alcancada por `if val == p`; e a menor taxa **maxima sobre os cinco primos**
> entre os mutantes de uma edicao estrita e **0,5673**, do mesmo mutante. As duas leituras
> estao na tabela abaixo, e a segunda e a que o criterio de morte mede.

## Oportunidade

O criterio de morte de `T-083` diz, verbatim, que a tarefa falha se *"nenhuma [mutacao de uma
edicao] produzir taxa de divergencia abaixo de 1% simultaneamente nos cinco primos"*. **Taxa
zero e taxa abaixo de 1%.** Um mutante equivalente — que nao difere do original em par
nenhum, e portanto nao e detectado pelo comparador coisa alguma — satisfaz o criterio na
letra e permitiria declarar `passou`.

Isto nao e hipotese: a montagem de `T-083` mediu **49** mutantes de uma edicao no laco de
`12_kummer_single_carry.py` (linhas 12-22), `n` de 201 a 400, todos os `k`, 60.300 pares por
primo, nos cinco primos `{2,3,5,7,11}`. **Dez** deles tem taxa exatamente 0 nos cinco:

| mutante equivalente | locus | por que e equivalente |
|---|---|---|
| `while x > 0 or y > 0` | condicao do while | **nao trivial** |
| `while (x > 0 and y > 0) or carry > 0` | condicao do while | **nao trivial** |
| `while x > 0 or y > 0 or carry > 1` | condicao do while | **nao trivial** |
| `while x > 1 or y > 0 or carry > 0` | condicao do while | **nao trivial** |
| `while x > 0 or (y > 0 and carry > 0)` | condicao do while | **nao trivial** |
| `carry = 1` | expressao do carry | **nao trivial** — `RES-T-064` secao 5 |
| `if val > p - 1` | limiar do if | reescrita sintatica de `>= p` sobre inteiros |
| `val = ry + rx + carry` | termos de val | comutatividade |
| `val = rx + ry + carry * carry` | termos de val | `carry` em `{0,1}`, logo `carry² = carry` |
| `x, y = y // p, x // p` | passo de x e y | o laco e simetrico em `x` e `y` |

Quatro das dez sao equivalencias triviais e um triador poderia descarta-las como nao sendo
"mutacoes de verdade". **Seis nao sao**, e bastam: qualquer uma delas, entregue como resposta
a hipotese de `T-083`, satisfaz o criterio na letra com taxa 0.

E **nenhum** dos 39 restantes — os que acusam ao menos uma divergencia — fica abaixo de 1%
nos cinco primos. O piso medido, entre os que acusam:

| mutante | edicoes | p=2 | p=3 | p=5 | p=7 | p=11 | max |
|---|:--:|--:|--:|--:|--:|--:|--:|
| `if val == p` | 1 | 0,4037 | 0,5504 | 0,5269 | 0,5314 | 0,5673 | **0,5673** |
| `val = rx + ry` | 1 | 0,6433 | 0,3733 | 0,1826 | 0,1833 | 0,0502 | 0,6433 |
| `carry = val % p` | 1 | 0,6433 | 0,2763 | 0,1584 | 0,2090 | 0,0950 | 0,6433 |
| `if val >= p and val < 2*p - 1` | 2 | 0,4037 | 0,1256 | 0,0297 | 0,0077 | 0,0027 | 0,4037 |
| `carry = val//p if val < 2*p-1 else 0` | 2 | 0,2081 | 0,0384 | 0,0041 | 0,0024 | **0,0000** | 0,2081 |

A ultima coluna e a que o criterio mede, e o menor valor dela e **0,5673** entre as edicoes
estritas — **56 vezes** a barra de 1%, nao perto dela. As duas ultimas linhas sao de duas
edicoes, incluidas de proposito para mostrar que nem afrouxando a regra o piso desce: elas
chegam a 0,27% em `p = 11` e param em 0,40 e 0,21 em `p = 2`.

**A causa e estrutural e cabe numa frase: `p = 2` prende.** O estado de um passo do laco e
`(rx, ry, carry)` com `rx, ry` em `[0, p-1]` e `carry` em `{0,1}` — em `p = 2` sao 8 estados
possiveis, e qualquer predicado de uma edicao sobre eles muda o comportamento numa fracao
grande deles. E o par `(n, k)` diverge se **qualquer** uma das suas ~`log_p(n)` posicoes de
digito disparar, o que amplifica a taxa por digito em vez de atenua-la. Nao existe evento
raro em base 2 ao alcance de uma edicao.

## Por que vale

O achado tem duas metades e as duas mudam o que `T-083` pode concluir.

**A metade da letra.** Se o executor ler o criterio literalmente, ele acha um mutante de taxa
0 em segundos — `carry = 1` ja esta documentado como equivalente em `RES-T-064` secao 5, com
0 divergencias em 9.913.500 pares — e declara `passou` na hipotese *"existe mutante de taxa
abaixo de 1% que o comparador detecta"*. Seria o mesmo defeito de `OP-282` uma tarefa
adiante: la o criterio nomeava uma das duas propriedades do controle positivo e um mutante
equivalente passava por "nao degenerado"; aqui o criterio nomeia so o teto da taxa e um
mutante equivalente passa por "taxa baixa". O enunciado do objetivo **tem** a guarda que
falta ao criterio — ele diz *"e o comparador ... o detecta"* —, entao a leitura conservadora
existe e e `0 < taxa < 1%`. Mas ela sai do objetivo, nao do criterio, e criterio de morte que
precisa ser corrigido pelo objetivo nao esta pre-registrado.

**A metade da medicao.** Sob a leitura conservadora, a expectativa pre-registrada e que o
ramo de falha do criterio seja acionado — e o criterio ja diz o que fazer entao (reportar o
piso, o mutante que o alcancou, e declarar que a deteccao de erro sutil nao e demonstravel
com mutante de uma edicao neste laco). Isso e resultado, nao acidente, e e a entrega mais
provavel de `T-083`. O que se perde ao nao registrar: quem ler `T-083` depois nao consegue
distinguir "mediu e o piso e 0,57" de "nao achou porque nao procurou direito", e a proxima
tarefa desta linha repete a enumeracao.

**Terceiro ganho, menor:** o criterio manda enumerar cinco loci, e um deles — a condicao do
`while` — nao contem mutante detectavel nenhum. Cinco de cinco mutacoes testadas ali sao
equivalentes, pelo motivo aritmetico de que `carry` so vale 0 ou 1 e, quando `x` e `y` se
esgotam, `val = carry = 1 < p` para todo `p >= 2`, entao o termo `carry > 0` da condicao
nunca conta carry nenhum. Enumerar aquele locus e trabalho com zero pre-conhecido.

## Custo estimado

Baixo. A correcao e de texto — trocar *"taxa de divergencia abaixo de 1%"* por *"taxa de
divergencia estritamente positiva e abaixo de 1%"*, ou equivalente, no criterio de morte de
`T-083` e no molde de criterio que o `planejador` usa quando o alvo e taxa. Rodar a medicao
que sustenta este achado custou **85 s** de parede em Python 3.14.7 (61,1 s a rodada de 33
mutantes, 23,7 s a de 16), e ela ja esta feita e congelada no bundle de `T-083`.

O custo de **nao** corrigir e o de uma tarefa entregue com `passou` sobre mutante
equivalente, e da revisao que precisa descobrir isso do zero.

## Critério de morte

A tarefa derivada falha se, reescrito o criterio de morte para exigir taxa estritamente
positiva, existir mutante de uma edicao no laco com `0 < taxa < 1%` simultaneamente nos cinco
primos `{2,3,5,7,11}` — porque entao a barra de 1% era alcancavel e a leitura desta
oportunidade sobre a impossibilidade estrutural estava errada. Nesse caso o resultado e o
mutante, as cinco taxas, e a retratacao do paragrafo "a causa e estrutural" acima.

Ela tambem falha se a enumeracao de referencia (as 49 mutacoes congeladas em
`research/tarefas/T-083/bundle/arquivos/montagem/sonda-mutantes.py` e `sonda-mutantes-2.py`)
nao reproduzir os numeros das tabelas acima na mesma faixa.

## Busca de duplicata

Buscado em `research/oportunidades/` por termo exato, nao por tema, em 2026-08-20. Os
numeros abaixo sao a saida real dos comandos e incluem os `.log.md` de historico, que
duplicam o titulo de cada oportunidade.

| termo | arquivos | leitura |
|---|--:|---|
| `grep -ril "criterio de morte"` | 254 | termo generico demais para triar: quase toda oportunidade cita o campo. Triado pela lista de titulos |
| `grep -ril "mutante"` | 13 (7 oportunidades distintas) | `OP-164`, `OP-172`, `OP-181`, `OP-183`, `OP-277`, `OP-282`, `OP-283`, `OP-284` |
| `grep -ril "taxa de divergencia"` | 1 | so este documento |
| `grep -ril "equivalente"` | 21 | nenhum sobre teto de taxa em criterio de morte |

As candidatas reais, e por que nenhuma cobre isto:

- **`OP-282`** (defeito, `papel_alvo: planejador`, origem `T-064` montagem) — mede que
  `carry = 1` e equivalente e que o criterio de `T-064` define "nao degenerado" por saidas
  distintas, teste que o equivalente passa. **Mesmo formato de defeito, criterio diferente:**
  la a barra era *constancia*, aqui e *taxa*. Citada no corpo como precedente, e a reincidencia
  do formato uma tarefa adiante e parte do que se registra aqui;
- **`OP-284`** (pesquisa, `papel_alvo: revisor-critico`, origem `T-064 / RC-T-064`) — pede que
  a aptidao de um controle positivo passe a ter uma **terceira** propriedade, a taxa, porque
  `val >= p-1` acusa 60.300 de 60.300 em `p = 2`. E a pergunta que originou `T-083`. **Nao e
  duplicata: e a pergunta, e este documento traz a medicao que a responde** — pelo lado de
  baixo da faixa, e o teto de 1% nao e alcancavel por mutante de uma edicao. Quem triar
  `OP-284` deve ler este documento junto;
- **`OP-164`** (defeito, `papel_alvo: revisor-critico`, origem `T-062`) — controle positivo
  entra como prova de poder sem ninguem medir se o mutante e degenerado. E o avo da linha,
  sobre a propriedade *constancia*, ja endereçado por `T-064`;
- **`OP-132`**, **`OP-190`**, **`OP-226`**, **`OP-235`**, **`OP-250`**, **`OP-254`**,
  **`OP-258`**, **`OP-276`** — familia "criterio de morte insatisfazivel ou satisfazivel pelo
  motivo errado", todas com alvo em outra tarefa (`T-044`, `T-046`, `T-047`, `T-053`, `T-076`,
  `T-077`, `T-082`). Nenhuma e sobre `T-083` nem sobre mutacao de codigo. `OP-276` e a mais
  proxima em forma — *"satisfazivel sem medir o que a tarefa quer"* — e a diferenca e que la o
  atalho e um determinismo do dado e aqui e um mutante que nao difere do original.

Nao ha duplicata.

**Correcao de uma afirmacao anterior deste mesmo documento:** uma versao inicial desta secao
declarava "9 arquivos" para `criterio de morte` e "3 arquivos" para `equivalente`. Os numeros
foram escritos antes de rodar os comandos e estao errados; os corretos sao os da tabela acima.
Registrado aqui em vez de apagado.

## Decisão

**aceita.** Conferido em 2026-08-31: `T-083` está `estado_operacional: concluida`
(`research/tarefas/T-083/tarefa.md`), foi reescopada pelo diretor em 2026-08-25 depois de
`OP-312`, e o `criterio_de_morte` vivo em `tarefa.md` hoje não é mais o texto que esta
oportunidade mede — já foi substituído por outro, sobre as cinco edições formais do evento
000010. `grep` confirma que a redação original ("taxa de divergência abaixo de 1%") não
existe mais em `tarefa.md` nem em `outbox/resultado.md`, e o título vivo de
`outbox/resultado.md` já usa a leitura conservadora ("nenhum mutante... fica abaixo de 1%...
piso... 70 vezes acima da barra"), não a leitura por igualdade que a brecha exploraria. Não
há mais texto ativo para corrigir nesta tarefa: ela já concluiu com a leitura correta
aplicada na prática, e sua provenance (eventos com hash encadeado, rito conferido) é registro
auditado que não deve ser reescrito retroativamente por um executor de triagem. O que resta
do achado — o "molde" que o planejador usaria para redigir critérios de taxa em tarefas
futuras — não corresponde a nenhum documento hoje (busquei "taxa de divergencia" e "molde de
criterio" em `research/governanca/`, `research/ferramentas/` e `research/projecoes/`: zero
ocorrências fora desta própria fila). Fixar essa prática é decisão do papel `planejador`
sobre como escreve critérios futuros, não um arquivo quebrado que eu possa editar hoje. Nada
foi tocado.
