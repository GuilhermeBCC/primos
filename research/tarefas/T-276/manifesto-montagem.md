---
id: montagem:T-276:1f7b856e-80da-484c-b9f8-d0661ce6867c
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-27
atualizado_em: 2026-10-27
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-276
papel: agente-cientifico
tarefa_sha256: 338e8d681eaede672bf483b4277f84ef8b567296dccd5113a9b30e6cb6259568
tarefa_contrato_sha256: 766380e82cbb61c213f9718c111c19bc8e8a1231bfc8218f7760f7493ce166de
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-276

## Instrucoes

Origem: o dono registrou o Objetivo 7 em 2026-10-27 (research/objetivos/OBJETIVOS.md, entrada 3 do .log.md) e pediu o mapeamento do resultado ETH falsa. T-270 ja congelou fontes-t270/openai-math (excerto da 378, LICENSE Apache-2.0) e concluiu que nenhuma passagem das raizes canonicas varridas depende de ETH; esta tarefa muda a pergunta: nao 'depende de ETH?', mas 'o que a 378 muda para o objetivo de clique maximo polinomial?'. Literatura de complexidade so com fonte publicada e marcador AGENTS.md 2.11; o estado de verificacao da 378 (grupo Impagliazzo/Paturi/Williams; review unchecked) vai em toda afirmacao que dependa dela. Nao afirmar que a 378 da algoritmo para clique sem que o corpo lido o diga. Nao editar OBJETIVOS.md nem PSQ: mapeamento vai no resultado; nota datada, se houver, so pelo integrador. Baixar em diretorio vazio; nao executar nada baixado.

Criterio de aceitacao (T-276): medir, nao concordar. Toda afirmacao da 378 leva marcador de profundidade; toda afirmacao de literatura leva fonte publicada e profundidade (diga NAO LIDO onde for o caso); derivacoes proprias (ex.: clique -> k-CNF) sao hipotese e nao fato da 378; subexponencial != polinomial; ETH falsa nao implica P=NP. Tente refutar a leitura 'a 378 nao toca clique' procurando clique no excerto. Nao editar OBJETIVOS.md, PSQ, artigos.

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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 59139b2f8c9a1db5b9335dc75f98424845a91cf229f1466a08496e92dc251899 | perfil normativo e papel |  |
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
| research.tarefas.t-276.fontes-externas.literatura-complexidade | research/tarefas/T-276/fontes-externas/literatura-complexidade.md | cd1538ef5931eefd22f10999d205f4ddbe0b6cf6ad87b2ddbe90f1088bc499a0 | profundidade de leitura da literatura de complexidade (CHKX06, IPZ01, Karp, Cook, CCK+20) |  |
| EXT-T270-OAM-LEAN-378 | fontes-t270/openai-math/lean-docs/378.md | a2f7b390d6308997350b903be02c40a1227ebd2b9376982da528574500531f79 | escopo declarado da formalizacao Lean da 378 |  |
| EXT-T270-OAM-LICENSE | fontes-t270/openai-math/LICENSE | c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4 | LICENSE Apache-2.0 do openai/math em 7ef5c0cc |  |
| research.objetivos.v1 | research/objetivos/OBJETIVOS.md | 9a292ed78fa02c8263842e225f7cb057a756dace43b3cfe1ba5f64681f6576e1 | Objetivo 7 (texto do dono) |  |
| PSQ-c-021-isomorfismo-crivo-clique | research/linhagens/psq/PSQ-c-021-isomorfismo-crivo-clique.md | 2abfa88ef8a97515284fcdeb81472684916654e7436705d9e14863868530df74 | C-021: curvatura 1 polinomial / >1 NP-dificil |  |
| PSQ-complexidade-np-bacias-crt-resumo | research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md | e3799a268a67ff4645eb93ba88e86fe7e817383deb96dcd3b0c08b7f890e01ef | muralha NP (K_crit) e notas datadas |  |
| CES-resultados-np-cm-transition-2026-05-15 | research/linhagens/ces/CES-resultados-np-cm-transition-2026-05-15.md | 98cbfa7f3ae24bf118022e68a9ce9cca898360675055afdfe62377cda5301bfc | transicao SAT/UNSAT NP x ressonador CM |  |
| ART09 | artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex | 179c46876b329fe6caf96b7619dbf251ec3d3c6ffcc5b2399dcf971d0ae8c2ba | escada de Paley: contagens de cliques em grafos de Paley |  |
| research.tarefas.t-276.fontes-externas.openai-math.378-excerto | research/tarefas/T-276/fontes-externas/openai-math/378-excerto-t276.md | bbb1c0f30c581831ca625abecec8c3a5c4d42064853ccac77c25c2e5c189abbb | excerto da 378 (resumo, Teorema 1.1, Corolarios, 1.1.x, Apendice C, refs) e estado de verificacao Lean (review unchecked) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-270/fontes-externas/openai-math/excertos/378.excerto.txt; .../formalization-extrato-032-378.yaml | sem cabecalho proprio: a porta de montagem os recusa sob research/; o conteudo relevante foi reapresentado em 378-excerto-t276.md (yaml integral na secao B)
| research/tarefas/T-275/ e fontes-t275/ | tarefa paralela sobre ten-proofs/gaps; arquivos mutaveis de outra tarefa; citada por numero, sem leitura de conteudo |
| artigos/** exceto 09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex; research/linhagens/** exceto os tres listados; labs/ramsey_paley_clique/** | fora do recorte: o objetivo lista C-021, PSQ-c-021, PSQ-complexidade-np-bacias-crt-resumo, CES-resultados-np-cm-transition e artigos/09 |
| PDF integral da 378 e texto integral extraido | licenca por manuscrito nao conferida (OP-897); corpo lido em tmpdir na etapa 0, so o excerto curto e congelado; reproduzivel por curl + pdftotext, sha256 no sidecar do excerto |
| fontes-t270/openai-math/lean-docs/032.md e familia 032 | fora do escopo |
| PDFs/artigos de CHKX06, IPZ01, Karp1972 | nao lidos no corpo; ver literatura-complexidade.md |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
