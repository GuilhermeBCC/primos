---
id: montagem:T-155:acd164b7-514c-4824-99a9-eeac6532969d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-15
atualizado_em: 2026-10-06
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-155
papel: agente-cientifico
tarefa_sha256: f3130d78f2deee919bd2579cf5cd332359fa6f965c1c52593b5c8832af43a217
tarefa_contrato_sha256: fb8792a08b8b61d4de8fc04243e7d8960d7d104ff615643d2176f003b1a84a3d
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-155

## Instrucoes

Proposta pelo executor de T-151, confirmada por agente-2. Motivo declarado: e a divida que T-151 declarou em vez de esconder. Sem ela, quem usar a busca precisa resolver propriedade a mao antes de citar, e a §0.1 do papel diz que incluir a mesma entidade pelos dois lados e dual-write. CRITERIO DE MORTE: falha se, depois da deduplicacao, o numero de chunks nao cair pelo menos 30% ao reincluir `research/linhagens`, ou se alguma entidade em fase `migrada` continuar apontando para `fontes-legadas`. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

REMONTAGEM (2026-10-06, agente-4), pelo reescopo do diretor no evento 000010 (copiado em arquivos/): a entrega de 2026-09-15 foi bloqueada pelo parecer RC-T-155 (bloqueante, aberto) e a correcao e esta reentrega, conforme OP-738 (aceita). O bundle agora inclui RC-T-155, OP-738, OP-736, OP-737, o evento 000010 e a outbox anterior de T-155 congelada em origem_estado=montando_contexto (indexar-corpus.js, medir-dedup-t155.js, resultado.md, propostas.md, medir-dedup-t155.json). A outbox viva sera sobrescrita pela reentrega; a copia congelada em arquivos/ e o 'antes'.

