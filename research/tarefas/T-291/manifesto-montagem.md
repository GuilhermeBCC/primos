---
id: montagem:T-291:91000ca8-0a81-48e0-85d3-40bd8fdf3ae7
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-23
atualizado_em: 2026-11-23
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-291
papel: agente-cientifico
tarefa_sha256: eb5f2dfa8e2a7cb3cd8b6a09c973895f7417aefaf98080917da15925416a9f06
tarefa_contrato_sha256: 0215d32444f2f5806ebb6a0b6dcefb65a210260ab2043c03200ffd4681471531
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-291

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-23: 'Sim, rodar T-291'. Origem: proposta de T-288 (RES-T-288 nao rodou o Portao local e leu o corpo de uma so fonte). Objetivo da tarefa: precedencia local e externa da constante C_inf(theta_1..theta_k) = (k-1)/2 - zeta(1/2)(soma_j sqrt(theta_j) - 1), limite de (1/sqrt N) soma_{p<=sqrt N} v_p(N!/prod (theta_j N)!) ln p; em theta=1/2 vale 1/2 + eta(1/2) (C-091). Em palavras: log da parte sqrt(N)-lisa de um coeficiente binomial ou multinomial, normalizado por sqrt(N).

CRITERIO DE MORTE, a letra: encerra com o zero registrado (consultas, raizes, controles) se nenhuma fonte tiver a constante; muda de rumo para citacao se alguma tiver. Se alguma fonte trouxer a constante OU A FORMA GERAL, dizer exatamente onde (teorema, pagina) e com que profundidade de leitura; se nenhuma, escrever 'nao achada', nunca 'inedita'. Se so um CASO PARTICULAR (por exemplo theta=1/2) ou so uma PARCELA (por exemplo a parcela i>=2) aparecer, dizer exatamente isso, sem inflar para a forma geral.

Entradas: a nota de entrada, o lab alvo, o dossie C-091, OP-981, RES-T-288 e as propostas de T-288, e a ferramenta portao-precedencia.js. O Portao local foi rodado na etapa 0 (duas rodadas, dois arquivos de termos, controles positivos nomeados) e a literatura externa foi lida na etapa 0; os brutos estao em Exclusoes com sha256. Na etapa 1: (a) escrever em outbox/tabelas a lista de consultas locais com motor, denominador e controles, e a lista de consultas externas com a resposta; (b) conferir por codigo proprio o que for numerico (por exemplo se a constante atribuida por fonte secundaria coincide com a forma, e a decomposicao em parcelas); (c) resultado.md (RES-T-291), propostas.md com notas prontas e o lugar exato para research/labs/p007-lei-parabolica-r3/lab.md (depois de 'Atualizacao T-296'), research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md (no fim; nao mexer na OP-986), research/evidencias/brain/C-091/evidencia.md (arquivo CRLF) e research/oportunidades/OP-981-*.md (Andamento antes de '## Decisao').

