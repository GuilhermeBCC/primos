---
id: OP-350
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-095 (RES-T-095 secao 7.5, confirmado por recontagem independente do critico)
papel_alvo: planejador
criado_em: 2026-08-21
medido_em:
  - research/tarefas/T-095/outbox/codigo-gate-tautologia.js@76ed092c8efe
atualizado_em: 2026-09-01
---

# OP-350 — o ramo (d) do criterio de morte classifica teorema verdadeiro como tautologia quando o objeto existe fora dos primos: em GF(q) nao-primo a candidata de c_4 acerta a representacao nao-trivial em 3 de 3 corpos

## Oportunidade

O ramo (d) manda descartar como identidade vazia a candidata que "continuar valendo avaliada em `p` nao-primo", e esse teste dispara no alvo errado sempre que o objeto contado existe fora dos primos.


## Por que vale

Medido em `T-095` §7.2-7.3 e **reproduzido de forma independente pelo critico** (implementacao propria de `GF(q)=F_r[x]/(irr)` e contagem propria de cliques): o grafo de Paley existe sobre todo `GF(q)` com `q = r^e`, `e >= 2`, e a candidata de `c_4` continua valendo nos 8 corpos nao-primos medidos (`q = 9, 25, 49, 81, 121, 169, 289, 361`).

Sob a **letra** do ramo (d) isso a condenaria. Mas em `q = 25`, `169` e `289` a decomposicao `q = a^2+b^2` tem duas solucoes com `a` impar, a candidata devolve **dois valores distintos**, e **so a nao-trivial bate com a contagem verdadeira**, em 3 de 3:

| q | candidata | contagem verdadeira | representacao correta |
|---|---|---|---|
| 25 | 100 \| 75 | **75** | `a=-3, b=4` (nao `a=5, b=0`) |
| 169 | 473 200 \| 462 553 | **462 553** | `a=5, b=12` |
| 289 | 4 248 300 \| 4 234 428 | **4 234 428** | `a=-15, b=8` |

Uma identidade polinomial vazia em `q` nao consegue fazer isso: ela devolveria um valor so, por nao ter onde ler a representacao. Logo o "continuar valendo" aqui e evidencia de **mais** conteudo aritmetico, nao de menos — e a formula atingida e justamente a que o preprint chama de a primeira aparicao da aritmetica de `p`.

O ramo (d) foi escrito para o modo de falha de `R-13`/`P-016`, em que os dois lados eram polinomios puros em `p` e nao havia objeto fora dos primos. Ao nao consertar, toda tarefa desta linha continua carregando um criterio de morte que pode descartar resultado verdadeiro, e o executor fica entre desobedecer o criterio e jogar fora um teorema.


## Custo estimado

Baixo: e reescrita de criterio, nao experimento. O teste discriminante ja existe implementado em `research/tarefas/T-095/outbox/codigo-gate-tautologia.js` e sua saida esta em `saida-bruta.txt` bloco 4. O que a encarece e decidir a redacao que substitui, porque ela vale para toda tarefa da linha.


## Critério de morte

Se a redacao nova do ramo (d) — o criterio discriminante sendo *"a candidata e funcao de `q` sozinho?"* em vez de *"ela vale em nao-primo?"* — reprovar a candidata de `c_4` de `RES-T-095` §7.3, ou aprovar a formula `c7` de 2026-06-01 que `R-13` retratou, ela nao serve e a tarefa derivada falha.


## Busca de duplicata

Buscado em `research/oportunidades/` por `tautologia`, `ramo (d)`, `nao-primo` e `detector`. `OP-286` e `OP-346` tratam de **quando** e **com qual ferramenta** o gate roda, nao do enunciado do criterio. Nenhuma oportunidade aberta questiona o enunciado do ramo (d) em si.


## Decisão

**aceita, bloqueada.** Achado correto e confirmado (o crítico de `RC-T-095` reproduziu de forma
independente os 3-de-3 e chamou o raciocínio de §7.3 "o melhor da entrega" — ver
`research/revisoes/RC-T-095-entrega-sobrevive-a-recontagem-independente-em-21-primos-e-a.md`
linhas 185-186 e 207). Conferido em 2026-09-01: `research/tarefas/T-095` está com
`estado_operacional: concluida`, e o único lugar do repositório que carrega o texto do ramo (d) é
essa própria tarefa fechada (`T-095/tarefa.md` linha 12 e o snapshot imutável
`T-095/bundle/tarefa.md`) — busca por `ramo (d)` em `research/` não encontra nenhuma tarefa nova
que já tenha herdado a redação.

Dois motivos bloqueiam o conserto direto nesta rodada:

1. A redação que substitui exige decidir, com peso científico, o enunciado geral correto do
   discriminante de tautologia para toda a linha ("é função de `q` sozinho?" vs "vale em
   `p` não-primo?") — isso é decisão de mérito sobre o que conta como identidade polinomial
   vazia, não erro mecânico de texto, e o critério de morte de uma tarefa nasce sob a barra de
   `AGENTS.md` §2.5 (o mesmo processo que decide o que entra na superfície canônica).
2. O único artefato existente que porta a redação é o bundle imutável de uma tarefa já
   `concluida`; reescrevê-lo ali apagaria o registro histórico do que de fato foi instruído ao
   executor de `T-095`. A correção pertence à *próxima* tarefa da linha Paley/Sato-Tate que for
   montada — essa tarefa ainda não existe, então o conserto depende de trabalho não terminado.

Não recusada: o defeito é real, o critério de morte descrito aqui deve ser usado (com a redação
corrigida proposta pela própria oportunidade) na próxima tarefa da linha que reabrir o gate de
tautologia.
