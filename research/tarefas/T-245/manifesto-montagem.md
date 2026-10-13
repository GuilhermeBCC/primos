---
id: montagem:T-245:b57bfeb6-87c1-4ebe-b5b4-710aa885442f
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-13
atualizado_em: 2026-10-13
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-245
papel: agente-cientifico
tarefa_sha256: a6eb8535c7b69ebee2968a25b6b209d6256c0058da7ed3bdff4d2411e5fbdad1
tarefa_contrato_sha256: 47c22f62f32732ea81322eb6c3af5aa612af13f968f5765e0010faf6862e16fc
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-245

## Instrucoes

Proposta pelo executor de T-239, confirmada por critico-T239-s1. Motivo declarado: T-239 mediu `mu_orig/mu_suc = 53,2598` ate 10^6 (outbox/tabelas/medicao-ap-30000.txt, linha EFEITO), e o `mu_linear = 0.12652340` [relato: resultados_m2_ec_logdetrend_2026-05-17.md, tambem T-087/saida_m2_ec_fast.txt] publicado em `resultados_m2_ec_logdetrend_2026-05-17.md` e da mesma ordem que `mu_orig = 0.12853071`; a leitura de que o drift e artefato da guarda e HIPOTESE, nao medida a 10^8 CRITERIO DE MORTE: a hipotese 'o drift publicado e efeito da guarda -c[0]' e abandonada se, a 10^7 E a 10^8, mu(v2) ficar acima do percentil 95 de mu em >=20 replicas de um modelo nulo na mesma faixa (sinais de a_p sorteados com |a_p| preservado, seeds declaradas) E |theta_lin(v2) - theta_lin(original)| < 0,05; reportar <mu>+-sigma, min e max do nulo; fonte: tabelas da outbox NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

### Montagem por cientifico-T245-s1 (2026-10-13, etapa 0)

