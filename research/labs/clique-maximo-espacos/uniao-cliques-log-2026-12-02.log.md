---
id: research.historico.labs-clique-maximo-espacos-uniao-cliques-log-2026-12-02
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/uniao-cliques-log-2026-12-02.md
criado_em: 2026-12-02
atualizado_em: 2026-12-02
---

# Histórico — uniao-cliques-log-2026-12-02.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-02 | arquiteto | pedido do Guilherme 2026-12-02: fechar a união de cliques | criacao | União de t cliques de tamanho 4 fechada como Θ(log n): piso max(12, Bollobás(t)) e teto probabilístico s²·ln(C(t,2)s(s−1)); simulação até t=1024 com cobertura completa, tentativas com R=teto que cobrem em todo t, codificação exata em n ≤ 256. Ainda sem revisão adversarial. | 94794fce3918 |
| 2 | 2026-12-02 | arquiteto | revisão adversarial (subagente revisor, 2026-12-02) | correcao | Revisão confirmou piso, teto e tabela (reprodução exata; B(t) e C(26,13) conferidos com BigInt). Corrigido: 'cerca de 200 do sorteio' em t=96 era mal citado (não houve sorteio em t=96; teto provado 175, sorteios vizinhos 181 e 164) e o 97 passa a citar cobertura-melhor; precedência diz que o Θ(log t) é essencialmente conhecido (Gargano–Körner–Vaccaro, de memória) e que o aporte é a tradução para k*; [NÃO LIDO] de Bollobás repetido na Leitura 1; 'expoente grande' explicitado; esboço do bipartido marcado sem prova formal. | 26904f401386 |
| 3 | 2026-12-07 | arquiteto | teto-degeneracao-2026-12-07.md | correcao | Nota: com Alon 1986 Teo 1.1 o termo B(t) vira ⌈log₂ t⌉ − 1 e passa de 12 para t > 8192 (conferido com node -e). | 2bb8f6659e4a |
| 4 | 2026-12-07 | arquiteto | revisão 2 de teto-degeneracao-2026-12-07.md | correcao | Nota ajustada: com o Corolário 1.2 o piso é ⌈log₂ t⌉ e passa de 12 para t > 4096 (conferido com node -e). | ab6bbcca6d16 |
