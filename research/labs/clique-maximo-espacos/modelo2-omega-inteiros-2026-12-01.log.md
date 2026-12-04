---
id: research.historico.labs-clique-maximo-espacos-modelo2-omega-inteiros-2026-12-01
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/modelo2-omega-inteiros-2026-12-01.md
criado_em: 2026-12-01
atualizado_em: 2026-12-01
---

# Histórico — modelo2-omega-inteiros-2026-12-01.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-01 | arquiteto | pedido do Guilherme em chat, 2026-12-01 | criacao | Guilherme pediu o teste no modelo 2 com os inteiros 1..N da hipótese 6 de equacoes-transpostas (a aritmética só ajuda se os números tiverem relações próprias). Registra ω exato por programação dinâmica com corte em √N contra MCQ, em 5 famílias (modelo2-omega-inteiros.js). Nas famílias naturais o MCQ também é fácil; na adversária pares a programação dinâmica ganha, mas pares é emparelhamento, que é polinomial. | 9be3c2306f89 |
| 2 | 2026-12-01 | arquiteto | pedido do Guilherme em chat, 2026-12-01 | extensao | Guilherme pediu para medir a família com três primos por número. Acrescenta a seção Três primos (triplos e triplos-livre, 8/8) e refuta a hipótese 4: p·q·r ≤ N força o menor primo abaixo de N^(1/3), então ω ≤ π(N^(1/3))+1 e o MCQ resolve com no máximo 33020 nós. Corrige também o controle ⌊k/2⌋ de pares, que não tinha entrado no script, e anota que os tempos variam entre rodadas. | 2fac4dc0f611 |
| 3 | 2026-12-01 | arquiteto | pedido do Guilherme em chat, 2026-12-01 | extensao | Guilherme pediu para medir famílias mistas de pares e triplos. Acrescenta a seção Famílias mistas (mix, mix-meio, mix-grandes; 12/12; modo mistas do script) e responde a hipótese do item 5: a pior mistura custa ao MCQ 1,111 vezes os nós de pares sozinha, e ω vem inteiro dos pares. Registra como hipótese não testada um algoritmo por enumeração da parte com 3 ou mais primos mais emparelhamento. | 11ddfa789556 |
| 4 | 2026-12-01 | arquiteto | conferência própria, 2026-12-01 | correcao | Corrige uma frase da seção Famílias mistas: dizia que ARIT ganha do MCQ em tempo nas 3 famílias a partir de N=3000, mas em mix-meio com N=3000 o MCQ ganhou (18,5 contra 33,9 ms). A conferência contra a saída do modo mistas pegou o erro. | e3c51aef9b08 |
| 5 | 2026-12-01 | arquiteto | pedido do Guilherme em chat, 2026-12-01 | extensao | Liga a hipótese do algoritmo enumeração + emparelhamento ao relatório que a mediu (modelo2-emparelhamento-2026-12-01). | df4d4beff1c1 |
