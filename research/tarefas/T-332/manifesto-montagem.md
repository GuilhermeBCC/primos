---
id: montagem:T-332:2363e4da-32e0-44db-b7c5-08bc009564cb
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-12-21
atualizado_em: 2026-12-21
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-332
papel: agente-cientifico
tarefa_sha256: e7d611fed03bd200fe3c2e8cbe964294248bb989d25a57ea7679eed7c7346dad
tarefa_contrato_sha256: eb9d6e1b784cccf2a8c84c0d2f88f68698512fc692ee5f4ba0bdbf9b3f59a221
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-332

## Instrucoes

Proposta pelo executor de clique-maximo-espacos, confirmada por sub-wf1221-14. Motivo declarado: delta alvo secundário da `fronteira.md` §3 (C500.9 ≤ 72), nunca tentado com o método que funcionou em C1000.9. Se morrer por (a), a próxima tarefa troca para C2000.9 ≤ 167 só se houver ganho de escala novo, o que hoje não há, e o lab declara a árvore esgotada em C500.9 com o custo medido; se morrer por (c), o conserto do certificador é anterior a qualquer outra tentativa. Entradas por caminho: `research/labs/clique-maximo-espacos/dados/C500.9.clq`, `experimentos/arvore-c1000.js`, `experimentos/theta-escala.js`, `experimentos/arvore-c1000-conferir.js`, `experimentos/arvore-c1000-reexecutar.js`, `cholesky-ieee-sem-higham-2026-12-07.md`. O que não fazer: não promover nada (isso é do integrador, §2.5), não alterar C-114 nem `arvore-c1000.js`, não repetir as três rotas da tabela §1 de `arvore-c1000-2026-12-03.md` (cadeia, restrição, Burer–Monteiro), não afirmar avanço antes do parecer crítico. CRITERIO DE MORTE: (a) a contagem de nós por tamanho, sem theta, mais o custo medido por nó (`medir`, 5 tamanhos de 100 a 430) projetam mais de 400 horas de relógio em 11 workers para a árvore inteira com alvo 73 (ou seja, ω ≤ 72); ou (b) depois de 72 horas de relógio de rodada com retomada, a árvore não fechou; ou (c) algum nó certificado falha na conferência estrutural ou na reexecução da amostra. Qualquer das três mata a tarefa e registra até onde o teto desceu. O limite de 400 h é do diretor, escolhido por ser cerca de 12 vezes as 33,9 h de C1000.9 e ainda caber antes de 2027-01-31 `[juízo]`. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

