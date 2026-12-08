---
id: OP-912
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: recusada
origem: T-241 (propostas.md 2; RC-T-241)
criado_em: 2026-10-12
atualizado_em: 2026-12-08
---

# OP-912 — Reexecutar orquestrador_transicao_fase e solver_bs_multi em K=255..257 de B=97 para ligar 1200 s e 4 h a uma formulacao por medida

## Oportunidade

Reexecutar os dois scripts recuperados do git em K pequenos de B=97 distingue por medida qual formulacao (orquestrador ou solver_bs_multi) corresponde aos tempos do lab, em vez de por constante de codigo.

## Por que vale

Nenhum log das corridas de K=258 existe (T-241, extrato S1; historico inteiro conferido em RC-T-241): so reexecutar liga 1200 s ou 4 h a uma formulacao por medida. Ganho: desambiguar uma legenda; pode ser recusada sem perda cientifica. Origem: propostas.md 2 de T-241.

## Custo estimado

horas de CPU em maquina compartilhada (agente-cientifico.md 5, OP-440); exige ortools.

## Critério de morte

Morre se a reexecucao dos dois modelos em K=255 (9 s no lab) e K=256 mostrar tempos de parede da mesma ordem de grandeza nos dois, de modo que o tempo nao distingue os modelos; ou se ortools nao estiver disponivel.

## Busca de duplicata

Nao feita por este ator; conferir OP-904 e OP-905 antes de triar.

## Decisão

**Recusada pelo planejador em 2026-12-08 por `planejador-rev-1208-L2`.** Três motivos, o primeiro com comando. (1) A segunda cláusula do critério de morte da própria OP ("morre se `ortools` não estiver disponível") está satisfeita nesta máquina: `py -3.11 -c "import ortools"` e `py "-V:Astral/CPython3.11.15" -c "import ortools"` (PowerShell, `py --list-paths` lista três interpretadores) devolvem `ModuleNotFoundError: No module named 'ortools'`, e o terceiro, `py -3.13`, aponta para `C:Python313python.exe`, que não existe (`Unable to create process`). Instalar `ortools` é decisão de ambiente que a OP não pede nem justifica. (2) A OP declara no `Por que vale` que "pode ser recusada sem perda científica": o ganho é desambiguar a legenda de dois tempos (1200 s e 4 h), e a legenda já recebeu nota datada como inferida por constante de código: `OP-904` está `encerrada` por `research/tarefas/T-241/outbox/nota-datada.md` (entrada 3 do `.log.md` de `OP-904`) e a tabela de `research/tarefas/T-241/outbox/resultado.md` (leitura das linhas 42-43) rotula o `1200 s` como "inferida por constante de código, sem log". (3) Sem delta sobre o estado da arte (`AGENTS.md` §2.13, pergunta 7 do planejador): reexecutar scripts recuperados é medir objeto que só o lab define, ou seja, instrumento, e o custo declarado são horas de CPU em máquina compartilhada. Recusa reversível: se `ortools` for instalado e alguma tarefa precisar do tempo de K=255..257 de B=97, reabra com o caso.
