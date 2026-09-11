---
id: research.historico.revisoes-rc-t-175-r2-a-reentrega-aplica-os-quatro-achados-de-rc-t-175-mas-a-saida
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-175-r2-a-reentrega-aplica-os-quatro-achados-de-rc-t-175-mas-a-saida.md
criado_em: 2026-09-10T18:42:04-03:00
atualizado_em: 2026-09-10T18:42:04-03:00
---

# Histórico — RC-T-175-r2-a-reentrega-aplica-os-quatro-achados-de-rc-t-175-mas-a-saida.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-10T18:42:04-03:00 | revisor-critico | T-175 | criacao | parecer RC-T-175-r2 criado para T-175 por agente-2 | bd16e4d5b99d |
| 2 | 2026-09-10 | revisor-critico | T-175 | extensao | corpo do parecer escrito por agente-2 contra a reentrega do evento 000013: criterio de morte 1-6 e script do executor reconferidos (validar.js PASSOU 5836 docs 21:30:47Z; saida byte-identica); #E(F_p) exato de y^2 = x^3 + 7 nos 664579 primos ate 1e7, conferido contra forca bruta em 3242 primos, com script e saida integrais no corpo; achado 1 maior (a saida nao reproduz a curva: excesso 1.485/0.513, nenhum q ate 199 com 0.2246 e 0.1629, nove celulas nao-nulas diferem e o padrao de zeros bate), achados 2 e 3 menores (zero de k=5 nao-ressonante forcado e nao amostral; os dois pares de K_crit saem da mesma tabela por definicao); OP-720 aberta para T-182 | 56aacf1bed19 |
| 3 | 2026-09-10T21:14:57-03:00 | revisor-critico | T-175 (merito da segunda reentrega, sub-agente-1-al) | extensao | os tres achados cairam no dossie vivo b62b1b4ca1ac (commit a19bb3b0, so a secao Classificacao nesta fase): achado 1 - 'Apoia uma parte' passou a dizer que o apoio e o sinal da assimetria pela conta exata de #E(F_p), nao os valores 1.40/0.60 da saida (curva 1.485/0.513 com 1/(q-1), 1.522/0.529 com 1/q; nenhum q ate 199 com 0.2246/0.1629, os mais proximos 0.2360 em q=7 e 0.1456 em q=5), e o inventario ganhou a inconsistencia da saida com a curva (razoes 0,78 a 1,17); achado 2 - o modelo de Poisson saiu e o zero de k=5 nao-ressonante esta como exato (q nao-ressonante so divide N_p de primo split com q^2, acima de Hasse para k>=4; inertes 3741869 e 7483739 compostos; k=4 da 25); achado 3 - 5/4 ate o primeiro zero e 4/3 com 0,000041 < t <= 0,000147, lidos da tabela da Fase 3. Numeros do dossie conferidos por sub-agente-1-al contra outbox/tabelas/conferir-rc-t-175-r2.txt (a44159c7efd8, reexecutado byte-identico) e contra a saida publicada neste parecer | 01ea0180b268 |
