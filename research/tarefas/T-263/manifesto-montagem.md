---
id: montagem:T-263:15755ad7-f2cf-476e-9cc8-03a4568f3130
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-14
atualizado_em: 2026-10-14
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-263
papel: agente-cientifico
tarefa_sha256: f7f7323e6bb5050217ebe7edba9cccdab5fc85ad10b25c6df998510381f74c76
tarefa_contrato_sha256: 7d00428bdfc757bd534455e263e8b3aac0ed366806b9e5ad0ffb8ca7f7ccbc0d
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-263

## Instrucoes

Proposta pelo executor de T-259, confirmada por critico-T259-s1. Motivo declarado: T-259 mostra que o original esta fora do nulo simetrico, mas esse nulo destroi o vies de sinal (a_p>0: 1440485, a_p<0: 953387 [relato: tabelas/out_nulo.txt, linha G1b]), entao nao separa 'vies de sinal' de 'estrutura de sinal / erro de magnitude'; o nulo com vies faz essa separacao CRITERIO DE MORTE: a leitura 'o vies medio de sinal de a_p do original explica o theta publicado' e abandonada se theta_psiE do original a 10^8 (1.5001) cair fora de [p2,5;p97,5] desse nulo com vies (fonte: tabelas da outbox) NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Montagem por cientifico-T263-s1 (etapa 0): re-medicao computacional (nulo de sinais com vies P(+)=pos/(pos+neg) do original, |a_p| e zeros do original preservados), M>=1000; nao afirma novidade matematica; portao de precedencia nao se aplica. Controle positivo: seed 0 reproduz resumo.tsv de T-248. Linguagem: compativel/incompativel com o nulo; nada sobre GRH; nao promover claim. Todos os .cpp declarados antes do primeiro build (OP-921). Declarar carga e tempo (OP-440). Afirmacao sobre repositorio nomeia o comando (AGENTS.md 2.10); grep -i -F proibido. Pre-registro com sha256 antes de rodar. Se o criterio de morte disparar, entregar em resultado_entregue e deixar o revisor-critico praticar a transicao terminal. Na entrega, responder: a estrutura abstrata aplica-se a outra frente? sim/nao.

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
| RC-T-259 | research/revisoes/RC-T-259-t-259-resultado-reproduzido-conclusao-limitada-corretamente-.md | d6d292ff12e96223a728e3fe6dbfdf3c44690e507d7eea00da76b48c7ff37301 | parecer de T-259 |  |
| T-259/nulo-cpp | research/tarefas/T-259/outbox/codigo/nulo-t259.cpp | ea4b92db46c363c2332fff0b1b6f04b0dd2ea112feca3d4953184348e9f403f8 | driver do nulo simetrico FIX/MT de T-259 (modelo a adaptar); .cpp declarado antes do primeiro build (OP-921) | concluida |
| T-259/gera | research/tarefas/T-259/outbox/codigo/gera-copias-t259.js | 8599c137d99e1aa824c56ac241417ea0c5f7999f77faaf36ca7e16dd0a2359aa | gerador de psie_nulo.cpp (modelo) | concluida |
| T-259/roda | research/tarefas/T-259/outbox/codigo/roda-t259.sh | 0197029e313a7a749adee86f7703fbbe4a9cb8b61522355a62a4495762678042 | lancador 40 pedacos + carga/tempo OP-440 (modelo) | concluida |
| T-259/stats | research/tarefas/T-259/outbox/codigo/stats-t259.js | 07ff321002bda172d0b9fe735ae0bf8a9542a578c0e96f4120a2e242bd5153b9 | estatistica: quantil tipo 7, bootstrap (modelo) | concluida |
| T-259/resultado | research/tarefas/T-259/outbox/resultado.md | e6b8af81b5f16fe6c9ce6e67a20939900414624f6b61fbdfac319925281379fd | resultado de T-259: nulo simetrico do original | concluida |
| T-259/prereg | research/tarefas/T-259/outbox/tabelas/preregistro.txt | 435eac5a6de76909a64b2457eb3b789b3dc1327a3fd5ed34e3790b57df46212f | pre-registro de T-259 (modelo) | concluida |
| T-259/stats-saida | research/tarefas/T-259/outbox/tabelas/stats_t259.txt | 8e9b73171e73e41c02831c92ae9fe50a136a77fd6d47d9f94c01fd439e1377f6 | quantis do nulo simetrico (FIX 10^8 theta_psiE) | concluida |
| T-259/propostas | research/tarefas/T-259/outbox/propostas.md | f38a9e8ebd76af3c2f7589f7be0a01b9b4873508edb8034515d7558df6cc9f63 | proposta origem de T-263 | concluida |
| T-258/nulo-cpp | research/tarefas/T-258/outbox/codigo/nulo-t258.cpp | 1924e031cf69e7282999339364e75a19884716df81e1465981e3e21e4cdecef8 | driver com f (variante de poder); .cpp declarado antes do primeiro build (OP-921) | concluida |
| T-258/resultado | research/tarefas/T-258/outbox/resultado.md | a581424104c142753ddc920bd57e703e8361cea5fcbf2a425c8d615b137dc1c2 | resultado de T-258 | concluida |
| T-258/stats-saida | research/tarefas/T-258/outbox/tabelas/stats_t258.txt | c299294f393a805f695909c747895d3578c0ac09365f66696ba06d13fe8cb6df | quantis de T-258 | concluida |
| T-256/resultado | research/tarefas/T-256/outbox/resultado.md | 1e9fce90a315181ba3e20df0205764bcfc96f521aefb427da886419dd7000119 | resultado de T-256 | concluida |
| T-248/resultado | research/tarefas/T-248/outbox/resultado.md | e3ead0d39a13cd427eb4fb049c7cee1303a2ddebdc102a3be3161d7eebf2d396 | resultado de T-248: theta do original, sentinela | concluida |
| T-248/resumo | research/tarefas/T-248/outbox/tabelas/resumo.tsv | 6a2fce31cb372498a523101ba36d11bcb180347b5ee12b8266af85e0699eb7de | theta do original por escala (controle positivo) | concluida |
| T-252/resultado | research/tarefas/T-252/outbox/resultado.md | b53e02abd8e31d88b45120cccf9588a258e652b1215fac92577ccf6bba7db79d | nulo FIX de mu (modelo) | concluida |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-255/**, research/tarefas/T-257/**, research/tarefas/T-262/**, research/tarefas/T-264/** | rodam em paralelo ou sao irmas; nao sao insumo do nulo com vies |
| research/tarefas/T-239/**, research/tarefas/T-235/** | v2 e cornacchia_v2: esta tarefa mede o ORIGINAL |
| research/tarefas/T-258/outbox/tabelas/out_poder_*.txt, T-258/outbox/codigo/{gera-copias,roda,stats}, T-258/outbox/propostas.md | saidas brutas e codigo irmao de T-258; resultado.md, nulo-t258.cpp e stats_t258.txt entram |
| research/tarefas/T-259/outbox/tabelas/{ap_chunks,carga,congelamento,gera-copias.log,tempos,out_nulo}.txt | out_nulo.txt (462748 bytes) estoura o teto do bundle; a linha G1b esta reproduzida em stats_t259.txt (comando: grep ^G1b stats_t259.txt); demais sao procedimento |
| research/tarefas/T-256/outbox/codigo/**, T-256/outbox/tabelas/**, T-256/outbox/propostas.md | T-259 ja e o modelo adaptado de T-256; resultado.md entra |
| research/tarefas/T-248/outbox/tabelas/ (demais), T-248/outbox/codigo/** | nao sao insumo; resumo.tsv entra |
| research/tarefas/T-249/**, research/tarefas/T-252/outbox/{tabelas,codigo,propostas.md} | ablacao e mu a 10^9; fora do escopo |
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
