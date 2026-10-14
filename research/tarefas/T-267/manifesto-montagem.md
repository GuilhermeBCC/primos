---
id: montagem:T-267:4430d352-c640-49f5-9d71-041a915787ef
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-14
atualizado_em: 2026-10-14
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-267
papel: agente-cientifico
tarefa_sha256: de88ffa629c806a5db91ad626def591f79cec9a1ae7b64a5ca1c52810bdc63c9
tarefa_contrato_sha256: 6660d0611e03e36a422b072273ac2418b638690be6fdb471944c1eb42cae6be8
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-267

## Instrucoes

Proposta pelo executor de T-264, confirmada por critico-T264-s1. Motivo declarado: em T-264 o criterio de theta teria detectado a cadeia em no maximo 7,05% das replicas ate rho=0,60 (nominal 5%; blocos PODER K1 e PODER K2 de tabelas/stats_t264.txt): o expoente e cego a mudanca de variancia que uma cadeia simetrica produz; sem outra estatistica o 'compativel com o nulo' de T-256 nao diz nada sobre dependencia entre primos vizinhos CRITERIO DE MORTE: abandonada a leitura 'uma estatistica de nivel enxerga a cadeia que theta nao enxerga' se, em K1 com rho=0,30 e a 10^8, a fracao de deteccao da razao for menor que 0,20 (M>=1000; nivel nominal 0,05), medida em outbox/tabelas NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Montagem por cientifico-T267-s1 (etapa 0). Entrega: curva de poder da razao R = S1_final/sqrt(sum a_p^2) (|a_p| de v2 a 10^8; R a 10^7 informativo) contra K1 e K2 no nulo FIX de T-256, driver nulo-t267.cpp derivado de nulo-t264.cpp (mesmo gerador de sinais, bit a bit). Controles: S1_FINAL_REAL e S1final_media de T-264 reproduzidos; variancia medida de R contra a variancia exata da cadeia; G3 com o SE de cadeia pre-registrado (RC-T-264 achado 1). Os .cpp acima declarados com origem_estado antes do primeiro build (OP-921). Pre-registro com sha256 (LF) antes de rodar; declarar carga e tempo (OP-440). g++; sem python; scratch em tmpdir; grep com -i e -F juntos proibido. Linguagem: o que nao e medido e leitura; poder dentro de modelos sinteticos, nunca exclusao. Nao afirma novidade matematica (portao de precedencia nao se aplica).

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
| objeto:psiE | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_psiE.cpp | 56570a3d12a93bceb86aed18fa55b28c4e571b5872bdc17ca21465e583706d9f | OBJETO: m2_ec_psiE.cpp (prologo verbatim ate main); .cpp declarado antes do primeiro build (OP-921) |  |
| artefato:T-239/suc | research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | 5642275fe52d5c5544eaf0a1da4e1e1d815b8585cae920dddc09c38fc8726327 | compute_ap_fast_v2; .cpp declarado antes do primeiro build (OP-921) | falhou |
| artefato:T-235/corn | research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | 82eb6a18f8195947749a5780808fa0ca638d624c27feb589c979b7eee03dbaa0 | cornacchia_v2, dependencia de v2; .cpp declarado antes do primeiro build (OP-921) | concluida |
| artefato:T-264/nulo | research/tarefas/T-264/outbox/codigo/nulo-t264.cpp | deacab8bfefa47029fa17ab2879f1f825c42bf0dd63c739d74cacc3181ca1f34 | driver de T-264 (K1/K2; base do driver de T-267); .cpp declarado antes do primeiro build (OP-921) | concluida |
| artefato:T-264/gera | research/tarefas/T-264/outbox/codigo/gera-copias-t264.js | 1a99a7e8bea7158ac8030b996ffb6f8caa9bb14aea97616abf85648d07ad8d53 | gerador de psie_pod.cpp (modelo de gera-copias-t267.js) | concluida |
| artefato:T-264/roda | research/tarefas/T-264/outbox/codigo/roda-t264.sh | c89f7a2d44f593e4590f65080494b1057147101146dc822d0dbaf433daf1a0dd | lancador a_p em 40 pedacos + poder + carga/tempos (modelo) | concluida |
| artefato:T-264/stats | research/tarefas/T-264/outbox/codigo/stats-t264.js | af17ce9c4193f3ccbea3577288c171e72a460e78cd191bb98b54bcd8a9688d39 | quantis tipo 7, Wilson, v_min (modelo de stats-t267.js) | concluida |
| artefato:T-264/stats_out | research/tarefas/T-264/outbox/tabelas/stats_t264.txt | 7f88bea3089f55ad6ed5808692141751f5457ed40674a652953ac9279a1bb689 | G1/G3/G4 por familia, S1final_media e S1_FINAL_REAL de T-264 (controles G2/G5 de T-267) | concluida |
| artefato:T-264/prereg | research/tarefas/T-264/outbox/tabelas/preregistro.txt | e24cab065687abd603c907b5b6d7ed93adce78a200bae4ecfda1b02c21a5374c | pre-registro de T-264 (modelo) | concluida |
| artefato:T-264/congelamento | research/tarefas/T-264/outbox/tabelas/congelamento.txt | dd5161fd404cf477a4470a72498b86607d21fc1e5c2c945d63d5d623d7c16e85 | congelamento sha256 de T-264 (modelo) | concluida |
| artefato:T-264/carga | research/tarefas/T-264/outbox/tabelas/carga.txt | f80538ffb0fc5b107d109fcba2e8a377162a5ee3685b4b9b9f683cc8694ca16a | carga da maquina de T-264 (OP-440, modelo e referencia) | concluida |
| artefato:T-264/tempos | research/tarefas/T-264/outbox/tabelas/tempos.txt | ac0287f57e70d48ec68c5736fad5ea2771c22424a0ef98652bd7b73a8a617902 | tempos de T-264 (OP-440, referencia) | concluida |
| artefato:T-264/resultado | research/tarefas/T-264/outbox/resultado.md | 92930564b29fe09f95274d9c4a9f6f296f2b7457e828b038ea4931bd3a126e0b | resultado de T-264 (K1/K2 por theta; origem da pergunta) | concluida |
| artefato:T-264/propostas | research/tarefas/T-264/outbox/propostas.md | f031e81578e70dc1f20aed420c5c0bb5fb0fdfe69573c81471990d3be6bbcba3 | proposta 1 = origem de T-267 | concluida |
| RC-T-264 | research/revisoes/RC-T-264-t-264-sobrevive-com-escopo-reduzido-k1-rho-0-60-e-erro-por-g.md | cb1747635a652f433870b28ee907ade750e45123c6741981dc03d8e04432d0ff | parecer critico de T-264 (K1 rho=0,60 erro por G3) |  |
| artefato:T-256/stats_out | research/tarefas/T-256/outbox/tabelas/stats_t256.txt | 463fb354e71a4d16935bfef8726da2ee58778b9bedec9bd2b91648aa72687459 | nulo FIX de T-256 por celula (referencia do nulo) | concluida |
| artefato:T-256/resultado | research/tarefas/T-256/outbox/resultado.md | 1e9fce90a315181ba3e20df0205764bcfc96f521aefb427da886419dd7000119 | resultado de T-256 (nulo FIX; referencia) | concluida |
| artefato:T-258/resultado | research/tarefas/T-258/outbox/resultado.md | a581424104c142753ddc920bd57e703e8361cea5fcbf2a425c8d615b137dc1c2 | resultado de T-258 (poder uniforme; referencia) | concluida |
| artefato:T-258/prereg | research/tarefas/T-258/outbox/tabelas/preregistro.txt | 2eb57e3ad3dd11937a5ae2f7f7f52742e42460662b8e7d7686f485c7b2fd1d6b | pre-registro de T-258 (modelo) | concluida |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-264/outbox/tabelas/out_poder_1.txt ... out_poder_5.txt, ap_chunks.txt, gera-copias.log, resultado.log.md | saida bruta de 1,3 MB cada e logs; as quantidades necessarias (S1final_media, S1_FINAL_REAL, sum_a2, G1) estao em stats_t264.txt; o driver regenera |
| research/tarefas/T-256/outbox/** exceto stats_t256.txt e resultado.md (nulo-t256.cpp, gera-copias-t256.js, roda-t256.sh, stats-t256.js, tabelas/*) | o modelo FIX ja esta verbatim em nulo-t264.cpp (T-264 concluida); quantis em stats_t256.txt |
| research/tarefas/T-258/outbox/** exceto resultado.md e preregistro.txt | modelo de pre-registro e referencia de poder uniforme bastam; codigo de T-258 esta superado pelo de T-264 |
| research/tarefas/T-265/**, T-266/**, T-262/**, T-263/** | rodam em paralelo; nao sao insumo (T-265 e T-266 competem por CPU, declarado em carga.txt) |
| research/tarefas/T-248/**, T-252/**, T-255/**, T-257/**, T-259/**, T-260/**, T-261/** | theta e outro programa: T-267 mede uma estatistica de nivel (S1 final), nao o expoente log-log; nao sao insumo |
| fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/*.md | documentos publicados; esta tarefa nao mexe em documento |
| research/tarefas/*/bundle, eventos, projecoes, *.log.md | vistas geradas e copias congeladas |
| literatura de caracteres de Hecke / correlacao de a_p entre primos / teoria de somas de cadeias de Markov | nao consultada: re-medicao sintetica; a variancia teorica da soma de uma cadeia simetrica vem de calculo proprio (pre-registro), nao de fonte externa |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
