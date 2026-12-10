---
id: T-329
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-329
estado_operacional: resultado_entregue
papel: planejador
classe: plataforma
prioridade: 3
criterio_de_morte: a tarefa falha se, reexecutado por ator distinto o comando que o `--motivo` de uma OP arquivada cita, ele nao confirmar a obsolescencia; ou se arquivar OP citada por tarefa viva (candidatas a excluir: `OP-566`, citada em `T-189`, hoje `bloqueada`, em `tabelas/medir-oportunidades.txt`); ou se nenhuma das candidatas tiver comando que a prove (zero arquivadas e resultado, nao erro)
criado_em: 2026-12-10T13:47:53.389Z
atualizado_em: 2026-12-10T14:16:17.579Z
---

# T-329 — planejador arquiva as oportunidades aceitas obsoletas, uma a uma, cada uma com o comando que prova a obsolescencia

## Objetivo

das oportunidades em estado `aceita`, arquivar com `oportunidades.js arquivar --papel planejador` so as cujo alvo ou premissa deixou de existir ou foi superado, e deixar `aceita` as demais, com a lista das duas faixas e o comando que decidiu cada uma

## Instrucoes

Proposta pelo executor de T-327, confirmada por sub-orq1209-b. Motivo declarado: e a segunda metade da ordem do dono de 2026-12-09 ("passe as obsoletas para la"), que o contrato de `T-327` deixou para tarefa propria. `node research/ferramentas/oportunidades.js listar --estado aceita` devolve 224 oportunidades numa copia da arvore (`tabelas/medir-oportunidades.txt`: 224 de 1078 lidas, 41 citadas em `tarefa.md` de qualquer estado, 1 em tarefa viva). `T-327` nao arquivou nenhuma. CRITERIO DE MORTE: a tarefa falha se, reexecutado por ator distinto o comando que o `--motivo` de uma OP arquivada cita, ele nao confirmar a obsolescencia; ou se arquivar OP citada por tarefa viva (candidatas a excluir: `OP-566`, citada em `T-189`, hoje `bloqueada`, em `tabelas/medir-oportunidades.txt`); ou se nenhuma das candidatas tiver comando que a prove (zero arquivadas e resultado, nao erro) NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
