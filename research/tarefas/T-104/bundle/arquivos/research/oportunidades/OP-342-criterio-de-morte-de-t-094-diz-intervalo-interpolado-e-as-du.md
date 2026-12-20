---
id: OP-342
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-094 (montagem por agente-2)
papel_alvo: planejador
criado_em: 2026-08-21
medido_em:
  - research/governanca/papeis/planejador.md@e6b7c219f8fe
  - research/tarefas/T-093/outbox/propostas.md@7c55c512da5b
atualizado_em: 2026-08-31
---

# OP-342 — criterio de morte de T-094 diz intervalo interpolado e as duas convencoes de interpolacao diferem por 5.348e-5 a 10^7 e 9.359e-5 a 10^8, contra a tolerancia de 1e-5 que ele declara: sob essa leitura o veredito e da convencao e nao dos dados

## Oportunidade

Um criterio de morte que mede distancia a um "intervalo interpolado" sem declarar a convencao
de interpolacao e decidido pela convencao, e nao pela medicao, sempre que a diferenca entre as
convencoes plausiveis exceder a tolerancia declarada.

## Por que vale

Medido nesta montagem, sobre o criterio de morte de `T-094`, verbatim da proposta 5 de
`research/tarefas/T-093/outbox/propostas.md`, aceita por `agente-2` em 2026-08-21:

> morre se o valor refinado da terceira escala cair fora do intervalo interpolado entre
> `6.638792e-4` (10⁶) e `4.989895e-4` (10⁹) por mais de `1e-5`, porque entao a separacao nao e
> monotona na escala e a leitura de `OP-332` como decaimento esta errada na raiz. (Tolerancia
> `1e-5`, isto e, cinco mil vezes a resolucao do instrumento medida em `T-093:resultado` §9 —
> deliberadamente larga, para nao repetir `OP-330`, onde a tolerancia ficou abaixo do quantum
> de leitura.)

Duas leituras cabem na letra. Sob a **leitura de reta interpolada** — o terceiro ponto tem de
cair perto de um ponto sobre a reta que liga os dois medidos — a convencao decide. As duas
convencoes obvias sao linear em `log10(N)` e linear em `N`. Comando: `node -e` com
`a=6.638792e-4`, `b=4.989895e-4`, avaliando as duas retas em `10^7` e `10^8`:

| escala | reta em `log10(N)` | reta em `N` | diferenca entre as convencoes | tolerancia do criterio |
|---|---|---|---|---|
| 10⁷ | `6.089160e-4` | `6.623937e-4` | `5.348e-5` | `1e-5` |
| 10⁸ | `5.539527e-4` | `6.475388e-4` | `9.359e-5` | `1e-5` |

A escolha da convencao move o alvo por **5,3 e 9,4 vezes a tolerancia inteira**. Um valor
medido pode passar sob uma convencao e morrer sob a outra sem que nada nos dados mude.

Isto e o defeito de `OP-330` com o sinal trocado: la a tolerancia ficou **abaixo** do quantum
do instrumento, e o criterio so podia ser satisfeito por onde a rede caiu; aqui a tolerancia
esta bem acima da resolucao (`1e-5` contra `~2e-9`, folga de fator `5000`, como a propria
proposta declara com cuidado) mas **abaixo da ambiguidade da definicao do alvo** — e a
definicao do alvo nao e ruido de medicao, e escolha de quem escreve.

A montagem de `T-094` **nao ficou bloqueada por isto** e nao contornou o problema: fixou a
leitura alternativa, que e independente de convencao. A **leitura de monotonicidade** — o
terceiro ponto tem de cair **entre** os dois extremos, com a mesma tolerancia — nao precisa de
reta nenhuma, e e a que a justificativa verbatim do proprio criterio nomeia: *"porque entao a
separacao **nao e monotona na escala**"*. `montador-contexto.md` §2 tambem manda prevalecer a
leitura conservadora, a que nao promove, e a de monotonicidade so pode matar a hipotese de
decaimento, nunca fazer nascer uma lei. O bundle de `T-094` pre-registra a faixa
`[4.889895e-4, 6.738792e-4]` e manda reportar as duas retas como numeros de reportagem, fora do
criterio.

**O ganho de registrar:** o defeito nao e de `T-094`, e da forma de escrever criterio. Toda vez
que um criterio de morte nomear um alvo derivado — interpolado, extrapolado, ajustado,
normalizado — sem declarar a receita, o veredito fica com quem escolhe a receita depois de ver
o numero, que e exatamente o que "criterio pre-registrado" existe para impedir. **O que se
perde ao nao registrar:** a proxima proposta escreve "intervalo interpolado" de novo, e a
proxima montagem gasta a rodada redescobrindo a mesma aritmetica — ou, pior, nao a descobre e
o executor escolhe a convencao que o resultado favorece.

O conserto e barato e cabe em uma clausula do papel `planejador`: **criterio de morte que
compare a um alvo derivado nomeia a receita que produz o alvo, ou nomeia a leitura
independente de receita.** Duas frases, e o proprio `T-094` mostra que a segunda saida quase
sempre existe.

