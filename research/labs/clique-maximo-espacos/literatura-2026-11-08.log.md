---
id: research.historico.labs-clique-maximo-espacos-literatura-2026-11-08
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/literatura-2026-11-08.md
criado_em: 2026-11-08
atualizado_em: 2026-11-08
---

# Histórico — literatura-2026-11-08.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-08 | arquiteto | ordem do dono em chat, 2026-11-08 | criacao | pedido do Guilherme: buscar e testar tecnicas da literatura; le San Segundo et al. 2016 (pp. 463-478), reimplementa Alg. 1-8 em bits; 270/270 contra forca bruta; em n<=64 nenhuma variante ganha do nosso BBMC (G(64,0.9): STD 1.82x, SEL+XR 4.72x); limiar k_min com +1 documentado; saida de experimentos/literatura-bbmc-variantes.js | 6ef2e0a46823 |
| 2 | 2026-11-08 | arquiteto | gancho numeros-sem-fonte, 2026-11-08 | correcao | marca volume, paginas e DOI como relato do cabecalho do PDF (lido como imagem, sem saida de texto) | 4c23c520579b |
| 3 | 2026-11-08 | arquiteto | ordem do dono em chat, 2026-11-08 | extensao | pedido do Guilherme: grafos grandes; conjuntos de varias palavras; 180/180 + 10/10; em n=100..300 SEL+X ganha nas 7 linhas (1.03x a 2.30x sobre o nosso BBMC); SEL+XR fica atras da SEL+X; saida de experimentos/literatura-bbmc-grande.js | 843cb4e0f782 |
| 4 | 2026-11-08 | arquiteto | conferencia propria, 2026-11-08 | correcao | corrige contagem do relogio: SEL+X mais rapido em 4 de 7 linhas, nao 5 (conferido contra a saida em ms) | f1d6a315a2a9 |
| 5 | 2026-11-08 | arquiteto | pedido do Guilherme em chat: Sim, baixa | extensao | §7: mede os 6 métodos em 10 instâncias DIMACS (brock, san, p_hat), para ver se o resultado do §6 (SEL+X ganha em grafo grande) vale fora de G(n,p); SEL+X ganha 8 de 10, recoloração ganha nos 2 san | d4dc6b93b820 |
