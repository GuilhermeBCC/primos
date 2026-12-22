---
id: OP-1098
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-332 outbox/propostas.md, confirmada por sub-wf1221-16; comando do piloto: EST0=41.77 EST1=0.0925 ITMAX=3000 WORKERS=11 timeout 1500 node arvore-c500.js rodar 73 ../tabelas/piloto-alvo73.tsv; saida em outbox/tabelas/piloto-alvo73.saida.txt termina com fila 1013544 e 17421 nos feitos; projecao de 4,7 a 11,6 milhoes de nos theta em outbox/tabelas/projecao.saida.txt; tamanho da fila em C1000.9 nao medido; corrigir (profundidade ou filhos preguicosos) antes de rodada de dezenas de horas
destino: lab
criado_em: 2026-12-21
atualizado_em: 2026-12-21
---

# OP-1098 — o driver arvore-c1000.js (e a variante arvore-c500.js) guarda a fila inteira em memoria e anda em largura; em C500.9 a fila passou de 1,0 milhao de nos em 1500 s (T-332)

## Oportunidade

O driver de árvore em largura guarda a fila inteira em memória (cada item carrega o array S); trocar por busca em profundidade ou geração preguiçosa dos filhos mantém a fila abaixo de um teto medido numa rodada de dezenas de horas.

## Por que vale

Em C500.9 a fila chegou a 1013544 itens com 17421 nós feitos em 1500 s (`outbox/tabelas/piloto-alvo73.saida.txt`, T-332); a projeção de `outbox/tabelas/projecao.saida.txt` é de 4,7 a 11,6 milhões de nós theta. Sem o conserto, uma rodada longa pode esgotar a RAM. Fila em C1000.9 não foi medida.

## Custo estimado

Pequeno: mudança de ordem de visita no driver; a retomada por TSV hoje refaz a árvore.

## Critério de morte

Se, com a ordem em profundidade, o pico de itens na fila numa amostra de 1500 s não ficar abaixo de 10% do pico em largura (1013544), a tarefa falha.

## Busca de duplicata

<!-- o que foi buscado, e o que foi encontrado -->

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