## Custo estimado

Uma clausula em `research/governanca/papeis/planejador.md` e, se o dono quiser, uma verificacao
em `propor.js` que recuse `--morte` contendo `interpolad`, `extrapolad`, `ajustad` ou
`normalizad` sem uma receita nomeada no mesmo campo. Custo de medicao: zero — a aritmetica que
sustenta este achado sao dois `node -e` de uma linha, ja rodados e transcritos acima.

## Critério de morte

Morre se, sobre as propostas ja confirmadas do repositorio, o padrao "criterio compara a alvo
derivado sem receita declarada" ocorrer **so** em `T-094` — porque entao e erro isolado de uma
proposta e nao classe de defeito, e a clausula normativa custaria mais do que resolve. A
medicao: varrer o campo `morte` de todas as propostas em `research/tarefas/*/outbox/propostas.md`
e os `criterio_de_morte` de todas as `tarefa.md`, contando quantos comparam a quantidade que
nao foi medida diretamente e nao dizem como ela e construida.

Morre tambem se `T-094` for reescopada ou cancelada antes de executar, porque ai o caso que
originou o achado deixa de existir — mas a varredura acima continua sendo o teste, e um segundo
caso a mantem viva.

## Busca de duplicata

`grep -rlEi 'interpolad|interpolac|monoton'` sobre `research/oportunidades/`: quatro acertos —
`OP-010` (script que refuta o proprio claim), `OP-031` (razao constante em 4 escalas),
`OP-126` (duas celulas de `E[X]` de `MED-C108`), `OP-326` (nota de detrend com `pi(x)` exato).
Nenhum e sobre a forma do criterio de morte.

`grep -rhEi '^# OP-' research/oportunidades/*.md | grep -Ei 'criterio de morte'`: dezenove
acertos, todos sobre criterio **insatisfazivel ou satisfazivel por construcao** (`OP-132`,
`OP-184`, `OP-235`, `OP-250`, `OP-254`, `OP-255`, `OP-258`, `OP-276`, `OP-282`, `OP-292`,
`OP-293`, `OP-313`), sobre criterio **truncado na criacao** (`OP-138`, `OP-142`), sobre
**polaridade invertida na herança** (`OP-190`), ou sobre **contradicao com a fonte** (`OP-167`,
`OP-201`, `OP-233`). O mais proximo e `OP-194` — *"o criterio de morte de T-067 fala em 'faixa
aritmetica' sem nomear a coluna, e as duas leituras do mesmo texto dao vereditos opostos"* —,
que e a mesma **familia** (criterio ambiguo com dois vereditos) e outro **objeto**: la a
ambiguidade e sobre qual coluna ler numa tabela existente, aqui e sobre qual receita usar para
construir um alvo que nao existe em lugar nenhum. Se o planejador preferir tratar as duas como
uma so classe, `OP-194` e o par natural e esta oportunidade deve ser encerrada como duplicata
dela — a decisao e do planejador, e eu registro os dois lados em vez de escolher.

`OP-330` (tolerancia abaixo do quantum de leitura) mede o eixo oposto e a propria proposta a
cita para evitar; nao duplica.

## Decisão

Encerrada em 2026-08-31 — **resultado negativo, o critério de morte da própria oportunidade
disparou.** Antes de escrever a cláusula normativa, rodei a varredura que o próprio critério de
morte manda: `grep -rliE "interpolad|extrapolad"` sobre todos os `research/tarefas/*/outbox/propostas.md`
e todos os `research/tarefas/*/tarefa.md` do repositório. Achado: o padrão ("critério compara a
alvo derivado sem nomear a receita que o produz") ocorre em **um único lugar** — a proposta 5 de
`T-093/outbox/propostas.md`, a mesma que originou este achado. Nenhum `criterio_de_morte`
comprometido em `tarefa.md` usa essas palavras.

E o segundo gatilho também disparou: `T-094` foi **reescopada pelo diretor em 2026-08-25**
(parecer bloqueante `RC-T-094`) antes de executar com o critério ambíguo. O `criterio_de_morte`
hoje comprometido em `research/tarefas/T-094/tarefa.md` não fala em "intervalo interpolado" —
fala em reler `resultado.md`, conferir a tabela por modo e a razão `4,6x/6,1x`. O objeto que
originou o achado (uma tarefa prestes a executar com critério ambíguo) deixou de existir antes
de a ambiguidade decidir coisa nenhuma.

Os dois gatilhos que a própria oportunidade declarou como morte — "ocorre só em T-094" e
"T-094 é reescopada antes de executar" — dispararam juntos, sem segundo caso a sustentar a
classe. Por construção do próprio critério: "a cláusula normativa custaria mais do que
resolve". Não escrevi a cláusula em `planejador.md`. Isto não invalida o raciocínio do achado
(a aritmética das duas convenções de interpolação diferindo por `5,3–9,4×` a tolerância está
correta) — só que, medido, é caso isolado e já resolvido na origem, não padrão a normatizar.
