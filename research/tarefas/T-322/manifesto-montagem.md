---
id: montagem:T-322:93b79c85-f8b9-4981-9665-ff0c38260ec2
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-12-07
atualizado_em: 2026-12-07
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-322
papel: agente-cientifico
tarefa_sha256: 2376e4b3746b5066ed641f2df92bdc0fca637894e0c480a3a599076b344156bb
tarefa_contrato_sha256: a9dd7e819055521915b87b6abbdf01c57e4eb93e5207e4ccf19dff46cef011ef
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-322

## Instrucoes

ENTRADAS (referencie no bundle): research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md (§2 a §5); research/labs/clique-maximo-espacos/fronteira.md; research/tarefas/T-320/outbox/resultado.md (§4 e a marca NAO LIDO); research/tarefas/T-320/outbox/codigo/ (cota-apriori-todos.js, reexecutar-cota.js, resumir-cota.js, conferencia-propria.js); research/tarefas/T-321/outbox/resultado.md; research/revisoes/RC-T-320-t-320-verificacao-independente-de-omega-c1000-9-114-sustenta.md; research/revisoes/RC-T-321-t-321-zero-de-busca-sustentado-so-como-zero-de-lista-control.md; research/evidencias/brain/C-113/evidencia.md; research/schemas/evidencia.schema.md; research/governanca/FLUXO.md §12; experimentos/theta-escala.js (choleskyOk). PASSOS: (1) tentar ler a fonte do teorema com marcador de leitura (AGENTS.md §2.11): Higham, Accuracy and Stability of Numerical Algorithms, Teorema 10.3 (e a nota de Cholesky), Demmel LAPACK Working Note 14 (1989), Higham 1990 (semi-definida); registre o que foi lido (abstract, secao, teorema) por afirmacao. Fonte paga ou nao extraivel e vao de literatura: registre por npm run research:oportunidade, adote a forma condicional e nao conclua alem disso. (2) Se lida, conferir que as hipoteses cobrem o caso (matriz simetrica, IEEE double com arredondamento ao mais proximo, a ordem de laco do choleskyOk) e refazer a cota da T-320 com o que a fonte prova, citando comando e saida. (3) Escrever outbox/evidencia.md com <N>, bloco de afirmacao, proveniencia, rigor R3 e modo_sustentacao justificados, e a ressalva da ausencia de precedente limitada ao zero de lista da T-321 (nao afirmar ausencia alem disso). Todo numero cita o comando que o produziu (AGENTS.md §2.4). NAO FACA: nao criar C-NNN nem pasta em research/evidencias/brain/ (so o integrador cria, apos conformidade); nao promover; nao rodar a arvore de novo nem alterar numero, escopo ou o enunciado 114 de T-320; nao afirmar originalidade; nao escrever em fontes-legadas/ nem em legacy/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | bb1c8ad7fd7e8113ca5ac3acd455d5bb1935b18fb97647185274e76574077ea4 | perfil normativo e papel |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | b5e6f051f51aa35439dee32ddb29d3fd6cd14098077ca80f2befc0f8e9321bd6 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | be4d79e2bec5b386b87d75c206fc728d45d93d673f120df13755ef63da0529e3 | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1da2ab0ffdea2b869f79c6713cccb603daba688606bd0e7149047d645bdd0d19 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.decisoes | research/governanca/DECISOES.md | b1714fc58f5ffed94b143d5bee383b65b755bc6204b9cf28f1a7441c1403bd9c | Wikilink normativo de research/governanca/FLUXO.md |  |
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
| research.labs.clique-maximo-espacos.arvore-c1000-2026-12-03 | research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md | 9e40a2f3b2f9537df8a92a3b5fde1d00bf9b678c6db576db8007c8f29859666c | relatorio da arvore, par. 2 a 5: argumento, resultado e o criterio de certificacao por Cholesky |  |
| research.labs.clique-maximo-espacos.fronteira | research/labs/clique-maximo-espacos/fronteira.md | 400e17dccd085fd70fb24e7000f28b8a5ea331111b28bfdd850e00e95b7d6000 | delta alvo e melhor resultado publicado |  |
| research.labs.clique-maximo-espacos.experimentos.theta-escala | research/labs/clique-maximo-espacos/experimentos/theta-escala.js | 44d70087d4dada1c6758dbaa28cdcf26e2399800b14fddba0f3c62625e781cac | choleskyOk: ordem de laco e criterio de aceite |  |
| RES-T-320 | research/tarefas/T-320/outbox/resultado.md | a91395530fa0356ba256012397dbdc428220b45b7700f0b4dcf45c846932e8d9 | resultado T-320, par. 4 e a marca NAO LIDO do teorema de Higham/Demmel |  |
| research.tarefas.T-320.outbox.codigo.cota-apriori-todos | research/tarefas/T-320/outbox/codigo/cota-apriori-todos.js | 409216009aa82e140c494e33da42d889a8ecfca9f983edcff5ae827d149e20f7 | cota a priori nos 48438 nos theta |  |
| research.tarefas.T-320.outbox.codigo.reexecutar-cota | research/tarefas/T-320/outbox/codigo/reexecutar-cota.js | 20f34b47e872940311dafb01656c3f14edeb63c9e7079b9e095e9b83e3ef8ff3 | reexecucao com cota |  |
| research.tarefas.T-320.outbox.codigo.resumir-cota | research/tarefas/T-320/outbox/codigo/resumir-cota.js | 6e85b5bd4d92d16149c65e67d007392d6a967005a9319e87f965cd571e908e11 | resumo da cota |  |
| research.tarefas.T-320.outbox.codigo.conferencia-propria | research/tarefas/T-320/outbox/codigo/conferencia-propria.js | e2ee8ae06e5584fb98361b3d2c5985ea17bd1ba441e0b6d332499996259746a0 | conferencia estrutural propria da T-320 |  |
| research-tarefas-T-320-outbox-tabelas-cota-apriori-todos-saida-txt | research/tarefas/T-320/outbox/tabelas/cota-apriori-todos.saida.txt | f4b16729187cd2a4e8fcf7bbbae9b8df9ea75318bf5736e6beeef90df9c72e97 | saida da cota a priori sobre todos os nos |  |
| research-tarefas-T-320-outbox-tabelas-cota-amostra-resumo-txt | research/tarefas/T-320/outbox/tabelas/cota-amostra.resumo.txt | fc04d55b50a0e4bac1311ae0f9cb871e0de3ea5be9419eb078ad793ee6b51f19 | resumo da cota na amostra |  |
| research-tarefas-T-320-outbox-tabelas-cota-denso-resumo-txt | research/tarefas/T-320/outbox/tabelas/cota-denso.resumo.txt | 7bb98ff91a62daae896eee05bfe2f5a9650c8528c63595bce1824af7f7799a8d | resumo da cota nos nos densos |  |
| research-tarefas-T-320-outbox-tabelas-controles-cota-saida-txt | research/tarefas/T-320/outbox/tabelas/controles-cota.saida.txt | d5029c08901ea44f8c4699b5675a5fc63f238ea8c8c5546145c57c1f9d6e190f | controles da cota |  |
| RES-T-321 | research/tarefas/T-321/outbox/resultado.md | 47d36f6fd8cdee384a694548fb460c53ffe42b6a0d305d732da0b9e436ac2477 | resultado T-321: zero de lista de precedente |  |
| RC-T-320 | research/revisoes/RC-T-320-t-320-verificacao-independente-de-omega-c1000-9-114-sustenta.md | ded6c83c5adbd84f46fe06e3569af2af68e8f51fde92021ee45584d158a49361 | parecer critico de T-320 |  |
| RC-T-321 | research/revisoes/RC-T-321-t-321-zero-de-busca-sustentado-so-como-zero-de-lista-control.md | 7a9a323356711532db43e5bca9a6b0c5a464e50bf60942517161b2d2695492fa | parecer critico de T-321 |  |
| EVD-A-BRAIN-C-113 | research/evidencias/brain/C-113/evidencia.md | 9a780aaf58b33595bfd918e2639da0e395b887cc043b8aa65f975530a29482bd | molde do dossie de claim nativo (FLUXO par. 12) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-320/outbox/propostas.md | propostas de T-320 ja confirmadas e fora do escopo desta entrega |
| research/tarefas/T-320/outbox/tabelas/ (amostra.*, cota-amostra.tsv, cota-denso.tsv, declaracao-amostra.txt, reexecutar-original.saida.txt, conferencia-propria.*, comparacao-com-conferir.*, *.stderr.txt, *.tempo.txt) | detalhe por no; os resumos e o resultado.md bastam para refazer a cota agregada; o rascunho cita o resultado.md |
| research/tarefas/T-320/outbox/codigo/amostrar.js, comparar-com-conferir.js | nao entram na cota; o amostrador e a comparacao nao sao insumo do enunciado |
| research/labs/clique-maximo-espacos/dados/ e rodada-alvo115.tsv | T-322 nao reexecuta a arvore nem os nos (NAO FACA da tarefa); teto de bytes |
| research/labs/clique-maximo-espacos/ demais arquivos | nao listados em ENTRADAS |
| fontes externas (Higham, Demmel, Higham 1990) | nao congeladas: a leitura e o objeto da tarefa e usa WebSearch/WebFetch, fato do ambiente |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| acesso a rede na etapa 1 | a tarefa exige ler a fonte externa do teorema (WebSearch/WebFetch, fato do ambiente declarado pelo orquestrador); o bundle nao a congela; cada afirmacao declara a profundidade de leitura (AGENTS.md par. 2.11) |
