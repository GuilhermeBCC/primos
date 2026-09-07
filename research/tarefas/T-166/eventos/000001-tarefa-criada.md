---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-07T15:49:20.474Z
atualizado_em: 2026-09-07T15:49:20.474Z
id: 5da70516-e454-4c8e-88c0-d0608c8edf9b
evento_id: 5da70516-e454-4c8e-88c0-d0608c8edf9b
tarefa_id: T-166
sequencia: 1
tipo_evento: tarefa.criada
ocorrido_em: 2026-09-07T15:49:20.474Z
hash_anterior: null
hash: aa9ac8cfd944658d5e9051df3b864a785e32a42a05c36b2a46b900bd501148ac
titulo: congelar o conjunto de chaves de resumo.json tambem para o caso SEM plano
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: se o conjunto de chaves de topo de um caso sem plano for **identico** ao de `plan_found` (22 chaves, mesmos nomes), a tarefa falha por nao ter objeto: a trava atual ja cobria os dois casos e a limitacao declarada em `T-143` §9 era conservadora demais. Medicao: rodar `motor.py` sobre um caso cujo `criterio` nao seja alcancavel e comparar `Object.keys(resumo).sort()` com a lista congelada.
objetivo_sha256: 5bf0a33bb32cc60fd0735faa1a587a52b5fb535aa4c9dbd8d854f95d8c6dc9db
instrucoes_sha256: cb983ef1355bc14f425785ed6aa7ab1696b9a2819b00df861e71924cc03040da
motivo: Tarefa criada.
---

# Evento 000001 — tarefa.criada

## Motivo

Tarefa criada.
