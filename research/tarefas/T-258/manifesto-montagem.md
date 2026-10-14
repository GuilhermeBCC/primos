---
id: montagem:T-258:cab4621c-1f20-441a-92af-c4d3f987563b
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-14
atualizado_em: 2026-10-14
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-258
papel: agente-cientifico
tarefa_sha256: 96c04e22104778b818b64ff11308c8b6c1a305489f89853471ff6311375ccb37
tarefa_contrato_sha256: d77fa37a8348835cd62802d411fd5322310f9631d46305bc3da2f6f07587f6e4
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-258

## Instrucoes

Montagem por cientifico-T258-s1 (etapa 0). Proposta confirmada por critico-T256-s1; criterio de morte no front matter de tarefa.md. Re-medicao computacional com viés de sinal sintetico; nao afirma novidade matematica (portao de precedencia nao se aplica). Entrega: curva de poder de theta_psiE, theta_S1 (e S3 informativo) a 10^8 (10^7 informativo) contra o nulo FIX de T-256, usando o driver de T-256 (nulo-t256.cpp) estendido com vies f: a_p = +|a_p| com prob (1+f)/2. Grade f em 0, 0,01, 0,02, 0,05, 0,10, 0,20, M>=1000 por f. Controles: f=0 reproduz o nulo de T-256; seed 0 (sinais reais) reproduz os seis theta de v2 (T-248). Todos os .cpp acima declarados com origem_estado antes do primeiro build (OP-921). Pre-registro com sha256 (LF) antes de rodar; declarar carga e tempo (OP-440). g++; sem python; scratch em tmpdir; grep -i -F proibido. Linguagem: o que nao e medido e leitura.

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
| objeto:psiE | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | 56570a3d12a93bceb86aed18fa55b28c4e571b5872bdc17ca21465e583706d9f | OBJETO: m2_ec_psiE.cpp (main, snapshots, regress); .cpp declarado antes do primeiro build (OP-921) |  |
| artefato:T-239/suc | research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | 5642275fe52d5c5544eaf0a1da4e1e1d815b8585cae920dddc09c38fc8726327 | compute_ap_fast_v2; .cpp declarado antes do primeiro build (OP-921) | falhou |
| artefato:T-235/corn | research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | 82eb6a18f8195947749a5780808fa0ca638d624c27feb589c979b7eee03dbaa0 | cornacchia_v2, dependencia de v2; .cpp declarado antes do primeiro build (OP-921) | concluida |
| artefato:T-256/nulo | research/tarefas/T-256/outbox/codigo/nulo-t256.cpp | 8150ee8efe2029d06e7e865f89b65ec57737d4087487a34344ae8d92dcf1f190 | driver FIX/MT de T-256 (base do driver de T-258); .cpp declarado antes do primeiro build (OP-921) | concluida |
| artefato:T-256/gera | research/tarefas/T-256/outbox/codigo/gera-copias-t256.js | 66fadbd394e21a50e4168eaa10ac5de6a67c3fa7b1fc0a8221465d5514130eb4 | gerador de psie_nulo.cpp | concluida |
| artefato:T-256/roda | research/tarefas/T-256/outbox/codigo/roda-t256.sh | 3a3c43b7895eb03bd782d648438d1be793d530c9566419c6571c8e8497f626df | lancador a_p em 40 pedacos + nulo | concluida |
| artefato:T-256/stats | research/tarefas/T-256/outbox/codigo/stats-t256.js | 38c56826bd4beafb6c91babc113a7bfc8c0b4483d4aed9469964e6914e94e420 | quantis tipo 7, bootstrap, G2 | concluida |
| artefato:T-256/resultado | research/tarefas/T-256/outbox/resultado.md | 1e9fce90a315181ba3e20df0205764bcfc96f521aefb427da886419dd7000119 | resultado de T-256 (nulo FIX M=2000; sd; limites de poder) | concluida |
| artefato:T-256/prereg | research/tarefas/T-256/outbox/tabelas/preregistro.txt | 9b01d81492805137ca45e89b93b26d3290ec87cec9342432fec9bd4494b5295a | pre-registro de T-256 (modelo) | concluida |
| artefato:T-256/stats_out | research/tarefas/T-256/outbox/tabelas/stats_t256.txt | 463fb354e71a4d16935bfef8726da2ee58778b9bedec9bd2b91648aa72687459 | quantis do nulo FIX por celula (referencia de [p2,5;p97,5]) | concluida |
| artefato:T-256/carga | research/tarefas/T-256/outbox/tabelas/carga.txt | 8bf6810c5cd861a991fd9438d0efb33cd0638b9622b4df61e2947984f35b72ab | carga da maquina (OP-440, modelo) | concluida |
| artefato:T-256/tempos | research/tarefas/T-256/outbox/tabelas/tempos.txt | fbb5f0ddde09d9c5f4bd2c6ba0a990d1c870732c9736000ce5bd49600b41fbd7 | tempos da fase a_p/nulo (OP-440) | concluida |
| artefato:T-248/resumo | research/tarefas/T-248/outbox/tabelas/resumo.tsv | 6a2fce31cb372498a523101ba36d11bcb180347b5ee12b8266af85e0699eb7de | theta v2 por escala (controle positivo) | concluida |
| RC-T-256 | research/revisoes/RC-T-256-t-256-resultado-reproduzido-dois-ajustes-de-escopo-na-lingua.md | 2c0019a5a143204f549bb2013b42c834f208ea51ac4855704310bc9b9d557d96 | parecer critico de T-256 |  |
| OP-928 | research/oportunidades/OP-928-nulo-de-theta-para-psie-v2-theta-1-0-em-soma-de-media-zero-c.md | 243cfe4c531579d2381a8c0c030ce0bbb768838a41537702959ddc7a3caba1a8 | oportunidade de origem de T-256 |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-259/**, research/tarefas/T-260/**, research/tarefas/T-261/**, research/tarefas/T-262/** | rodam em paralelo; nao sao insumo |
| research/tarefas/T-255/**, research/tarefas/T-257/** | rodam em paralelo / outro programa; nao sao insumo |
| research/tarefas/T-256/outbox/tabelas/out_nulo.txt, ap_chunks.txt, gera-copias.log, congelamento.txt, research/tarefas/T-256/outbox/propostas.md | saida bruta de 462 KB e logs; as quantidades necessarias estao em stats_t256.txt e resultado.md; o driver regenera |
| research/tarefas/T-252/**, research/tarefas/T-248/** (exceto resumo.tsv) | o modelo FIX ja esta verbatim em nulo-t256.cpp; theta de v2 em resumo.tsv |
| fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/*.md | documentos publicados; esta tarefa nao mexe em documento |
| research/tarefas/*/bundle, eventos, projecoes, *.log.md | vistas geradas e copias congeladas |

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
