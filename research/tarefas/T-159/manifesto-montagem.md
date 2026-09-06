---
id: montagem:T-159:fa732a20-78a4-4927-8b15-92f5cbb35836
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-06
atualizado_em: 2026-09-06
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-159
papel: agente-cientifico
tarefa_sha256: e7e21196cc4b2b67cb00c083df9253c3ad2d385d0498a8dfdbeda38dea46264e
tarefa_contrato_sha256: 5529a74df9f92a40654d9dc16475c0a3c8675701bc482d3969a71ab57a1fbc64
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-159

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-626-uma-reivindicacao-abandonada-em-executando-serve-a-mesma-ord.md (OP-626). Por que vale: **Medido em 2026-09-06, sobre copia integral da fila real, com o codigo vivo:** Custo estimado pela oportunidade: **Nao e "ligar o muro de volta", e quem tentar isso reintroduz `OP-514`.** Aquela oportunidade NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A tarefa derivada **falha** se:  1. a reproducao com **40 rodadas de ator inedito** sobre copia da fila real **nao** confirmar a    corrida de repeticao — se a maior corrida for menor que `ATORES_ANTES_DE_ESCALAR`, a premissa    cai inteira; 2. o conserto proposto **reintroduzir** o falso positivo de `OP-514`: se um ator com transicao    legal disponivel passar a receber escalada de diretor em vez da ordem normal, o conserto e pior    que o defeito e a tarefa falhou; 3. depois do conserto, a mesma simulacao de 40 rodadas **continuar** sem alcancar nenhum degrau    abaixo da faixa de execucao. O item existe para destravar o que esta abaixo; se nao destrava,    nao serve. ORCAMENTO DECLARADO (o criterio nomeia faixa): O criterio de morte nomeia **40 rodadas** de `despertar` sobre copia da fila real, duas vezes (antes e depois do conserto). A aritmetica, com a taxa medida nesta maquina em 2026-09-06: | item | conta | resultado | |---|---|---| | copia da fila real | 1 copia integral de `research/`, medida | ~60 s | | taxa por rodada de `despertar --reservar` | 18 rodadas x 2 variantes passaram de 600 s no relogio | **~17 s/rodada** | | 40 rodadas, uma variante | `40 x 17 s` | ~11 min | | duas variantes (antes/depois) mais as copias | `2 x (11 min + 60 s)` | **~24 min de parede** | **Teto declarado: 40 minutos de tempo de parede em maquina nao quiescente**, que e a condicao real desta maquina — ha agendas e subagentes concorrendo. Nada aqui exige GPU, rede ou Ollama. A taxa de 17 s/rodada e **piso pessimista**: ela vem de uma corrida que estourou o relogio de 600 s, entao o valor verdadeiro e menor. Se a remedicao der taxa muito diferente, a tarefa deve declarar e seguir — o teto tem folga de mais de 60%. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | a29dadf6408b456db895fa289c860dbb88066f60ae88150a8cc4929e96d024dd | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | b688137baad8a4b9521353845070149b6cc1137e5425b75cc25a58924a2f0e76 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | b05a40715a870ab759a85ba8079c4ab80660a45a37aa1b3c77be18a9c2002bd5 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| research.ferramentas.despertar | research/ferramentas/despertar.js | 2430084a1d2428db263f2033563bb9fc3b57f4eba6d654364dc55f2210742140 | o objeto da tarefa: as linhas 1111-1112 (contador calculado e nao usado), a tabela PRIORIDADE, o laco de selecao e as tres faixas com proximo:null |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | 2c27f29303c9dd269b688816e9c2d479be1ec79c2ceafff80c56c77c39954c7b | grafo NEXT, transitionTask (inclusive --dry-run), leaseAtiva e as portas de separacao que decidem se existe aresta servivel |  |
| research.ferramentas.lease | research/ferramentas/lease.js | ce71df7653ad315d99dc2b05d2d43924a84265608feecee2d1ea6474e6d47ed2 | expiracao de lease: o mecanismo que a direcao (a) de OP-626 propoe reusar |  |
| research.governanca.despertar.v1 | research/governanca/DESPERTAR.md | 67d1f1b8cd04c57b4ec0f98e67bc7d0bd2cf779744972aa643876121d984371c | a norma que a ordem servida executa; secoes 2, 5.5 e 5.6 dizem o que uma faixa emparedada deve produzir |  |
| OP-626 | research/oportunidades/OP-626-uma-reivindicacao-abandonada-em-executando-serve-a-mesma-ord.md | 30709d13708129e723d0a8bda7d10ed67ebba310579486cbdb88e4a84c406916 | a oportunidade de origem, inclusive a secao 'O que NAO se sustenta' com as cinco fraquezas declaradas pelo dono |  |
| OP-514 | research/oportunidades/OP-514-o-muro-de-despertar-js-dispara-sem-conferir-se-existe-transi.md | c53c430806b747bb80689bb3f1fc7568dc6a0fc2a712a1974f4bc0ed4e1da0a0 | a decisao que desligou o muro nesta faixa; o falso positivo que o conserto NAO pode reintroduzir (criterio de morte 2) |  |
| OP-581 | research/oportunidades/OP-581-degrau-13-sem-freio-serve-t-080-por-35-rodadas-e-os-degraus-.md | 7d47508f6a04fff4caad59155f92159a4e85295768f76b7cc21c543b0fb72b52 | vizinha medida como insuficiente pelo proprio dono (82 rodadas identicas com e sem o conserto); prova que o degrau 13 fica abaixo desta faixa |  |
| OP-625 | research/oportunidades/OP-625-atoresquebateram-deduplica-por-ator-entao-o-mesmo-ator-servi.md | f1f77dc6515513d91248c0c71ae4d7a85f2d1b7ac382df9a12a83d9c8c35242e | vizinha registrada no mesmo dia sobre o mesmo limiar; objeto distinto (ator unico) e preciso separar os dois na entrega |  |
| Z-022 | research/zeladoria/Z-022-o-muro-de-despertar-js-conta-atores-servidos-e-nunca-confere.md | 0f42750750f05f97afa835106e6b8e71c239c65cc51b418f9f0e1ee415035a20 | o item de zeladoria que originou OP-514; mostra por que a peca 2 foi promovida em vez de resolvida |  |
| T-127 | research/tarefas/T-127/tarefa.md | 3690dcb0610a0a4f6455d56ca72668ac2386aeeb798770fde7a092dd9c0710c3 | a instancia viva citada pela oportunidade: estado, papel, classe e prioridade |  |
| 28c90e56-764e-4b99-b1db-0ebb8f6ed125 | research/tarefas/T-127/eventos/000001-tarefa-criada.md | 9559762e2991de00e0bafc4db3eb6444d8edfcf48bdf2eff33423fcc1a14df25 | cadeia de eventos de T-127: e ela que responde POR QUE a tarefa parou, pergunta que OP-626 declara nao ter verificado |  |
| 8426e5c7-ab58-4ca4-84e7-2415408e7ce7 | research/tarefas/T-127/eventos/000002-tarefa-transicao.md | 07980f67b0b4fe9fef7159b492db600bb48550cc98ca18817ef3a0c2187f5a91 | idem |  |
| 782b75cb-3ab1-4894-b71c-4f5b06321a74 | research/tarefas/T-127/eventos/000003-tarefa-transicao.md | 4f989598fd4b9598cdb177ede1ed73322a3b230b07724c354339f2486c6efddd | idem |  |
| 24a4c4df-227e-49d7-8d0e-69ba59ada3e8 | research/tarefas/T-127/eventos/000004-tarefa-transicao.md | ad84e6c0852ee58215d18d61b45b3c591a0b10f1113c2ecda4d670473bd3b904 | idem |  |
| a871deb9-b569-4f6e-b25c-90c1e0c3b775 | research/tarefas/T-127/eventos/000005-tarefa-transicao.md | 2d9817dbd8d1fb0d9136a4765ec84970678ff35844346d451db4d09cbd4d6b0c | idem |  |
| 524a7294-188b-4eb7-8d14-4cab1baa8289 | research/tarefas/T-127/eventos/000006-tarefa-transicao.md | 28b5b398b82aee5e0a1550d99eb263f4f37d87e373b40ae7cc0467e531a597b2 | idem |  |
| research.testes.operacao | research/testes/operacao.test.js | d40184e69870c3b568cd56644266ca6d69426e22cb007e15330b97fb29636a4a | a suite que ja fixa por asercao o comportamento de OP-099/OP-514 e do esgotamento; e o instrumento do criterio de morte 2 |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-127/tentativas.jsonl | 122 B, sem front matter: nao ha entidade documental que a porta de propriedade resolva, entao o arquivo nao pode ser congelado por caminho. O conteudo INTEIRO e transcrito na entrega (outbox/resultado.md) e sao exatamente duas linhas, ambas com "recusa": true e estado "contexto_pronto" — conferido por `cat` em 2026-09-06T14:21Z |
| research/ferramentas/metadata.js | colaborador estatico dos arquivos congelados, EXERCITADO POR EXECUCAO e nao por leitura: toda medicao desta tarefa roda `despertar` de verdade, e o que este arquivo faz aparece no JSON da ordem e em `recusadas`. Congela-lo custaria mais que o teto e nao mudaria nenhuma decisao. LIMITE DECLARADO: por nao le-lo, a entrega nao afirma nada sobre o INTERIOR dele — so sobre o que o comando observou. |
| research/ferramentas/papeis.js | colaborador estatico dos arquivos congelados, EXERCITADO POR EXECUCAO e nao por leitura: toda medicao desta tarefa roda `despertar` de verdade, e o que este arquivo faz aparece no JSON da ordem e em `recusadas`. Congela-lo custaria mais que o teto e nao mudaria nenhuma decisao. LIMITE DECLARADO: por nao le-lo, a entrega nao afirma nada sobre o INTERIOR dele — so sobre o que o comando observou. |
| research/ferramentas/labs.js | colaborador estatico dos arquivos congelados, EXERCITADO POR EXECUCAO e nao por leitura: toda medicao desta tarefa roda `despertar` de verdade, e o que este arquivo faz aparece no JSON da ordem e em `recusadas`. Congela-lo custaria mais que o teto e nao mudaria nenhuma decisao. LIMITE DECLARADO: por nao le-lo, a entrega nao afirma nada sobre o INTERIOR dele — so sobre o que o comando observou. |
| research/ferramentas/planejar.js | colaborador estatico dos arquivos congelados, EXERCITADO POR EXECUCAO e nao por leitura: toda medicao desta tarefa roda `despertar` de verdade, e o que este arquivo faz aparece no JSON da ordem e em `recusadas`. Congela-lo custaria mais que o teto e nao mudaria nenhuma decisao. LIMITE DECLARADO: por nao le-lo, a entrega nao afirma nada sobre o INTERIOR dele — so sobre o que o comando observou. |
| research/ferramentas/propor.js | colaborador estatico dos arquivos congelados, EXERCITADO POR EXECUCAO e nao por leitura: toda medicao desta tarefa roda `despertar` de verdade, e o que este arquivo faz aparece no JSON da ordem e em `recusadas`. Congela-lo custaria mais que o teto e nao mudaria nenhuma decisao. LIMITE DECLARADO: por nao le-lo, a entrega nao afirma nada sobre o INTERIOR dele — so sobre o que o comando observou. |
| research/ferramentas/revisao-critica.js | colaborador estatico dos arquivos congelados, EXERCITADO POR EXECUCAO e nao por leitura: toda medicao desta tarefa roda `despertar` de verdade, e o que este arquivo faz aparece no JSON da ordem e em `recusadas`. Congela-lo custaria mais que o teto e nao mudaria nenhuma decisao. LIMITE DECLARADO: por nao le-lo, a entrega nao afirma nada sobre o INTERIOR dele — so sobre o que o comando observou. |
| research/ferramentas/zeladoria.js | colaborador estatico dos arquivos congelados, EXERCITADO POR EXECUCAO e nao por leitura: toda medicao desta tarefa roda `despertar` de verdade, e o que este arquivo faz aparece no JSON da ordem e em `recusadas`. Congela-lo custaria mais que o teto e nao mudaria nenhuma decisao. LIMITE DECLARADO: por nao le-lo, a entrega nao afirma nada sobre o INTERIOR dele — so sobre o que o comando observou. |
| research/ferramentas/montar-contexto.js | colaborador estatico dos arquivos congelados, EXERCITADO POR EXECUCAO e nao por leitura: toda medicao desta tarefa roda `despertar` de verdade, e o que este arquivo faz aparece no JSON da ordem e em `recusadas`. Congela-lo custaria mais que o teto e nao mudaria nenhuma decisao. LIMITE DECLARADO: por nao le-lo, a entrega nao afirma nada sobre o INTERIOR dele — so sobre o que o comando observou. |
| lib/legado.js | dependencia estatica APENAS de research/testes/operacao.test.js, que entra no bundle como instrumento do criterio de morte 2 (a suite e rodada por `npm test`, nao lida linha a linha). Nenhuma linha desta ferramenta e objeto desta tarefa. |
| research/ferramentas/evidencia.js | dependencia estatica APENAS de research/testes/operacao.test.js, que entra no bundle como instrumento do criterio de morte 2 (a suite e rodada por `npm test`, nao lida linha a linha). Nenhuma linha desta ferramenta e objeto desta tarefa. |
| research/ferramentas/historico.js | dependencia estatica APENAS de research/testes/operacao.test.js, que entra no bundle como instrumento do criterio de morte 2 (a suite e rodada por `npm test`, nao lida linha a linha). Nenhuma linha desta ferramenta e objeto desta tarefa. |
| research/ferramentas/oportunidades.js | dependencia estatica APENAS de research/testes/operacao.test.js, que entra no bundle como instrumento do criterio de morte 2 (a suite e rodada por `npm test`, nao lida linha a linha). Nenhuma linha desta ferramenta e objeto desta tarefa. |
| research/ferramentas/portao-precedencia.js | dependencia estatica APENAS de research/testes/operacao.test.js, que entra no bundle como instrumento do criterio de morte 2 (a suite e rodada por `npm test`, nao lida linha a linha). Nenhuma linha desta ferramenta e objeto desta tarefa. |
| research/ferramentas/preparar-linhagem.js | dependencia estatica APENAS de research/testes/operacao.test.js, que entra no bundle como instrumento do criterio de morte 2 (a suite e rodada por `npm test`, nao lida linha a linha). Nenhuma linha desta ferramenta e objeto desta tarefa. |
| research/ferramentas/projetar.js | dependencia estatica APENAS de research/testes/operacao.test.js, que entra no bundle como instrumento do criterio de morte 2 (a suite e rodada por `npm test`, nao lida linha a linha). Nenhuma linha desta ferramenta e objeto desta tarefa. |
| research/ferramentas/propriedade.js | dependencia estatica APENAS de research/testes/operacao.test.js, que entra no bundle como instrumento do criterio de morte 2 (a suite e rodada por `npm test`, nao lida linha a linha). Nenhuma linha desta ferramenta e objeto desta tarefa. |
| research/ferramentas/retrospectiva.js | dependencia estatica APENAS de research/testes/operacao.test.js, que entra no bundle como instrumento do criterio de morte 2 (a suite e rodada por `npm test`, nao lida linha a linha). Nenhuma linha desta ferramenta e objeto desta tarefa. |
| research/ferramentas/validar.js | dependencia estatica APENAS de research/testes/operacao.test.js, que entra no bundle como instrumento do criterio de morte 2 (a suite e rodada por `npm test`, nao lida linha a linha). Nenhuma linha desta ferramenta e objeto desta tarefa. |
| research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js | dependencia estatica APENAS de research/testes/operacao.test.js, que entra no bundle como instrumento do criterio de morte 2 (a suite e rodada por `npm test`, nao lida linha a linha). Nenhuma linha desta ferramenta e objeto desta tarefa. |
| research/migracao/propriedade.md | consultado na etapa 0 e excluido do bundle por orcamento (196.083 B, 39,6% do plano automatico). Nenhuma fonte desta tarefa e entidade cientifica: todas vem de research/ferramentas, research/governanca, research/oportunidades, research/zeladoria, research/tarefas e research/testes, e nenhuma vem da raiz legada fontes-legadas/. Nao ha conflito de propriedade a resolver e nao ha dual-write possivel. A consulta esta registrada em prova-contexto.md |
| research/tarefas/T-127/bundle/ e research/tarefas/T-127/outbox/ | o bundle e a outbox de T-127 sao de OUTRA tarefa, viva e em execucao por agente-1 neste instante. A pergunta desta tarefa e sobre a FILA (por que a pasta nao andava), nao sobre o conteudo cientifico daquela entrega |
| research/tarefas/*/ (as outras 158 pastas de tarefa) | a fila inteira nao entra como fonte lida: ela entra como OBJETO MEDIDO, por copia integral em scratchpad, e o que o bundle congela e o codigo que a le. Congelar 139 MB de fila seria impossivel sob o teto e inutil, porque a medicao roda contra uma copia datada, cujo censo por estado esta publicado no resultado |
| research/oportunidades/*.log.md das quatro OP incorporadas | historicos de arquivo append-only; a entrada relevante de OP-514 (a consolidacao de 2026-08-31) esta transcrita no resultado, e nenhuma decisao depende do resto |
| research/oportunidades/ (as outras 1.247 entradas) | excluidas em bloco: a busca de duplicata de OP-626 ja nomeia as vizinhas (OP-514, OP-581, OP-625) e as tres estao incorporadas. Nenhuma outra cita despertar.js:1111 nem tentativasSemProgresso |
| research/zeladoria/ (os outros 51 itens) | excluidos em bloco: so Z-022 originou OP-514, e a fila de zeladoria esta em ZERO abertas neste instante (conferido por zeladoria.js listar), fato que a propria medicao precisa declarar porque uma fila nao-vazia mudaria toda rodada de despertar |
| research/revisoes/ | excluida em bloco: OP-626 declara que nenhum parecer aberto cita despertar.js:1111 nem tentativasSemProgresso, e esta tarefa nao julga entrega nenhuma |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
