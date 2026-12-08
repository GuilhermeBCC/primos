---
id: research.historico.labs-clique-maximo-espacos-regras-de-exclusao
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/regras-de-exclusao.md
criado_em: 2026-11-01
atualizado_em: 2026-11-01
---

# Histórico — regras-de-exclusao.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-01 | arquiteto | ordem do dono em chat, 2026-11-01 | criacao | Guilherme pediu um documento vivo com as regras de exclusao (o que nao fazer) para uma abordagem nova de clique maximo, a ser atualizado a medida que a pesquisa avanca; primeira versao copiada da §20 do relatorio-2026-10-29 | b0e6999c947f |
| 2 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | marca a direcao 1 (mecanismo para o OU) como explorada em 2026-11-02 com o resultado da §23; continua aberta, nenhuma regra mudou | fb4797e241d3 |
| 3 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta X17: nao parar a busca com limite que nunca fica abaixo do recorde (vizinhos comuns acima de omega em todas as arestas medidas, relatorio §24) | 5c4a7e85ea23 |
| 4 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta X17 (ramificar no vertice, nao na aresta), evidencia da §24: media de nos 2425.0 para 22.1 | 55297ccf888d |
| 5 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | correcao | renumera para X18 a regra ramificar no vertice: outra sessao gravou antes a X17 (limite que nunca fica abaixo do recorde, entrada 3); a entrada 4 fala da regra que agora e X18, e a evidencia dela aponta para a §25 do relatorio | d37f70a3431d |
| 6 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta X19 (o dificil e omega+1, nao o centro de Pascal) e X20 (nao dividir so pela paridade), evidencia da §27 | 921542c89542 |
| 7 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta X21 (nucleo por grau quase nao corta em grafo aleatorio), evidencia da §29 | 2a73e862033b |
| 8 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | registra o criterio de sucesso dado pelo Guilherme (elegante, geral, menos passos no pior caso; relogio so pista) e a regra X22 que dele decorre (nao escolher metodo por familia ou densidade) | c8f6bc348799 |
| 9 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta X23 (nao comparar metodos pelo numero de nos), evidencia da §31: DSATUR ganhava por nos e perde por passos | 860a4e325c0a |
| 10 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta X24 (nao herdar as cores do pai para sempre), evidencia das §32 e §33 | f1ee249f98dd |
| 11 | 2026-11-02 | arquiteto | ordem do dono em chat, 2026-11-02 | extensao | acrescenta X25 (nao montar matriz de todas as cliques pequenas para achar a maxima), evidencia da §35 | abc797906f6d |
| 12 | 2026-11-04 | arquiteto | ordem do dono em chat, 2026-11-04 | extensao | Guilherme acrescenta ao criterio de sucesso, no mesmo nivel do pior caso: o algoritmo passa por todos os pares de vertices e usa a presenca e a ausencia de cada aresta; nao olhar so as presentes nem so as ausentes | 8fa9c26b5691 |
| 13 | 2026-12-08 | arquiteto | triagem-op1063-2026-12-07 | extensao | OP-1063: nota no X24; com mulberry32 em 3 sementes o adversarial de n=40 se inverte em 2 de 3; X6, X10, X11, X17, X21 se mantêm | dcec0490f2e1 |
