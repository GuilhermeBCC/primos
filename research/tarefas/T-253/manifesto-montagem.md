---
id: montagem:T-253:403e32e1-316d-428c-8ad2-4d9f68719b27
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-14
atualizado_em: 2026-10-14
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-253
papel: agente-cientifico
tarefa_sha256: 22737ec722043258a7fcaf4ab0b35956181428a9ed79487f1adc8b23d1f28eb0
tarefa_contrato_sha256: 53bdc7834d1e56238a8d41b7492d0ad30e01c43dd13360ad39e9da685d04e53b
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-253

## Instrucoes

Montagem por cientifico-T253-s1 (etapa 0): re-medicao computacional, sem afirmacao de novidade matematica; portao de precedencia nao se aplica. Todos os .cpp declarados nesta tabela antes do primeiro build (OP-921). Scratch em tmpdir. Pre-registrar antes de compilar. Medir carga (OP-440). Proposta pelo executor de T-252, confirmada por critico-T252-s1. Motivo declarado: T-252 mostrou que as replicas LEG de T-245/T-250 sao correlacionadas; o p95 de T-245 precisa ser recalculado sem esse defeito (a 10^7 o piloto de T-252 ja indica mu(v2) abaixo do p95 de FIX, M=400, nao e resultado de T-245) CRITERIO DE MORTE: falha se mu(v2) em alguma escala ficar acima do p95 tipo 7 de FIX com M>=1000 NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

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
| artefato:research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a | OBJETO: m2_ec_logdetrend original (cabeca do nulo); .cpp declarado antes do primeiro build (OP-921); T-211 concluida | concluida |
| artefato:research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | 5642275fe52d5c5544eaf0a1da4e1e1d815b8585cae920dddc09c38fc8726327 | compute_ap_fast_v2; .cpp declarado antes do primeiro build (OP-921) | falhou |
| artefato:research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | 82eb6a18f8195947749a5780808fa0ca638d624c27feb589c979b7eee03dbaa0 | cornacchia_v2, dependencia de v2; .cpp declarado antes do primeiro build (OP-921); T-235 concluida | concluida |
| artefato:research/tarefas/T-252/outbox/codigo/nulo-t252.inc | research/tarefas/T-252/outbox/codigo/nulo-t252.inc | ffcd6491a5a2a899df2af486109b6939429decda75fb46f6af5db769d7274589 | driver do nulo com familias LEG/FIX/MT (usar FIX); T-252 concluida | concluida |
| artefato:research/tarefas/T-252/outbox/codigo/gera-copias-t252.js | research/tarefas/T-252/outbox/codigo/gera-copias-t252.js | 4cbb91b5dc2f86f2e247006f61c898a98619aa7d852e514c4d435939b329c0ef | gerador de nulo.cpp | concluida |
| artefato:research/tarefas/T-252/outbox/codigo/stats-t252.js | research/tarefas/T-252/outbox/codigo/stats-t252.js | 2f67d1505a7ae6ff404de146fe7f1bb93f25fb8b473dc930968adb15ffd35e46 | estatistica p95 tipo 7, bootstrap, posicao | concluida |
| artefato:research/tarefas/T-252/outbox/codigo/roda-t252.ps1 | research/tarefas/T-252/outbox/codigo/roda-t252.ps1 | f0cc64996ecdc2a93bc909c0db7cd93130fba02167483d2dd1daa3b4d55b7277 | lancador com medicao de carga (OP-440) | concluida |
| artefato:research/tarefas/T-252/outbox/resultado.md | research/tarefas/T-252/outbox/resultado.md | b53e02abd8e31d88b45120cccf9588a258e652b1215fac92577ccf6bba7db79d | resultado de T-252 (FIX a 10^9; defeito de semente) | concluida |
| artefato:research/tarefas/T-252/outbox/tabelas/preregistro.txt | research/tarefas/T-252/outbox/tabelas/preregistro.txt | a75c7fa883ea0b7047127bcd0a0955359ac146ce68c44df4c97a1a2426205fc2 | modelo de pre-registro | concluida |
| artefato:research/tarefas/T-252/outbox/tabelas/stats_t252.txt | research/tarefas/T-252/outbox/tabelas/stats_t252.txt | 207c10ecd7b9891b4ca120399edab481f5243f2afb3e123488bc4de2f8559a8d | estatisticas de T-252 a 10^9 | concluida |
| artefato:research/tarefas/T-252/outbox/tabelas/out7.txt | research/tarefas/T-252/outbox/tabelas/out7.txt | e0e7c361bd5c2ac1026d14736fbda5371a5459ce91e1f08c1e3dc711909dc221 | piloto FIX a 10^7 (M=400) de T-252 | concluida |
| artefato:research/tarefas/T-245/outbox/resultado.md | research/tarefas/T-245/outbox/resultado.md | 505801433e4786674d83b007b2ff47b4adcac43e1e5178d2d4b1313f98b8ab9e | OBJETO: resultado de T-245 (conclusoes a reavaliar) | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/stats.txt | research/tarefas/T-245/outbox/tabelas/stats.txt | 860960143554e1adf0f7bc1da0ad8f677ba1f275918a1a57343180207af50cbd | p95 correlacionado (LEG, 40 replicas) de T-245 a 10^7 e 10^8 | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/out_nulo_7.txt | research/tarefas/T-245/outbox/tabelas/out_nulo_7.txt | 225b34973c3fbcd8093752f1faba62f325c8d5cf4c988418693ea52bf5183770 | saida bruta do nulo de T-245 a 10^7 | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/out_nulo_8.txt | research/tarefas/T-245/outbox/tabelas/out_nulo_8.txt | d6491c9e7647e908c1b565e8af29fa49858f2f5b581d7f596a5633c1c42dfcc5 | saida bruta do nulo de T-245 a 10^8 | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/preregistro.txt | research/tarefas/T-245/outbox/tabelas/preregistro.txt | e652d6680b1d92249ded1ebae18c78c567c3c93ca44e3ac54aa1d98ea7bf9304 | pre-registro de T-245 | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/out_logd_v2_6.txt | research/tarefas/T-245/outbox/tabelas/out_logd_v2_6.txt | e515c60a7d59eab0dde932ac02815fc77aed19c5c9c5690c8cdffc13cc03cfe3 | mu(v2) a 10^6 de T-245 (nao ha nulo a 10^6 em T-245) | concluida |
| artefato:research/tarefas/T-245/outbox/codigo/stats.js | research/tarefas/T-245/outbox/codigo/stats.js | fbfef8ccd0457299205e7b0c2e34085ed33e14f8828c6fbaa11d865acc73b42c | estatistica de T-245 | concluida |
| OP-931 | research/oportunidades/OP-931-nulo-main-inc-de-t-245-t-249-t-250-semeia-fluxos-deslocados-.md | c9996d20a45dfe162c7de6bcd7d335e4f2c1da27f988f2438af280a4d040e31d | oportunidade de origem | |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-250/** | driver identico em T-245; defeito ja medido em T-252; nao e insumo |
| research/tarefas/T-249/** | T-249 usou o mesmo nulo; reavaliar T-249 vai como PROPOSTA, fora do escopo |
| research/tarefas/T-245/outbox/tabelas/ (demais: out_fast_*, out_logd_orig_*, out_logd_v2_7/8, out_oraculo_*, impedimento-etapa0.txt, carga_8_antes.txt) | nao sao insumo da comparacao do nulo; mu(v2) a 10^7 e 10^8 esta em stats.txt (seed0) |
| research/tarefas/T-245/outbox/codigo/ (gera-copias.js, nulo-main.inc, oraculo-main.inc, roda.sh) | codigo do nulo correlacionado, substituido pelo de T-252 |
| research/tarefas/T-252/outbox/tabelas/ (demais: out_nulo_9.txt, carga_9.txt, tempos_9.txt, gera-copias*) | 10^9, fora das escalas desta tarefa |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
