---
id: research.historico.labs-clique-maximo-espacos-contador-aglomerados-escala-2026-12-01
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/contador-aglomerados-escala-2026-12-01.md
criado_em: 2026-12-01
atualizado_em: 2026-12-01
---

# Histórico — contador-aglomerados-escala-2026-12-01.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-01 | arquiteto | ordem do dono em chat, 2026-12-01 | criacao | pedido do Guilherme (teste com mais sementes e grafos maiores): contador por aglomerados em 7 familias x 5 sementes, n ate 2560; 35/35 iguais a listagem com bitsets (n<=320) e a inclusao-exclusao nas nao-arestas (nova, K<=5); custo segue os conexos de H; gerador nao entrega o p nominal em n>=640; de experimentos/contador-aglomerados-escala.js | 7f8ce3861348 |
| 2 | 2026-12-02 | arquiteto | ordem do dono em chat, 2026-12-02 | correcao | pedido do Guilherme (Faca, passo 1): gerador trocado por mulberry32 inteiro porque o congruencial em ponto flutuante perdia bits e dava menos nao-arestas que o p nominal em n>=640; rodada refeita, 35/35 iguais, nao-arestas agora perto do esperado; tabela e leituras com os tempos novos; tambem corrigida a chave do memo de contador-aglomerados.js, que colidia para s>=7 (K<=6 nao afetado, a_k da saida antiga identicos) | 8b05873cdccc |
| 3 | 2026-12-02 | arquiteto | ordem do dono em chat, 2026-12-02 | extensao | pedido do Guilherme (finalize levar a inclusao-exclusao ate K=6): formas 2+4, 3+3 e 2+2+2 acrescentadas, g de conexo por conjuntos independentes (2^s); quatro familias de K=6 (n de 40 a 640); 55/55 grafos iguais; incl-excl 4 a 5 vezes mais lenta que os aglomerados com K=6; a_4 de n=640 no par 2 trocado pelo valor do gerador novo | 7171c62d1506 |
| 4 | 2026-12-03 | arquiteto | ordem do dono em chat, 2026-12-03 | extensao | pedido do Guilherme (Sim, registre): linha de contagem marcada como instrumento (AGENTS.md 2.13), sem tocar o delta da fronteira; OP-1060 registra a falta de fronteira propria e de comparacao com contadores publicados | 0429e541c16c |