Regras: AGENTS.md 2.4, 2.10 (afirmacao de AUSENCIA exige motor, denominador e controle positivo) e 2.11 (profundidade de leitura de fonte externa em cada afirmacao; ausencia exige o corpo). Nunca grep com -i e -F juntos. Autoria: Guilherme Farias Lima; credito externo aos autores. Fonte externa que nao abriu (paywall, bloqueio) e declarada NAO LIDA; nao se contorna paywall. NAO escrever em dossie, fontes-externas/, fontes-legadas/, README nem OBJETIVOS. NAO promover claim. Sem git commit. Autor de execucao: cientista-t291.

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
| research.labs.p007-lei-parabolica-r3.forma-fechada-ruido-2026-11-23 | research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md | 7283088bc913f06024fd38adea324f7a0f2cf5128a4deb91a162bcdf33016b31 | nota de entrada (forma, passos, notas datadas T-288 a T-296; alvo de nota no fim) |  |
| LAB-P007-LEI-PARABOLICA-R3 | research/labs/p007-lei-parabolica-r3/lab.md | 9e0d775f839fc632cc24dd7de42b679ae0e610a2af2d5cd4fcd2f16052d8b4d5 | lab alvo (alvo de nota depois de Atualizacao T-296) |  |
| EVD-A-BRAIN-C-091 | research/evidencias/brain/C-091/evidencia.md | cf4cdf303bed66fdaf1684ca89934696072f588f8a0692a10fb0c1f5fba77adb | dossie da ancora (so leitura; arquivo CRLF; alvo de nota) |  |
| OP-981 | research/oportunidades/OP-981-levar-pela-barra-a-forma-fechada-candidata-do-ruido-de-kumme.md | a04d1acf5540de8719501202f72e6ecdc963397ec39ec4356c05c57239dc3c28 | oportunidade de origem (alvo de Andamento antes de Decisao) |  |
| RES-T-288 | research/tarefas/T-288/outbox/resultado.md | 3ac82b110f4e8a1c741673a2a227f618a2a0c229936e92781064c976eb44a529 | resultado anterior: Teorema A, secao 5 de precedencia | concluida |
| PROP-T-288 | research/tarefas/T-288/outbox/propostas.md | 12965712bc599e755e84d8546bbf4f1cc686c5a49fbe3c6ad1da678372f7b9b9 | propostas de T-288 (origem desta tarefa) | concluida |
| research.ferramentas.portao-precedencia | research/ferramentas/portao-precedencia.js | 8d698fbdbe3b0f4e47207b3fc3df99f09a0483f8fc767395684e57713b69d0dd | ferramenta do Portao (comportamento de normalizacao e casamento) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| scratchpad: portao-out.json (rodada 1, 47 termos), sha256 e68232e51c35643adc21297a6e5ea5832d14cdbc9ad14801b4a8ad77b9aa55aa; portao-out2.json (rodada 2, 32 termos), sha256 d5cbc20e384d6fbc7828aa026dd7c77dc6e0599c1ddbef0f50a2e57615d0729a; termos.json 390e24875381a1afbb6acf1134e3c0bc2b767a7ff9a518c095610f270c1641ca; termos2.json 79f8b58ae98dbe8d6b3a259a949e1b8a5ecf7c697ea14c48efecfef231c0efa0; controles.json 45bcecfec7cf9b42cd7d895dc10ed397b8a858f81527ef76696a54a0f38a67cd; controles2.json 8acd31180cc9996d28307c47d6d462d13a9d519e5374f0f6084824b08afff92d; portao-t291.js f0194a08025fc9df6e9d2f264eb08b21b49f0a2cb1ce1d0ea7f74288a4e4e838 | saidas do Portao de Precedencia rodado na etapa 0 sobre research/ e fontes-legadas/ (26949 arquivos UTF-8 varridos, 93 nao-UTF-8 fora, 675 raizes); fora do repositorio; tabelas derivadas saem na outbox/tabelas e citam estes digests; o executor nao refaz a varredura inteira, regenera resumos a partir dos brutos |
| literatura externa lida na etapa 0, PDFs e textos extraidos por pdftotext no scratchpad: Du-Lagarias-Yangjit arXiv 2112.14422v2 (sha256 35c314218547ba52ff01418326ed4d1db046ee169d78aaed9b2e9ff41faf44f4); Du-Lagarias arXiv 2006.15439v2 (339b27052f6d872c3acb0c34675fbd40e3f85fd8f84806fa136ee23179a94fd4); Zhang arXiv 2303.12347v4 (7fa24556ac0633f3a2dde83e2332a86543f66005f56eed32613a53f9873f47ce); Pomerance Amer. Math. Monthly 121 (b9edf3a6fbe7dcd3dddaba5385259878aff1706ef6ffb53404b7e998aab42727); Ford-Konyagin arXiv 1909.03903 (b22e95dd261cda2fda59446468f37ccd129c0b5c92ab587a0427ad0c5e948c80); Broughan-Casey Harmonic sets (7daf1bb90000a0663aa8e14139e93446cd6f1f1df30c25fd61916d9ac7f80c7b); Just-Schneider arXiv 2102.00944 (11c5cfc53b2ed056e50a0f8e56054393a2b01655d37f56ed34a10280b222cc43) | fora do repositorio, nao congelavel pela porta de montagem; profundidades declaradas em resultado.md; paginas web consultadas (OEIS A361077, MathWorld Sarkozy's Theorem via WebFetch, resultados de WebSearch) sao fontes secundarias lidas por resumo de ferramenta e assim declaradas |
| Ma-Wu (Period. Math. Hungar. 83, 2021), Granville-Ramare (Mathematika 43, 1996), Sarkozy (J. Number Theory 20, 1985, doi 10.1016/0022-314X(85)90017-4), Erdos-Graham-Ruzsa-Straus (Math. Comp. 29, 1975) | NAO LIDOS: paywall ou bloqueio automatizado (ScienceDirect HTTP 403, AMS verificacao de conexao); nao se contorna; declarados nao lidos em resultado.md |
| research/tarefas/T-290, T-292 a T-296 (resultados e bundles), research/revisoes/, research/avaliacoes/ | fora do escopo: esta tarefa pede precedencia da constante, nao a verificacao de H1; as notas datadas desses resultados ja aparecem na nota de entrada e no lab; risco declarado: fonte local de precedencia escondida em tarefa nao relida, coberto pela varredura do Portao sobre research/ inteiro (denominador em tabelas) |
| fontes-legadas/labs/ (LOG_PESQUISA de p007 e generalizacao_ruido_central) | nao relidos: a nota de entrada e o lab declaram o estado; varredura do Portao cobriu fontes-legadas/ (texto UTF-8); risco declarado: tentativa legada nao resumida |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
