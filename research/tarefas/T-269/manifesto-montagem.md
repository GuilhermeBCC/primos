---
id: montagem:T-269:4ce5544b-3bfd-45f2-b079-6c3b3d46bfaf
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-26
atualizado_em: 2026-10-26
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-269
papel: agente-cientifico
tarefa_sha256: 30066b97c77faa04e614ec4750d4ab91c3f3f557127196acfaff73d4beda8b2c
tarefa_contrato_sha256: 85505bef2509cd91858385744030d09bcbebf3a05b8fa738dd89d66e0c6c9135
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-269

## Instrucoes

Origem: proposta de T-268 (confirmada por critico-T268-s1). Extrair (s',t') que cornacchia/eisenstein_bf do m2_ec_psiE.cpp VERBATIM devolve a cada primo p=1 mod 3 em [5,10^8] (modo gravador sobre o original, mesma ordem de primos), recalcular a_p de v2 (compute_ap_fast_sucessor) e (s,t) de cornacchia_v2, e contar: dos zeros-no-lugar (original=0, v2!=0), quantos tem v2 == -(2s'+t'); e quantos primos tem v2 == -(2s'+t') com original!=0. Tabela cruzada s'>t' x classe de v2. Pre-registro com sha256 (LF) ANTES de qualquer compilacao e corrida. Controles positivos: contagens de T-268 (stats_t268.txt: SIDE ORIG/V2, MAT, DISC) reproduzidas pelo mesmo executavel. CRITERIO DE MORTE (front matter da tarefa, aplicado como escrito). Atribuicao causal so se a regra pre-registrada passar; caso contrario, compatibilidade. Todos os .cpp (m2_ec_psiE.cpp, m2_ec_fast_v2.cpp, cmp-t268.cpp, nulo-t263.cpp, e os drivers novos) declarados antes do primeiro build (OP-921). Declarar carga e tempo (OP-440). Afirmacao sobre repositorio nomeia o comando (AGENTS.md 2.10); grep -i -F proibido. Nao afirma novidade matematica; portao de precedencia nao se aplica (verificacao de hipotese de T-268). Nao promover claim. Na entrega, responder se a estrutura abstrata se aplica a outra frente (sim/nao).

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
| objeto:psiE | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | 56570a3d12a93bceb86aed18fa55b28c4e571b5872bdc17ca21465e583706d9f | OBJETO ORIGINAL: cornacchia/eisenstein_bf/compute_ap_fast verbatim; .cpp declarado antes do primeiro build (OP-921) |  |
| research.tarefas.t-257.m2-ec-fast-v2 | research/evidencias/m2_ec_fast_v2.cpp | 17b272d51367ecc33fdce4457602d5fb23a19e86d1171607a732e2f8a2b99fb9 | OBJETO V2: cornacchia_v2 e compute_ap_fast_sucessor; .cpp declarado antes do primeiro build (OP-921) |  |
| research.evidencias.m2-ec-fast-v2.sidecar | research/evidencias/m2_ec_fast_v2.cpp.meta.md | f56162a547124dfa0a58853985c9ea903630c3bce6917f39a4f5196473614690 | sidecar de v2 |  |
| T-268/cmp-cpp | research/tarefas/T-268/outbox/codigo/cmp-t268.cpp | c5f90f5df6ebb86040321b5355ad42f3da7feccb278c9c77f2aecfd0e6b4a25a | driver v2 de T-268 (modelo; classes e MAT); .cpp declarado antes do primeiro build (OP-921) | concluida |
| T-268/gera | research/tarefas/T-268/outbox/codigo/gera-copias-t268.js | d905f7aceb9d627a05a8b639522dd14dc8623617715f8fb15bee9129851d13c9 | gerador verbatim de cmp_t268.cpp (modelo) | concluida |
| T-268/roda | research/tarefas/T-268/outbox/codigo/roda-t268.sh | f1661905440723a28375afd654c4cc5a1da315bd9366225bfbd458fc377ebe28 | lancador 40 pedacos + carga OP-440 (modelo) | concluida |
| T-268/stats | research/tarefas/T-268/outbox/codigo/stats-t268.js | 28351d5769b5fcc5e4d6b4758892707e2f59835d29b0b636bb8ed26c3d690926 | agregador (modelo) e formato de MAT/DISC | concluida |
| T-268/stats-txt | research/tarefas/T-268/outbox/tabelas/stats_t268.txt | 0cf29f3fbc81168b315e82a00cdc3027af4d8436973b039d984fca0d13fb56e2 | controles positivos: CTL, MAT, DISC, SIDE de T-268 | concluida |
| T-268/prereg | research/tarefas/T-268/outbox/tabelas/preregistro.txt | 633c55c29757d48d4e7e9665a73e2d1db6f147b04c711ebaf7b2d2d2d84654e3 | modelo de formato do pre-registro | concluida |
| T-268/resultado | research/tarefas/T-268/outbox/resultado.md | acb4eeb374532764688d77589c700a84eae460afb2ae078cd37200a3003646ac | resultado de T-268 (origem da hipotese, 3.3) | concluida |
| T-268/tempos | research/tarefas/T-268/outbox/tabelas/tempos.txt | ed6efffcda5137f80e5499768a77eee62d808190c7373d34a7c1c561ed83d0b3 | tempo/carga de T-268 (custo da fase ap) | concluida |
| T-263/nulo-cpp | research/tarefas/T-263/outbox/codigo/nulo-t263.cpp | ff2e76f14e9f08afac8907f8d09e5510fed9946aaf4124f219fe88b85a4088b9 | driver do ORIGINAL (modelo para o gravador de (s',t')); .cpp declarado antes do primeiro build (OP-921) | concluida |
| T-263/gera | research/tarefas/T-263/outbox/codigo/gera-copias-t263.js | 67d4cba031914ddb1ac43201dc9e27dbbcbda14b8aaef80eaf534caff323c42d | gerador verbatim de psie_nulo.cpp (modelo) | concluida |
| T-248/resultado | research/tarefas/T-248/outbox/resultado.md | e3ead0d39a13cd427eb4fb049c7cee1303a2ddebdc102a3be3161d7eebf2d396 | sentinela 486644 falhas de a_p (linha 48) | concluida |
| T-249/resultado | research/tarefas/T-249/outbox/resultado.md | d99478a667b2b04cbf37b97d96ac83a3aebd3fb0b9cf7f0f3a57e78de29d703b | dado previo: divergencias orig x v2 a 1e8 | concluida |
| T-249/out-comp-8 | research/tarefas/T-249/outbox/tabelas/out_comp_8.txt | c2afe2dec30818ec5f64310f207a3c0995acd44c58823ce87cfeeece113bf407 | linhas VAR de T-249 a 1e8 (dado previo) | concluida |
| RC-T-268 | research/revisoes/RC-T-268-t-268-sobrevive-a-refutacao-criterio-de-morte-nao-dispara-or.md | 05c4b450647c138d1b0134fc96e118037091b834ea2e94b948fb4971285ecc14 | parecer de T-268 (origem da proposta) |  |
| RC-T-266 | research/revisoes/RC-T-266-t-266-r-fora-do-nulo-de-permutacao-criterio-nao-dispara-sust.md | 85c40acb96ce11a7bf8c1c0d8481fd103ed126d1c928290c47fef55c1d16da72 | algebra de s,t |  |
| OP-941 | research/oportunidades/OP-941-comparar-f-x-do-psie-original-com-v2-previsao-1-2-em-x-1-2-e.md | 8bc3497971bf64413dfbd3706d520ff7f321772703918ab2682ea6c0bca05da7 | oportunidade de origem |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-268/outbox/{tabelas/{ap_chunks,cmp_chunks,orac*,stats_orac_t268,faixas01,carga*,congelamento}.*,codigo/roda-orac-t268.sh,propostas.md,resultado.log.md} | oraculo e procedimento de T-268; so stats_t268.txt, preregistro.txt, tempos.txt, resultado.md e o codigo entram |
| research/tarefas/T-248/outbox/{codigo,tabelas}/** , T-249/outbox/{codigo/**,tabelas/!(out_comp_8).txt,resultado.log.md}, T-257/**, T-259/**, T-263/outbox/{resultado.md,propostas.md,codigo/{roda,stats}-t263.*,tabelas/**}, T-266/** exceto RC-T-266, T-267/** | nulos e ablacoes anteriores; so resultado de T-248 (sentinela), resultado e out_comp_8 de T-249 entram |
| research/tarefas/T-255/**, T-262/**, T-264/**, T-265/** | rodam em paralelo ou sao irmas; nao sao insumo |
| research/tarefas/*/bundle, eventos, projecoes, *.log.md | vistas geradas e copias congeladas |
| research/evidencias/m2-ec-fast-v2-medicao/**, research/evidencias/{compute-ap-v3.cpp,cornacchia-v2.cpp} | teste e codigo de apoio de v2; o objeto e m2_ec_fast_v2.cpp completo |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
