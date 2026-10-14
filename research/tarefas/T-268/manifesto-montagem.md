---
id: montagem:T-268:28580c00-79db-41f6-a664-ef134663829c
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-14
atualizado_em: 2026-10-14
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-268
papel: agente-cientifico
tarefa_sha256: 9d3cf09bdb6b84b07e821194f1ad5b06425b2587b527bc842ba876b1850d8acc
tarefa_contrato_sha256: a90b8d91fdcfbf426b6d0f0fb8b7de309b06745cde6e466f8ca2ee3df6563256
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-268

## Instrucoes

Origem: OP-941. Montagem por cientifico-T268-s1 (etapa 0). Medir, a 1e8, f+(x) (fracao de a_p>0 entre a_p!=0) em faixas de x=|a_p|/(2 sqrt p) de largura 0,01 (100 faixas; 10 faixas de 0,1 por soma) para o a_p do psiE ORIGINAL (m2_ec_psiE.cpp verbatim, regenerado pelo modo ap de nulo-t263.cpp) e para o de v2 (compute_ap_fast_sucessor de m2_ec_fast_v2.cpp), e contar primo a primo as discordancias por tipo (sinal trocado, zero no lugar de valor, valor diferente, e v2 zero onde o original tem valor) com matriz de classes de a_p pelos seis candidatos +-(2s+t), +-(s+2t), +-(t-s) com (s,t) de cornacchia_v2. Previsao algebrica de RC-T-266 pre-registrada com sha256 ANTES de qualquer compilacao e corrida. Atribuicao causal so se a contagem primo a primo sustentar; caso contrario, compatibilidade. T-249 (out_comp_8: 486650 divergencias, 6 nao nulas, 3 com sinal trocado entre original e v2) ja foi lido na montagem: e dado previo e o pre-registro o declara. CRITERIO DE MORTE (front matter da tarefa, aplicado como escrito). Todos os .cpp (m2_ec_psiE.cpp, m2_ec_fast_v2.cpp, nulo-t263.cpp) declarados antes do primeiro build (OP-921). Declarar carga e tempo (OP-440). Afirmacao sobre repositorio nomeia o comando (AGENTS.md 2.10); grep -i -F proibido. Nao afirma novidade matematica; portao de precedencia nao se aplica (a OP-941 registra a busca de duplicata). Nao promover claim. Na entrega, responder se a estrutura abstrata se aplica a outra frente (sim/nao).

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
| objeto:psiE | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | 56570a3d12a93bceb86aed18fa55b28c4e571b5872bdc17ca21465e583706d9f | OBJETO ORIGINAL: m2_ec_psiE.cpp com compute_ap_fast com defeito; .cpp declarado antes do primeiro build (OP-921) |  |
| research.tarefas.t-257.m2-ec-fast-v2 | research/evidencias/m2_ec_fast_v2.cpp | 17b272d51367ecc33fdce4457602d5fb23a19e86d1171607a732e2f8a2b99fb9 | OBJETO V2: sucessor compute_ap_fast_sucessor (v2 + desempate v3); .cpp declarado antes do primeiro build (OP-921) |  |
| research.evidencias.m2-ec-fast-v2.sidecar | research/evidencias/m2_ec_fast_v2.cpp.meta.md | f56162a547124dfa0a58853985c9ea903630c3bce6917f39a4f5196473614690 | sidecar de v2: faixa de validacao, o que nao foi medido |  |
| T-263/nulo-cpp | research/tarefas/T-263/outbox/codigo/nulo-t263.cpp | ff2e76f14e9f08afac8907f8d09e5510fed9946aaf4124f219fe88b85a4088b9 | driver com modo ap (a_p int16 do ORIGINAL em ordem), reutilizado verbatim; .cpp declarado antes do primeiro build (OP-921) | concluida |
| T-263/gera | research/tarefas/T-263/outbox/codigo/gera-copias-t263.js | 67d4cba031914ddb1ac43201dc9e27dbbcbda14b8aaef80eaf534caff323c42d | gerador de psie_nulo.cpp = m2_ec_psiE verbatim + driver | concluida |
| T-266/resultado | research/tarefas/T-266/outbox/resultado.md | ce6623bdd3ac6249e4b49f856e2ff7693a408ff9a6a57396d94976300329c68b | resultado de T-266 (origem da OP-941) | concluida |
| T-266/out-perm | research/tarefas/T-266/outbox/tabelas/out_perm.txt | 929e70647b94ee94de73fde5c6562287cb9ec11950884814a24fc54f482b01b9 | linha DESC: f+ por 10 faixas de x do original (controle positivo) e contagens | concluida |
| T-266/ap-chunks | research/tarefas/T-266/outbox/tabelas/ap_chunks.txt | ecb5434443c3ff5cbb75bafdd3d831224ca9a6231775ee030b4f7bc69143ae91 | contagens pos/neg/zeros por pedaco do original (controle positivo) | concluida |
| T-266/prereg | research/tarefas/T-266/outbox/tabelas/preregistro.txt | 27bb1d66775be57cf5509cb9fd868b3125482f270407aac516f03f1b7549b291 | pre-registro de T-266 (modelo de formato) | concluida |
| T-266/roda | research/tarefas/T-266/outbox/codigo/roda-t266.sh | 6f4a43ce4f0879e4e8aee4632771b17f673a05d06b67d7223c7d251320d056ea | lancador 40 pedacos + carga/tempo OP-440 (modelo) | concluida |
| T-266/tempos | research/tarefas/T-266/outbox/tabelas/tempos.txt | 49b6764b1621be865ae36a8d3596a58e64552c4abde6ad0f1cff71c2af8961d5 | tempo do original a 1e8 (custo da fase ap) | concluida |
| RC-T-266 | research/revisoes/RC-T-266-t-266-r-fora-do-nulo-de-permutacao-criterio-nao-dispara-sust.md | 85c40acb96ce11a7bf8c1c0d8481fd103ed126d1c928290c47fef55c1d16da72 | parecer de T-266: juizo algebrico sobre x=1/2 (s,t>=0) |  |
| OP-941 | research/oportunidades/OP-941-comparar-f-x-do-psie-original-com-v2-previsao-1-2-em-x-1-2-e.md | 59efcebd14bd78af5629254fc342162cec0f2dc1fadf6358277196558bbbcafc | oportunidade de origem: hipotese, custo, criterio de morte |  |
| T-249/resultado | research/tarefas/T-249/outbox/resultado.md | d99478a667b2b04cbf37b97d96ac83a3aebd3fb0b9cf7f0f3a57e78de29d703b | ablacao anterior: contagens de divergencia orig x v2 a 1e8 (dado previo; declarado, nao independente da predicao) | concluida |
| T-249/out-comp-8 | research/tarefas/T-249/outbox/tabelas/out_comp_8.txt | c2afe2dec30818ec5f64310f207a3c0995acd44c58823ce87cfeeece113bf407 | linhas VAR: divergencia, errado_nao_nulo, sinal_trocado por variante a 1e8 (dado previo) | concluida |
| T-257/resultado | research/tarefas/T-257/outbox/resultado.md | 73924e4690adfd65b2755a0c8e711da8adf85d1c0292391cf613aa55c6eeb18c | validacao de v2 sucessor: forca bruta ate 4e5, mu a 1e8 | concluida |
| T-257/out-s8 | research/tarefas/T-257/outbox/tabelas/out_s8.txt | 236b09d7a9ea68b8ba8f4b42fe0fdce26eee7a41db3e6c0b65baafba1aa2e30b | saida de v2 sucessor a 1e8 (controle de mu de v2) | concluida |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-249/outbox/tabelas/{out_var_*,out_nulo_*,out_comp_6,out_comp_7,diff_*,carga_*,stats,preregistro*,gera-copias}.*, T-249/outbox/codigo/** | ablacao de T-249: so o resultado e out_comp_8 (divergencias a 1e8) entram; demais sao nulos, variantes e procedimento |
| research/tarefas/T-257/outbox/codigo/**, T-257/outbox/tabelas/{teste_4e5_*,diff_*,verbatim,carga_8_antes,out_s8_v2}.txt, T-257/outbox/propostas.md | m2_ec_fast_v2.cpp ja entra pela copia em research/evidencias (bytes identicos segundo o sidecar); demais sao testes de T-257 ate 4e5 |
| research/tarefas/T-259/**, T-263/outbox/{resultado.md,propostas.md,codigo/{roda,stats}-t263.*,tabelas/**}, T-258/**, T-256/**, T-248/**, T-252/**, T-235/**, T-239/**, T-246/**, T-260/**, T-261/**, T-245/** | nulos e ablacoes anteriores; T-263 entra so por nulo-t263.cpp e gera-copias-t263.js; resultados de T-239/T-246/T-260 chegam resumidos no sidecar de v2 |
| research/tarefas/T-266/outbox/{propostas.md,resultado.log.md,codigo/perm-t266.cpp,tabelas/{carga,congelamento,gera-copias.log}.*} | perm-t266.cpp e permutacao de rotulos (outra pergunta); demais sao procedimento ou historico |
| research/tarefas/T-255/**, T-262/**, T-264/**, T-265/**, T-267/** | rodam em paralelo ou sao irmas; nao sao insumo |
| research/tarefas/*/bundle, eventos, projecoes, *.log.md | vistas geradas e copias congeladas |
| research/evidencias/m2-ec-fast-v2-medicao/**, research/evidencias/{compute-ap-v3.cpp,cornacchia-v2.cpp} | teste e codigo de apoio de v2; o objeto e m2_ec_fast_v2.cpp completo |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