ETAPAS (da montagem, derivadas do contrato acima; o contrato nao muda). Tudo sob research/tarefas/T-332/: leia so o bundle (bundle/arquivos/...) e escreva so na outbox. A instancia esta em bundle/arquivos/fontes/fontes-t332/C500.9.clq (verifique o caminho real com ls; sha256 333fd5b5...926cd0, 1075401 B). Os scripts do lab nao rodam no lugar: copie-os para outbox/codigo/ com nomes novos (arvore-c500.js, theta-escala.js copiado sem edicao, tamanhos, conferir, reexecutar) e parametrize n e o arquivo da instancia; theta-escala.js tem o caminho de C1000.9 em modos que nao serao usados e o lerDimacs recebe o caminho. (1) Pre-registre, antes de medir, as constantes que mudam com a instancia: alvo ALVO=73 (a=71 no no de vertice, limiar theta 72), EST, EXTRA e MARGEM de arvore-c1000.js foram ajustados em C1000.9 (EST = 46.736 + 0.07984 m) e nao valem em C500.9: declare como serao reajustados e que o ajuste so decide o que TENTAR, nunca entra em certificado. (2) Gate de calibracao: o script de contagem e a ordem de degenerescencia reproduzem, em C1000.9 (se o executor tiver o arquivo; o bundle nao o traz) ou em C500.9, a contagem por tamanho; sem C1000.9 no bundle, confira a contagem de C500.9 com uma segunda implementacao independente (ordem, N+ por vertice, filhos) e declare que a calibracao contra C1000.9 nao e possivel no bundle. Confira tambem n 500, arestas 112332 e densidade da instancia. (3) Criterio de morte (a): contagem de nos por tamanho sem theta, mais o custo por no medido (modo medir em 5 tamanhos de 100 a 430, um processo, declarando carga da maquina e CPU somada sobre parede, agente-cientifico.md secao 5); projete as horas em 11 workers com a tabela de custo por faixa e declare a incerteza (em C1000.9 a projecao de 13,1 h errou por 2,6x para baixo; use essa razao como faixa, nao como correcao). Se a projecao passar de 400 h, a tarefa morre por (a): entregue a medicao, nao rode a arvore. Se nao passar, rode com retomada e registre a progressao; (b) 72 h de parede da rodada. (4) Se a arvore fechar: conferencia estrutural escrita do zero (sem copiar arvore-c1000-conferir.js) e reexecucao de amostra estratificada com semente declarada antes de abrir o TSV, incluindo os nos de menor folga; criterio (c). (5) Nao promova nada, nao altere C-114 nem os scripts do lab, nao escreva em research/evidencias/ nem em fontes-legadas/. O que a tarefa move: se fechar, o teto de C500.9 desce de 73 para 72 como RESULTADO COMPUTACIONAL R1, em_teste, ate a barra da AGENTS.md 2.5; se morrer, registre ate onde o teto desceu. Todo numero cita o comando que o produziu. Se a verificacao pedir mais de uma sessao, entregue o estado parcial com a retomada documentada (o TSV de nos fica em outbox/tabelas/ so se couber; a regra de nome e outbox/tabelas/*.tsv).

PORTAO DE PRECEDENCIA INTERNO (agente-cientifico.md 0.2, rodado na montagem, 2026-12-21): node research/ferramentas/portao-precedencia.js buscar --termo "C500.9" --termo "omega(C500.9)" --termo "C500.9 ≤ 72" --em research/labs/clique-maximo-espacos/fronteira.md --em research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md --em research/evidencias/brain --controle "C500.9::research/labs/clique-maximo-espacos/fronteira.md"; saida: total_hits 22 (controle reencontrado), todos em fronteira.md e na nota de Krpan-Povh; nenhum em research/evidencias/brain (nao ha claim nem tentativa interna sobre C500.9). Isto e zero hits para estas tres consultas nestas tres raizes, nao ausencia de precedente. Uma varredura com research/tarefas e research/labs inteiros estourou 120 s e foi interrompida por mim, sem resultado. Busca externa antes do experimento: nao feita (sem rede); ver Referencias nao resolvidas.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | bb1c8ad7fd7e8113ca5ac3acd455d5bb1935b18fb97647185274e76574077ea4 | perfil normativo e papel |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | 66683541a59deed31d6fcdc3d16e0d4b0015cae4407db43a88af00a3dcbeb690 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | b74a90fa9f383bc1a723cf47833bc2024f975b5f2d4ed6644b5bfc88991a080a | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 23b7ad9b2f0a51bd2bead13256b98775738a6c041acbd987aae9707f2c285f28 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.decisoes | research/governanca/DECISOES.md | cdc1d3fe9cfbcf87486f53e8ac2c9c2e63f02b3b638b710f22574f9cbadae71b | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 78452f061e20e9311a269c522171e895e4a3d9f448068195c414d4da23f0cbad | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 3c3454204eea58fbac397f2b85fedba8a7a8e22de8b6bd284fdb1ec41159e20a | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | b243fa6f0d53744fd050779adbcc36ae1d2a60a16da6a71c613b42abd820f783 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 40ca4e852113b67a8904db074c6048afd38e0f489e3abf1938c0044015324e50 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | f8707622afcddb60350bd54864d43553bbb6654fc0529e923cbf6f3aa1651a32 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | a372087ec2deca8651aa6640d0850cec6ec89a8c59cf44ac3340ddbb1112df93 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 617579f28c8b440ce14eeebefe7e1882a0248e0872a139814f3dbce96a42b39c | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| DEC-002 | research/migracao/DEC-002-regra-dos-talvez.md | 0c1a11f42a2d058d866b78549d3b5071e748a9cf22994c0bc6b56168d28c8215 | Wikilink normativo de research/governanca/DECISOES.md |  |
| DEC-003 | research/oportunidades/DEC-003-decisao-das-oportunidades-abertas.md | 3fd616682893f955c84b0b77a7a9ff8c9011b00237a74158cbace09c12a53b7a | Wikilink normativo de research/governanca/DECISOES.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.plano-brain.v1 | research/migracao/PLANO-BRAIN.md | 9e35ffd9bd393e698d94207ce1a805fca699ac1020838f9dd6f40bc69f15a620 | Wikilink normativo de research/migracao/DEC-002-regra-dos-talvez.md |  |
| research.labs.clique-maximo-espacos.arvore-c1000-2026-12-03 | research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md | 406245464f941e7d0b7a8fbab586617b9c58b3786d0c3b8b45b3752db19fe2c4 | relatorio da arvore de C1000.9: metodo, custo medido e conferencias (modelo da tarefa) |  |
| research.labs.clique-maximo-espacos.fronteira | research/labs/clique-maximo-espacos/fronteira.md | 89684aaa5cc167689ec2f31c52810d8af3e030f0208acf166ca6a16dd136ff0c | delta alvo secundario C500.9 <= 72 e melhor resultado publicado |  |
| research.labs.clique-maximo-espacos.literatura-krpan-povh-2026-11-24 | research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md | ee8734e0c077225324d48a6b85cadde11ffe22c77fb4901725447db9f2164cbb | nota de leitura de Krpan-Povh (teto 73 em C500.9, tentativa de 72) |  |
| research.labs.clique-maximo-espacos.cholesky-ieee-sem-higham-2026-12-07 | research/labs/clique-maximo-espacos/cholesky-ieee-sem-higham-2026-12-07.md | 83a16fda75196974810a867556b4b9cb120212ed40d39dda50eb3ec84bfd9b3b | prova do certificado de Cholesky (choleskyOk) usada nas conferencias |  |
| research.labs.clique-maximo-espacos.experimentos.theta-escala | research/labs/clique-maximo-espacos/experimentos/theta-escala.js | 44d70087d4dada1c6758dbaa28cdcf26e2399800b14fddba0f3c62625e781cac | theta com Cholesky e operador esparso (copiar para outbox/codigo, nao editar) |  |
| research.labs.clique-maximo-espacos.experimentos.arvore-c1000 | research/labs/clique-maximo-espacos/experimentos/arvore-c1000.js | 2e0af4163593ce26aa098fcf905b9c0a9178c1ccecbcb65fc8d52945d116f61a | arvore primeiro-vertice e modo medir (copiar para variante parametrizada) |  |
| research.labs.clique-maximo-espacos.experimentos.arvore-c1000-conferir | research/labs/clique-maximo-espacos/experimentos/arvore-c1000-conferir.js | cc914b2df483a9c15412bf4aecd4f19a39869a39fd5fc2a86381cbc828b21c00 | conferencia estrutural do lab (modelo; a conferencia de C500.9 e reescrita) |  |
| research.labs.clique-maximo-espacos.experimentos.arvore-c1000-reexecutar | research/labs/clique-maximo-espacos/experimentos/arvore-c1000-reexecutar.js | a0386979c652aff9d0d66e20ef331c5dfbace67b97c9b6f35386247563b66de7 | reexecucao de nos theta (modelo para a variante) |  |
| research.labs.clique-maximo-espacos.experimentos.arvore-c1000-tamanhos | research/labs/clique-maximo-espacos/experimentos/arvore-c1000-tamanhos.js | 8637c7e3adf1f1b01b1cbc6d78683437df2c6e3012875a175712f3e1d829ff32 | contagem de nos por tamanho sem theta (modelo para a variante) |  |
| fonte-externa.fontes-t332-c500-9-clq | fontes/fontes-t332/C500.9.clq | 333fd5b53f980fdf531c653d81fc31315cc8e0161ab6914010e869a561926cd0 | instancia C500.9 (DIMACS, 500 vertices, 112332 arestas), copia verbatim com sidecar |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/labs/clique-maximo-espacos/dados/C500.9.clq | a instancia entra por fontes-t332/C500.9.clq (copia verbatim, mesmo sha256), porque o montador so congela por id arquivo com cabecalho e o teto padrao e 1000000 B; o sidecar da copia esta em fontes/fontes-t332/ |
| research/labs/clique-maximo-espacos/experimentos/arvore-c1000/ (rodada-alvo115.tsv, medir.saida.txt, tamanhos.saida.txt, velocidade.saida.txt, conferir.saida.txt, reexecutar-*.saida.txt, cholesky-ieee-cota.saida.txt) | saidas de C1000.9; nenhuma governa a conta de C500.9. O relatorio arvore-c1000-2026-12-03.md ja traz os numeros de custo de C1000.9 que servem de referencia (33,9 h) |
| research/labs/clique-maximo-espacos/experimentos/cholesky-ieee-cota.js e experimentos/arvore-c1000-velocidade.js | nao necessarios: o criterio (c) usa a reexecucao e a conferencia estrutural, e a prova de choleskyOk entra por cholesky-ieee-sem-higham-2026-12-07.md |
| research/labs/clique-maximo-espacos/ (lab.md, estado-do-lab-*, chute-avaliacao-*, literatura-marino-kirkpatrick-2026-12-21.md e demais notas e experimentos) | nao listados nas entradas da tarefa; Marino-Kirkpatrick trata de cliques achados (lado do chao), nao de teto, e nao muda o delta; leitura da nota: abertura de literatura-marino-kirkpatrick-2026-12-21.md, nao do corpo do artigo |
| research/evidencias/brain/C-114/ (dossie do claim de C1000.9) | a tarefa nao altera nem cita C-114 como premissa; o argumento da arvore esta no relatorio arvore-c1000-2026-12-03.md |
| research/oportunidades/ (OP-1009, OP-1014, OP-1015, OP-1055, OP-1080 e demais listadas pelo despertar como papel_alvo agente-cientifico) | a lista do despertar (12 de 75) e a saida de node research/ferramentas/oportunidades.js listar --papel-alvo agente-cientifico --estado aberta filtrada por C500|T-332|clique|theta (3 linhas: OP-971, OP-972, OP-995) nao tratam de C500.9 nem da arvore primeiro-vertice; sao de outras linhas [leitura de titulos, nao do corpo] |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| busca externa por teto publicado menor que 73 para C500.9 | nao feita na etapa 1 (sem rede); o bundle traz fronteira.md (busca de 2026-12-02 sem teto menor depois de 2026-07-13, [NAO LIDO - so resultados de busca]) e a nota de leitura completa de Krpan-Povh; ausencia de teto publicado menor NAO fica estabelecida, e a tarefa nao afirma originalidade (AGENTS.md 2.12, 2.13) |
