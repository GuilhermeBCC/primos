---
id: T-188
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-188
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: LAB-RAMSEY-PALEY-CLIQUE
classe: pesquisa
prioridade: 3
criterio_de_morte: se o conserto apagar o registro de que a corrida de 2026-08-31 aconteceu (versao v001-9d1da09bef44, data e comando usado), falha, pela mesma razao do criterio de morte de T-137: remover apagaria o registro de que a corrida aconteceu
criado_em: 2026-09-11T20:45:19.861Z
atualizado_em: 2026-09-24T20:53:44.913Z
---

# T-188 — corrigir o paragrafo Como regenerar a corrida do harness do dossie de C-074

## Objetivo

em Proveniencia e reproducao do dossie de C-074, o paragrafo deixa de afirmar que a corrida e regeneravel (caso.json transcrito em T-126, comando python research/ferramentas/harness/motor.py, PROVENIENCIA.md), porque T-181 removeu research/ferramentas/harness/ em 2026-09-10, e passa a dizer que a corrida aconteceu, com que versao, e onde a remocao esta registrada

## Instrucoes

Proposta pelo executor de T-137, confirmada por agente-2. Motivo declarado: T-137 leu o paragrafo (L189-L194 do dossie congelado) contra o resultado de T-181 e contra RC-T-126 achado 3, e ele afirma tres coisas que o disco nao sustenta mais: o comando aponta para arquivo removido, o PROVENIENCIA.md foi removido, e o caso.json transcrito ja nao rodava como estava em 04/set (log de RC-T-126, entrada 3). T-181 declarou T-137 intocada, e o objetivo de T-137 nao cobre esta secao CRITERIO DE MORTE: se o conserto apagar o registro de que a corrida de 2026-08-31 aconteceu (versao v001-9d1da09bef44, data e comando usado), falha, pela mesma razao do criterio de morte de T-137: remover apagaria o registro de que a corrida aconteceu NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
