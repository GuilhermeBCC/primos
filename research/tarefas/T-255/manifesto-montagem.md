---
id: montagem:T-255:8f03130c-1830-4c71-9ced-4e957bad415e
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-14
atualizado_em: 2026-10-14
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-255
papel: agente-cientifico
tarefa_sha256: 85b2de4baf4ae11085d8a965ec43bd1316ceac68e70b517d5a872d0690663671
tarefa_contrato_sha256: 150d2b4890d1dab6b5ca66dd3dcd250ee22a935c3710941b1da7b822030e03e6
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-255

## Instrucoes

Ordem direta do dono (Guilherme): 'continue' com OP-932, OP-928, OP-899 (2026-10-14). Origem: OP-932. Base: T-245, T-252 (nulo FIX), T-253 (só mu), T-254. Pré-registro com sha256 antes de rodar; manifesto com origem_estado de todos os .cpp antes do primeiro build (OP-921). Scratch em tmpdir; g++; sem python.

Montagem por cientifico-T255-s1 (etapa 0): re-medicao computacional (theta_lin por replica no nulo FIX), sem afirmacao de novidade matematica; portao de precedencia nao se aplica. Todos os .cpp declarados nesta tabela antes do primeiro build (OP-921), com origem_estado. Scratch em tmpdir; g++; sem python. Pre-registrar (sha256 LF) antes de compilar. Medir carga (OP-440). O nulo FIX e re-executado com driver estendido (nulo-t252.inc + funcao de theta por replica); theta_lin do original e de v2 vem das tabelas de T-245 (4 casas impressas), nao sao re-medidos. Criterio de morte (tarefa.md): abandonar 'theta nao discrimina' se |theta_lin(orig)-theta_lin(v2)| > p95 de |theta_lin - mediana| do nulo FIX M>=1000 a 10^7 ou 10^8.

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
| artefato:research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a | cabeca do nulo (funcoes de m2_ec_logdetrend); .cpp declarado antes do primeiro build (OP-921); T-211 concluida | concluida |
| artefato:research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | 82eb6a18f8195947749a5780808fa0ca638d624c27feb589c979b7eee03dbaa0 | cornacchia_v2; .cpp declarado antes do primeiro build (OP-921); T-235 concluida | concluida |
| artefato:research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | 5642275fe52d5c5544eaf0a1da4e1e1d815b8585cae920dddc09c38fc8726327 | compute_ap_fast_v2; .cpp declarado antes do primeiro build (OP-921); T-239 estado falhou | falhou |
| artefato:research/tarefas/T-252/outbox/codigo/nulo-t252.inc | research/tarefas/T-252/outbox/codigo/nulo-t252.inc | ffcd6491a5a2a899df2af486109b6939429decda75fb46f6af5db769d7274589 | driver do nulo FIX (base a estender); T-252 concluida | concluida |
| artefato:research/tarefas/T-252/outbox/codigo/gera-copias-t252.js | research/tarefas/T-252/outbox/codigo/gera-copias-t252.js | 4cbb91b5dc2f86f2e247006f61c898a98619aa7d852e514c4d435939b329c0ef | gerador de nulo.cpp (base) | concluida |
| artefato:research/tarefas/T-252/outbox/codigo/stats-t252.js | research/tarefas/T-252/outbox/codigo/stats-t252.js | 2f67d1505a7ae6ff404de146fe7f1bb93f25fb8b473dc930968adb15ffd35e46 | estatistica p95 tipo 7 / bootstrap de mu (base) | concluida |
| artefato:research/tarefas/T-253/outbox/codigo/roda-t253.ps1 | research/tarefas/T-253/outbox/codigo/roda-t253.ps1 | 75e220da03a45f6c53a5afaba604f57762785c7a0f94bc56d2c959073c18371e | lancador com medicao de carga (OP-440); T-253 concluida | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/out_logd_orig_7.txt | research/tarefas/T-245/outbox/tabelas/out_logd_orig_7.txt | a3accceac2d0ba810e48920b422d87688517bb688b5c4097dda78191ba0a2240 | theta_lin do original a 10^7 (LINEAR); T-245 concluida | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/out_logd_orig_8.txt | research/tarefas/T-245/outbox/tabelas/out_logd_orig_8.txt | c0d501a9e94f193a6be89a01a8a1b8e3cf6a37a73e0c36df86829b628dd82f62 | theta_lin do original a 10^8 | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/out_logd_v2_7.txt | research/tarefas/T-245/outbox/tabelas/out_logd_v2_7.txt | d1f53cf288c8812dcc34b6146e22963d9e46b24aca9f5d940fa008ef8299d2b8 | theta_lin de v2 a 10^7 | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/out_logd_v2_8.txt | research/tarefas/T-245/outbox/tabelas/out_logd_v2_8.txt | cba8e418c43b8660c01a25dce6027e1d64861541fc98e4f27617694c74075ee9 | theta_lin de v2 a 10^8 | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/stats.txt | research/tarefas/T-245/outbox/tabelas/stats.txt | 860960143554e1adf0f7bc1da0ad8f677ba1f275918a1a57343180207af50cbd | sd/p95 de theta_lin do nulo LEG de T-245 (a revisar) | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/out_nulo_7.txt | research/tarefas/T-245/outbox/tabelas/out_nulo_7.txt | 225b34973c3fbcd8093752f1faba62f325c8d5cf4c988418693ea52bf5183770 | saida do nulo LEG de T-245 a 10^7 (SEED 0 e replicas) | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/out_nulo_8.txt | research/tarefas/T-245/outbox/tabelas/out_nulo_8.txt | d6491c9e7647e908c1b565e8af29fa49858f2f5b581d7f596a5633c1c42dfcc5 | saida do nulo LEG de T-245 a 10^8 | concluida |
| artefato:research/tarefas/T-253/outbox/tabelas/stats_prim_7.txt | research/tarefas/T-253/outbox/tabelas/stats_prim_7.txt | 4c077b511cb5dea204ff031036232dd01c6950a253d3e134d3ffabdd9818778b | controle cruzado: mu FIX M=1000 a 10^7 (mean, sd, p95) | concluida |
| artefato:research/tarefas/T-253/outbox/tabelas/stats_prim_8.txt | research/tarefas/T-253/outbox/tabelas/stats_prim_8.txt | 4225def31ac5ebeb3aa7ab9cebe787a0b465a766f8a6234c49c0f4f517aa05af | controle cruzado: mu FIX M=1000 a 10^8 | concluida |
| OP-932 | research/oportunidades/OP-932-sd-de-theta-no-nulo-de-t-245-foi-medido-com-replicas-correla.md | 24c88d1353de30771930209adf299adb7ed38765df09a0bf4007cb28a350a8ca | oportunidade de origem |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-253/outbox/tabelas/out_nulo_7.txt, out_nulo_8.txt (406911 e 413047 bytes) | estouraria o teto de 1.000.000 bytes do bundle; o controle cruzado usa so stats_prim_7/8 (mean, sd, p95 de mu FIX) |
| research/tarefas/T-253/** (demais) | nulo FIX de mu e re-executado aqui |
| research/tarefas/T-245/** (demais: gera-copias.js, nulo-main.inc, oraculo-*, out_fast_*, out_oraculo_*, preregistro.txt, resultado.md) | nulo correlacionado e drivers de T-245 (defeito medido em T-252); nao sao insumo; so as tabelas de theta e do nulo LEG entram |
| research/tarefas/T-250/**, T-249/**, T-254/** | fora do escopo desta tarefa (nao tocam theta_lin) |
| research/tarefas/T-252/outbox/tabelas/**, resultado.md, roda-t252.ps1 | 10^9 fora das escalas; lancador substituido por roda-t253.ps1 |
| research/tarefas/T-239/**, T-235/**, T-211/** (demais arquivos) | apenas os .cpp declarados sao insumo |
| research/tarefas/T-256/**, T-257/** | tarefas paralelas, nao insumo |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
