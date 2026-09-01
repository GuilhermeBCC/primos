---
id: OP-172
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: T-063
papel_alvo: planejador
criado_em: 2026-08-18
medido_em:
  - research/tarefas/T-063/bundle/arquivos/legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/17_kummer_asymptotic_valuation.py@3ffa442a03b9
atualizado_em: 2026-08-31
---

# OP-172 — o poder de um teste de decaimento vive no extremo barato da faixa, e o acervo orca contagem sempre pelo extremo caro

## Oportunidade

Num teste de lei de decaimento, o poder de excluir a rival mais proxima **cai** com `m`, de modo
que a capacidade discriminante inteira vive no `m` pequeno — que custa quase nada — e nenhuma
vive no `m` grande, que domina o orcamento. Afirmacao falseavel: existe alguma tarefa de escala
no acervo cuja faixa cara (`m` alto) contribua mais poder discriminante do que a faixa barata; se
nao existir, o criterio de orcamento por teto de `m` esta invertido em toda a familia.

## Por que vale

Medido em `T-063` (secao 5.2 de `RES-T-063`). A lei declarada e
`A = (p+1)/((p-1)(p^m+1))` e a rival mais proxima e a geometrica pura
`B = ((p+1)/(p-1)) * p^-m`, que e o limite assintotico exato de `A`. A separacao relativa
`|A-B|/A`, por ponto:

| `p` | separacao em `m=1` | separacao no topo da faixa |
|---|---:|---:|
| 2 | `5,000e-01` | `1,526e-05` (`m=16`) |
| 3 | `3,333e-01` | `1,694e-05` (`m=10`) |
| 5 | `2,000e-01` | `1,280e-05` (`m=7`) |

Quatro ordens de grandeza de poder perdidas ao subir a faixa, e a queda continua como `p^-m`.
Toda a exclusao de `B` vem do bloco pequeno; o topo de cada faixa e onde os 20 minutos de CPU e
os `6.942.735.016` pares enumerados de `T-063` foram gastos, e e exatamente onde a medicao **nao
tem poder**. Uma medicao restrita ao `m` grande — que e para onde a palavra "assintotico" empurra
o orcamento — teria poder desprezivel contra a rival.

Isto **generaliza `OP-118`**, que foi lida antes deste registro: `OP-118` mede que um nulo entra
como controle sem que ninguem confira se ele *podia* rejeitar — poder agregado do teste. Esta
mede o passo seguinte, que `OP-118` nao cobre: **onde na faixa** o poder esta. As duas se
distinguem por um caso — um nulo pode ter poder agregado alto (`OP-118` satisfeita) e ainda assim
concentra-lo todo numa regiao que o orcamento nao prioriza, que e o caso medido aqui.

O que se perde ao nao fazer: tarefas de escala continuarao sendo orcadas pelo teto de `m` — como
a secao 3.3 das instrucoes de `T-063` orca, e como `17_kummer_asymptotic_valuation.py` linha 32
declara — quando o teto de `m` e justamente a regiao de menor poder discriminante, e faixas
curtas e baratas seriam decisivas. O custo disso e pago em CPU por tarefa e se repete a cada
Rota nova da familia.

## Custo estimado

Baixo, e menor que o da tarefa que ele economiza. Para quem ja roda um modelo nulo, o custo e
**uma coluna a mais na saida**: a separacao relativa entre a lei e a rival, por ponto, que ja e
calculavel com os valores em memoria. Para a retrospectiva sobre o acervo, o custo e reler as
secoes de modelo nulo das tarefas de escala ja entregues e recomputar a mesma coluna nos pontos
que elas publicaram — sem reexecutar contagem nenhuma, porque as leis sao fechadas.

## Critério de morte

A tarefa derivada falha se, ao computar a separacao relativa por ponto nas tarefas de escala do
acervo, a separacao **nao** for decrescente em `m` em pelo menos uma delas — porque entao a
generalizacao "o poder vive no extremo barato" e falsa como regra e o achado se reduz ao caso
particular de `T-063`. Falha tambem se for decrescente em todas mas a faixa barata **nao** bastar
para excluir as rivais que a faixa cara exclui: nesse caso o `m` grande esta comprando algo real,
o orcamento por teto de `m` se justifica, e a recomendacao aqui implicada seria errada.

## Busca de duplicata

Buscado com `grep -l -i -E "poder|modelo nulo|orcamento|faixa"` sobre
`research/oportunidades/*.md`. O padrao e generico e retornou **33 arquivos**, o que nao e uma
lista de vizinhos — foi triado pelo titulo e pelo bloco `## Oportunidade`, e tres foram lidos por
inteiro:

- **`OP-118`** (*"nulo entra como controle sem que ninguem meca o poder dele contra os candidatos
  que deveria testar"*, origem `T-050 / RC-T-050`, `papel_alvo: agente-cientifico`) — a matriz
  desta. Ela e sobre a **existencia** da medicao de poder; esta e sobre a **distribuicao** dele ao
  longo da faixa, e so faz sentido depois que a primeira for satisfeita. As duas se distinguem por
  um caso concreto: um nulo pode ter poder agregado alto — `OP-118` satisfeita — e ainda assim
  concentra-lo todo numa regiao que o orcamento nao prioriza, que e exatamente o caso medido em
  `T-063`. Nao e esta, e esta depende dela;
- **`OP-164`** (*"controle positivo entra como prova de poder sem que ninguem meca se o mutante e
  degenerado"*, origem `T-062`) — **irma, nao duplicata**. Mesma linhagem de `OP-118` e o proprio
  documento se declara "uma terceira encarnacao" da forma, mas do lado do **controle positivo**
  (o mutante e degenerado?), nao do lado do nulo, e sobre a qualidade do controle, nao sobre onde
  na faixa o poder esta. Anotada aqui porque quem triar a linhagem deve ver as tres juntas;
- **`OP-132`** (*criterio de morte com ramos insatisfaziveis por construcao*, origem `T-044`,
  `papel_alvo: planejador`) — toca poder de teste, mas pelo lado do **criterio pre-registrado**
  (ramos que nao podiam falhar), nao pelo lado do orcamento de faixa. Mesmo `papel_alvo` que esta,
  e provavelmente a mesma triagem. Nao e esta.

**Nenhuma das tres mede onde na faixa o poder esta**, que e o conteudo unico deste registro.

## Decisão

**Encerrada em 2026-08-31.** Retrospectiva executada em research/evidencias/op172-poder-faixa-barata-vs-cara.py sobre os 6 primos publicados por T-063 (2,3,5) e T-065 (7,11,13): ramo 1 do criterio de morte (separacao decrescente em m) sobrevive nos 6; ramo 2 (faixa barata sozinha exclui o que a faixa cara exclui) tambem sobrevive -- refeito o ajuste das 4 familias rivais restrito aos 3 pontos mais baratos de m, todas continuam excluidas por desvio 2,1e-2 a 12,6 vs 0 exato de A, nos 24 pares (p,familia) testados. OP-172 confirmada, nao refutada. Fechamento registrado em research/tarefas/T-065/outbox/resultado.md secao 8, que ja tinha deixado o achado em aberto ('alimenta OP-172').
