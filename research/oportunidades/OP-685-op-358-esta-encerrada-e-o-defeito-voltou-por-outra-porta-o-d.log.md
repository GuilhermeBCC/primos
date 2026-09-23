---
id: research.historico.oportunidades-op-685-op-358-esta-encerrada-e-o-defeito-voltou-por-outra-porta-o-d
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-685-op-358-esta-encerrada-e-o-defeito-voltou-por-outra-porta-o-d.md
criado_em: 2026-09-09
atualizado_em: 2026-09-09
---

# Histórico — OP-685-op-358-esta-encerrada-e-o-defeito-voltou-por-outra-porta-o-d.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-09 | sistema | RC-T-100-r2 (agente-2) e RC-T-100-r3 (agente-3), ambos criados em 2026-09-09 contra a mesma visita de T-100 em em_revisao | criacao | achado em RC-T-100-r2 (agente-2) e RC-T-100-r3 (agente-3), ambos criados em 2026-09-09 contra a mesma visita de T-100 em em_revisao: OP-358 esta encerrada e o defeito voltou por outra porta: o degrau resultado_entregue->em_revisao nao cria lease de veredito, entao dois criticos foram servidos a MESMA visita de T-100 e escreveram RC-T-100-r2 (agente-2, 09:14:10) e RC-T-100-r3 (agente-3, 09:16:01), 111 s de distancia, ambos severidade maior e ambos aberta, sem que nenhum soubesse do outro | 7865e2e8b4f1 |
| 2 | 2026-09-09 | revisor-critico | RC-T-100-r2, revisao de merito de T-100 por agente-2 em 2026-09-09 | extensao | Preenchimento do corpo exigido pelo ato de criacao. A medicao entrou aqui: instantes do disco (transicao 09:08:18 sem lease_veredito_token, pasta lease/veredito/em_revisao-2026-09-09T12-08-18-708Z criada 09:10, RC-T-100-r2 09:14:10, RC-T-100-r3 09:16:01), as duas ultimas linhas de tentativas.jsonl sem recusa, e a distincao contra OP-358 encerrada, OP-624, OP-625, OP-380 e OP-405 | 2f5bcaaf2f52 |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; recusada pelo planejador: duplicata de OP-624 (lease de veredito comeca um degrau tarde); teste do par assimetrico citado la | 32ee570a9bbf |
