---
id: OP-360
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-067
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# OP-360 — T-067 declara corrigida a secao 1 mas preserva a negacao de lastro aritmetico

## Oportunidade

A reentrega de `T-067` declara no §16 que corrigiu a primeira das quatro passagens, mas a §1
ainda afirma que os 12 pares do nível B *"não são lastro aritmético"*. O comando
`rg -n -i -C 2 "n[aã]o.*lastro|sem.*conte[uú]do aritm[eé]tico|n[aã]o carrega primalidade|quatro reescritas" research/tarefas/T-067/outbox/resultado.md`
localizou a afirmação residual na linha 79 e a declaração de correção nas linhas 678--693.
Isso preserva exatamente a contradição bloqueante de `RC-T-067` que a reescrita devia remover.

## Por que vale

Sem retirar essa frase, resolver `RC-T-067` contornaria o gate de mérito: o texto continuaria
negando lastro aritmético ao nível B ao mesmo tempo que reconhece que ele pressupõe Legendre e
reexercita os coeficientes. O ganho é concluir o conserto textual já autorizado, sem abrir
pesquisa, executar código ou alterar qualquer dado.

## Custo estimado

Baixo: uma correção textual na §1 e seu registro histórico. Não requer script científico,
teste, benchmark, remedição nem mudança na tabela de dados.

## Critério de morte

A oportunidade morre quando a §1 deixa de classificar os 12 pares do nível B como desprovidos
de lastro aritmético e passa a manter somente a distinção sustentada por `RC-T-067`: a rota
pressupõe Legendre e não fornece implementação independente. A conferência deve ser textual e
nenhum número da entrega pode mudar.

## Busca de duplicata

O comando
`rg -n -i "T-067.*lastro aritmetico|lastro aritmetico.*T-067|quatro passagens|quatro reescritas" research/oportunidades research/tarefas/T-067/eventos research/revisoes/RC-T-067-as-duas-colunas-dao-t-identico-em-todo-primo-medido-5-pontos.md`
encontrou o parecer original, os eventos do reescopo, `OP-195` (ausência de aresta para devolver
a entrega) e `OP-336` (congelamento prematuro da outbox), mas nenhuma oportunidade para o resíduo
da reescrita atual. Esta oportunidade não duplica esses defeitos de processo.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
