---
id: montagem:T-252:b10810fd-315b-45d7-9a94-e41c9ca45dc5
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-13
atualizado_em: 2026-10-13
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-252
papel: agente-cientifico
tarefa_sha256: e3e61e5c52ce7dfb23f5633ccee6a18930b103701827065b0f49435e3a6d4d2d
tarefa_contrato_sha256: 23d9cd36656f29fece333ec044988e0a460907a989e7ccd2458397c667bf1aaf
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-252

## Instrucoes

Origem OP-927/OP-929/RC-T-250. Ler RC-T-250 e T-250/outbox/resultado.md. Pre-registrar criterio e intervalo do p95 antes da corrida. Medir carga (OP-440). Scratch em tmpdir. Nao reescrever o criterio de T-250: a falha dele permanece. Todos os .cpp declarados nesta tabela antes do primeiro build (OP-921). Montagem por cientifico-T252-s1 (etapa 0): re-medicao computacional, nao afirma novidade matematica; portao de precedencia nao se aplica. Hipotese de trabalho H1 (declarada, nao verificada na montagem; lendo nulo-main.inc): a semente sm_state=seed*G+12345 faz as replicas serem deslocamentos umas das outras do mesmo fluxo splitmix64, o que as correlaciona e explicaria sd < sigma_previsto e media deslocada; o executor deve testar H1 por medida, nao por leitura.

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
| artefato:research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a | OBJETO: m2_ec_logdetrend original (cabeca do nulo); .cpp declarado antes do primeiro build (OP-921); T-211 concluida |  |
| artefato:research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | 5642275fe52d5c5544eaf0a1da4e1e1d815b8585cae920dddc09c38fc8726327 | compute_ap_fast_v2; .cpp declarado antes do primeiro build (OP-921) | falhou |
| artefato:research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | 82eb6a18f8195947749a5780808fa0ca638d624c27feb589c979b7eee03dbaa0 | cornacchia_v2, dependencia de v2; .cpp declarado antes do primeiro build (OP-921); T-235 concluida |  |
| artefato:research/tarefas/T-250/outbox/codigo/nulo-main.inc | research/tarefas/T-250/outbox/codigo/nulo-main.inc | 348f5179ed706ffeabd0f7150aa72605061e2effd4ccf5b0bfdf3bfcd65ea306 | driver do nulo de T-250 (verbatim de T-245); SUSPEITO de seed com fluxos deslocados (sm_state=seed*G+12345): hipotese H1 de T-252 | falhou |
| artefato:research/tarefas/T-250/outbox/codigo/gera-copias-t250.js | research/tarefas/T-250/outbox/codigo/gera-copias-t250.js | 91db692bc4ff841675d45e8f7b8931ca27fb85e53ac8fe24156fa00d6184e0ba | gerador de copias (original/v2/nulo) de T-250, base do gerador de T-252 | falhou |
| artefato:research/tarefas/T-250/outbox/codigo/stats-t250.js | research/tarefas/T-250/outbox/codigo/stats-t250.js | ff64fc200d4d77011e79f5cb11340e9ab0e507fd56f1959bb52539ea08527eea | estatistica do nulo de T-250 (p95 tipo 7, z) | falhou |
| artefato:research/tarefas/T-250/outbox/codigo/roda-t250.ps1 | research/tarefas/T-250/outbox/codigo/roda-t250.ps1 | 6484fe6278299a008c680f1960a85bbe5194a933690566cb544b61caf1dc1e30 | lancador e medicao de carga de T-250 (OP-440) | falhou |
| artefato:research/tarefas/T-250/outbox/resultado.md | research/tarefas/T-250/outbox/resultado.md | 12304de1dbdf4e391c24f596b53e734d125814d229c51a755624a778ed56d807 | resultado de T-250: nulo de 40 replicas, mu(v2)=0,00013099 | falhou |
| artefato:research/tarefas/T-250/outbox/tabelas/preregistro.txt | research/tarefas/T-250/outbox/tabelas/preregistro.txt | ccd64ffdb48f013e9b1e3e51ca1a65ab000cb3ffedfc2879bd93768728f23a4b | pre-registro de T-250 (modelo para o de T-252) | falhou |
| artefato:research/tarefas/T-250/outbox/tabelas/out_nulo_9.txt | research/tarefas/T-250/outbox/tabelas/out_nulo_9.txt | b62acd7542d9c4872dff2952397eb650b1d072150d3fc762244d38bc87dd7495 | saida bruta do nulo de T-250: seeds 0..40, controle positivo e comparacao de T-252 | falhou |
| artefato:research/tarefas/T-250/outbox/tabelas/stats_9.txt | research/tarefas/T-250/outbox/tabelas/stats_9.txt | bbcb1012661b9ffe62e09f32262810c408175d3f8665ab194af462717da7a3ff | estatisticas de T-250 sobre o nulo | falhou |
| RC-T-250 | research/revisoes/RC-T-250-t-250-falhou-esta-certo-p95-de-40-replicas-tem-erro-maior-qu.md | 6fd0da28a206d604826dfc0f75124daafbdfcb7237bcc8c2cca8651fa8bc370e | parecer critico de T-250 (origem de T-252) |  |
| OP-929 | research/oportunidades/OP-929-nulo-de-sinais-aleatorios-de-t-250-a-10-9-tem-media-3-9-ep-e.md | c88e8fa6c9720f82ddd9127ac741efab2e61e935a501147163947ccc883e2e84 | oportunidade: media/sd do nulo a explicar; criterio de morte proprio |  |
| OP-927 | research/oportunidades/OP-927-re-medir-mu-com-a-guarda-corrigida-a-10-9-a-escala-em-que-o-.md | 09bc13f040b3e68e6b686d02261c8c3bee4165da87bbc98c3799ab6f7bf61cd7 | oportunidade de origem (OP-927) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-250/outbox/propostas.md | fora do formato de propor.js (OP-930); nao e insumo |
| research/tarefas/T-250/outbox/tabelas (demais: out_logd_*.txt, piloto_7_*.txt, carga_9_antes.txt, tempos_9.txt, gera-copias-saida.txt) | saidas de logd_orig/logd_v2 e pilotos nao sao insumo do nulo a 10^9; mu(v2) e theta de logd_v2 ja estao em resultado.md e em out_nulo_9.txt (seed 0) |
| research/tarefas/T-245/** | T-250 e verbatim de T-245 para o driver; nao relido |
| research/tarefas/T-249/** | roda em paralelo; nao e insumo |
| research/tarefas/T-250/outbox/codigo/ demais arquivos | nao ha outros alem dos listados (ls) |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-845-indicespropriedade-de-t-155-outbox-indexar-corpus-js-e-medir.md | SRC-BRAIN-REGISTRY | titulo | OP-845 — indicesPropriedade de T-155 (outbox indexar-corpus.js e medir-dedup-t155.js) guar |
| research/revisoes/RC-T-155-r2-indicespropriedade-guarda-um-registro-por-origem-legada-e-89.md | SRC-BRAIN-REGISTRY | titulo | RC-T-155-r2 — indicesPropriedade guarda um registro por origem_legada e 89 entidades divid |
