---
id: montagem:T-193:a0469a0d-3601-4752-befe-b362f87f9919
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-06
atualizado_em: 2026-10-06
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-193
papel: agente-cientifico
tarefa_sha256: 23851512ee81560bb4588949fc6d1189f816578985790b9ff8ce54bd598bf22e
tarefa_contrato_sha256: 858720535d2dd6fcc2b9e5aa259a06a5ad3bda6a0768f828e2862ff270710588
outbox: [resultado.md, artefatos-recuperados/CONJECTURA_REPULSAO_FORMAL.md, artefatos-recuperados/entropia_salto_quadratico.js, artefatos-recuperados/README.md, artefatos-recuperados/horizonte_eventos_primos.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-193

## Instrucoes

Origem research/oportunidades/OP-742-busca-de-existencia-de-artefato-em-t-160-varre-so-o-working-.md (defeito, achado em RC-T-160; OP-743 foi encerrada como duplicata dela e transferiu o escopo). Triada e aceita por planejador-g1 em 2026-09-23; respostas na secao Decisao da OP. CONTEXTO. T-160 (estado falhou) declarou C-083 e C-044 sem evidencia localizavel porque buscou so no working tree. O planejador conferiu em 2026-09-23: git show 329f324e^:legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md | wc -l devolve 212; git ls-tree -r --name-only 329f324e^ lista os tres artefatos de C-044 nos caminhos do criterio de morte. T-127 (bloqueada) e a tarefa que precisa desses dois campos. O QUE FAZER. (1) Ler os quatro artefatos so por git show, sem gravar copia no working tree; registrar para cada um o commit, o caminho, o numero de linhas e o sha256 do conteudo. (2) Para C-083 e C-044, propor rigor e modo_sustentacao com a linha do artefato que sustenta cada valor, no mesmo formato de campo que T-127 usa; onde o artefato nao decidir, dizer o que falta. (3) Entregar em outbox/resultado.md, com os comandos. NAO FACA. Nao restaurar arquivo do git para o working tree nem para fontes-legadas/ (decisao de destino citavel fica fora deste escopo; se for necessaria, registrar oportunidade). Nao editar research/evidencias/, REGISTRY, propriedade.md nem T-127. Nao alterar ferramenta de busca nem norma para passar a olhar git history: a parte estrutural de OP-742 fica fora desta tarefa. Nao promover claim nem classificar no canonico: a proposta de campo e insumo para T-127. Nao usar grep -i -F junto. CRITERIO DE MORTE: a tarefa falha se (1) algum dos quatro artefatos nomeados (legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md; legacy/brain/codigo/shared/algoritmos/em_validacao_3/entropia_salto_quadratico.js; legacy/brain/objetivos/obj_5_fisica_termodinamica/README.md; legacy/brain/objetivos/obj_5_fisica_termodinamica/analises/horizonte_eventos_primos.md) nao sair por git show 329f324e^:<caminho> com o sha256 do blob registrado na entrega; (2) a entrega propuser valor de rigor ou modo_sustentacao para C-083 ou C-044 sem citar linha do artefato recuperado que o sustenta; (3) a entrega escrever em legacy/, obsidian/, fontes-legadas/ ou research/evidencias/, ou restaurar arquivo no working tree. Se os artefatos existirem e ainda assim nao decidirem os campos, a entrega registra por campo o que falta, e isso e desfecho valido, nao morte Criterio de aceitacao: os dois claims tem cada campo proposto com linha citada ou declarado nao decidivel com o motivo, e a entrega declara o que mediu, o que nao mediu e o limite do que afirma.

ESCOPO VIGENTE (reescopo do diretor agente-1, evento 000005 de T-193, congelado neste bundle; acrescentado na etapa 0 por agente-3 em 2026-10-06). O texto acima, de tarefa.md, ainda diz "ler so por git show, sem gravar copia no working tree"; o evento 000005 e posterior e o restringe, e e ele que vale onde os dois divergem: (1) a proibicao de restaurar alcanca o caminho original (legacy/...), legacy/, obsidian/, fontes-legadas/ e research/evidencias/, e NAO alcanca outbox/artefatos-recuperados/ desta tarefa; (2) na etapa 1 o executor extrai os quatro blobs por `git cat-file blob <blob>` (execFileSync com argumentos separados, Buffer -> fs.writeFileSync, sem shell e sem redirecionamento; papel secao 6.5) para outbox/artefatos-recuperados/<nome-base>, e prova a igualdade com `cmp` contra o blob e com sha256; (3) os campos de C-083 e C-044 citam linha da copia na outbox, no formato de research/tarefas/T-127/outbox/tabelas/classificacao-derivada.tsv; (4) criterio de morte inalterado; a entrega nao move OP-768 nem OP-742. O OBJETO da tarefa sao os quatro blobs, nomeados aqui por hash e sha256 ANTES do congelamento (medido na etapa 0: `git rev-parse 4dcad5c430476578a5aa6779f8776a7ff8592e62:<caminho>`, `git cat-file -s`, `git cat-file blob | sha256sum`, `| wc -l`; `git rev-parse '329f324e^'` = 4dcad5c430476578a5aa6779f8776a7ff8592e62): ec1f4bb4485bb5a702b1bc8f556d3f11e7394d9e 14299 B c7f9aa6ea6e5e73f2a0a83a709a65a1c5d98b4e42d4d9d1cff66135133ea6cd5 212 L legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md; f7f573ce8dc317e744af5008442aa483c247edd4 12642 B 77ca9e0fd73363e5b9af12d13150c76f2f17b1eaf7001416f9f25e5c69659067 293 L legacy/brain/codigo/shared/algoritmos/em_validacao_3/entropia_salto_quadratico.js; 78d31f3b2872a42a06b2e1992cab84e88aecf16a 3821 B 1df359904a13e7524907f5c4e0d923c006c80f18cb5e7d76d21919330a5a83c2 88 L legacy/brain/objetivos/obj_5_fisica_termodinamica/README.md; d1ee4393665c1d1537c63a8a06b066323c0e1f8c 15040 B 68ca55d20084f378c6904bc1d7569557e9ee6161ec478dcb5943b10b79214d03 348 L legacy/brain/objetivos/obj_5_fisica_termodinamica/analises/horizonte_eventos_primos.md. Le-los por `git cat-file blob` na etapa 1 e o ato pedido (precedente T-211 e T-173, Entrega 1), nao consulta fora do bundle; nenhum outro objeto git e lido. O resultado declara a leitura do criterio de morte (3) "restaurar arquivo no working tree" frente a copia na outbox. Antes de medir, pre-registro em outbox/tabelas/pre-registro.txt.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| PRP-PROPOSTAS-ARQUIVADAS-P-015-CORRECAO-C044-GAMMA-NICOLAS-PROPOSTA | fontes-legadas/brain/propostas_arquivadas/P-015_correcao_C044_gamma_nicolas/PROPOSTA.md | a57a5a6174ac6d0c7a4885b37fc6c55cad8812c0b69e146c2db2a3919c8a0392 | fonte cientifica autoritativa |  |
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
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | 31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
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
| bfa93a29-9cc7-4ae8-b45a-5e1079843c54 | research/tarefas/T-193/eventos/000005-tarefa-transicao.md | c55ce08cf9e20fdb215036772e06c31b9a696bb2fcd23a31586aaaebda90fbff | reescopo do diretor agente-1 que governa o escopo vigente (Instrucoes, paragrafo ESCOPO VIGENTE) |  |
| OP-742 | research/oportunidades/OP-742-busca-de-existencia-de-artefato-em-t-160-varre-so-o-working-.md | adc8cbc86b9b01291c936afaa2075b2bf8afbea1c223df6d773543b9d70bb4bd | oportunidade de origem da tarefa, com a decisao do planejador |  |
| OP-768 | research/oportunidades/OP-768-t-193-exige-git-show-apos-congelamento-mas-proibe-copia-no-w.md | 44fa457564b4f739ccb4430c1c491b33b54b598305afe03c7939688c0f903422 | causa do bloqueio anterior desta tarefa; a entrega nao a move |  |
| RES-T-160 | research/tarefas/T-160/outbox/resultado.md | 8ec515102454453b855d1e792cc0b022abd7117d415bd3e84332ad990eb47118 | entrega que declarou C-083 e C-044 sem evidencia localizavel (busca so no working tree) | falhou |
| RC-T-160 | research/revisoes/RC-T-160-docs-conjectura-repulsao-formal-md-e-os-tres-artefatos-de-c-.md | 29ada8f6a09e0499298db94627f9ec06791468b489fb27ead702b7efcee4e6a2 | parecer que localizou os quatro artefatos no git e associou os tres de C-044 via P-015 |  |
| RC-T-127 | research/revisoes/RC-T-127-os-artefatos-que-a-entrega-declara-ausentes-do-disco-estao-n.md | 23b8050350195d94c738b95f65355c8e3a9217a4adc5ee0cbb63db5d746f8133 | parecer que relata o corpo de CONJECTURA_REPULSAO_FORMAL.md (secoes 1, 2, 5); leitura de parecer nao substitui o artefato |  |
| RES-T-127 | research/tarefas/T-127/outbox/resultado.md | c4a9fc294d906e8b147f1dcf5476cf147539dbce7bb0c778a41113d5da8206be | consumidora dos campos; secao 3 fixa o que ja foi derivado (tipo de C-083) e o que espera esta tarefa |  |
| T-127:classificacao-derivada.tsv | research/tarefas/T-127/outbox/tabelas/classificacao-derivada.tsv | 25e6a080878ad301f7641af9ceacf79bc4759d931b4af66513e09d70525e1f95 | formato de campo exigido (claim, tipo_enunciado, rigor, originalidade, modos, preparar, fonte_da_derivacao) |  |
| T-127:classificacao-derivada-preregistro | research/tarefas/T-127/outbox/tabelas/classificacao-derivada-preregistro-2026-09-06.tsv | 42b2018ee09c7c6f27fe2bb9bde0189d23c1501725ad715f43a2e3d201da1271 | versao pre-registrada da mesma tabela, para o formato e a historia das linhas C-083/C-044 |  |
| RES-T-211 | research/tarefas/T-211/outbox/resultado.md | fbc6daf3b286aae7520689d69e9f21170241b9a791b24ade12f3ea36e4bc4d21 | precedente do mesmo ato (blob git -> outbox por cat-file, prova por sha256) |  |
| T-211:extrair.js | research/tarefas/T-211/outbox/codigo/extrair.js | c67c469bec56858b3285d7642532adb09c411f8b21f70d407f46473c8d9ce639 | precedente de codigo da extracao sem shell |  |

## Exclusoes

| caminho | motivo |
|---|---|
| C-083 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| C-044 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| quatro blobs git ec1f4bb4, f7f573ce, 78d31f3b, d1ee4393 (4dcad5c430476578a5aa6779f8776a7ff8592e62:<caminhos do criterio de morte>) | OBJETO da tarefa, nao fonte do bundle; nomeados por blob, bytes, sha256 e linhas em Instrucoes (ESCOPO VIGENTE) antes do congelamento; extraidos na etapa 1 para a outbox, como em T-211. Nao ha copia deles em fontes-legadas (`test -e` nas quatro, 2026-10-06, relatado no evento 000005) |
| research/tarefas/T-193/tarefa.md (vivo) e eventos 000001-000004, 000006 | tarefa.md entra pelo nucleo como bundle/tarefa.md; eventos anteriores sao historico do bloqueio ja resumido em OP-768 e no evento 000005; 000006 e a reserva desta montagem |
| research/oportunidades/OP-743-*.md | duplicata encerrada de OP-742 que transferiu o escopo (dito em OP-742, congelada) |
| research/revisoes/RC-T-127-r2-*.md e RC-T-160 .log.md, OP-742/OP-768 .log.md | segundo parecer de T-127 trata de dossies e N5 (titulo), nao do corpo dos artefatos; historicos companheiros nao trazem conteudo usado na derivacao |
| research/tarefas/T-127/outbox/tabelas/compare-claim.json e propostas.md | nao trazem C-083 nem C-044 no formato de campo (lido: grep -nE 'C-083|C-044' nas tabelas devolveu so as duas .tsv) |
| research/tarefas/T-173/ | precedente ja descrito por T-211/outbox/resultado.md (congelado); o ato desta tarefa segue T-211 |
| portao de precedencia (papel secao 0.2) | nao rodado: tarefa de plataforma que propoe campos de classificacao a partir de artefato nomeado; nao afirma novidade |
| oportunidades da ordem (OP-786, OP-826, OP-829, OP-833, OP-834, OP-837, OP-839, OP-845, OP-846, OP-853, OP-855, OP-856 e 8 omitidas) | chegaram por papel_alvo ou por citacao de ferramenta; pelos titulos tratam de outras tarefas e ferramentas (T-139, T-105, T-155, T-189, T-191, T-221, portao-precedencia.js, busca-literal.js com rg-harness), nao de C-083, C-044 nem dos quatro blobs |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-742-busca-de-existencia-de-artefato-em-t-160-varre-so-o-working-.md | C-083, C-044 | titulo | OP-742 — busca de existencia de artefato em T-160 varre so o working tree e nunca git hist |
| research/oportunidades/OP-743-t-160-busca-de-existencia-de-artefato-varre-so-o-working-tre.md | C-083, C-044 | titulo | OP-743 — T-160: busca de existencia de artefato varre so o working tree, nunca git history |
| research/revisoes/RC-T-127-os-artefatos-que-a-entrega-declara-ausentes-do-disco-estao-n.md | C-083 | titulo | RC-T-127 — os artefatos que a entrega declara ausentes do disco estao no git do proprio re |
| research/revisoes/RC-T-160-docs-conjectura-repulsao-formal-md-e-os-tres-artefatos-de-c-.md | C-044 | titulo | RC-T-160 — docs/CONJECTURA_REPULSAO_FORMAL.md e os tres artefatos de C-044 estao recuperav |
