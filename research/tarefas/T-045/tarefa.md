---
id: T-045
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-045
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 1
criterio_de_morte: Reler `research/revisoes/RC-T-045-...md` contra a outbox: se qualquer uma das quatro edicoes ja estiver aplicada no texto atual, ou se a linha 21 do REGISTRY nao existir como o parecer descreve, aquele item nao se faz e a tarefa registra a divergencia em vez de editar — negativo limpo, nao falha.
criado_em: 2026-08-15T16:38:07.582Z
atualizado_em: 2026-08-20T04:33:49.290Z
---

# T-045 — aplicar na outbox as quatro edicoes de texto do 'Menor conserto' de RC-T-045

## Objetivo

A entrega de T-045 respondeu as perguntas (a) e (b) e fechou em (2)-ou-(3) de OP-053; o merito ja foi julgado e RC-T-045 e `maior`, que por escrito "nao impede integracao, exige reescrita de escopo". O que sobrou sao QUATRO edicoes de texto na outbox, listadas verbatim na secao 'Menor conserto' de `research/revisoes/RC-T-045-a-entrega-conta-tres-lugares-afirmando-a-retratacao-de-c-013.md`. O evento 000010 (agente-2, revisor-integrador) devolveu por defeito formal listando as quatro, e o evento 000012 mediu que `outbox/resultado.md` nao mudou desde 2026-08-16T20:57Z, anterior a propria devolucao: a maquina nao tem estado que entregue a devolucao a um executor (OP-111). Este reescopo devolve a tarefa a execucao com as quatro edicoes como objetivo, e nada mais.

## Instrucoes

Origem do reescopo: decisao do arquiteto de 2026-08-19 sobre OP-111 (papel_alvo diretor), fechando o bloqueio registrado no evento 000012 de T-045.

AS QUATRO EDICOES, verbatim da secao 'Menor conserto' de RC-T-045:

1. secoes 5 e 11-5 — 'tres' vira 'quatro' (hoje nas linhas 177 e 346 de `outbox/resultado.md`), `REGISTRY:21` entra na tabela, e a frase 'a contradicao migraria de dentro do REGISTRY para entre arquivos' passa a dizer que ela PERMANECE dentro do REGISTRY, porque a linha 21 nao e tocada pela saida (3);
2. secao 6 — a coluna `direcao` passa a ser sobre O DETREND LINEAR, e a linha do `v2` anota que o numero dele e `0.893`;
3. secao 3 — declarar a particao 6 substantivas / 2 de formatacao / 5 so de data;
4. secao 8 — nomear `OP-033` e `OP-057` como precedencia da anomalia.

O QUE NAO FAZER: nao rodar nada, nao remedir, nao mexer nas respostas as perguntas (a) e (b) nem no fechamento em (2)-ou-(3) de OP-053 — o proprio parecer diz que nenhuma das quatro os toca. Nao alterar severidade ou estado de RC-T-045, nao promover nem retratar claim, nao editar o REGISTRY, e nao escrever em obsidian/.

CRITERIO DE ACEITACAO: a entrega mostra, para cada uma das quatro, o texto antes e o texto depois, e declara que nenhuma medicao foi refeita.
