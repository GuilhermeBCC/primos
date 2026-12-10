---
id: fonte-externa.fontes-t225-openai-math-formalization-extrato-yaml
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-11
atualizado_em: 2026-10-11
alvo: fontes-t225/openai-math/formalization-extrato.yaml
alvo_sha256: 43aa0fe2b366ff1242c96a5bf193100540da7dce4ec7dcb08ce9269c7b24ca0c
alvo_bytes: 1199
origem: T-225 (etapa 0, cientifico-T225-s1, 2026-10-09)
gerado_por: agente-cientifico
ator: cientifico-T231-s1
tarefa_id: T-231
fonte_url: "https://github.com/openai/math/blob/fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb/lean/formalization.yaml"
fonte_commit: "fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb"
fonte_sha256: "5a8a164259591208886cd018416e61552665265ec9e20cff636f9d51117c2278"
extracao: "node fontes-t225/scripts/formaliz.js <formalization.yaml> (dez nomes, ver fontes-t225/README.md)"
licenca: "nao_verificada — o README-openai-math.md congelado nao declara licenca (grep -c -i -E 'licen|copyright|all rights|creative commons|cc[- ]by' = 0; controle 'lean' = 2, GNU grep 3.0, 1 arquivo) e o LICENSE do repositorio nao foi baixado; redistribuicao nao conferida (proposta em T-231/outbox/propostas.md)"
---

# Sidecar — `fontes-t225/openai-math/formalization-extrato.yaml`

**Fonte, nao conclusao.** Este arquivo e o cabecalho (AGENTS.md 2.6) de uma copia que nao pode
carregar cabecalho proprio sem mudar os bytes que `alvo_sha256` fixa e que os bundles de
T-225..T-230 congelaram. `validar.js` confere `alvo_sha256` contra o disco; a copia que mudar
de byte reprova o portao.

Extrato mecanico do catalogo de formalizacao Lean (status, os dez blocos de comparator, review).
