---
id: T-067
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-067
estado_operacional: montando_contexto
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: Reler a secao 1 e a declaracao das quatro correcoes na secao 16. Se a frase residual 'nao sao lastro aritmetico' nao estiver na secao 1 ou se a secao 16 nao declarar as quatro correcoes concluidas, o objeto descrito por OP-360 nao existe e nenhuma reescrita deve ser feita.
criado_em: 2026-08-18T22:50:18.243Z
atualizado_em: 2026-08-24T20:56:22.768Z
---

# T-067 — remover a negacao residual de lastro aritmetico e reconciliar a declaracao das quatro correcoes

## Objetivo

OP-360 identificou uma unica negacao residual na secao 1 do resultado: depois do reescopo anterior, a frase ainda diz que os 12 pares do nivel B "nao sao lastro aritmetico", enquanto o restante da propria secao ja registra a distincao sustentada — a rota pressupoe Legendre e nao fornece implementacao independente. A secao 16, por sua vez, declara concluidas as quatro correcoes. Este reescopo limita T-067 a remover ou substituir essa negacao residual e a reconciliar a declaracao da secao 16 com o texto corrigido. Nao ha execucao cientifica nem alteracao de dados.

## Instrucoes

Origem do reescopo: instrucao explicita do dono em 2026-08-24, motivada por OP-360 e pelo bloqueio registrado no evento 000017 de T-067.

ALTERACAO UNICA DE ESCOPO:

1. em `research/tarefas/T-067/outbox/resultado.md`, secao 1, remover ou substituir apenas a frase residual `nao sao lastro aritmetico`, preservando a distincao sustentada pelo proprio texto: o nivel B pressupoe Legendre e nao fornece uma implementacao independente dela;
2. na secao 16 do mesmo arquivo, reconciliar a declaracao de que as quatro correcoes foram concluidas com a remocao dessa frase residual.

O QUE NAO FAZER: nao executar script, teste, benchmark ou remedicao; nao alterar CSV, dado ou numero; nao reabrir as outras tres correcoes; nao alterar parecer, claim ou qualquer outro arquivo cientifico.

CRITERIO DE ACEITACAO: busca textual nao encontra mais `nao sao lastro aritmetico` na secao 1; a secao 16 continua declarando as quatro correcoes de modo coerente com o texto corrigido; o diff nao contem alteracao de dado ou numero; a entrega declara que nenhuma execucao cientifica foi feita.
