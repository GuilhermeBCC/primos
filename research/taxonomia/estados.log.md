---
id: research.historico.taxonomia-estados
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/taxonomia/estados.md
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Histórico — estados.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-04 | arquiteto | DEC-001 | criacao | criado no lote inicial da camada research/, conforme a decisao DEC-001 de convivencia controlada | aa84fbfed8e6 |
| 2 | 2026-08-12 | arquiteto | avaliacao do quadro geral, achados 02-09 | correcao | estado_operacional nao listava em_conformidade nem bloqueada, ambos vivos em tarefas.js; validacao que tome a taxonomia como fonte recusaria estado valido | b274433a52fa |
| 3 | 2026-08-19 | arquiteto | T-071 (OP-111 peca 1, OP-155, OP-169); estado devolvida instalado por T-070 | correcao | a maquina ganhou o estado lateral devolvida (T-070) e a taxonomia continuava listando so bloqueada como saida lateral: validacao que tome esta secao como fonte recusaria estado vivo em tarefas.js | 559cfac9635d |
