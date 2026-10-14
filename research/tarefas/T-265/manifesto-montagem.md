---
id: montagem:T-265:c5dfc6a8-b9fe-4754-bd65-18559944f63a
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-14
atualizado_em: 2026-10-14
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-265
papel: agente-cientifico
tarefa_sha256: 18a87d062b2cb060cf97c842ed1e498dbf14a8e11376f6a46e679742ff013cac
tarefa_contrato_sha256: 762f87dce87e62860ef9070e6572e994d85efa68f35f4c6f45add5ed57d690bb
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-265

## Instrucoes

Proposta pelo executor de T-263, confirmada por critico-T263-s1. Motivo declarado: T-263 mostra o original dentro do nulo com P=0.6017 e P=0.6241 e fora com P=1/2 (T-259, G5), mas nao diz onde fica a fronteira; sem ela, "dentro" nao sustenta que o vies explica nada (anomalia 1 de resultado.md) CRITERIO DE MORTE: a leitura 'o theta distingue vies de sinal de ausencia de vies' e abandonada se o original ficar dentro de [p2,5;p97,5] em todos os P da grade com P>=0.54 (fonte: tabelas da outbox); o theta nao teria poder para a pergunta e deve ser trocado por estatistica nao dominada pelo termo de media NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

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
| objeto:psiE | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | 56570a3d12a93bceb86aed18fa55b28c4e571b5872bdc17ca21465e583706d9f | OBJETO: m2_ec_psiE.cpp com compute_ap_fast ORIGINAL; .cpp declarado antes do primeiro build (OP-921) |  |
| RC-T-263 | research/revisoes/RC-T-263-t-263-nulo-com-vies-criterio-nao-dispara-conclusao-compative.md | cb02d7ce0c070cff4e946d8b7057ee3d3c96a53422f645fb659192ea3fe76028 | parecer de T-263 |  |
| T-263/nulo-cpp | research/tarefas/T-263/outbox/codigo/nulo-t263.cpp | ff2e76f14e9f08afac8907f8d09e5510fed9946aaf4124f219fe88b85a4088b9 | driver do nulo com vies de T-263 (modelo a adaptar com P por parametro); .cpp declarado antes do primeiro build (OP-921) | concluida |
| T-263/gera | research/tarefas/T-263/outbox/codigo/gera-copias-t263.js | 67d4cba031914ddb1ac43201dc9e27dbbcbda14b8aaef80eaf534caff323c42d | gerador de psie_nulo.cpp (modelo) | concluida |
| T-263/roda | research/tarefas/T-263/outbox/codigo/roda-t263.sh | 2426af93550bdbb9b0d7991b560929b7bc506cdcdfba2800393126045fc12fbf | lancador 40 pedacos + carga/tempo OP-440 (modelo) | concluida |
| T-263/stats | research/tarefas/T-263/outbox/codigo/stats-t263.js | 829ff05fb476166ef700db9c90359407babf4bc7ff9fe10364e6bc31b18244b7 | estatistica: quantil tipo 7, bootstrap (modelo) | concluida |
| T-263/resultado | research/tarefas/T-263/outbox/resultado.md | f457d4454be05c4aad956fb88df92d0787e760508344efe10d38318fbbc429c3 | resultado de T-263 (P=0.6017 e P_w=0.6241, M=4000) | concluida |
| T-263/prereg | research/tarefas/T-263/outbox/tabelas/preregistro.txt | e26d42faf92578510aad3a8a1bb27a0cb1492a42c3832ce2dbb6faf00bbbab58 | pre-registro de T-263 (modelo) | concluida |
| T-263/stats-saida | research/tarefas/T-263/outbox/tabelas/stats_t263.txt | 015c4e5a999f068bf851e70515619b53468c4aff1f80db2c0a59e3ef53c72e12 | quantis FIXB/MTB/CTRL/FIXW de T-263 | concluida |
| T-263/propostas | research/tarefas/T-263/outbox/propostas.md | 728a802f3e5077105d532ba2bd88e18732219b1ef3d05b7798de0fe2a89be463 | proposta origem de T-265 | concluida |
| T-259/resultado | research/tarefas/T-259/outbox/resultado.md | e6b8af81b5f16fe6c9ce6e67a20939900414624f6b61fbdfac319925281379fd | resultado de T-259: nulo simetrico | concluida |
| T-259/stats-saida | research/tarefas/T-259/outbox/tabelas/stats_t259.txt | 8e9b73171e73e41c02831c92ae9fe50a136a77fd6d47d9f94c01fd439e1377f6 | quantis do nulo simetrico | concluida |
| T-258/resultado | research/tarefas/T-258/outbox/resultado.md | a581424104c142753ddc920bd57e703e8361cea5fcbf2a425c8d615b137dc1c2 | resultado de T-258 | concluida |
| T-248/resumo | research/tarefas/T-248/outbox/tabelas/resumo.tsv | 6a2fce31cb372498a523101ba36d11bcb180347b5ee12b8266af85e0699eb7de | theta do original por escala (controle positivo) | concluida |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-263/outbox/tabelas/out_nulo.txt | 1433334 bytes (wc -c); estoura o teto; a tarefa regenera P_cnt/P_w pelo proprio programa (linha G1c) |
| research/tarefas/T-263/outbox/tabelas/{ap_chunks,carga,congelamento,gera-copias.log,tempos}.txt | procedimento de T-263 |
| research/tarefas/T-263/eventos, bundle | vistas geradas/copias congeladas |
| research/tarefas/T-259/** (exceto resultado.md, stats_t259.txt), research/tarefas/T-258/** (exceto resultado.md), research/tarefas/T-256/**, research/tarefas/T-252/**, research/tarefas/T-248/** (exceto resumo.tsv) | codigo/saidas brutas anteriores; T-263 ja e o modelo adaptado |
| research/tarefas/T-264/**, research/tarefas/T-266/**, research/tarefas/T-262/**, research/tarefas/T-255/**, research/tarefas/T-257/** | rodam em paralelo ou irmas; nao sao insumo |
| research/tarefas/T-239/**, research/tarefas/T-235/** | v2 e cornacchia_v2: esta tarefa mede o ORIGINAL |
| fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/*.md | documentos publicados; a tarefa nao mexe em documento |
| research/tarefas/*/bundle, eventos, projecoes, *.log.md | vistas geradas e copias congeladas |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
