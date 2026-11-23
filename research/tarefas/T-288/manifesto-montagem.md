---
id: montagem:T-288:2a661004-d4b7-4e35-9081-b1e997d158ed
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-23
atualizado_em: 2026-11-23
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-288
papel: agente-cientifico
tarefa_sha256: d98961425b882ae706f71eabd3c6124e7b8f7435f76729d36f9f360e520e17a7
tarefa_contrato_sha256: 2312327621f611775d535e10bd3bb645257961b2a74349093ad8869a8999df69
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-288

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-23: 'Sim, levar'. Origem: OP-981. Entradas: research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md (derivacao, testes, revisao exploratoria), experimentos/forma-fechada-ruido.js e forma-fechada-ruido-correcao.js com saidas, research/evidencias/brain/C-091/evidencia.md, o lab generalizacao-ruido-central. Nao reaproveitar os numeros da nota sem reexecutar. Resultado condicional e aceitavel desde que a condicao seja enunciada. Se a constante ja estiver publicada, o resultado vira citacao (criterio de morte de OP-981). Toda referencia externa com marcador de profundidade; ausencia de precedencia exige corpo lido. Proibido grep com -i e -F juntos. NAO escrever em fontes-legadas/ nem em dossie: quem aplica e o revisor-integrador.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 59139b2f8c9a1db5b9335dc75f98424845a91cf229f1466a08496e92dc251899 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | db74adb4d2c49d1e33b4368289a86be2b00bdd476ccfaee339d46539a2435c63 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 4f75874a7d773190f0d6c3641680e9b3140155e41a6c381f731c975fb3e510bf | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| research.labs.p007-lei-parabolica-r3.forma-fechada-ruido-2026-11-23 | research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md | 03cd04cd742892be301c6e848a31dce71e2e89911879a7cbe7200270b5be5902 | nota de entrada (derivacao, testes) |  |
| research.labs.p007-lei-parabolica-r3.experimentos.forma-fechada-ruido | research/labs/p007-lei-parabolica-r3/experimentos/forma-fechada-ruido.js | 2bc89093c4d8b0be115ae371b67acaac05b4f32af287b9421c5b568ea6c04b0f | script da nota (referencia; nao reaproveitar numeros) |  |
| research.labs.p007-lei-parabolica-r3.experimentos.forma-fechada-ruido-correcao | research/labs/p007-lei-parabolica-r3/experimentos/forma-fechada-ruido-correcao.js | ec9c83fe22d4f56b3068b0aa82b9e8d7b689912cc33b71cdba11a12b3f67ba1f | script da correcao i>=3 (referencia) |  |
| research.labs.p007-lei-parabolica-r3.experimentos.forma-fechada-ruido-saida | research/labs/p007-lei-parabolica-r3/experimentos/forma-fechada-ruido.saida.txt.meta.md | 463f6ad36a664199db375774ea1e588744f51717968e28679d378065c1ece4e0 | sidecar da saida da nota |  |
| research.labs.p007-lei-parabolica-r3.experimentos.forma-fechada-ruido-correcao-saida | research/labs/p007-lei-parabolica-r3/experimentos/forma-fechada-ruido-correcao.saida.txt.meta.md | 8c16a51ca6e1fd4ed55dce46a43d56a6c05686366f82be5e985f7bc02e214de6 | sidecar da saida da correcao |  |
| LAB-P007-LEI-PARABOLICA-R3 | research/labs/p007-lei-parabolica-r3/lab.md | 8efd693f0ed67509a12ededbe8df65d6c3a8c6f58c70283359f8ef4c4a836055 | lab alvo (criterio de encerramento, tecnicas descartadas) |  |
| LAB-GENERALIZACAO-RUIDO-CENTRAL | research/labs/generalizacao-ruido-central/lab.md | 2de4355719c1bb453c97517fe319fb573d2af3957a7201a7ac990246876f582d | lab que consome C(theta) |  |
| EVD-A-BRAIN-C-091 | research/evidencias/brain/C-091/evidencia.md | 2dbef971275056d85994ad7248874b61167511a2c5ae939829455e448afa0461 | dossie da ancora (so leitura) |  |
| OP-981 | research/oportunidades/OP-981-levar-pela-barra-a-forma-fechada-candidata-do-ruido-de-kumme.md | c71fe3d175362a0983e47d3c3cf6124106e968d7597ac465f88dc2c938a151c4 | oportunidade de origem |  |
| research.governanca.fontes-escrita.v1 | research/governanca/FONTES-E-ESCRITA.md | d0dd0b50d6e30fc3b1161aa8cc8792cc710be04ef0096c035be3c12d117f975c | quem escreve onde (lugar de aplicacao) |  |
| RES-T-287 | research/tarefas/T-287/outbox/resultado.md | 95d43f8d9f899a5a6e2ead693e06f1e34475144bbe29834bef967b46d8af0140 | modelo: formato do resultado com notas prontas | concluida |

## Exclusoes

| caminho | motivo |
|---|---|
| research/labs/p007-lei-parabolica-r3/experimentos/forma-fechada-ruido.saida.txt | dado sem id; referencia por sha256 e6fe24eda02ef7b19778bf9bb08b186669f9b0f4ee10812f25c4c88386628a87 (bytes brutos); a nota transcreve os valores; o executor regenera com codigo proprio |
| research/labs/p007-lei-parabolica-r3/experimentos/forma-fechada-ruido-correcao.saida.txt | idem; sha256 66eda848ef3c273517bcefe6a6a68f7581df3ff8aae15759f1c7a9227b6d6ffe |
| research/avaliacoes/estudo-prova-rh-2026-11-22/ (nota-de-leitura, brinquedos, varredura) | a nota declara que nada da prova da RH e usado, so o teorema dos numeros primos; fora do escopo do resultado |
| research/linhagens/, fontes-legadas/labs/ (LOG_PESQUISA de p007 e generalizacao_ruido_central) | nao relidos: a nota de entrada e os labs migrados declaram as tecnicas descartadas e o estado; o LOG legado so repetiria o que o lab ja resume. Risco declarado: tentativa legada nao resumida |
| literatura externa lida na etapa 0 (Du-Lagarias arXiv 2006.15439, sha256 do PDF 339b27052f6d872c3acb0c34675fbd40e3f85fd8f84806fa136ee23179a94fd4; Du-Lagarias-Yangjit arXiv 2112.14422, sha256 do PDF 35c314218547ba52ff01418326ed4d1db046ee169d78aaed9b2e9ff41faf44f4) | fora do repositorio; texto extraido por pdftotext para o scratchpad e lido pelo executor; profundidades declaradas em resultado.md; nao congelavel pela porta de montagem |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
