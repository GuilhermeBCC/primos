---
id: research.historico.labs-clique-maximo-espacos-a1-coloracao-primos-grandes-2026-12-01
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/a1-coloracao-primos-grandes-2026-12-01.md
criado_em: 2026-12-01
atualizado_em: 2026-12-01
---

# Histórico — a1-coloracao-primos-grandes-2026-12-01.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-01 | arquiteto | pedido do Guilherme em chat, 2026-12-01 | criacao | Guilherme pediu para medir A1 (palpite dos primos especiais, na forma por tamanho): uma coloração recebe os primos grandes e a cobertura pequena cobre o resto. Resultado por a1-coloracao-primos-grandes.js: tradução exata em 20/20 e ω da programação dinâmica igual ao Bron-Kerbosch; k_pequeno = 0 nos multipartidos e 3 nos coprimos de 1..60 (abaixo de π(√60) = 4), mas k_pequeno >= n em 6 de 12 aleatórios. | 3f1f673b9faa |
| 2 | 2026-12-01 | arquiteto | pedido do Guilherme em chat, 2026-12-01 | extensao | O script a1-coloracao-primos-grandes.js passou a exportar as funções (module.exports e guarda require.main) para ser reusado por classes-primos-pequenos.js; a saída foi conferida idêntica com cmp. | 3f1f673b9faa |
