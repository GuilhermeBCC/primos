---
id: research.historico.schemas-evidencia-schema
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/schemas/evidencia.schema.md
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Histórico — evidencia.schema.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-04 | arquiteto | DEC-001 | criacao | criado no lote inicial da camada research/, conforme a decisao DEC-001 de convivencia controlada | dca455f26d0c |
| 2 | 2026-11-27 | revisor-integrador | T-304 | correcao | T-304 (integrador-t304): secao condicional a origem_claim: nativa com os oito campos de proveniencia e o que a guarda confere de cada um (texto nao vazio; rascunho_sha256 so presenca, OP-1016). O protocolo claim-nativo.md e citado SEM Wikilink de proposito: a versao com Wikilink derrubou 4 testes de montagem de contexto (CONTEXT_UNRESOLVED, molde C-<N> do §9; OP-1017). Ressalva do every: o ator de todo parecer de mesmo id e alvo e comparado com ator_critico, como texto cru. | be4d79e2bec5 |
| 3 | 2026-12-09 | revisor-integrador | T-326 | extensao | OP-1074: o fluxo nao lia a prova formal em Lean; o schema do dossie ganha o campo opcional verificacao_formal {teorema, modulo} (so em evidencia.dossie) e declara que ele complementa, sem substituir, a exigencia de demonstracao_formal (linha 'exige relacao demonstra' inalterada); validar.js passa a conferi-lo contra lean/registro.json, lean/verificacao.json e o sha256 do .lean em disco, sem processo filho. Integrado por sub-arq-i; revisao de merito RC-T-326 (sub-arq-c). | b74a90fa9f38 |
