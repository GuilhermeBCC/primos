---
id: montagem:T-251:fee8b106-b148-42b3-8aef-2ebefeb9a2c8
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-13
atualizado_em: 2026-10-13
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-251
papel: agente-cientifico
tarefa_sha256: 3ada1be85a0da9d6c47b11f159383d96a5fb44bf96f27b86c93b46937f333429
tarefa_contrato_sha256: 5073e613da0461fab96e9a5a6b072c8368daef9daa73943fd9a81ddb4b164b39
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-251

## Instrucoes

Ordem direta do dono (Guilherme), 2026-10-13: 'continue' com as OPs 925, 926, 927. Objetivo unico: classificar cada consumidor vivo do mu_linear 0,12652340 (OP-926, RC-T-245) em nota / relacao / nada pela norma FONTES-E-ESCRITA.md e produzir na outbox o texto pronto das notas admitidas (curtas, apontando T-245 e T-248; 10^9 pendente em OP-927) com lugar exato e comando (sobrepor-nota.js onde couber). Registro historico datado (pareceres, tarefas concluidas, OPs encerradas) nao se reescreve: no maximo relacao. Linguagem: 'consome a_p com erro', 'efeito de v2'; proibido 'retratado' e 'provado'. A busca de consumidores e refeita por busca-literal.js (motor, denominador, controle positivo) e as diferencas em relacao a lista do critico sao declaradas. Aplicacao e ato do revisor-integrador; este ator nao escreve fora da outbox. Criterio de aceitacao: medir, nao concordar com a lista do critico; confira ocorrencia em prosa nao reconhecida pela busca (grafias 0,1265 sem os demais digitos).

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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | perfil normativo e papel |  |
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
| research.governanca.fontes-escrita.v1 | research/governanca/FONTES-E-ESCRITA.md | d0dd0b50d6e30fc3b1161aa8cc8792cc710be04ef0096c035be3c12d117f975c | norma de escrita: classes de superficie, notas e relacao (secoes 2,7,8,9) |  |
| research.ferramentas.sobrepor-nota | research/ferramentas/sobrepor-nota.js | 0d7fb4755bc5f15a62f9ac61f568f31be1c26c2816029e51b83c0232700ebe24 | allowlist de aplicacao de nota (linhagens, dossie) |  |
| PSQ-resultados-m2-ec-logdetrend-2026-05-17 | research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-2026-05-17.md | 3c43a1611d7c7824737475f9c55aa299913c568e9371b8380936b0508a80abe6 | consumidor vivo; ja com nota T-248 |  |
| research.historico.linhagens-psq-psq-resultados-m2-ec-logdetrend-2026-05-17 | research/linhagens/psq/PSQ-resultados-m2-ec-logdetrend-2026-05-17.log.md | b2ce5a91671249847fc3c612807593c7bb3c0b83691a8bb276dfbf486e62577c | historico: entrada 3 = nota T-248 |  |
| artefato:nota-m2-ec-logdetrend-2026-05-17.txt | research/tarefas/T-248/outbox/tabelas/nota-m2-ec-logdetrend-2026-05-17.txt | b682ff350f41c3d55eb3f413c8e5c3e8eab99ed14f4e8388899c37fc55ee6b51 | texto da nota aplicada por T-248 |  |
| RES-T-248 | research/tarefas/T-248/outbox/resultado.md | e3ead0d39a13cd427eb4fb049c7cee1303a2ddebdc102a3be3161d7eebf2d396 | resultado de T-248 (notas, linguagem) |  |
| OP-926 | research/oportunidades/OP-926-consumidores-do-mu-0-12652340-a-10-9-para-a-errata-t-248-lis.md | 6894da26b8fc8dba0b93cf679f8d5423ffb6c4199728b7b7baac17f6f818fc14 | origem; lista do critico |  |
| OP-927 | research/oportunidades/OP-927-re-medir-mu-com-a-guarda-corrigida-a-10-9-a-escala-em-que-o-.md | 09bc13f040b3e68e6b686d02261c8c3bee4165da87bbc98c3799ab6f7bf61cd7 | 10^9 pendente |  |
| OP-913 | research/oportunidades/OP-913-nota-datada-de-errata-nos-documentos-cujo-a-p-vem-de-compute.md | 226c41e7b90d73927c41bb97449fc32913039dcae8ce3d52ab636871069f7eea | consumidor/classe OP |  |
| OP-318 | research/oportunidades/OP-318-theta-ec-raw-de-1-10-e-1-200-e-o-teto-da-grade-de-busca-em-a.md | 6d36ff0575b7f8709603a8aaeba604048c1ad457a101b0f2452d253b47fe2b54 | consumidor/classe OP |  |
| RC-T-245 | research/revisoes/RC-T-245-mu-v2-dentro-do-nulo-sustenta-precedente-t-213-e-ablacao-da-.md | 86e9cede72bf071f8eca81dedd391cfc2dfe2d09f8bc1e37627aaec6eef80fc2 | parecer com a lista do critico |  |
| artefato:classificacao-consumidores.csv | research/tarefas/T-239/outbox/tabelas/classificacao-consumidores.csv | 704d50b311a53c3ec360e50c8f981aab7774e798b086eb3cc8d8c6abd21b31b7 | classificacao por regra de pasta (T-239) |  |
| research.avaliacoes.fluxo-ciencia-2026-09-07.medidas | research/avaliacoes/fluxo-ciencia-2026-09-07/medidas.json.meta.md | 43b24f934e182f249106e4651109ba63f51d52cb61b3e3dafbe292fca8143cbe | sidecar do consumidor medidas.json |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | dependencia estatica de sobrepor-nota.js |  |
| research.ferramentas.historico | research/ferramentas/historico.js | c0d8247080b40c056f1da45aa438c18425ff14e16d4d72a02fd137cd93d94742 | dependencia estatica de sobrepor-nota.js |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/*/bundle/** e bundle-anterior-s1 (65 arquivos com a string do mu, medidos pela busca) | copias congeladas; nao se editam (OP-926) |
| research/tarefas/T-091, T-092, T-094, T-097, T-213 (saidas) | publicam mu_fast do original em outras escalas, nao 0,12652340; entram na classificacao como familia, sem leitura linha a linha |
| tabelas e saidas brutas das tarefas T-087..T-104 | lidas apenas por trecho de hit; a classe e por tarefa |
| research/projecoes/ | vista gerada |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
