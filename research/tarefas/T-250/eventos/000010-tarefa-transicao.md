---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-14T01:38:54.501Z
atualizado_em: 2026-10-14T01:38:54.501Z
id: edc9caf0-18ba-4410-9850-7ceed67381ab
evento_id: edc9caf0-18ba-4410-9850-7ceed67381ab
tarefa_id: T-250
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-14T01:38:54.501Z
hash_anterior: 26bfea074fc7b67bb72a272e4606bcfc2c928fed4d83c6299aaafe28457dd19e
hash: 98af113f598988268f019867258a44aba20231ec44b192866b2fec83708137d7
estado_anterior: em_conformidade
estado_destino: falhou
motivo: record_scientific_failure. Conformidade: pre-registro sha256 LF ccd64ffd... recomputado (tr -d CR | sha256sum) = igual, mtime 18:47 anterior as saidas (22:32); controle: out_logd_orig.txt l.15 mu_linear=0.12652340; criterio (b) 0.00013099 > p95 0.000105632 dispara literalmente; resultado.md rotula falha marginal (z=1,83; 1 de 40), nao afirma hipotese confirmada nem refutada, declara R2 e que v2 nao isola a guarda (OP-925); RC-T-250 menor, nenhum bloqueante aberto, ator distinto. Falha cientifica, nao formal. OP-927 NAO encerrada nem sem-desfecho (oportunidades.js sem-desfecho recusa tarefa falhou; DEC-006 6b): fica aberta porque a pergunta segue sem resposta, p95 de 40 replicas dentro do erro do estimador; T-252 (400 replicas), OP-929 (nulo deslocado), OP-925/T-249 (ablacao da guarda) continuam. Pendencia formal fora da outbox: propostas.md fora do formato (OP-930).
ator: integrador-T250-s1
por_criterio_de_morte: sim
---

# Evento 000010 — tarefa.transicao

## Motivo

record_scientific_failure. Conformidade: pre-registro sha256 LF ccd64ffd... recomputado (tr -d CR | sha256sum) = igual, mtime 18:47 anterior as saidas (22:32); controle: out_logd_orig.txt l.15 mu_linear=0.12652340; criterio (b) 0.00013099 > p95 0.000105632 dispara literalmente; resultado.md rotula falha marginal (z=1,83; 1 de 40), nao afirma hipotese confirmada nem refutada, declara R2 e que v2 nao isola a guarda (OP-925); RC-T-250 menor, nenhum bloqueante aberto, ator distinto. Falha cientifica, nao formal. OP-927 NAO encerrada nem sem-desfecho (oportunidades.js sem-desfecho recusa tarefa falhou; DEC-006 6b): fica aberta porque a pergunta segue sem resposta, p95 de 40 replicas dentro do erro do estimador; T-252 (400 replicas), OP-929 (nulo deslocado), OP-925/T-249 (ablacao da guarda) continuam. Pendencia formal fora da outbox: propostas.md fora do formato (OP-930).
