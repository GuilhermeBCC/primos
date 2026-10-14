---
id: montagem:T-254:a69ad4f0-0548-48e2-88c0-f39f32e51531
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-14
atualizado_em: 2026-10-14
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-254
papel: agente-cientifico
tarefa_sha256: 9d6d4c33a8b10b8823de5f328f80321e63f67b82a516ddf375c3874776cdac9d
tarefa_contrato_sha256: 7e46d95367c1ea41efbf83ef61a372a83335aa1c68b0750bc6f3d9f48023eea4
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-254

## Instrucoes

Proposta pelo executor de T-253, confirmada por critico-T253-s1. Motivo declarado: o executor de T-253 recebeu a informacao de que T-249 usou o mesmo nulo de T-245 (nulo-main.inc com sm_state=seed*G+12345, replicas correlacionadas, OP-931); T-253 mediu que, a 10^7 e 10^8, o p95 correlacionado (M=40) de T-245 ficou ACIMA do p95 FIX (razao 1,1008 e 1,2512; stats comparacao.txt, compara-t253.js), isto e, o defeito de semente nao tem sinal fixo; nao se pode assumir que o p95 de T-249 erre para o lado conservador. T-249 nao foi lido nesta tarefa (fora do bundle, Exclusoes do manifesto): a proposta nao afirma nada sobre o conteudo de T-249. CRITERIO DE MORTE: falha se alguma variante de T-249 que hoje fica fora do nulo (acima do p95 correlacionado) cair dentro do p95 tipo 7 de FIX com M>=1000, ou se, ao contrario, a estatistica ficar acima do p95 de FIX em escala onde T-249 a deu como dentro do nulo; a tarefa falha (nao reavalia nada) se a estatistica de T-249 nao puder ser reproduzida por seed 0 em 8 decimais NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Montagem por cientifico-T254-s1 (etapa 0): re-medicao computacional, sem afirmacao de novidade matematica; portao de precedencia nao se aplica. Todos os .cpp declarados nesta tabela antes do primeiro build (OP-921). Scratch em tmpdir. Pre-registrar (sha256 LF) antes de compilar. Medir carga (OP-440). O nulo FIX e re-executado (nao reaproveitado de T-253, que esta devolvida/mutavel); T-253 entra so como referencia cruzada. As variantes sao re-medidas pelo comp de T-249.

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
| artefato:fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp | 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e | OBJETO: m2_ec_fast original (variantes orig/guarda/corn/guardacorn); .cpp declarado antes do primeiro build (OP-921) |  |
| artefato:research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp | 82eb6a18f8195947749a5780808fa0ca638d624c27feb589c979b7eee03dbaa0 | cornacchia_v2; .cpp declarado antes do primeiro build (OP-921); T-235 concluida | concluida |
| artefato:research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp | 5642275fe52d5c5544eaf0a1da4e1e1d815b8585cae920dddc09c38fc8726327 | compute_ap_fast_v2; .cpp declarado antes do primeiro build (OP-921); T-239 estado falhou | falhou |
| artefato:research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp | bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a | cabeca do nulo FIX (gera-copias-t252.js); .cpp declarado antes do primeiro build (OP-921); T-211 concluida | concluida |
| artefato:research/tarefas/T-249/outbox/codigo/comp-main.cpp | research/tarefas/T-249/outbox/codigo/comp-main.cpp | af21a1c5f929d4ab97df0b1d6fa1a0913625b3d14d4117189e6d2b4cb1f20852 | OBJETO: driver das 5 variantes (fragmento .cpp, declarado antes do primeiro build, OP-921); T-249 concluida | concluida |
| artefato:research/tarefas/T-249/outbox/codigo/gera-copias.js | research/tarefas/T-249/outbox/codigo/gera-copias.js | 9cade4a7ddda08a69900838ef2cd68d401795f1b513916176a11a5cde8362961 | gerador de comp.cpp (T-249) | concluida |
| artefato:research/tarefas/T-249/outbox/codigo/nulo-main.inc | research/tarefas/T-249/outbox/codigo/nulo-main.inc | 348f5179ed706ffeabd0f7150aa72605061e2effd4ccf5b0bfdf3bfcd65ea306 | requerido por gera-copias.js de T-249 (nulo correlacionado de T-245; NAO usado como nulo aqui) | concluida |
| artefato:research/tarefas/T-249/outbox/codigo/stats.js | research/tarefas/T-249/outbox/codigo/stats.js | 49e63bf7a1845c37b3c113ae074bb39191b4a10116f79c7d6d96af8d7a45d237 | estatistica de T-249 (referencia) | concluida |
| artefato:research/tarefas/T-249/outbox/codigo/roda8.sh | research/tarefas/T-249/outbox/codigo/roda8.sh | 45523e9af9526bfb805c9ff694c619293758a067c922807cc8bcae1193efea42 | padrao de lancamento de T-249 | concluida |
| artefato:research/tarefas/T-249/outbox/resultado.md | research/tarefas/T-249/outbox/resultado.md | d99478a667b2b04cbf37b97d96ac83a3aebd3fb0b9cf7f0f3a57e78de29d703b | OBJETO: resultado de T-249 (conclusoes a reavaliar) | concluida |
| artefato:research/tarefas/T-249/outbox/tabelas/stats.txt | research/tarefas/T-249/outbox/tabelas/stats.txt | 384773cf161de55534cbd771bb1f9b70bb7c13f59fd26d2d435f09cf7ee7bd3d | mu das 5 variantes e p95 correlacionado de T-249 (referencia a reproduzir) | concluida |
| artefato:research/tarefas/T-249/outbox/tabelas/preregistro.txt | research/tarefas/T-249/outbox/tabelas/preregistro.txt | e159fa102e1dd9a8c25eec5091d0f508234cbe4bc42ffb3a98ae455986f12b43 | pre-registro de T-249 | concluida |
| artefato:research/tarefas/T-249/outbox/tabelas/out_comp_7.txt | research/tarefas/T-249/outbox/tabelas/out_comp_7.txt | 519c5071270104875336b436e6c5a86c8f887655286e101a9910f1e724d7fab0 | saida do comp a 10^7 de T-249 (mu por variante) | concluida |
| artefato:research/tarefas/T-249/outbox/tabelas/out_comp_8.txt | research/tarefas/T-249/outbox/tabelas/out_comp_8.txt | c2afe2dec30818ec5f64310f207a3c0995acd44c58823ce87cfeeece113bf407 | saida do comp a 10^8 de T-249 (mu por variante) | concluida |
| artefato:research/tarefas/T-252/outbox/codigo/nulo-t252.inc | research/tarefas/T-252/outbox/codigo/nulo-t252.inc | ffcd6491a5a2a899df2af486109b6939429decda75fb46f6af5db769d7274589 | driver do nulo com familias LEG/FIX/MT (usar FIX); T-252 concluida | concluida |
| artefato:research/tarefas/T-252/outbox/codigo/gera-copias-t252.js | research/tarefas/T-252/outbox/codigo/gera-copias-t252.js | 4cbb91b5dc2f86f2e247006f61c898a98619aa7d852e514c4d435939b329c0ef | gerador de nulo.cpp | concluida |
| artefato:research/tarefas/T-252/outbox/codigo/stats-t252.js | research/tarefas/T-252/outbox/codigo/stats-t252.js | 2f67d1505a7ae6ff404de146fe7f1bb93f25fb8b473dc930968adb15ffd35e46 | estatistica p95 tipo 7, bootstrap, posicao | concluida |
| artefato:research/tarefas/T-253/outbox/codigo/roda-t253.ps1 | research/tarefas/T-253/outbox/codigo/roda-t253.ps1 | 75e220da03a45f6c53a5afaba604f57762785c7a0f94bc56d2c959073c18371e | lancador do nulo com medicao de carga (OP-440); T-253 devolvida (fotografia mutavel) | devolvida |
| artefato:research/tarefas/T-253/outbox/resultado.md | research/tarefas/T-253/outbox/resultado.md | c19d6a9b6d3b1c64be65f0c4804278cc206ee145c384fb0bac6242cd8017b3d6 | referencia: p95 FIX de T-253 a 10^7/10^8 (controle cruzado do nulo re-executado); T-253 devolvida | devolvida |
| artefato:research/tarefas/T-253/outbox/tabelas/stats_prim_7.txt | research/tarefas/T-253/outbox/tabelas/stats_prim_7.txt | 4c077b511cb5dea204ff031036232dd01c6950a253d3e134d3ffabdd9818778b | referencia: stats FIX M=1000 a 10^7 de T-253; devolvida | devolvida |
| artefato:research/tarefas/T-253/outbox/tabelas/stats_prim_8.txt | research/tarefas/T-253/outbox/tabelas/stats_prim_8.txt | 4225def31ac5ebeb3aa7ab9cebe787a0b465a766f8a6234c49c0f4f517aa05af | referencia: stats FIX M=1000 a 10^8 de T-253; devolvida | devolvida |
| OP-931-nulo-main-inc-de-t-245-t-249-t-250-semeia-fluxos-deslocados-.md | research/oportunidades/OP-931-nulo-main-inc-de-t-245-t-249-t-250-semeia-fluxos-deslocados-.md | c9996d20a45dfe162c7de6bcd7d335e4f2c1da27f988f2438af280a4d040e31d | oportunidade de origem |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-245/** | nulo correlacionado e drivers de T-245; defeito medido em T-252; nao e insumo |
| research/tarefas/T-250/** | driver identico ao de T-245; fora do escopo |
| research/tarefas/T-249/outbox/tabelas/ (demais: out_var_*, out_nulo_*, diff_orig_*, carga_*, gera-copias.log, preregistro.sha256.txt) | as variantes sao re-medidas via comp (T-249 verificou comp = programas independentes, 10 de 10); out_nulo de T-249 e o nulo correlacionado, substituido |
| research/tarefas/T-253/** (demais: out_nulo_*, stats_sec_*, stats_prim_6, comparacao.txt, tempos_*, carga_*, preregistro.txt, propostas.md, bundle/) | o nulo FIX e RE-EXECUTADO aqui (T-253 devolvida e mutavel); sobra so o cruzamento de p95 |
| research/tarefas/T-252/outbox/tabelas/** e resultado.md; T-252/outbox/codigo/roda-t252.ps1 | 10^9 fora das escalas; lancador substituido por roda-t253.ps1 |
| research/tarefas/T-239/**, T-235/** (demais arquivos) | apenas os dois .cpp sucessores sao insumo |
| m2_ec_logdetrend/psiE/detrended (demais programas de primos_curva_eliptica) | variantes sao do m2_ec_fast; logdetrend entra so como cabeca do nulo (como em T-252/T-253) |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
