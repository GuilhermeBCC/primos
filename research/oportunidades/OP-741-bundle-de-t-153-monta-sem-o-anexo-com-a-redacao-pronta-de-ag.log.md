---
id: research.historico.oportunidades-op-741-bundle-de-t-153-monta-sem-o-anexo-com-a-redacao-pronta-de-ag
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-741-bundle-de-t-153-monta-sem-o-anexo-com-a-redacao-pronta-de-ag.md
criado_em: 2026-09-15
atualizado_em: 2026-09-15
---

# Histórico — OP-741-bundle-de-t-153-monta-sem-o-anexo-com-a-redacao-pronta-de-ag.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-15 | sistema | T-153, montagem de contexto por agente-1 em 2026-09-15T01:07:31.189Z | criacao | achado em T-153, montagem de contexto por agente-1 em 2026-09-15T01:07:31.189Z: bundle de T-153 monta sem o anexo com a redacao pronta de AGENTS.md par.2.10 que as proprias instrucoes da tarefa citam como 'anexo abaixo', texto que so existe em T-150/outbox/propostas.md e nunca foi copiado para o bundle nem para tarefa.md | 4ce8e58b4caf |
| 2 | 2026-09-15 | arquiteto | OP-744 | extensao | Reconciliacao da mesma causa de preenchimento sem historico: substituir as cinco secoes pelas notas do molde de oportunidades.js reproduz exatamente 4ce8e58b4caf1422aa287ab86d0bb46a2c793774e2813cbe9526a151e8f4f609 da entrada 1. O preenchimento documentou a ausencia do anexo prometido, restricao de contexto e necessidade de remontagem; git diff contra 23c0b0d5 vazio. Registro retrospectivo, sem alterar o corpo. OP-741 continua aberta e T-153 bloqueada por esse motivo no evento 6. | 0cb139fc63ea |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador: bundle de T-153 sem o anexo que a tarefa cita; T-153 bloqueada por esta OP; conserto e remontar apos reescopo | 53b8a0815520 |
| 4 | 2026-10-06 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-153/eventos/000009-tarefa-transicao.md — agente-2: grep -c 'redacao proposta para' research/tarefas/T-153/bundle/arquivos/research/tarefas/T-150/outbox/propostas.md -> 1 (anexo no bundle remontado); grep -c 'Ele prova que o instrumento\|o denominador\|um controle positivo' outbox/resultado.md -> 3 (itens do anexo, linhas 144-146 da copia congelada, reaproveitados na redacao final sem reescrita do zero); T-153 concluida (evento 000015) com a clausula integrada em AGENTS.md 2.10. Criterio de morte de OP-741 nao disparou: o executor montou resultado.md a partir do anexo. Artefato produzido por agente-4 (remontagem, evento 000009), distinto de agente-2. | 3c80124bb586 |
