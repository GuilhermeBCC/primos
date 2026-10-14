---
id: montagem:T-262:3c68d097-0424-4804-975f-15e2f53f8804
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-14
atualizado_em: 2026-10-14
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-262
papel: agente-cientifico
tarefa_sha256: 55284ccd189bc5394fb57e05c1008e5c551d55ef91001fdb992afea6b794cf0b
tarefa_contrato_sha256: 6e1b277042e5e41b2ba69bdba9593dab8208f52ca70af9905adffbf5284732a4
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-262

## Instrucoes

Proposta pelo executor de T-255, confirmada por critico-T255-s1. Motivo declarado: T-255 mede so a dispersao de theta sob nulo e compara com um unico delta (uma realizacao de orig e v2, 4 casas); delta <= p95D e ausencia de evidencia de discriminacao, nao medida de potencia. theta_lin subtrai mu*pi, entao a deriva linear deve ser quase invisivel a ele; isto e leitura do metodo, nao medida (cf. resultado.md de T-255 secao 8). CRITERIO DE MORTE: falha se, para mu_inj igual ao mu(original) de T-245, a fracao for acima de 5 por cento em alguma escala (theta discrimina a deriva) ou se, em todas as mu_inj da grade, a fracao ficar dentro de 3 pontos percentuais da fracao sem deriva (theta e cego a deriva linear por construcao; "nao discrimina" passa de ausencia de evidencia a propriedade medida). NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Montagem por cientifico-T262-s1 (etapa 0): re-medicao computacional (potencia de theta_lin com deriva injetada), sem afirmacao de novidade matematica; portao de precedencia nao se aplica. Todos os .cpp declarados nesta tabela antes do primeiro build (OP-921). Scratch em tmpdir; g++; sem python; sem git add/stash/checkout. Pre-registrar (sha256 LF) antes de compilar. Medir carga (OP-440). O nulo FIX e re-executado com driver estendido de T-255 (nulo-t255.inc) que injeta deriva por primo; o limiar p95D vem de T-255 stats_7/8 (0,28207 a 10^7; 0,18456 a 10^8) e e recomputado dos theta base. Declarar como a saturacao de theta_lin no teto 1,2000 da grade de alpha (OP-933) afeta a medida. Critério de morte (tarefa.md) aplicado como escrito. Se o criterio de morte disparar, entregue em resultado_entregue e deixe o revisor-critico praticar a transicao terminal.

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
| artefato:research/tarefas/T-255/outbox/codigo/nulo-t255.inc | research/tarefas/T-255/outbox/codigo/nulo-t255.inc | e1193ad0113f4dddf11ad7a59ff3351a3368640547ce763f0abc4018a11c4883 | driver FIX com theta por replica (base a estender); T-255 concluida | concluida |
| artefato:research/tarefas/T-255/outbox/codigo/gera-copias-t255.js | research/tarefas/T-255/outbox/codigo/gera-copias-t255.js | 0dfd19b2812fcc0ea5e1cb27caefca262537d756660a2eac82523a2f535590a6 | gerador de nulo.cpp (base) | concluida |
| artefato:research/tarefas/T-255/outbox/codigo/stats-t255.js | research/tarefas/T-255/outbox/codigo/stats-t255.js | ab10d7638bafa47778c55163eda9f161e4002a8e9ced602801716f64c549d0d0 | estatistica p95 tipo 7 / bootstrap (base) | concluida |
| artefato:research/tarefas/T-255/outbox/codigo/roda-t255.js | research/tarefas/T-255/outbox/codigo/roda-t255.js | 4f0ba78ae02e8a616a93583a657e90335d7516c75f4b3eba667f39a5fd947261 | lancador com medicao de carga (OP-440) (base) | concluida |
| artefato:research/tarefas/T-255/outbox/resultado.md | research/tarefas/T-255/outbox/resultado.md | 3e0f1797f77e21bbf4118a1edcff38ddc70aff93dc37043c217ec14cb16c9708 | resultado de T-255: p95D, saturacao, SEED0 | concluida |
| artefato:research/tarefas/T-255/outbox/tabelas/stats_7.txt | research/tarefas/T-255/outbox/tabelas/stats_7.txt | 943fef56b7a15a132e773fadadafa1a4e91e6971aa731fef59737558c7855c94 | p95D de T-255 a 10^7 (limiar do criterio) | concluida |
| artefato:research/tarefas/T-255/outbox/tabelas/stats_8.txt | research/tarefas/T-255/outbox/tabelas/stats_8.txt | e9e63983bcc50aef5bec98473ac1c8a0578311dd907e89de18199d892f8c7b81 | p95D de T-255 a 10^8 (limiar do criterio) | concluida |
| artefato:research/tarefas/T-255/outbox/tabelas/out_nulo_7.txt | research/tarefas/T-255/outbox/tabelas/out_nulo_7.txt | a5170a3976b85f68dbc3302d5121aebf224ff8823e86e477de8a60ccf64af54e | theta_lin e mu FIX por semente a 10^7 (controle cruzado do caso sem deriva) | concluida |
| artefato:research/tarefas/T-255/outbox/tabelas/out_nulo_8.txt | research/tarefas/T-255/outbox/tabelas/out_nulo_8.txt | 5bcbe77fc567930ad6227ea014cbf5c14ce420c12e570c1380ebf7ec61834faf | theta_lin e mu FIX por semente a 10^8 (controle cruzado do caso sem deriva) | concluida |
| artefato:research/tarefas/T-255/outbox/tabelas/preregistro.txt | research/tarefas/T-255/outbox/tabelas/preregistro.txt | 5dc212cd8bf62e4e01731a3f5d74ea8f4086d65f6920f88279f0069af96c7e27 | pre-registro de T-255 (formato de referencia) | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/out_logd_orig_7.txt | research/tarefas/T-245/outbox/tabelas/out_logd_orig_7.txt | a3accceac2d0ba810e48920b422d87688517bb688b5c4097dda78191ba0a2240 | mu_linear do original a 10^7 (0,12569862) | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/out_logd_orig_8.txt | research/tarefas/T-245/outbox/tabelas/out_logd_orig_8.txt | c0d501a9e94f193a6be89a01a8a1b8e3cf6a37a73e0c36df86829b628dd82f62 | mu_linear do original a 10^8 (0,12655748) | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/out_logd_v2_7.txt | research/tarefas/T-245/outbox/tabelas/out_logd_v2_7.txt | d1f53cf288c8812dcc34b6146e22963d9e46b24aca9f5d940fa008ef8299d2b8 | theta_lin de v2 a 10^7 | concluida |
| artefato:research/tarefas/T-245/outbox/tabelas/out_logd_v2_8.txt | research/tarefas/T-245/outbox/tabelas/out_logd_v2_8.txt | cba8e418c43b8660c01a25dce6027e1d64861541fc98e4f27617694c74075ee9 | theta_lin de v2 a 10^8 | concluida |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-255/outbox/tabelas/out_nulo_7_rep.txt, out_nulo_8_rep.txt, carga_*.txt, tempos_*.txt, gera-copias.log, preregistro.sha256.txt, propostas.md | repeticao de determinismo e instrumentacao de T-255; o controle cruzado usa so out_nulo_7/8.txt; propostas.md de T-255 e a origem de T-262 (tarefa.md) |
| research/tarefas/T-245/** (demais), T-252/**, T-253/** | nulo correlacionado/mu so; o driver e a cabeca vem de T-255; T-211/T-235/T-239 entram so pelos .cpp |
| research/tarefas/T-249/**, T-250/**, T-254/**, T-256/**, T-257/** | fora do escopo |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
