---
id: research.historico.labs-clique-maximo-espacos-modelo2-emparelhamento-2026-12-01
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/modelo2-emparelhamento-2026-12-01.md
criado_em: 2026-12-01
atualizado_em: 2026-12-01
---

# Histórico — modelo2-emparelhamento-2026-12-01.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-01 | arquiteto | pedido do Guilherme em chat, 2026-12-01 | criacao | Guilherme pediu para implementar e medir o algoritmo enumeração + emparelhamento (hipótese do item 5 de modelo2-omega-inteiros). Registra EMP (Edmonds com relaxamento em estrela, ramificação sobre os pesados): exato onde terminou (19/19, 150/150), 1 nó nas famílias dominadas por leves até N=30000, fraco nas dominadas por pesados. A versão 2, com cota menor primo e piso só leves, não mudou nenhuma contagem de nós. | 093e6ada617c |
| 2 | 2026-12-01 | arquiteto | conferência própria, 2026-12-01 | correcao | Deixa explícito que a ausência de Edmonds no lab vale só para os arquivos rastreados pelo git, e cita o controle positivo (emparelhamento). | 209b7fea3e4c |
| 3 | 2026-12-01 | arquiteto | pedido do Guilherme em chat, 2026-12-01 | extensao | O script modelo2-emparelhamento.js passou a exportar emparelhamento (guarda require.main) para cobertura-melhor.js; saída do modo pequeno idêntica conferida com cmp. | 209b7fea3e4c |
