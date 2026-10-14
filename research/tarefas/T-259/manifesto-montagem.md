---
id: montagem:T-259:74ef9b23-49fb-47a7-b3c8-cda54d71368d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-14
atualizado_em: 2026-10-14
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-259
papel: agente-cientifico
tarefa_sha256: ba401dc8fa47e7147075881febfeff9f3ef98da109c1453324797af4a4b72146
tarefa_contrato_sha256: 6ca454427f8e9a1aa2147bdce646ddb4ebec746f664f59ea309dd8ce954b719b
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-259

## Instrucoes

Proposta pelo executor de T-256, confirmada por critico-T256-s1. Motivo declarado: T-256 mostra que os theta de v2 cabem num nulo de soma de media zero; falta o mesmo teste para o original, que e o numero que o documento publicou (psi_E 1.500 vs p97,5 do nulo de v2 a 10^8 [relato: tabelas/stats_t256.txt, linha FIX 10^8 theta_psiE], mas |a_p| do original e outro: nao comparavel sem medir) CRITERIO DE MORTE: a leitura 'o theta 1,500 publicado e efeito de a_p com sinal/magnitude defeituosos, nao de soma de media zero' e abandonada se theta_psiE do original a 10^8 (1.5001 em T-248 resumo.tsv) cair dentro de [p2,5;p97,5] do nulo do original (fonte: tabelas da outbox) NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Montagem por cientifico-T259-s1 (etapa 0): re-medicao computacional (nulo de sinais), nao afirma novidade matematica; portao de precedencia nao se aplica. Entrega: theta_S1, theta_psiE, theta_S3 do psiE ORIGINAL (compute_ap_fast de m2_ec_psiE.cpp, sem v2) a 10^7 e 10^8 contra nulo FIX (sinais sorteados, |a_p| do original preservado, incluindo os zeros: ~50% inertes + sentinela de falha) M>=1000; controle positivo: seed 0 reproduz resumo.tsv de T-248 (orig). Pergunta: o theta publicado (1.423, 1.500, 0.918) vem da censura/sinal defeituoso (fora do nulo) ou e compativel com acaso? Linguagem: compativel/incompativel com o nulo; nada sobre GRH; nao promover claim. Todos os .cpp acima declarados antes do primeiro build (OP-921). Declarar carga e tempo (OP-440). Afirmacao sobre repositorio nomeia o comando (AGENTS.md 2.10); grep -i -F proibido. Pre-registro com sha256 antes de rodar.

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
| objeto:psiE | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | 56570a3d12a93bceb86aed18fa55b28c4e571b5872bdc17ca21465e583706d9f | OBJETO: m2_ec_psiE.cpp com compute_ap_fast ORIGINAL (main, snapshots, regressao theta); .cpp declarado antes do primeiro build (OP-921) |  |
| artefato:T-256/nulo-cpp | research/tarefas/T-256/outbox/codigo/nulo-t256.cpp | 8150ee8efe2029d06e7e865f89b65ec57737d4087487a34344ae8d92dcf1f190 | driver do nulo FIX/MT de T-256 (modelo a adaptar); .cpp declarado antes do primeiro build (OP-921) | concluida |
| artefato:T-256/gera | research/tarefas/T-256/outbox/codigo/gera-copias-t256.js | 66fadbd394e21a50e4168eaa10ac5de6a67c3fa7b1fc0a8221465d5514130eb4 | gerador de copia psie_nulo.cpp (modelo) | concluida |
| artefato:T-256/roda | research/tarefas/T-256/outbox/codigo/roda-t256.sh | 3a3c43b7895eb03bd782d648438d1be793d530c9566419c6571c8e8497f626df | lancador 40 pedacos + carga/tempo OP-440 (modelo) | concluida |
| artefato:T-256/stats | research/tarefas/T-256/outbox/codigo/stats-t256.js | 38c56826bd4beafb6c91babc113a7bfc8c0b4483d4aed9469964e6914e94e420 | estatistica do nulo: quantil tipo 7, bootstrap (modelo) | concluida |
| artefato:T-256/resultado | research/tarefas/T-256/outbox/resultado.md | 1e9fce90a315181ba3e20df0205764bcfc96f521aefb427da886419dd7000119 | resultado de T-256: nulo FIX de v2 | concluida |
| artefato:T-256/prereg | research/tarefas/T-256/outbox/tabelas/preregistro.txt | 9b01d81492805137ca45e89b93b26d3290ec87cec9342432fec9bd4494b5295a | pre-registro de T-256 (modelo) | concluida |
| artefato:T-256/stats-saida | research/tarefas/T-256/outbox/tabelas/stats_t256.txt | 463fb354e71a4d16935bfef8726da2ee58778b9bedec9bd2b91648aa72687459 | nulo de v2: comparacao com o original (linha FIX 10^8 theta_psiE) | concluida |
| artefato:T-256/propostas | research/tarefas/T-256/outbox/propostas.md | 90adaf79eba28fb7854fd96c02ed2f257f4048d9109d4f41fd3f3c89902d8af6 | proposta 2 = origem de T-259 | concluida |
| artefato:T-248/gera | research/tarefas/T-248/outbox/codigo/gera-copias-psie.js | 1ffffea78e51a7be887d322bf2efe4d4cc03b43adea66b10fbbbff35d89e041d | gerador psie_orig (bytes de m2_ec_psiE.cpp) | concluida |
| artefato:T-248/resultado | research/tarefas/T-248/outbox/resultado.md | e3ead0d39a13cd427eb4fb049c7cee1303a2ddebdc102a3be3161d7eebf2d396 | resultado de T-248: theta orig e v2, sentinela | concluida |
| artefato:T-248/resumo | research/tarefas/T-248/outbox/tabelas/resumo.tsv | 6a2fce31cb372498a523101ba36d11bcb180347b5ee12b8266af85e0699eb7de | theta do original por escala (controle positivo) | concluida |
| artefato:T-248/out_orig_7 | research/tarefas/T-248/outbox/tabelas/out_orig_7.txt | 41b57e6485e319d5c05a5c34aaf6747b1be1f40789643575f7249f0414294f5c | saida bruta orig a 10^7 | concluida |
| artefato:T-248/out_orig_8 | research/tarefas/T-248/outbox/tabelas/out_orig_8.txt | 93965416eda4775d87697c070b05397487c651434e246123cecad77090515384 | saida bruta orig a 10^8 (sentinela, theta) | concluida |
| artefato:T-249/resultado | research/tarefas/T-249/outbox/resultado.md | d99478a667b2b04cbf37b97d96ac83a3aebd3fb0b9cf7f0f3a57e78de29d703b | ablacao da guarda de compute_ap_fast (mecanismo do mu) | concluida |
| artefato:T-252/resultado | research/tarefas/T-252/outbox/resultado.md | b53e02abd8e31d88b45120cccf9588a258e652b1215fac92577ccf6bba7db79d | nulo FIX de mu a 10^9 (modelo) | concluida |
| RC-T-256 | research/revisoes/RC-T-256-t-256-resultado-reproduzido-dois-ajustes-de-escopo-na-lingua.md | 2c0019a5a143204f549bb2013b42c834f208ea51ac4855704310bc9b9d557d96 | parecer de T-256 |  |
| OP-928 | research/oportunidades/OP-928-nulo-de-theta-para-psie-v2-theta-1-0-em-soma-de-media-zero-c.md | 243cfe4c531579d2381a8c0c030ce0bbb768838a41537702959ddc7a3caba1a8 | oportunidade de origem |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-255/**, research/tarefas/T-257/**, research/tarefas/T-258/** | rodam em paralelo ou sao irmas; nao sao insumo do nulo do original |
| research/tarefas/T-239/**, research/tarefas/T-235/** | v2 e cornacchia_v2: esta tarefa mede o ORIGINAL (compute_ap_fast de m2_ec_psiE.cpp); v2 nao entra |
| research/tarefas/T-252/outbox/tabelas/**, T-252/outbox/codigo/**, T-252/outbox/propostas.md | saidas de mu a 10^9 e codigo; o modelo FIX vem de T-256 (que ja o reproduz de nulo-t252.inc); resultado.md entra |
| research/tarefas/T-249/outbox/tabelas/**, T-249/outbox/codigo/** | tabelas/codigo da ablacao; resultado.md entra |
| research/tarefas/T-248/outbox/tabelas (demais: out_v2_*, out_orig_6, tempo_*, carga_antes, notas, preregistro, gera-copias-psie.log), T-248/outbox/codigo/roda-psie.sh e extrai-resumo.js, T-248/outbox/propostas | nao sao insumo; theta do original esta em resumo.tsv e out_orig_7/8 |
| research/tarefas/T-256/outbox/tabelas (demais: out_nulo, ap_chunks, carga, tempos, gera-copias.log, congelamento) | saidas de v2; modelo de procedimento vem de codigo e resultado |
| fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/*.md | documentos publicados; esta tarefa nao mexe em documento |
| research/tarefas/*/bundle, eventos, projecoes, *.log.md | vistas geradas e copias congeladas |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
