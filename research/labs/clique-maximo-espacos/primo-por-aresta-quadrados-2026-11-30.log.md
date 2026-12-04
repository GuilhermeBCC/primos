---
id: research.historico.labs-clique-maximo-espacos-primo-por-aresta-quadrados-2026-11-30
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/primo-por-aresta-quadrados-2026-11-30.md
criado_em: 2026-11-30
atualizado_em: 2026-11-30
---

# Histórico — primo-por-aresta-quadrados-2026-11-30.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-30 | arquiteto | pedido do Guilherme em chat, 2026-11-30 | criacao | pedido do Guilherme em chat: registrar o metodo do K4 com um primo por aresta (texto externo); confere mdc, produto = (30030)^2 = 901800900, remocao do 13 (273 -> 21) e o criterio clique <=> C(k,2) primos ao quadrado (11/11 antes e depois); precedencia interna grafo-por-arestas.js e remocao-ordem entrada 4; saida de experimentos/primo-por-aresta-k4.js | 58b1a57df57c |
| 2 | 2026-12-01 | arquiteto | pedido do Guilherme em chat, 2026-11-30 | extensao | pedido do Guilherme em chat: procurar quadrados perfeitos dentro de grafos aleatorios com um primo por aresta; secao 3: em 36 grafos (n=10,12,14; densidade 0,1-0,9; modelos 1 e 2) os quadrados sao exatamente as unioes de componentes (2^c - 1), a parte livre de quadrado de prod S e o produto do corte, criterio de clique em todos os subconjuntos; leitura: quadrado acha componente, distancia ao quadrado = corte, maximo de quadrados com k fixo = subgrafo mais denso; saida de experimentos/primo-por-aresta-quadrados.js 1 (isqrt corrigida antes da rodada) | 8f1b9dee7f91 |
| 3 | 2026-12-01 | arquiteto | pedido do Guilherme em chat, 2026-12-01 | extensao | pedido do Guilherme em chat (2026-12-01): medir a afirmacao 'a aritmetica dos quadrados reescreve problemas de grafo conhecidos'; secao 4: R1 quadrados = unioes de componentes (BFS), R2 min de primos impares = corte minimo (Stoer-Wagner), R3 max de quadrados por k = subgrafo mais denso (forca bruta bitset), R4 maior k com C(k,2) quadrados = omega (Bron-Kerbosch): 12/12 iguais; tempos de uma rodada, aritmetico 4,2 ms (n=10) a 2344,8 ms (n=16) contra 0,010-2,0 ms no lado grafo; coluna de dificuldade marcada como literatura nao lida; saida de experimentos/reescritas-quadrados.js 1 | a31c7653b310 |
| 4 | 2026-12-01 | arquiteto | pergunta do Guilherme em chat, 2026-12-01 | extensao | pergunta do Guilherme em chat (2026-12-01): relacionar o clique maximo com quadrado perfeito no numero do grafo; secao 5: N_G = (prod p_e)^2 sozinho nao determina omega (P4 e K3+K1 dao 900 com omega 2 e 3); com o dicionario primo->par, divisores quadrados com forma de clique = cliques e maior suporte = omega em 12/12 grafos; busca em 2^m divisores contra 2^n subconjuntos (16777216 contra 512 em n=9 densidade 0,8); saida de experimentos/quadrado-do-grafo.js 1 | f9aa95f70ade |
