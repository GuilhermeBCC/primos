---
id: montagem:T-136:f2fcfbd9-a30b-4e4b-8d6d-1536dee8dfa5
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-11
atualizado_em: 2026-09-11
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-136
papel: agente-cientifico
tarefa_sha256: 0d2fdc1166748be4408d80100f022b6238d5b7d2284ec914647f428e1d6707d7
tarefa_contrato_sha256: d5c1ecd45da3fab200f9cf9e004f3c0ee1b9289e2b0f9ee32e72dca447c8164e
outbox: [resultado.md, propostas.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-136

## Instrucoes

Proposta pelo executor de T-131, confirmada por agente-2. Motivo declarado: T-131 fechou o item 2 dos tres que a investigacao anterior mediu, e mediu de novo que este e o item que de fato prende: migrar as 70 entidades nao solta um byte de fontes-legadas. Enquanto isso nao for decidido, todo trabalho de migracao e feito sob a expectativa de um desfecho que a regra atual nao permite. E decisao de norma e por isso o papel_alvo e o dono. Tipo: registro. CRITERIO DE MORTE: se a decisao for que a pasta fica, a tarefa entrega isso escrito e encerra — resultado legitimo, e melhor que a expectativa tacita de que migrar um dia a dispensa; se a decisao mudar a regra, a tarefa falha se a mudanca deixar qualquer proveniencia sem conferencia, porque afrouxar o portao para excluir a pasta seria trocar integridade por espaco em disco. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

ACRESCIMO DA MONTAGEM (agente-3, 2026-09-11). Nada abaixo e conclusao; sao os passos que a
entrega tem de medir antes de escrever qualquer decisao.

AUTORIDADE. A proposta declarou que o destino da decisao e o dono. O executor NAO edita
`research/ferramentas/propriedade.js` nem `research/migracao/propriedade.md` (ambos fora da
outbox) e nao emite decisao estrategica em nome do dono: entrega a analise medida e UMA
recomendacao, e toda mudanca de regra sai como proposta em `propostas.md`, com criterio de
morte proprio.

ENTRADAS POR CAMINHO: `research/ferramentas/propriedade.js`; `research/migracao/propriedade.md`;
`research/migracao/propriedade.log.md`; `research/ferramentas/validar.js`;
`research/ferramentas/migrar.js`; `research/ferramentas/recertificar.js`;
`research/ferramentas/montar-contexto.js`; `research/testes/nucleo.test.js`;
`fontes-legadas/README.md`.

CRITERIOS DE ACEITACAO, todos de medicao:

1. Recontar no `propriedade.md` congelado: linhas de dados, linhas com `origem_legada`,
   origens distintas, e a quebra por fase (`legado`, `preparada`, `validada`, `migrada`). O
   `630` vem de `T-131` e o `547` de `OP-573`; confira os dois contra o arquivo congelado e,
   se divergirem, publique os dois numeros com a data de cada um. Declare o script que conta.
2. Ler `validateOwnership` e enumerar, por fase, cada conferencia que depende do arquivo
   vivo em `fontes-legadas/` e o que ela garante. Depois procurar, nas outras fontes do
   bundle (`migrar.js`, os dossies descritos em `RES-T-126`/`RES-T-128`, `recertificar.js`),
   se alguma OUTRA conferencia cobre a mesma garantia depois de `migrada`, e sobre qual
   objeto (arquivo inteiro, trecho extraido do `REGISTRY`, digest no front matter). O
   critério de morte depende exatamente disto: tente refutar a hipotese de que existe
   cobertura redundante, e publique o que achou e o que nao achou com o denominador.
3. Para cada uma das tres saidas do objetivo (coluna deixa de apontar para pasta viva; regra
   so ate `migrada`; pasta fica) e para qualquer quarta que as fontes sustentem, escrever:
   onde os bytes certificados passam a morar, que conferencia sobra, e quantas linhas ficam
   SEM conferencia. Aplicar o criterio de morte a cada uma, por escrito.
4. Se uma saida depender de fato que o bundle nao contem (por exemplo, se os bytes de cada
   origem existem num objeto do git), NAO afirme o fato: diga que ele e premissa nao medida
   nesta tarefa e proponha a medicao como tarefa em `propostas.md`. O limite do baseline
   (`propriedade.md`, secao sobre 14/jul/2026) e `OP-026` sao as fontes para o que o git
   pode ou nao provar.
5. `Exclusoes` registra duas afirmacoes de terceiros, em documentos de raiz que a ferramenta
   nao congela (`LEIA-ME-WORKTREE.md`, `FUNCIONAMENTO.md`), sobre o que o validador aceita
   numa linha `migrada` e sobre a procedencia gravada no cabecalho das linhagens. Nao as
   aceite nem as descarte: confira cada uma no codigo congelado (`propriedade.js`,
   `preparar-linhagem.js`) e publique o trecho que a sustenta ou a derruba.
6. Este nao e trabalho de novidade: o portao de precedencia do papel (0.2) nao se aplica, e
   por isso nao foi rodado na montagem.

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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | f19be1a434f4bf73d34425a8f345bb429136c6e26601085ebae932a6c5b0a6a2 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 5d9c215a03ffd5fb18944d9743c24905dcd76799ada11ccef698906bd5cf9da1 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| research.ferramentas.propriedade | research/ferramentas/propriedade.js | e57af4eb63c69eead3e4f57f0f1710fc093eaff2f9f73e6cc70313eb52ba2a29 | o portao: validateOwnership exige origem_legada viva e batendo em toda fase |  |
| research.ferramentas.validar | research/ferramentas/validar.js | 8dfe9431ecfecf6fa55cdc757b01f1042668a16788911573cd2503674970b7f8 | consumidor do portao (preflight) e FASES_ISENTAS |  |
| research.ferramentas.migrar | research/ferramentas/migrar.js | f790515049cf26d5bf818ff20f71b166db3c0a2bb365a565e147817a254612b7 | prepare-claim, compare-claim e promote: os digests legado_*_sha256 que o dossie carrega |  |
| research.ferramentas.recertificar | research/ferramentas/recertificar.js | e7456e128df6e979ee08150f6a5c0a3804dcc5a1601e694c1aa3b7f49fac9e15 | regravacao de hash_legado e legado_registry_sha256 |  |
| research.ferramentas.evidencia | research/ferramentas/evidencia.js | 8cece8d220cbacab6ecfa5c0b134910b36809911fbe71406583d3865d6539adc | consumidor que cita hash_legado |  |
| research.ferramentas.montar-contexto | research/ferramentas/montar-contexto.js | c0b00150502d5113080f4fdd848c130ae8bf08147d6105eb4bd87634da7130a4 | consumidor do portao na montagem (marco-legado em resolveSources) |  |
| research.testes.nucleo | research/testes/nucleo.test.js | 0fd9dd9c395b34ad69e66eb9edff00628575541fc63482b6be856c0ab6ec7ae7 | testes que exercitam validateOwnership com origem legada real e a saida de FASES_ISENTAS |  |
| research.historico.migracao-propriedade | research/migracao/propriedade.log.md | 056aed601f64348a09ee2f90d45cc43c7bb2e932e531f9a10c0be626f7fd7506 | historico de propriedade.md: regravacoes e re-apontamento para fontes-legadas |  |
| OP-026 | research/oportunidades/OP-026-45-hashes-do-legado-certificam-bytes-que-o-git-nunca-armazen.md | 641eb1e6a15f28e7081b6e09b669d69156829422a46af0461c2da080e6fd04f4 | antecedente: hashes que o git nunca armazenou e a decisao (a) do dono |  |
| OP-414 | research/oportunidades/OP-414-o-alvo-declarado-passa-a-ser-excluir-legacy-e-a-distancia-me.md | 5293a49499469cd96ff9242e7d105729483aa6adf705d1a06000e543131c9cbe | antecedente: criacao de fontes-legadas ao excluir legacy |  |
| OP-573 | research/oportunidades/OP-573-fontes-legadas-tem-704-arquivos-e-547-origens-declaradas-157.md | ca6ca12a822372516de6fb8db68d597388e27d84f8a76aed73868e1ea9d71218 | medicao 704 arquivos x 547 origens declaradas; saida que depende de T-136 |  |
| OP-574 | research/oportunidades/OP-574-o-registry-nao-declara-sha256-de-artefato-nenhum-e-o-ramo-a-.md | 68b6dd85d9e1d7d3bdb482f9c80736523db2e7074838926d5636b9a772f9dd22 | vizinho: REGISTRY nao declara sha256 de artefato |  |
| OP-576 | research/oportunidades/OP-576-a-exclusao-de-legacy-levou-1504-dos-1509-arquivos-de-codigo-.md | b7df3f6720210773da78e45f53ad1d1073d46d6e1591d2ab315e2f1af33e1cc2 | vizinho: exclusao de legacy e codigo exigido por tarefa viva |  |
| RC-T-131 | research/revisoes/RC-T-131-os-tres-ramos-do-criterio-de-morte-nao-dispararam-e-os-numer.md | 85ead8798b3689ec384ac0c8b7aef6f02c42995ec3eaba12beed32ab9e4c7de8 | parecer que admitiu a proposta que virou T-136 |  |
| RES-T-126 | research/tarefas/T-126/outbox/resultado.md | 2f9740d638b74f79859d1855743d3703ee7dc8708f3759c28c0d41772970a980 | medicao de origem: migrar C-074 nao solta fontes-legadas (secao 5 item 4) |  |
| RES-T-131 | research/tarefas/T-131/outbox/resultado.md | 985d7d115ae53f33735bc676245ad1c79ebd79859443c677391f8fb4a9b4b6f4 | medicao de origem: secao 10, os 630 hash_legado |  |
| PROP-T-131 | research/tarefas/T-131/outbox/propostas.md | 6e022bf9440349e663df80f83679b82b6cdfee081f7c20488d1bba3ba4c54a63 | proposta integral que virou T-136 |  |
| RES-T-128 | research/tarefas/T-128/outbox/resultado.md | 1ca0b589035f1881bfe950e22b78ad89bb23f2be666e18da0e4b93b8016130cd | o comando promote e seus quatro portoes |  |
| RES-T-141 | research/tarefas/T-141/outbox/resultado.md | ef92e77518c736f55bc5db00f6c4674efe169b1fbba0e7c75bad47235b0cb468 | decisao vizinha sobre artefatos de codigo que depende de T-136 |  |
| T-173-resultado | research/tarefas/T-173/outbox/resultado.md | 791b71d94966e061b6f95928e0b7f0d52a5ce6440e4021b69fca5141ae7db946 | caso vivo: nova linha de origem legada de codigo declarada em 2026-09-08 |  |
| legado:fontes-legadas/README.md | fontes-legadas/README.md | 5af4e32556847f0ac3e77d1eb0b30c207cfbf43ec5930e54d8ce17ce4b7269e5 | a descricao que a propria pasta faz de si |  |
| research.ferramentas.preparar-linhagem | research/ferramentas/preparar-linhagem.js | 9baca4444d105db8ad879c6684548fbccdc9844ae86fbef3d25ae1a04abbcd52 | gerador do cabecalho das linhagens: grava origem legada e digest da origem no proprio documento |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/metadata.js | dependencia estatica de validar.js, migrar.js, montar-contexto.js, nucleo.test.js e preparar-linhagem.js; zero ocorrencias de hash_legado/origem_legada (grep na montagem); o executor le os consumidores, nao os executa |
| research/ferramentas/historico.js | dependencia estatica de validar.js, migrar.js, recertificar.js, nucleo.test.js e preparar-linhagem.js; zero ocorrencias de hash_legado (grep na montagem) |
| research/ferramentas/artefatos-aposentados.js | dependencia estatica de validar.js e nucleo.test.js; zero ocorrencias de hash_legado |
| research/ferramentas/revisao-critica.js | dependencia estatica de validar.js e migrar.js; zero ocorrencias de hash_legado |
| research/ferramentas/catraca-normativa.js | dependencia estatica de validar.js; zero ocorrencias de hash_legado |
| research/ferramentas/oportunidades.js | dependencia estatica de validar.js e nucleo.test.js; zero ocorrencias de hash_legado |
| research/ferramentas/papeis.js | dependencia estatica de montar-contexto.js; zero ocorrencias de hash_legado |
| research/ferramentas/tarefas.js | dependencia estatica de montar-contexto.js; zero ocorrencias de hash_legado |
| research/ferramentas/projetar.js | dependencia estatica de nucleo.test.js; chama validateOwnership (congelado) mas zero ocorrencias de hash_legado |
| research/ferramentas/projetar-espinha.js | dependencia estatica de nucleo.test.js; zero ocorrencias de hash_legado |
| lib/legado.js | dependencia estatica de migrar.js, montar-contexto.js e nucleo.test.js; fora de research/ e da raiz legada, a ferramenta nao resolve propriedade; zero ocorrencias de hash_legado (grep em lib/*.js) |
| lib/registry-parser.js | dependencia estatica de migrar.js e nucleo.test.js; fora de research/ e da raiz legada; zero ocorrencias de hash_legado |
| AGENTS.md | fora de research/ e da raiz legada, sem propriedade resolvivel; o papel manda nao reconstruir norma global; a autoridade por fase chega pelo cabecalho de propriedade.md e por MAPEAMENTO-LEGADO.md |
| LEIA-ME-WORKTREE.md | documento de raiz (branch migracao/classificar-linhagens, 2026-08-31) que AFIRMA, linhas 35-37, que uma linha migrada pode largar origem_legada e hash_legado e o validador aceita, e que esse caminho libera fontes-legadas sem mudar norma; afirma tambem, linhas 32-34, que cada linhagem carrega origem e digest no proprio cabecalho. Fora de research/ e da raiz legada, a ferramenta nao o resolve. As duas afirmacoes sao conferiveis no bundle: a primeira em propriedade.js, a segunda em preparar-linhagem.js. Afirmacao de terceiro, nao medicao desta montagem: o executor tem de testa-la, nao aceita-la |
| FUNCIONAMENTO.md | documento de raiz, linha 185: afirma que a linha so perde origem_legada/hash_legado ao chegar em migrada; mesma razao de exclusao e mesma conferencia que LEIA-ME-WORKTREE.md |
| CLASSIFICACAO-2026-08-31.md | documento de raiz, linha 79, cita esta decisao como pendente; sem conteudo sobre o portao alem da citacao |
| research/linhagens/ | 548 documentos (5,8 MB com os .log.md), cada um e o destino de uma entidade em fase preparada/validada; a autoridade dessas entidades e fontes-legadas (papel, 0.1), e incluir o destino seria dual-write. O formato do cabecalho que as linhagens carregam esta no gerador congelado preparar-linhagem.js |
| fontes-legadas/ (exceto README.md, REGISTRY.md, STATE.md, RETRACTIONS.md) | as 547 origens declaradas e os 157 nao declarados de OP-573; o objeto da decisao e a regra que as confere, nao o conteudo delas, e o bundle nao comporta 700 arquivos |
| research/testes/operacao.test.js | 392 KB; unica ocorrencia de hash_legado (linha 4426) e um fixture de manifesto com origem_legada e hash_legado vazios num teste de fase desconhecida |
| research/oportunidades/*.log.md e research/revisoes/*.log.md das entidades incorporadas | historico de edicao dos registros ja congelados; a versao vigente de cada um esta em Arquivos |
| research/oportunidades/OP-034, OP-412, OP-572, DEC-003 | citam hash_legado de passagem (OP-572 como barreira para editar REGISTRY; DEC-003 como razao para nao escrever no legado); nenhuma mede o portao |
| research/revisoes/RC-T-131-r2 e RC-T-131-r3 | pareceres das reentregas de T-131; RC-T-131-r2 linha 41 confere a afirmacao da secao 10 de RES-T-131 contra propriedade.js:137-141, ja congelados aqui |
| research/tarefas/T-133/ | classificacao das linhagens; bloqueada (outbox mutavel); nao trata do portao |
| research/tarefas/T-127/ | preparacao de 8 dossies; bloqueada; nao trata do portao |
| research/tarefas/T-141/outbox/codigo/, T-141/outbox/tabelas/, T-173/outbox/ (exceto resultado.md) | artefatos regeneraveis das medicoes de codigo; o resultado de cada tarefa, congelado, traz os numeros que tocam fontes-legadas |
| research/avaliacoes/fluxo-ciencia-2026-09-07/ | avaliacao do fluxo; cita T-136 como exemplo de classe de tarefa, nao mede o portao |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
