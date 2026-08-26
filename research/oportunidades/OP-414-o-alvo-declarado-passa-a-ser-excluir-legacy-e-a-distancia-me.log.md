---
id: research.historico.oportunidades-op-414-o-alvo-declarado-passa-a-ser-excluir-legacy-e-a-distancia-me
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-414-o-alvo-declarado-passa-a-ser-excluir-legacy-e-a-distancia-me.md
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# Histórico — OP-414-o-alvo-declarado-passa-a-ser-excluir-legacy-e-a-distancia-me.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-25 | sistema | decisao do dono, 2026-08-25: o alvo e excluir legacy/, nao remendar as referencias | criacao | achado em decisao do dono, 2026-08-25: o alvo e excluir legacy/, nao remendar as referencias: o alvo declarado passa a ser EXCLUIR legacy/, e a distancia medida ate poder excluir e 0 de 630 entidades em migrada, 2.777 arquivos nao-.md fora de qualquer inventario, e 19 consumidores vivos alem do server.js que serve o app inteiro de dentro do legado | e26ace757378 |
| 2 | 2026-08-25 | arquiteto | decisao do dono, 2026-08-25 | extensao | o esqueleto nasce vazio e a fila so pode ser triada com o corpo escrito: preenchido com as quatro frentes medidas (630 entidades com zero em migrada e 9 bloqueadas, 2.777 arquivos nao-.md fora do inventario, 7 ferramentas e 10 normas lendo legacy, e o server.js servindo o app de dentro dele), o criterio de morte em duas medicoes e a busca de duplicata | 82ccf8ad2c5a |
| 3 | 2026-08-25 | arquiteto | criterio de morte 1 da propria OP-414, executado em clone descartavel, 2026-08-25 | extensao | o criterio de morte 1 estava escrito como nao medido e a medicao e barata: par de controle num clone local mostrou que sem legacy o preflight FALHA com 700 erros (630 origem legada nao existe mais 70 wikilink nao resolvido, as mesmas duas familias que OP-170 mediu no rename) e o npm test cai de 129 para 102 testes porque tres arquivos de teste moram dentro do legado; com legacy o mesmo clone passa nos dois, entao o criterio nao foi atingido | 8bd145424992 |
| 4 | 2026-08-25 | arquiteto | investigacao do criterio de morte 2 da propria OP-414, 2026-08-25 | extensao | o criterio de morte 2 supunha transferencia de autoridade em bloco e a norma ja proibe: PROTOCOLO-DE-CONVIVENCIA secao 4 fixa a unidade de corte em linhagem fechada e nunca o repositorio inteiro; o levantamento trocou a pergunta por outra que ninguem tinha feito, se a barra de DEC-004 e por entidade ou por linhagem, e mediu que as 630 entidades estao em 14 linhagens homogeneas em fase com 374 validadas concentradas em sete delas; registra tambem que legado_projetado transfere autoridade em quatro ferramentas sem barra escrita em norma nenhuma | 389bea35be3c |
| 5 | 2026-08-25 | arquiteto | criacao da OP-417, 2026-08-25 | extensao | a pergunta 2 para o revisor-integrador ganhou objeto proprio na OP-417 e sem o ponteiro a mesma pergunta seria respondida em dois lugares, com risco de as duas respostas divergirem | c11be8c79587 |
| 6 | 2026-08-25 | arquiteto | leitura em oposicao a pedido do dono, 2026-08-25 | correcao | a secao do criterio de morte 2 afirmava que migracao-entidade e PROTOCOLO-DE-CONVIVENCIA secao 4 se contradizem sobre a unidade da barra, e dai tirava um fator de 42 no custo: e erro de categoria, porque a secao 2 do mesmo protocolo ja fixa a entidade como unidade de autoridade e os sete requisitos da secao 4 sao todos operacionais, sem uma palavra de merito; a unidade de julgamento e a entidade e o lote so vale para o documento, entao a frente 1 custa 374 julgamentos e nao 14 | b924165d626b |
| 7 | 2026-08-25 | arquiteto | liberacao das dependencias de legacy/, 2026-08-25 | correcao | a tabela citava a mensagem de erro com a sintaxe de wikilink literal e o validador parseou a citacao como link de verdade: com legacy ausente isso virava um 71o erro criado pelo proprio texto que descreve os 70 | 34f2f62638bb |
| 8 | 2026-08-25 | arquiteto | execucao da liberacao de dependencias de legacy/, 2026-08-25 | extensao | a frente de liberacao foi executada e mediu o que nenhum documento tinha medido: as 630 origens legadas conferem 630 de 630 por hash, quatro fontes-nucleo existiam so dentro de legacy sem coluna Destino e foram preservadas, 69 dos 70 pinos de evidencia apontavam para uma versao do REGISTRY que so sobrevivia como blob de commit, e a regra de propriedade.js linha 142 exige a origem legada em toda fase, o que significa que carimbar migrada nao liberaria nada | e86595d14ee4 |
| 9 | 2026-08-25 | arquiteto | execucao da liberacao de dependencias de legacy/, 2026-08-25 | correcao | a lista de pendencias tratava os 3 testes e os 13 scripts legado como trabalho de portabilidade: medido que lease-lock.js e ledger-operacional.js existem apenas dentro de legacy, entao codigo e teste saem juntos e o custo e uma edicao de package.json no dia da exclusao, o que reduz a lista real de quatro itens para dois | 6e7248ae92eb |
| 10 | 2026-08-25 | arquiteto | execucao da liberacao de dependencias de legacy/, 2026-08-25 | extensao | a dependencia do server.js estava listada como decisao de produto em aberto: rastreada ate o fim, as tres rotas que leem o legado nao tem nenhum chamador fora do proprio server.js em todo o repositorio, e legacy/index.html e um visualizador autocontido do vault antigo enquanto o app vivo entra por public/index.html, o que reduz a decisao a remover tres rotas e uma constante | 2c2b9a6019fb |
