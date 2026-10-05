---
id: OP-838
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-124 (proposta 8 da reentrega de agente-4, confirmada por agente-2)
papel_alvo: revisor-critico
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# OP-838 — o residuo afim sugerido por RC-T-124 como alternativa mais forte a Q1 detecta curvatura: curva monotona concava tem extremo interior no residuo por construcao, e o nulo N1 reproduz o extremo nas oito curvas informativas de P25; a forma que remove a curvatura e medida menos <N1>, nao medida menos reta

## Oportunidade

"Reaplicar Q1 ao residuo de um ajuste afim" (sugestao de `RC-T-124` achado 1, repetida em
`OP-663` sec. Custo como *"rota alternativa mais forte"*) **nao e teste de extremo interior**
numa escada de cinco degraus: o residuo de qualquer curva nao afim tem extremo interior por
identidade, e a regra dos dois conjuntos sobre ele so mede se D1 e D2 concordam no `k`.

**Medido** pela reentrega de `T-124` (`node research/tarefas/T-124/outbox/codigo/derivar-piso-e-argmin.js`,
saida em `research/tarefas/T-124/outbox/tabelas/piso-e-argmin.txt` sec. 4, linhas 179 e 182-189):
`8 de 8` curvas informativas de `P25` tem extremo interior no residuo, e o residuo da media de
`N1` (serie sem estrutura) tem o mesmo extremo, no mesmo `k`, nas oito.

**Demonstrado** em `RC-T-124-r2` achado 1, e e a razao exata, mais forte que "curvatura": com
pesos iguais em `k = 0..4`, `sum r = 0` e `sum (k-2) r = 0`; se `max` e `min` estivessem ambos em
borda (necessariamente bordas distintas), digamos `r(0) = M` e `r(4) = m`, a segunda identidade da
`r(3) - r(1) = 2(M - m)`, impossivel porque `r(3) - r(1) <= M - m`, salvo `r = 0`. O caso simetrico
e igual. Logo **todo** residuo nao nulo tem extremo interior.

A forma proposta pelo executor de `T-124`, **medida menos `<N1>`** celula a celula, nao subtrai
ajuste e por isso nao herda a identidade. Ela tem o seu proprio limite, a registrar e nao a
decidir aqui: o casamento de `N1` nao e igualmente bom em todos os `W` (em `fneg W=3`,
`medicao.txt` v1 sec. 13.2 da `<N1>(k=0) = 0,1495` contra `0,0060` medido em D1).

## Por que vale

O ganho e impedir que a sugestao seja aplicada a outra escada desta linhagem (`T-114`, `T-117`,
`T-121`, `T-219`) e produza um "extremo interior no residuo" que e certo por construcao. O que se
perde ao nao fazer: a sugestao continua escrita em dois documentos com autoridade de parecer
(`RC-T-124`, `OP-663`), sem retratacao ao lado, e quem a ler primeiro nao vai ler `RES-T-124`
sec. 9-bis.3 nem `RC-T-124-r2`.

## Custo estimado

Baixo e sem experimento: a demonstracao esta escrita; o conserto e uma nota de retratacao ao lado
da sugestao, onde ela circula, e o registro de que "medida menos `<N1>`" e a forma candidata. Medir
essa forma e outra coisa (experimento sobre dado ja publicado, uma rodada).

## Critério de morte

Proposto pelo executor de `T-124` e mantido: se o residuo contra o nulo (medida menos `<N1>`, celula
a celula, sobre os mesmos cinco degraus) tambem der extremo interior nas oito curvas sob a regra dos
dois conjuntos, a curvatura comum nao e a explicacao e a forma substituta nao tem vantagem; esta
oportunidade perde o seu segundo item e fica so a retratacao.

## Busca de duplicata

`grep -il "res.duo.*afim\|ajuste afim\|residuo contra o nulo" research/oportunidades/*.md` (excluidos
os `.log.md`) devolve so `OP-663`, que e a **origem** da sugestao, nao duplicata. `grep -ril "curva de
poder"` em oportunidades e `tarefa.md` devolve `OP-663` e `OP-672`, que tratam do piso de Q1 e nao
do residuo. Nenhuma registra a identidade.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
