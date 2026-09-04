---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-04T17:48:56.991Z
atualizado_em: 2026-09-04T17:48:56.991Z
id: 4f6a7c1e-1ca9-4421-ab1e-a948a20278c2
evento_id: 4f6a7c1e-1ca9-4421-ab1e-a948a20278c2
tarefa_id: T-147
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-09-04T17:48:56.991Z
hash_anterior: null
hash: 4c0d2bd6519116db843bcc6220dfea5b42d8a2ef8173adaf09ecbfa25f2417cf
titulo: degrau 13 sem freio serve T-080 por 35 rodadas e os degraus de lab nunca sao alcancados; mais contador compartilhado…
papel: diretor
classe: plataforma
prioridade: 0
criterio_de_morte: Simular a fila real numa copia descartavel e mostrar que a escada **alcanca o degrau 15** (lab aberto sem tarefa viva) em vez de repetir a mesma pasta indefinidamente. Se depois do conserto a simulacao de 82 rodadas ainda servir a mesma pasta mais de `ATORES_ANTES_DE_ESCALAR` vezes seguidas, a tarefa derivada falhou.  Mais: cada teste novo tem de **falhar contra o codigo de hoje** (freio do degrau 13, contadores independentes, filtros herdados, `porque` condicional, e a separacao de atores do degrau 7 — criterio (a) de `OP-566`, hoje sem guarda). Mais `npm test` e `validar.js` verdes, e a tabela de `FLUXO.md` conferida contra o array `PRIORIDADE` por script.
objetivo_sha256: b5ecef14b172668dd2ad469a769aa06d20c742ca23629af57572ddaf37c9a789
instrucoes_sha256: 3b0aedfd37fbb34b910ee48fb6b9c1aa40141018b7e6d7686ce1354f53958e9c
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
