---
id: OP-055
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: em_tarefa
origem: revisao do sistema de papeis, 2026-08-14
criado_em: 2026-08-14
atualizado_em: 2026-08-15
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

## Evidência nova — 2026-08-16, arquiteto (protocolo de oportunidades §7)

Acrescentada nesta linha, e não como segunda oportunidade: o objeto é o mesmo.

**O que foi medido**, lendo `research/tarefas/*/eventos/` (último evento de cada tarefa) e
`despertar.js` sem `--reservar` (nenhum estado tocado):

| estado | tarefas | espera do mais antigo |
|---|:--:|:--:|
| `criada` | 7 | **21,0 h** (T-045..T-049) |
| `contexto_pronto` | 3 | **16,3 h** (T-050) |
| `contexto_pendente` | 1 | 0,2 h |

**A seleção não é a causa.** `despertar.js` serve ordem executável aos quatro atores:
`agente-1` → T-044 (`montador-contexto`), `agente-3` → **T-050 (`agente-cientifico`)**,
`agente-2` e `agente-4` → T-034 (`revisor-integrador`). A fila está servida; o que não
acontece é a invocação dos atores.

**O que isto acrescenta ao enunciado desta oportunidade:** o critério de morte aqui declarado
nomeia só o gargalo `criada`. `contexto_pronto` acumula junto — 3 tarefas, 10,3 h a 16,3 h,
incluindo a T-050 de **prioridade 0 por ordem do dono**, parada há 16,3 h com bundle
congelado. Instrumentar apenas `criada` deixaria essa espera invisível pelo mesmo motivo que
a de `criada` é invisível hoje. Sugestão para `T-047`: a marca por estado deve cobrir **todo
estado pré-execução**, não o primeiro.

**Registrado sem afirmar defeito:** na leitura sem `--reservar`, T-034 foi servida a dois
atores no mesmo papel (`agente-2` e `agente-4`). Não foi verificado se `--reservar` os
separa — verificar exigiria criar lease real, e nenhuma agenda está rodando. Fica como
observação, não como achado.

**Origem:** medida ao registrar `OP-105`/`T-052`, quando a T-052 entrou numa fila em que a
tarefa p0 anterior já esperava 16 h.

## Decisão

**Aceita pelo planejador em 2026-08-15.** Encaminhada para `T-047`.
