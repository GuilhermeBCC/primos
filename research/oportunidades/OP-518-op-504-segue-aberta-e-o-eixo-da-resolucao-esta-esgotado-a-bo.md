---
id: OP-518
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-122
papel_alvo: diretor
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-518 — OP-504 segue aberta e o eixo da resolucao esta esgotado: a borda Q=Infinity ocorre 0 vezes em seis degraus

## Oportunidade

A borda `Q = Infinity` (`p25 = 0`) ocorre **`0` vezes** nos degraus `k` = 1, 2, 3, 4, 6 e no proxy `k = 12` (`medicao.txt` secao 11 de `T-122`); `Q` nulo (`m = 0`) fica em `8` pares de `5` grades, identico nos seis. Isto **nao** resolve `OP-504` - ausencia em seis resolucoes nao prova impossibilidade -, mas registra que o eixo da RESOLUCAO esta esgotado como caminho para decidi-la.


## Por que vale

Ganho concreto: fecha um caminho por medicao em vez de deixa-lo aberto por esquecimento. Quem quiser decidir `OP-504` precisa de outro eixo - corpus com tarefas de duracao sub-minuto, ou `W` menor que `0,5 d` -, nao de mais casas decimais.

O que se perde ao nao fazer: alguem propoe varrer 7, 8 ou 10 casas para decidir `OP-504` e gasta uma tarefa inteira num eixo que ja esta medido e e constante.


## Custo estimado

Zero para o registro: a medicao ja existe e esta congelada em `T-122`. O custo esta na alternativa - um corpus novo, que e ordem de grandeza acima de um replay.


## Critério de morte

Se uma sexta resolucao qualquer (ou o proxy `k = 12` re-rodado) produzir ao menos **uma** ocorrencia de `Q = Infinity` sobre a mesma cadeia congelada, entao o eixo da resolucao NAO esta esgotado, este registro esta errado, e a tarefa derivada **falha**.


## Busca de duplicata

`OP-504` e a oportunidade que este registro **nao** resolve e a qual se anexa; a proposta 3 de `PROP-T-118` (*"resolucao mais fina torna `p25 = 0` MAIS provavel"*) e o enunciado medido. Origem: proposta 4 de `PROP-T-122`, confirmada por `agente-2` em 2026-08-31.


## Decisão

**Encerrada em 2026-09-01.** Resolvida de verdade: reconferi contra
`research/tarefas/T-122/outbox/tabelas/medicao.txt` secao 11 — `Q = Infinity` ocorre `0` vezes
nos seis degraus (`k` = 1, 2, 3, 4, 6, 12) e `Q` nulo fica identico (`8` pares, `5` grades) nos
seis. O texto bate numero a numero com o registrado. O registro (esgotamento do eixo de
resolucao como caminho para `OP-504`) esta correto e completo; nesta mesma triagem `OP-504`
tambem foi processada (ficou `aceita`, bloqueada por precisar de corpus novo), o que confirma na
pratica a conclusao deste registro.
