---
id: OP-757
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-174 devolvida por agente-1 em 2026-09-19
papel_alvo: revisor-critico
criado_em: 2026-09-19
atualizado_em: 2026-09-23
---

# OP-757 — criterio de morte item 2 de T-174 (todo teste novo de E3 reprova sem o conserto) contradiz E3.7 e E3.8, que exigem saida identica ao codigo anterior; E3.4 tambem passa dos dois lados, e o parecer RC-T-174 aceitou o argumento estrutural sem medir

## Oportunidade

Um critério de morte que exige "todo teste novo reprova sem o conserto" não pode ser satisfeito por testes de paridade (E3.7 e E3.8 de T-174), e um revisor que aceita "só pode passar com o conserto" sem rodar o teste contra a base deixa passar teste que não trava nada: E3.4 passa na base `31a9b3fc`, medido em 2026-09-19T16:06:50Z.

## Por que vale

Sem a distinção, ou o critério reprova toda tarefa de paridade, ou vira letra morta e o teste que não discrimina entra como se travasse. T-174 foi devolvida por isso (evento 000010).

## Custo estimado

Baixo: uma frase na norma de critério de morte (testes de paridade declarados como tais, fora do item) e uma linha no papel `revisor-critico` mandando medir contra a base. Editar governança exige o rito de nível 2 (DEC-010).

## Critério de morte

Falha se, em amostra das próximas 5 tarefas com critério "teste reprova sem o conserto", o revisor medir contra a base e nenhum teste passar dos dois lados sem declaração prévia.

## Busca de duplicata

Não conferida exaustivamente nesta rodada (rodada de conformidade); a triagem deve buscar "sem o conserto" e "passa dos dois lados" em `research/oportunidades`.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova para o caso: `T-174` está `em_revisao` (`grep estado_operacional`), e o critério 2 dela, que contradiz os testes de paridade E3.7 e E3.8, e o E3.4, que passa nos dois lados, são assunto do julgamento que está em curso. O `revisor-critico` ou o integrador de `T-174` deve ler esta OP. A parte geral, revisor medir contra a base antes de aceitar "reprova sem o conserto", fica na fila à espera de vaga, com a morte por amostra de 5 tarefas.

Seis perguntas: (1) vivo pela leitura: E3.4 passa na base `31a9b3fc`, medido 2026-09-19T16:06:50Z; (2) morte observável; (3) —; (4) sem duplicata; (5) conserto nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
