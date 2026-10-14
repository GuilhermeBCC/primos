---
id: montagem:T-249:a6296b6b-17dc-412a-92a2-351b67404aa9
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-13
atualizado_em: 2026-10-13
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-249
papel: agente-cientifico
tarefa_sha256: 6a38bf12e235f37ca34a252364d43f76ae17d80fe441a7766b74c0f9e811d6f1
tarefa_contrato_sha256: 0eea8eeaa8fababeef8d3082bda59e75a603f72a463f2f66eedb3dfbbfc370fa
outbox: [resultado.md]
outbox_opcional: [codigo/nulo-main.inc, codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-249

## Instrucoes

Ordem direta do dono (Guilherme): 'continue' com as OPs de pesquisa 925, 926, 927 (2026-10-13). Origem: OP-925 (ler inteira). Base: T-245 (concluida; resultado.md, preregistro, codigo/), RC-T-245 (o crítico fez ablação exploratória a 10^7: só guarda mu -0,00072766; só cornacchia_v2 0,11572808 — não promovida), T-239 (compute-ap-sucessor.cpp), T-235 (cornacchia-sucessor.cpp). Pré-registrar antes de rodar; declarar no manifesto de montagem todos os .cpp com origem_estado antes do primeiro build (OP-921). g++; sem python; scratch em tmpdir.

### Montagem por cientifico-T249-s1 (2026-10-13, etapa 0)

Natureza: ablacao computacional de compute_ap de m2_ec_fast.cpp (cinco variantes: original; so guarda corrigida; so cornacchia_v2; guarda+cornacchia_v2; v2 completo = guarda+cornacchia_v2+desambiguacao multiponto) a 10^7 e 10^8, mais re-execucao do nulo de 40 replicas de T-245 (mesmo driver, mesmas seeds). Nao afirma novidade matematica; portao de precedencia nao se aplica (tarefa de ablacao de ferramenta ja medida em T-239 a 10^6 e em RC-T-245 a 10^7, exploratoria). Todos os .cpp declarados abaixo com origem_estado antes do primeiro build (OP-921): T-239 compute-ap-sucessor.cpp = falhou; T-235 cornacchia-sucessor.cpp = concluida (vazio); m2_ec_fast.cpp = legado. Fontes legadas nao se editam: copias em tmpdir do sistema geradas por script da outbox, com substituicao de contagem exata e diff publicado.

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
| artefato:fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | OBJETO: programa original; compute_ap_fast l.96-127; base das variantes orig, so-guarda, so-cornacchia, guarda+cornacchia (copias em tmpdir, fonte nao editada) |  |
| artefato:research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | 82eb6a18f8195947749a5780808fa0ca638d624c27feb589c979b7eee03dbaa0 | cornacchia_v2 (T-235, concluida), componente 2 da ablacao |  |
| artefato:research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | 5642275fe52d5c5544eaf0a1da4e1e1d815b8585cae920dddc09c38fc8726327 | compute_ap_fast_v2 (T-239, estado falhou): variante v2 completo e driver do nulo | falhou |
| artefato:research/tarefas/T-239/outbox/tabelas/medicao-ap-rodada1-so-guarda.txt | research/tarefas/T-239/outbox/tabelas/medicao-ap-rodada1-so-guarda.txt | 9801fa4e275d5ddea1024c925455ed755ae5123fe6864158d58563fa5cf788fc | precedente so-guarda a 10^6 (p<30000) | falhou |
| artefato:research/tarefas/T-239/outbox/tabelas/medicao-ap-30000.txt | research/tarefas/T-239/outbox/tabelas/medicao-ap-30000.txt | 69cd7dfdc354812f5c939fb99fb8639daa6a3b54039dbdfa5ade047b7f634d1d | controle positivo: linha EFEITO mu_orig=0.12853071 mu_suc=0.00241328 a 10^6 | falhou |
| artefato:research/tarefas/T-245/outbox/codigo/gera-copias.js | research/tarefas/T-245/outbox/codigo/gera-copias.js | 05b9e806425ccef954e0b01de08fa640569ae822db239c24369461c72283929f | T-245 (concluida): driver do nulo e estatistica a reutilizar / preregistro-modelo |  |
| artefato:research/tarefas/T-245/outbox/codigo/nulo-main.inc | research/tarefas/T-245/outbox/codigo/nulo-main.inc | 348f5179ed706ffeabd0f7150aa72605061e2effd4ccf5b0bfdf3bfcd65ea306 | T-245 (concluida): driver do nulo e estatistica a reutilizar / preregistro-modelo |  |
| artefato:research/tarefas/T-245/outbox/codigo/oraculo-main.inc | research/tarefas/T-245/outbox/codigo/oraculo-main.inc | c374452e76190eb52712c89fb5b8e0213207d8591e06b5df55e511d8c8fb4fc8 | T-245 (concluida): driver do nulo e estatistica a reutilizar / preregistro-modelo |  |
| artefato:research/tarefas/T-245/outbox/codigo/roda.sh | research/tarefas/T-245/outbox/codigo/roda.sh | 01643fdf7f072f00013a577abb548e67ab8dddfdc2ca6cfd98d905ab49b8e9ea | T-245 (concluida): driver do nulo e estatistica a reutilizar / preregistro-modelo |  |
| artefato:research/tarefas/T-245/outbox/codigo/stats.js | research/tarefas/T-245/outbox/codigo/stats.js | fbfef8ccd0457299205e7b0c2e34085ed33e14f8828c6fbaa11d865acc73b42c | T-245 (concluida): driver do nulo e estatistica a reutilizar / preregistro-modelo |  |
| artefato:research/tarefas/T-245/outbox/tabelas/preregistro.txt | research/tarefas/T-245/outbox/tabelas/preregistro.txt | e652d6680b1d92249ded1ebae18c78c567c3c93ca44e3ac54aa1d98ea7bf9304 | T-245 (concluida): driver do nulo e estatistica a reutilizar / preregistro-modelo |  |
| artefato:research/tarefas/T-245/outbox/tabelas/stats.txt | research/tarefas/T-245/outbox/tabelas/stats.txt | 860960143554e1adf0f7bc1da0ad8f677ba1f275918a1a57343180207af50cbd | T-245 (concluida): driver do nulo e estatistica a reutilizar / preregistro-modelo |  |
| artefato:research/tarefas/T-245/outbox/resultado.md | research/tarefas/T-245/outbox/resultado.md | 505801433e4786674d83b007b2ff47b4adcac43e1e5178d2d4b1313f98b8ab9e | resultado de T-245: nulo 40 replicas, p95 e mu(orig), mu(v2) |  |
| RC-T-245 | research/revisoes/RC-T-245-mu-v2-dentro-do-nulo-sustenta-precedente-t-213-e-ablacao-da-.md | 86e9cede72bf071f8eca81dedd391cfc2dfe2d09f8bc1e37627aaec6eef80fc2 | parecer critico de T-245 (ablacao exploratoria a 10^7) |  |
| OP-925 | research/oportunidades/OP-925-ablacao-formal-da-guarda-c-0-isolada-de-cornacchia-v2-e-mult.md | e53becbd7b0a7ee699d4d63d5a2bd16af2b9ee1354b4c13567db25b46e122c22 | oportunidade de origem da tarefa |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-245/outbox/tabelas/out_*.txt, carga_8_antes.txt, impedimento-etapa0.txt | saidas brutas de T-245 (30 kB cada); esta tarefa regenera as proprias; so stats.txt e resultado.md entram como referencia de nulo |
| research/tarefas/T-245/bundle, bundle-anterior-s1, eventos, lease | bundles e historico de T-245; irrelevantes |
| research/tarefas/T-213/outbox/tabelas/diff_10e7.txt | citado por T-245 como precedente de v2 a 10^7 (relato); nao e insumo; ablacao nao precisa dele |
| research/tarefas/T-250 (qualquer arquivo) | tarefa paralela; proibido tocar |
| m2_ec_logdetrend.cpp (T-211) e m2_ec_psiE/detrended | a ablacao do dono/OP-925 e sobre m2_ec_fast; logdetrend so replica o mu |
| research/linhagens/psq/*, research/projecoes/, *.log.md | espelhos, vistas e historicos |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
