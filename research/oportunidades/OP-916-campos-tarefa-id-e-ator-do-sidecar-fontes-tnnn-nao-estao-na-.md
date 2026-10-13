---
id: OP-916
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-242
criado_em: 2026-10-13
atualizado_em: 2026-10-13
---

# OP-916 — Campos tarefa_id e ator do sidecar fontes-tNNN nao estao na norma; guarda b ignora .meta.md orfao e depende de validar.js

## Oportunidade

Nomear tarefa_id e ator na norma do sidecar (FONTES-E-ESCRITA §8 item 6) e fazer a guarda (b) acusar *.meta.md sem alvo em vez de pular.

## Por que vale

A guarda le campos que so existem por precedente de T-231; `conferirSidecar` retorna calado se o alvo nao existe e depende de validar.js (sonda do RC-T-242: `npm run research:superficies` isolado passa com evil.meta.md orfao; validar.js reprova).
