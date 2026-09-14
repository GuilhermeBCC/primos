---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-14T23:26:11.791Z
atualizado_em: 2026-09-14T23:26:11.791Z
id: 161e5c65-c030-494d-a8bf-ac37ca22b973
evento_id: 161e5c65-c030-494d-a8bf-ac37ca22b973
tarefa_id: T-189
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-09-14T23:26:11.791Z
hash_anterior: null
hash: f5cb7e03b00538235e050f67c153652bed355f2089275ef24425c76ddb0d18f9
titulo: freio no degrau 13 com contador independente do parecer, porque condicional e filtros herdados (OP-581, achados 1 a 4)
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: o `criterio_de_morte` de `T-147`, verbatim — simular a fila real numa cópia descartável e mostrar que a escada alcança o degrau 15 em vez de repetir a mesma pasta mais de `ATORES_ANTES_DE_ESCALAR` vezes seguidas; cada teste novo tem de falhar contra o código de hoje (freio do degrau 13, contadores independentes, filtros herdados, `porque` condicional, separação de atores do degrau 7 — critério (a) de `OP-566`); `npm test` e `validar.js` verdes; tabela de `FLUXO.md` conferida contra o array `PRIORIDADE` por script. Teste adicional que este diretor acrescenta, porque mede exatamente o que tornou o achado 2 caro: servir a ordem de parecer (`servirParecerQueTrava`) `ATORES_ANTES_DE_ESCALAR` vezes para uma tarefa que TAMBÉM está elegível ao degrau 13 por causa viva, e confirmar que o freio do parecer dispara sem consumir nem ser consumido pelo orçamento do degrau 13 (e vice-versa) — se as duas contagens se somarem ou uma silenciar a outra, o achado 2 não foi fechado, só disfarçado.
objetivo_sha256: 895b9a6cb1dd071626b79c845f099713536fbe2242cad45a9c555714e4a83287
instrucoes_sha256: 8263cf5e4bcd9d1e339a64bf9c2f2df803501dc77396c873d2886a0638ff89b7
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
