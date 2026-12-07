---
id: research.historico.labs-clique-maximo-espacos-teto-degeneracao-2026-12-07
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/teto-degeneracao-2026-12-07.md
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# Histórico — teto-degeneracao-2026-12-07.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-07 | arquiteto | pedido do Guilherme 2026-12-07: atacar o teto do esparso | criacao | Teto k* ≤ ⌊e²(d+1)² ln X⌋ + 1 por degeneração d (sorteio na ordem de degeneração), e lema de primeiro momento: G(n,c/n) tem d ≤ 2t − 1. Com o piso por arestas isoladas (Bollobás), o esparso fecha como Θ(log n). Medido por experimentos/teto-degeneracao.js. Precedência: Alon 1986 (grau máximo) via citação; versão por degeneração não achada em busca curta. Ainda sem revisão. | b8b3b76b7490 |
| 2 | 2026-12-07 | arquiteto | revisão adversarial 1 (subagente revisor crítico, 2026-12-07): núcleo sobreviveu; gerador com período 10466 | correcao | Gerador trocado por mulberry32 e tabelas refeitas com sementes 1, 2, 3; faixas corrigidas (Δ/d 4 a 16, sorteios/ln n 67,8 a 102,0); degeneração 'suficiente, não necessária' (multipartido); marcadores de Alon e Ning corrigidos; planar provado por 3n − 6; Leitura do ciclo com Ning. Alon 1986 lido no texto completo (PDF como imagem): piso passa a vir do Teorema 1.1, sem Bollobás. OP-1063 registrada para o gerador. | aebb39b1980c |
| 3 | 2026-12-07 | arquiteto | revisão adversarial 2 (mesmo revisor, só o novo): redução e Teorema 1.1 sobreviveram | correcao | Piso sobe para ⌈log₂ m⌉ pelo Corolário 1.2 com monotonia em induzido; O(1) vira O_c(1); 'sorteios passam de n até 500' corrigido (semente 3 deu 492); 'artefatos do ciclo' vira 'não reprodutíveis com outro gerador'; ciclo ganha ⌈log₂⌊n/3⌋⌉. | aebb39b1980c |
