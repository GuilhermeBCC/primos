---
id: research.historico.labs-clique-maximo-espacos-bipartido-contagem-2026-12-01
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/bipartido-contagem-2026-12-01.md
criado_em: 2026-12-01
atualizado_em: 2026-12-01
---

# Histórico — bipartido-contagem-2026-12-01.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-01 | arquiteto | pedido do Guilherme 2026-12-01: outras colorações descem abaixo de n/2 no bipartido? | criacao | Piso por contagem de bicliques válido para qualquer coloração (k* ≥ (X − n·M)/P, P e M exatos até n=64); exato com coloração livre e com bipartição fixa em n ≤ 24; esboço assintótico k* = (1−o(1))·n/2 em G(n/2,n/2,½). Resposta: em n pequeno a coloração livre ganha 1; assintoticamente, pelo esboço, nada além de o(n). Esboço ainda sem revisão. | e7cdd95d6b06 |
| 2 | 2026-12-02 | arquiteto | revisão adversarial (subagente revisor, 2026-12-02) | correcao | Revisão confirmou tabela, P/M (300 grafos), piso ≤ k* (180), fixa (72) e passos do esboço. Corrigido: 'sim, por 1' restrito a n=16 nas 3 instâncias; n=24 atribuído à cobertura ótima, não a outra coloração; intervalo piso/(n/2) de 0.00 a 0.28; 'fator 2 no expoente' condicionado à proposição; rótulo do esboço; nota de que não busquei o termo n·M na literatura; testes da revisão registrados. | 75747b3ff363 |
