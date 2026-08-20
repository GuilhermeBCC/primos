---
id: T-047
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-047
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 1
criterio_de_morte: Regenerar a retrospectiva com o histórico atual: se nenhum achado nomear o gargalo `criada` com a série crescente das três medições, a tarefa derivada falhou.
criado_em: 2026-08-15T16:38:07.648Z
atualizado_em: 2026-08-20T01:10:22.820Z
---

# T-047 — recriacao de tarefa zera o relogio de parada e o gargalo criada cresce sem disparar fila-parada

## Objetivo

O achado `fila-parada` de `retrospectiva.js` mede horas paradas da tarefa **viva** (limiar 72h); cancelar e recriar — T-025..T-031 viraram T-036..T-041 por OP-041 — zera esse relógio, e o gargalo real, espera acumulada em `criada`, cresceu três retrospectivas seguidas sem disparar nada: 193.5h (`retrospectiva-2026-08-12.md`), 543.9h (13), 785h (14). Duas medidas do mesmo fato e nada compara a tend

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-055-recriacao-de-tarefa-zera-o-relogio-de-parada-e-o-gargalo-cri.md (OP-055). Por que vale: O gargalo nº 1 do fluxo é invisível ao próprio alarme que existe para vê-lo: T-036..T-041 Custo estimado pela oportunidade: Pequeno-médio: `retrospectiva.js` já grava marca legível por máquina na projeção (a do NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Regenerar a retrospectiva com o histórico atual: se nenhum achado nomear o gargalo `criada` com a série crescente das três medições, a tarefa derivada falhou. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
