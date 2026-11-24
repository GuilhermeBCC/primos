---
id: research.historico.avaliacoes-pequalnp-lemas-2026-11-23-impacto
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/avaliacoes/pequalnp-lemas-2026-11-23/impacto.md
criado_em: 2026-11-23
atualizado_em: 2026-11-23
---

# Histórico — impacto.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-23 | arquiteto | pedido do Guilherme em chat, 2026-11-23: extrair os lemas checados do pequalnp.com, salvar e checar impacto | criacao | sem nota, o julgamento de quais lemas mexem no projeto ficaria so no chat; a nota separa triagem por palavra de leitura e declara o que nao foi lido | 3c06b9d707b9 |
| 2 | 2026-11-23 | arquiteto | parecer adversarial de subagente (Sonnet), 2026-11-23 | correcao | o revisor mostrou que a triagem jogou os dois lemas centrais em D-nenhuma, que a citacao do lab apontava componentes de G em vez de P12, que L-meta-103 nao trata tempo polinomial e que faltavam ETH em L-meta-054, a recorrencia de ramificacao e variantes das barreiras; achados reconferidos por grep na triagem e no estado do lab | 7dbf8c49b820 |
| 3 | 2026-11-23 | arquiteto | pedido do Guilherme em chat, 2026-11-23: aplicar a OP-989 no claim L1 | correcao | lendo os enunciados, L-meta-478 e so cota de tamanho e L-meta-499 e L-meta-508 tratam de outro grafo; a nota dizia que a parte de tempo polinomial parecia estar neles | 8c446871f0d5 |
| 4 | 2026-11-24 | arquiteto | pedido do Guilherme em chat, 2026-11-24: consertar a triagem | extensao | as contagens da secao 2 vinham da triagem v1; a v2 tirou 82 lemas de D-nenhuma, que foram lidos por titulo e ganharam a secao 3.4 sem impacto novo | 3007da47f14c |
| 5 | 2026-11-24 | arquiteto | parecer adversarial de subagente (Sonnet), 2026-11-24, reconferido pelo arquiteto com conf2.js | correcao | L-lib-093 declara vazios L-lib-035, L-lib-074 e L-lib-075, que a secao 3.2 listava como barreiras checadas | 92eb6f34ace3 |
| 6 | 2026-11-24 | arquiteto | pedido do Guilherme em chat, 2026-11-24: continuar com os itens | extensao | acrescenta a 3.5 com a segunda passada: delta, refutados do programa P=NP, falsos positivos da frente B e leitura por titulo dos 566 D-nenhuma; corrige a secao 4, que dizia que esses nao foram lidos | 89c962c1f26e |
| 7 | 2026-11-24 | arquiteto | parecer do subagente revisor (sonnet), 2026-11-24, sobre a segunda passada | correcao | L-pcx-007 nao enuncia NP=coNP e sai como base do L4 (entram L-lib-043/L-pcx-010); 'todos' vira 'quase todos' com excecoes; L-alg-003 marcado pelo site, nao derrubado; cinco refutados ligados a tau vistos por titulo; paragrafo de profundidade e titulo atualizados para a segunda passada | bff7e812c620 |
| 8 | 2026-11-24 | arquiteto | pedido do Guilherme em chat, 2026-11-24: procurar se alguem ja tentou igual ao lab de clique | extensao | acrescenta 3.6: busca das ideias do lab no site inteiro (3930 lemas) da zero para clique, complemento e treewidth; programa P=NP do site so vai por SAT; e explica L-alg-004 pelo L-alg-005 | 7a43af06d816 |
| 9 | 2026-11-24 | arquiteto | parecer do subagente revisor (sonnet), 2026-11-24, sobre a 3.6 | correcao | acrescenta a linha de alfa (L-meta-731) que faltava na tabela e nomeia o vizinho mais perto, cobertura de vertices como medida de dificuldade, com a busca do revisor sobre o Lean | ac78598421cb |
