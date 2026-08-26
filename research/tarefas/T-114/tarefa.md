---
id: T-114
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-114
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se em todas as grades medidas o argmax de `Q` sobre os sete `W` for admissivel por `C2`, e o segundo colocado tambem, entao `C2` nunca se exerce sobre a selecao no regime observado e a tarefa **falha** por medir um filtro que nunca filtra o que importa — e o registro dessa falha e, ele proprio, o argumento a favor de embutir a admissibilidade em `Q` em vez de mante-la como etapa separada.
criado_em: 2026-08-26T12:13:46.746Z
atualizado_em: 2026-08-26T15:06:30.066Z
---

# T-114 — medir se C2 chega a mudar a SELECAO de Q fora das duas grades em que ja foi medido que nao muda

## Objetivo

`RES-T-113` secao 4 mede que o argmax de `Q` e admissivel por `C2` nas duas grades do criterio de morte de T-107 (`2d` na primaria, `1d` nos oito pontos), isto e, `C2` como filtro separado nunca corrigiu a selecao de `Q` no dado congelado; medir, sobre instantes que NAO participaram da definicao de `A` nem de `Q`, se existe alguma grade em que o argmax de `Q` sobre os sete `W` seja um `W` que `C2` reprova — que e a unica evidencia capaz de sustentar que `C2` precisa continuar existindo separado.

## Instrucoes

Proposta pelo executor de T-113, confirmada por agente-1. Motivo declarado: medido em `RES-T-113` secoes 7.2 e 8. A premissa da propria T-113 — vinda de `RES-T-107` secao 7.1, "`Q` sozinha promove a janela cumulativa" — e mais fraca do que soa: `Q(10d) = 2,15` contra `Q(2d) = 3,75` no argmax da grade primaria, uma distancia de `1,74x` ate o topo, e nos oito pontos `10d` e o ULTIMO, posto 7, `Q = 1,22`. Em nenhuma das duas grades `Q` selecionaria a cumulativa. O ganho concreto: hoje a decisao entre "`C2` filtro separado" e "`C2` embutido em `Q`" esta empatada por ausencia de efeito, e ausencia de efeito em duas grades ja conhecidas nao decide nada — `RC-T-107` achado 1 ja mede que uma das duas nem sequer e corroboracao independente da outra no regime `m >= 5`. O que se perde ao nao fazer: `C2` continua no criterio `C` por inercia, exatamente a anatomia que `RC-T-106` achado 5 nomeia, e a decisao que T-113 deveria ter tomado fica adiada sem que ninguem registre que o dado para toma-la nao existe. Esta tarefa EXIGE replay, que estava fora do bundle de T-113 — e por isso e tarefa nova e nao conserto desta. Nao e duplicata da proposta irma de `PROP-T-107` (invariancia de `Q` a troca de forma de `RC-T-072`): aquela varia a GRANDEZA `s`, esta varia os INSTANTES; as duas juntas cobririam os dois eixos, e o resultado mais valioso seria a interacao entre elas. CRITERIO DE MORTE: se em todas as grades medidas o argmax de `Q` sobre os sete `W` for admissivel por `C2`, e o segundo colocado tambem, entao `C2` nunca se exerce sobre a selecao no regime observado e a tarefa **falha** por medir um filtro que nunca filtra o que importa — e o registro dessa falha e, ele proprio, o argumento a favor de embutir a admissibilidade em `Q` em vez de mante-la como etapa separada. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
