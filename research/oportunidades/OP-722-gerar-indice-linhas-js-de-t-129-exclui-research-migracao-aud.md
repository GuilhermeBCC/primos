---
id: OP-722
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: recusada
origem: RC-T-129
papel_alvo: agente-cientifico
criado_em: 2026-09-10
atualizado_em: 2026-09-23
---

# OP-722 — gerar-indice-linhas.js de T-129 exclui research/migracao/auditorias/ como 'ledger e inventario', mas auditoria pode registrar execucao (stv-s1-preparada L26: parecer reproduziu medicoes); RES-T-129 sec. 11 propoe reusar o gerador em outra populacao e o ponto cego vai junto

## Oportunidade

`research/tarefas/T-129/fontes/gerar-indice-linhas.js` (L86) põe todo `research/migracao/` na classe
5, *"ledger e inventario de migracao"*, e exclui do índice. Mas `research/migracao/auditorias/` guarda
auditorias integradas de tarefa, e auditoria pode registrar execução:
`stv-s1-preparada-2026-08-15.md` L25–L27 registra que o parecer *"reproduziu as medições centrais
desta auditoria"*. Numa população em que isso incida sobre o objeto contado, o índice não mostra a
execução.

## Por que vale

`RES-T-129` §11 propõe reusar o gerador em outra população (as 13 retratações, os `preparada` das
linhagens), a custo de *"uma rodada"*. Quem reusar herda o ponto cego sem saber. Em `T-129` ele não
mudou nada: `RC-T-129` leu as três auditorias excluídas que citam os 69 e nenhuma registra execução
sobre eles. O risco é da próxima população, não desta.

## Custo estimado

Baixo: trocar a classe de `research/migracao/auditorias/` (indexar as linhas em vez de excluir) e
regenerar. Não é plataforma: o gerador vive na pasta de `T-129`.

## Critério de morte

Falha se, rodado o gerador corrigido sobre a população de `T-129`, as linhas novas vindas de
`research/migracao/auditorias/` não trouxerem nenhuma linha que registre execução sobre qualquer item
de nenhuma população candidata da §11 de `RES-T-129` — aí a classe estava certa na prática e o
conserto é só cosmético.

## Busca de duplicata

`Grep` em `research/oportunidades/` por `gerar-indice-linhas|migracao/auditorias.*(exclu|ledger)|indice de linhas.*exclu`:
só esta OP e o histórico dela. Nenhuma duplicata.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: o ponto cego só custa se o gerador for reusado, e ninguém o reusou.** `gerar-indice-linhas.js` vive em `research/tarefas/T-129/fontes/` e `T-129` está `concluida`. A OP depende de a §11 de `RES-T-129` virar tarefa. Consertar a classe do gerador antes de existir o reuso é trabalho sem consumidor. Quem formular o reuso (outra população) deve incluir esta correção no contrato. Esta OP fica como a referência para isso.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
