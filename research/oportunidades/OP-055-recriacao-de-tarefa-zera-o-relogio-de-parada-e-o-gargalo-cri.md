---
id: OP-055
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: revisao do sistema de papeis, 2026-08-14
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-055 — recriacao de tarefa zera o relogio de parada e o gargalo criada cresce sem disparar fila-parada

## Oportunidade

O achado `fila-parada` de `retrospectiva.js` mede horas paradas da tarefa **viva** (limiar
72h); cancelar e recriar — T-025..T-031 viraram T-036..T-041 por OP-041 — zera esse
relógio, e o gargalo real, espera acumulada em `criada`, cresceu três retrospectivas
seguidas sem disparar nada: 193.5h (`retrospectiva-2026-08-12.md`), 543.9h (13), 785h
(14). Duas medidas do mesmo fato e nada compara a tendência entre elas.

## Por que vale

O gargalo nº 1 do fluxo é invisível ao próprio alarme que existe para vê-lo: T-036..T-041
estão em `criada` com um único evento cada e nenhum achado as nomeia, porque o relógio
delas nasceu de novo na recriação. Enquanto isso a espera acumulada quadruplicou em dois
dias. Sem o conserto, a resposta padrão a tarefa mal formulada — cancelar e recriar — é
também o jeito de esconder fila parada do alarme.

## Custo estimado

Pequeno-médio: `retrospectiva.js` já grava marca legível por máquina na projeção (a do
pulso); a mesma técnica guarda a espera acumulada por estado e um achado dispara quando o
mesmo estado cresce em N retrospectivas consecutivas, ou quando a soma cruza um limiar
declarado em `LIMIARES`.

## Critério de morte

Regenerar a retrospectiva com o histórico atual: se nenhum achado nomear o gargalo
`criada` com a série crescente das três medições, a tarefa derivada falhou.

## Busca de duplicata

Buscado "criada", "gargalo", "parada", "relogio" em `research/oportunidades/`: OP-041
corrigiu as tarefas geradas com critério contraditório, não o alarme; OP-016/OP-021 tratam
de bundle e de rota de escrita. Nenhuma OP viva sobre o relógio de parada ou a tendência
entre retrospectivas.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