Natureza: re-medicao computacional (programa original x programa com compute_ap_fast_v2, mesmo hardware) mais modelo nulo; nao afirma novidade matematica, portao de precedencia nao se aplica. O mesmo ator monta e executa e nao julga a entrega. O criterio de morte vigente e o do front matter de tarefa.md (reescopo por OP-919), transcrito no bundle em tarefa.md.
Fatos conferidos na montagem: m2_ec_fast.cpp tem 2 chamadas a compute_ap_fast (l.163, l.194) e m2_ec_logdetrend.cpp 2 (l.169, l.197) (grep -n). Fontes legadas nao se editam: copias em tmpdir do sistema (/t245), derivadas por script da outbox (substituicao unica das chamadas, MAX_P e inclusao de cornacchia_v2 + compute_ap_fast_v2 antes de main, mais diff publicado). Outbox: resultado.md obrigatorio; codigo/*.js|cpp|sh, tabelas/*.txt|csv opcionais. Aceite exige: ground truth no output (pi(10^7)=664579, pi(10^8)=5761455), controle positivo do driver do nulo (assinaturas identicas ao programa v2), >=20 seeds, carga da maquina (OP-440).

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
| artefato:fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | OBJETO 1: programa original (compute_ap_fast l.96-127, chamadas l.163 e l.194, MAX_P l.~134); copia nao editada, o executor deriva copias em tmpdir |  |
| artefato:research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a | OBJETO 2: programa original recuperado por T-211 (compute_ap_fast l.92-116, chamadas l.169 e l.197, define mu_linear e theta_lin por find_theta modo 1) |  |
| artefato:research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | 5642275fe52d5c5544eaf0a1da4e1e1d815b8585cae920dddc09c38fc8726327 | compute_ap_fast_v2 (sucessor entregue por T-239) | falhou |
| artefato:research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | 82eb6a18f8195947749a5780808fa0ca638d624c27feb589c979b7eee03dbaa0 | cornacchia_v2 (T-235), dependencia de compute_ap_fast_v2; bytes identicos a research/evidencias/cornacchia-v2.cpp (sha256sum 82eb6a18f819...) |  |
| artefato:research/tarefas/T-239/outbox/resultado.md | research/tarefas/T-239/outbox/resultado.md | 080bfd114aac26bc6ae49f86ee8a64af050b920c400a45d640ad4031ae87f65b | resultado de T-239: ground truth do sucessor, mu_orig/mu_suc ate 10^6, zeros em p=13 e 181 | falhou |
| artefato:research/tarefas/T-239/outbox/tabelas/medicao-ap-30000.txt | research/tarefas/T-239/outbox/tabelas/medicao-ap-30000.txt | 69cd7dfdc354812f5c939fb99fb8639daa6a3b54039dbdfa5ade047b7f634d1d | tabela de T-239 (linha EFEITO: mu_orig=0.12853071, mu_suc=0.00241328 ate 10^6) | falhou |
| RC-T-239 | research/revisoes/RC-T-239-t-239-criterio-de-morte-do-sucessor-dispara-auditoria-sobre-.md | 1d27a6acaba922c60dbdeceed869b224d25cb7e1f8a9da503f76474657d4252a | parecer critico de T-239 (achado A4: quociente de mu mal condicionado) |  |
| OP-919 | research/oportunidades/OP-919-criterio-de-morte-de-t-245-usa-mu-v2-mu-original-com-denomin.md | a473fb96f1f19ff86db2ca31903d8468c5ae9bbecfc563933049c82cffad6ba6 | oportunidade que reescopou o criterio de morte de T-245 |  |
| artefato:fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md | d0eaecbc0d3ef217b76c504c9edc4b7449298f9b0f2440013981a95a9eb2e3d3 | documento afetado: mu_linear = 0.12652340, 4 theta (RAW 1.200, LINEAR 0.893, LOG 0.547, LOGFIT 0.628) a 10^9 |  |
| artefato:research/tarefas/T-087/outbox/tabelas/saida_m2_ec_fast.txt | research/tarefas/T-087/outbox/tabelas/saida_m2_ec_fast.txt | eeab5350f93c1ceaa74e2c47ee5122805d14e530923cf8a79addc9b74251f92b | saida publicada de m2_ec_fast a 10^9 (mu 0.12652340, theta_EC(det) 0.894, 2814.5 s) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| RC-T-239, OP-919 como entidades (nomes sem caminho) | o plano as listou como entidade legada nao registrada; entram agora por caminho, nas linhas de Arquivos acima |
| research/tarefas/T-091 e T-092 (outbox) | medem divergencia de a_p com a guarda; nao produzem mu nem theta do programa; ja classificados por T-239 |
| research/tarefas/T-087, T-089, T-090, T-093, T-094, T-096, T-097, T-104 (outbox, exceto saida_m2_ec_fast.txt) | execucoes antigas a 10^9 do programa original (80 kB de tabela cada); nao necessarias para uma re-medicao a 10^7 e 10^8 |
| fontes-legadas/.../m2_ec_psiE.cpp, m2_ec_detrended.cpp, m2_ec_logdetrend_v2 | outras compute_ap sem esta guarda ou fonte ausente (T-239 resultado.md §6); fora do objeto |
| research/tarefas/T-239/outbox/tabelas/varredura-consumidores.txt, classificacao-consumidores.csv | auditoria de consumidores (parte B de T-239); nao e insumo da re-medicao |
| research/linhagens/psq/*, research/projecoes/, research/tarefas/*/bundle, *.log.md | espelhos, vistas geradas e historicos |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-919-criterio-de-morte-de-t-245-usa-mu-v2-mu-original-com-denomin.md | RC-T-239, OP-919 | titulo | OP-919 — Criterio de morte de T-245 usa mu(v2)/mu(original) com denominador no ruido e lim |
| research/revisoes/RC-T-239-t-239-criterio-de-morte-do-sucessor-dispara-auditoria-sobre-.md | RC-T-239 | titulo | RC-T-239 — T-239: criterio de morte do sucessor dispara; auditoria sobre-conta afetados po |