REMONTAGEM 2 (2026-12-20, sub-wf1210-18), pelo reescopo do diretor nos eventos 000018 e 000019 (sub-wf1210-17), conforme RC-T-155-r2 (bloqueante, aberta) e OP-845. A entrega de 2026-10-06 resolveu RC-T-155 (sobrevivente alheio 17 -> 0), mas indicesPropriedade guarda um registro por origem_legada e 89 entidades dividem fontes-legadas/brain/REGISTRY.md; no contrafactual tudo-migrado 32 digests de SRC-BRAIN-REGISTRY sobrevivem em fontes-legadas e o instrumento da entrega nao os ve. O bundle agora inclui RC-T-155-r2, OP-845, os eventos 000015, 000017, 000018 e 000019, e a outbox anterior inteira congelada em origem_estado=montando_contexto (os dois indexar/medir, o instrumentador, a variante B, resultado.md, propostas.md e as quatro tabelas). A outbox viva sera sobrescrita pela reentrega; a copia congelada em arquivos/ e o 'antes'. Os arquivos de governanca antigos que a montagem anterior listava (PAPEIS.md, PROTOCOLO-DE-CONVIVENCIA.md, protocolos/*, montador-contexto.md) nao existem mais no disco (consolidados em FLUXO.md por DEC-013) e saem do bundle; as raizes fontes-legadas/... hoje moram em fontes/fontes-legadas/ e resolvem por lib/legado.js.

O QUE A REENTREGA 2 PRECISA (dos eventos 000018 e 000019 e de RC-T-155-r2/OP-845, nao de conclusao desta montagem): (a) indicesPropriedade passa a guardar LISTA de registros por origem_legada, e deduplicarChunks percorre a lista, nas DUAS copias (outbox/codigo/indexar-corpus.js e outbox/codigo/medir-dedup-t155.js), preservando a declaracao byte-identica entre as duas conferida por research/ferramentas/extrair-declaracao-js.js; (b) o criterio de morte 2 e medido POR DIGEST sobre todas as entidades com par no contrafactual tudo-migrado (nao so as que viraram decisao de fase): o script transcrito em RC-T-155-r2 devolve 32 hoje e deve devolver 0 depois; publicar o instrumento na outbox, antes e depois; (c) remedir o criterio 1 (30%) e o criterio literal de OP-738, preservando o denominador e declarando a leitura bruta x atribuivel a linhagens (RC-T-155-r2 achado 2: 30,5 x 28,7); (d) errata datada em resultado.md de R.3 item 1 e R.5 sem reescrever o registro anterior; (e) tentar refutar o zero fora do instrumento; (f) declarar o estado de execucao e a divergencia com OP-738 se persistir.

O QUE A REENTREGA PRECISA (do evento 000010 e de OP-738, nao de conclusao desta montagem): (a) em deduplicarChunks, nas DUAS copias (outbox/codigo/indexar-corpus.js e outbox/codigo/medir-dedup-t155.js), quando o grupo tiver decisao de fase o sobrevivente deve ser um dos ladoAutoritativo decididos, de modo deterministico; cair em restantes[0] so quando o grupo nao teve decisao de fase; (b) reexecutar a instrumentacao descrita em RC-T-155 (comparar o mantido declarado de cada decisao de fase contra o sobrevivente real em mantidos) ANTES e DEPOIS do conserto, publicando o script na outbox, e reportar a contagem medida de grupos e decisoes divergentes depois do conserto (criterio de morte de OP-738: falha se restar qualquer grupo com decisao de fase cujo mantido declarado nao seja o sobrevivente real); (c) reportar de novo os dois criterios de morte originais da tarefa, medidos, preservando o denominador; (d) corrigir a secao 4 de resultado.md que afirmava a cobertura dos dois ramos, como errata datada, sem reescrever o registro anterior; (e) tentar refutar o zero que sair do instrumento: por exemplo, grupo com decisoes de fase de entidades distintas que escolham ladoAutoritativo diferentes (conflito entre decisoes no mesmo grupo) — medir quantos existem e declarar o que o codigo faz com eles. Comparacao de copia verbatim entre as duas funcoes usa research/ferramentas/extrair-declaracao-js.js (congelado em arquivos/). Script de outbox com module.exports e bloco require.main. RC-T-155 continua aberta: fecha-la e ato de revisor-critico distinto do executor.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | bb1c8ad7fd7e8113ca5ac3acd455d5bb1935b18fb97647185274e76574077ea4 | perfil normativo e papel |  |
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
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | a372087ec2deca8651aa6640d0850cec6ec89a8c59cf44ac3340ddbb1112df93 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 617579f28c8b440ce14eeebefe7e1882a0248e0872a139814f3dbce96a42b39c | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 78452f061e20e9311a269c522171e895e4a3d9f448068195c414d4da23f0cbad | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 3c3454204eea58fbac397f2b85fedba8a7a8e22de8b6bd284fdb1ec41159e20a | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | b243fa6f0d53744fd050779adbcc36ae1d2a60a16da6a71c613b42abd820f783 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 40ca4e852113b67a8904db074c6048afd38e0f489e3abf1938c0044015324e50 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | f8707622afcddb60350bd54864d43553bbb6654fc0529e923cbf6f3aa1651a32 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 0faad954ba84de269e9e68cb8d06094f51c44b8edd47492e87b4c3eb7b3578fa | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| research.ferramentas.indexar-corpus | research/ferramentas/indexar-corpus.js | 7dd76ad630b09ea64a6ea6fe12df8b289cd375bef1fdcee4eff0836e700f7560 | ferramenta a consertar (dedup por digest + resolucao de ponteiro por fase) |  |
| research.ferramenta.rag-piloto.v1 | research/ferramentas/rag-piloto.js | 241d4b1ebe70c8b337801bc41a0dd0b3d0964066a1839a75ad51cebdcf30ebaa | dependencia de indexar-corpus.js (criarChunks, sha256, tokens) |  |
| research.ferramentas.propriedade | research/ferramentas/propriedade.js | f5555db5ea6f99168e05b7d978415fc33f40726a223aba3be999a47ee5235773 | API para ler fase/destino/origem_legada por entidade de propriedade.md |  |
| artefato:lib/legado.js | lib/legado.js | e8c1831b9f5a33f26f738c4cf6aa5f73dd09bea862a3515cb976c12881ac7818 | dependencia estatica de propriedade.js (resolve a raiz legada fontes/fontes-legadas) | |
| artefato:research/tarefas/T-151/outbox/codigo/censo-de-duplicacao.js | research/tarefas/T-151/outbox/codigo/censo-de-duplicacao.js | 252d324e48838762baf20ea85f32fbcab5d2adef692545d05f85a79e188a6233 | gerador do censo de duplicacao (T-151, concluida); mede reducao de chunks sem gastar Ollama, e e o instrumento indicado para o criterio de morte |  |
| artefato:research/tarefas/T-151/outbox/resultado.md | research/tarefas/T-151/outbox/resultado.md | 1aa2c3254c81966e9dd61035cd566999e634c930772201d9015475622a6aa6de | entrega concluida que mediu os 92,8% de duplicacao entre research/linhagens e fontes-legadas e propos esta divida (secao 4.3) |  |
| artefato:research/tarefas/T-151/outbox/propostas.md | research/tarefas/T-151/outbox/propostas.md | 202f052907000dbc9f28119e6024e59672bd5701e79dc9313f0e16fb997d2d3b | proposta original que originou T-155, confirmada por agente-2 |  |
| T-151 | research/tarefas/T-151/tarefa.md | a9db583241a7bb3852b1bcf6fb3cab8c3be5b0e1dcdbcf454ebf49bb7c45575f | tarefa produtora do achado, para conferir escopo e criterio de morte originais |  |
| RC-T-155 | research/revisoes/RC-T-155-deduplicarchunks-descarta-o-sobrevivente-escolhido-por-fase-.md | 6372d124dcf7ceb75a4b7f7f57efb45ab9e51ca4121ea3f108d3c6394776e5f6 | parecer bloqueante aberto que motiva a reentrega; descreve a instrumentacao (279 grupos/583 decisoes) a reexecutar |  |
| OP-738 | research/oportunidades/OP-738-deduplicarchunks-t-155-descarta-o-sobrevivente-escolhido-por.md | dcf72c068a144e62f0f0beb50bc55936f0daae06a44a2f52d11bf511d0cb95eb | oportunidade aceita que nomeia o conserto e o criterio de morte do conserto |  |
| OP-736 | research/oportunidades/OP-736-criterio-de-morte-2-de-t-155-nenhuma-entidade-migrada-aponta.md | ffab43801c8e42edf05aea737676f8f063648af9ddd8f372261516933417e50c | oportunidade vizinha (vacuidade do criterio 2), para nao duplicar nem contradizer |  |
| OP-737 | research/oportunidades/OP-737-622-chunks-do-corpus-indexado-hoje-sao-duplicata-pre-existen.md | 9186890d32da7263f12a85a400d377623bd8fb2820466a8f0360759d84d937bd | oportunidade vizinha (622 chunks de duplicata pre-existente), para nao duplicar nem contradizer |  |
| 772f0776-fb01-4054-ba0b-2f1f3f16b082 | research/tarefas/T-155/eventos/000010-tarefa-transicao.md | e65e8d3e8bdda9122a172115b8f209fa50550c56c874fecfdc71152eb6e8764c | reescopo do diretor (agente-1): o que a remontagem e a reentrega precisam |  |
| artefato:T-155/outbox/resultado.md | research/tarefas/T-155/outbox/resultado.md | ec1a0f6da93470bc472e4cf438b860fb6d589ffefbbed68f1f6d947d4e69012d | entrega anterior (2026-09-15) cuja secao 4 recebe errata | montando_contexto |
| artefato:T-155/outbox/propostas.md | research/tarefas/T-155/outbox/propostas.md | ae92fa8ed4bd7e3a8150d084369bf6761bf0671963216dde97957a8d588dc7d7 | propostas da entrega anterior (ja confirmadas como OP-736/OP-737) | montando_contexto |
| artefato:T-155/outbox/codigo/indexar-corpus.js | research/tarefas/T-155/outbox/codigo/indexar-corpus.js | 1c8f7500812ac2d3e2acb81086891f9ce91ce6afc04a33dc1e5a9fc9728b407b | copia 1 de deduplicarChunks com o defeito (o 'antes') | montando_contexto |
| artefato:T-155/outbox/codigo/medir-dedup-t155.js | research/tarefas/T-155/outbox/codigo/medir-dedup-t155.js | 890f1ffaefd0342fb90e4b112182c0c91fceb1ee6a8abfe7d9ee3e519ee17bb4 | copia 2 de deduplicarChunks e medidor dos criterios de morte (o 'antes') | montando_contexto |
| artefato:T-155/outbox/tabelas/medir-dedup-t155.json | research/tarefas/T-155/outbox/tabelas/medir-dedup-t155.json | af2d4badf62435d6ab88ee843755472d523d3ed2f8cc1e36781f8cd9646b0bdd | medicao publicada da entrega anterior, para comparar com a reentrega | montando_contexto |
| RC-T-155-r2 | research/revisoes/RC-T-155-r2-indicespropriedade-guarda-um-registro-por-origem-legada-e-89.md | 3adfb8fc322faac55d4442902f26a3b9a159e3d06122355a0e12750eb476cf10 | parecer bloqueante aberto que motiva esta segunda reentrega; traz o script que imprime 32 e deve imprimir 0 |  |
| OP-845 | research/oportunidades/OP-845-indicespropriedade-de-t-155-outbox-indexar-corpus-js-e-medir.md | 6c65e3073c62e4b49d547137f1a9ab18537955a0fa7a03cf3109c8ab1b3dd6b3 | oportunidade aceita que nomeia o conserto (lista de registros por origem_legada) e a medicao por digest |  |
| 9b544b4a-ae17-479e-b304-d3c01643741c | research/tarefas/T-155/eventos/000017-tarefa-transicao.md | dede5040a62688b2b6b699059b7bb71d708ebfd56454859b162a6f90acdbe026 | bloqueio de merito da entrega anterior, com os numeros centrais reproduzidos pelo critico |  |
| 12d66921-c6c9-4d0e-b72c-951b950b9872 | research/tarefas/T-155/eventos/000018-tarefa-reescopo.md | a16144c17fbe59158483cac708bf1d61cfc96498abfdb3a2fedee46be1452a80 | reescopo do criterio de morte 2 pelo diretor (medir por digest) |  |
| ac2e6fda-8546-4e9a-964c-7882beee1568 | research/tarefas/T-155/eventos/000019-tarefa-transicao.md | 3798e94955d8fe4e7f20118f5f08971345d6ec3b17a375f81aa1bca9b1fddc88 | reescopo do diretor (sub-wf1210-17): o que a remontagem e a reentrega precisam |  |
| 37f5ca88-f3cf-4812-aa71-c674fc32def3 | research/tarefas/T-155/eventos/000015-tarefa-transicao.md | a576499fb7ba40803d8b3e603f9d63a64123a2fb6e18ab731408cbc419ee482a | motivo da reentrega anterior (variante A adotada, divergencia declarada de OP-738) |  |
| artefato:T-155/outbox/codigo/instrumentar-sobrevivente-t155.js | research/tarefas/T-155/outbox/codigo/instrumentar-sobrevivente-t155.js | b83ae54cd33f4932883ba6c38cc291fbf8a64f39e781c71bdba67192ce1bede8 | artefato da entrega anterior (reentrega de 2026-10-06), congelado como o 'antes' desta reentrega | montando_contexto |
| artefato:T-155/outbox/codigo/variante-b-todos-autoritativos.js | research/tarefas/T-155/outbox/codigo/variante-b-todos-autoritativos.js | a99089a881dfbfda324acce2242c432cc4c6f442dca357920275de7265493e1d | artefato da entrega anterior (reentrega de 2026-10-06), congelado como o 'antes' desta reentrega | montando_contexto |
| artefato:T-155/outbox/tabelas/instrumentacao-antes.json | research/tarefas/T-155/outbox/tabelas/instrumentacao-antes.json | 600c4d325b6b0ccf93d31a76317b16b0c7a6ccbb87b1dc144f8f4c5c06874e83 | artefato da entrega anterior (reentrega de 2026-10-06), congelado como o 'antes' desta reentrega | montando_contexto |
| artefato:T-155/outbox/tabelas/instrumentacao-depois.json | research/tarefas/T-155/outbox/tabelas/instrumentacao-depois.json | b1f52914bedc788b47e3ad9bcd319f609211372f671bd3ab947e68c9f834c36e | artefato da entrega anterior (reentrega de 2026-10-06), congelado como o 'antes' desta reentrega | montando_contexto |
| artefato:T-155/outbox/tabelas/instrumentacao-variante-b.json | research/tarefas/T-155/outbox/tabelas/instrumentacao-variante-b.json | 57e6aef6a0535216c59bd9017ef3b64292cb7f0998ca6d9ceb52e527494371bd | artefato da entrega anterior (reentrega de 2026-10-06), congelado como o 'antes' desta reentrega | montando_contexto |

## Exclusoes

| caminho | motivo |
|---|---|
| research/linhagens | diretorio inteiro (milhares de arquivos) nao entra em `bundle/arquivos/`; e o alvo do conserto, ja censado por T-151 (92,8% identico a fontes-legadas) e lido AO VIVO por `indexar-corpus.js`/`censo-de-duplicacao.js` quando executados — congelar copia seria redundante e estouraria o teto |
| research/tarefas | diretorio inteiro, fora de escopo do indice (82,8% de duplicacao interna, medido em T-151); citado na tarefa so como contraste, nao e fonte desta correcao |
| research/tarefas/T-155/bundle (2026-09-15) | bundle anterior, movido para o scratchpad do montador (agente-4-T-155/bundle-antigo-2026-09-15); substituido por este, que contem as mesmas fontes refrescadas mais as da reentrega |
| research/revisoes/RC-T-155-deduplicarchunks-descarta-o-sobrevivente-escolhido-por-fase-.log.md, research/oportunidades/OP-73[678]-*.log.md | historicos companheiros: registram o porque das mudancas dos documentos, nao conteudo usado no conserto |
| fontes-legadas | diretorio inteiro (raiz legada) nao entra em `bundle/arquivos/`; ja e indexado hoje e e lido AO VIVO pela mesma ferramenta na execucao — congelar copia nao muda o algoritmo a escrever |
| research/tarefas/T-155/bundle (2026-10-06) | bundle anterior (agente-4), movido para o scratchpad do montador (sub-wf1210-18); substituido por este |
| research/governanca/PAPEIS.md, PROTOCOLO-DE-CONVIVENCIA.md, protocolos/*, papeis/aposentados/montador-contexto.md | inexistentes no disco (norma consolidada em research/governanca/FLUXO.md por DEC-013; originais no commit 348f3182); removidos das Fontes |
| research/tarefas (demais), research/linhagens, fontes/fontes-legadas | mantidas as exclusoes anteriores acima: lidas AO VIVO pela medicao |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
