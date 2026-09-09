---
id: montagem:T-100:758ae107-16d5-47f1-8b80-aaced645b5db
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-26
atualizado_em: 2026-08-26
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-100
papel: agente-cientifico
tarefa_sha256: 0093b59b55860f4aa6ec9c4ebdf050c2db7c688782bb8f5ff31faea9722ae48d
tarefa_contrato_sha256: b948013deef0373997e61186e4e414155969fc4bf6dd374b4cd5d306833a9a88
outbox: [resultado.md, codigo/paralelo.py]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-100

## Instrucoes

Proposta pelo executor de T-068, confirmada por agente-2. Motivo declarado: RES-T-067 secao 10.3 registra que o paralelismo por linha "e real e daria no maximo 12x nesta maquina" e que nunca foi medido, o nivel A rodou em 1 thread nas tres entregas (T-065, T-067 e T-068), e T-068 declarou no pre-registro que deixava essa alavanca de fora para nao fazer as duas leituras do braco 2 divergirem — a afirmacao de 12x segue sendo a unica linha do acervo sobre custo paralelo do nivel A e segue sem lastro medido CRITERIO DE MORTE: falha se o speedup medido ficar abaixo de 2x com 12 processos (o custo sequencial da recorrencia aditiva de Pascal domina e a alavanca do bundle de T-068 secao 4.1 nao existe na pratica), e falha tambem se qualquer rodada paralela devolver T diferente do T serial 150 070 250, caso em que o resultado e o T divergente e o numero de processos que o produziu NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa | |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa | |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa | |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel | |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel | |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel | |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel | |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel | |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel | |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel | |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel | |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel | |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel | |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel | |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel | |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel | |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel | |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | caac39ecd178682d7cfeee2c5dc341c0dc42dfe3e6516769dba731fa88f7f39e | Wikilink normativo de research/MANIFESTO.md | |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md | |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md | |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md | |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md | |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md | |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md | |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md | |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md | |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md | |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 69f8433c7a3f9cbba012f99e434b2153238fa0cf55a83b55569002dbc6ba00ac | Wikilink normativo de research/governanca/PAPEIS.md | |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md | |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md | |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md | |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md | |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md | |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md | |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md | |
| T-068-fatoracao-literal-py | research/tarefas/T-068/outbox/fatoracao-literal.py | 52fe26f46afe0e3bf2355da808bbd14b5f214ddf170fcd87b7b523cc8ab02b71 | implementacao serial do nivel A que esta rodada paraleliza (baseline de corretude e de tempo) | |
| RES-T-068 | research/tarefas/T-068/outbox/resultado.md | ff536dad16c9512026a6112abc9662b91b604aced8585cde281aaba574539ec0 | baseline serial: 362,057 s de parede em p=11 m=4 e T=150 070 250; ambiente declarado | |
| T-068-fatoracao-literal-csv | research/tarefas/T-068/outbox/fatoracao-literal.csv | 27e664b0d3fc750fbd1eced8a4e4aff140bbb144c2995ac8cb25e32ad6afccf0 | tabela medida do baseline serial, com colunas processos e threads | |
| bundle:cf579b66-a197-4981-90f1-0e49250709d1:instrucoes | research/tarefas/T-068/bundle/instrucoes.md | 0cfd1eaa799e09899d138f4f0b862935eeb97d8920d0e78938552d9420350782 | secao 4.1: a alavanca de paralelismo que esta tarefa mede, e a banda de calibracao 4.2 | |
| RES-T-067 | research/tarefas/T-067/outbox/resultado.md | 1d7fc715facc2f573f27a72dea30e5da2ed0b6beb6e34f97310e6867356d70e9 | secao 10.3: a afirmacao de 12x sem lastro que esta tarefa testa | |
| RES-T-065 | research/tarefas/T-065/outbox/resultado.md | df72924514464e82539f28f3f958f05b5fdb6c77eac8a05b0fb238cee357630e | primeira entrega do nivel A no mesmo ponto p=11 m=4 (870,1 s), extremo inferior da banda | |
| OP-349 | research/oportunidades/OP-349-a-banda-de-calibracao-de-tempo-do-bundle-de-t-068-870-1-s-a-.md | 37a092f441d5d54d992a99276e45a987a105ac27446c56c57503b82e8babcf45 | achado aberto sobre a banda de calibracao contra a qual o baseline serial e lido | |
| OP-337 | research/oportunidades/OP-337-o-braco-2-do-criterio-de-morte-de-t-068-mede-6-horas-de-cpu-.md | 77f69f0b74a8680beb6c4062eb1df62ea2f7762e9204f86f70fe42cb4aceca60 | achado aberto sobre parede x CPU somada: a distincao que o speedup desta tarefa torna mensuravel | |
| RC-T-068 | research/revisoes/RC-T-068-os-dois-bracos-do-criterio-de-morte-nao-caem-e-reproduzi-o-z.md | 65fb8dc07d373fa4acbec6e376ac53b272dd4f1fc2473280fc772c51dda2e8a5 | parecer critico sobre o baseline serial que esta rodada usa como referencia | |
| RC-T-067 | research/revisoes/RC-T-067-as-duas-colunas-dao-t-identico-em-todo-primo-medido-5-pontos.md | b0dbe231888a80229694776de24739b2c9cffbd61e75e533d3b86d605962f7ff | parecer critico sobre a entrega que publicou a afirmacao de 12x | |
| RC-T-100 | research/revisoes/RC-T-100-a-coluna-segundos-cpu-somada-da-propria-entrega-refuta-a-cau.md | 3ff5ea1201790809c2cc546c962f3951ceb23a20fa63f1641941cfd6cffc4ab8 | parecer critico desta mesma tarefa: os achados 3 a 6 e o texto substituto de cada menor conserto |  |
| OP-623 | research/oportunidades/OP-623-o-conserto-de-2026-09-01-em-t-100-outbox-resultado-md-fechou.md | b55946fb4848323091514bd49a46d2e82286b7c8d2198ba57ad82790ab1584f4 | achado aberto que roteia esta rodada: reverificacao de 2026-09-05 dos achados 3 a 6 e o criterio de morte do conserto |  |
| T-100-resultado-anterior | research/tarefas/T-100/outbox/resultado.md | 3684aca30ecf20a3dd03bac617e4ea68db15a4fc37bc6d30a429bb264e05570f | estado da entrega antes deste conserto: a versao 'anterior' contra a qual o braco 'nenhum digito muda' de OP-623 e medido | montando_contexto |
| T-100-escala-13-3-csv | research/tarefas/T-100/outbox/tabelas/escala-13-3.csv | f1d2e33856cc8917783f1cdfb62873799e746af2bc8d36a8f9610a63f58866aa | tabela medida que sustenta os achados 5 (repeticao das linhas ipc) e 6 (a celula 1,458 e redundante W=1) | montando_contexto |
| T-100-alvo-11-4-csv | research/tarefas/T-100/outbox/tabelas/alvo-11-4.csv | ee92526129103e9145fd46e572184e10f4d1006511a87966dcac39a882e5c6e8 | terceira das tres tabelas da entrega; necessaria para o denominador do achado 6 ('em CSV nenhum') | montando_contexto |
| T-100-escala-17-3-csv | research/tarefas/T-100/outbox/tabelas/escala-17-3.csv | 7913ab55bd273c94cf1f8d079ed64278ba0d61774fb2d10fb9c963f65eca3d65 | segunda das tres tabelas da entrega; necessaria para o denominador do achado 6 ('em CSV nenhum') | montando_contexto |
| T-100-propostas | research/tarefas/T-100/outbox/propostas.md | 639d1bfba5c17edf8a90d99e8cfbef21f5afd3303691c009e8c4c4fb4ef0f780 | a proposta 3, que o achado 3 nomeia como uma das duas fontes da contradicao com a l.81 | montando_contexto |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-100/outbox/resultado.log.md | log de execucao da rodada de 26/ago; este conserto e de rotulo e alcance de frase, nao de medicao, e nenhum dos quatro achados cita o log |
| research/tarefas/T-100/outbox/codigo/paralelo.py | codigo da medicao; OP-623 proibe alterar numero, entao o codigo nao e tocado nem lido nesta rodada |
| research/tarefas/T-100/outbox/codigo/derivadas.py | idem paralelo.py: gerador de tabela derivada, fora do escopo de conserto textual |
| research/tarefas/T-100/outbox/tabelas/derivadas.txt | tabela derivada dos tres CSV ja incorporados; nao e fonte primaria de nenhum dos quatro achados |
| research/revisoes/RC-T-100-...-.log.md | log do parecer; os achados 3 a 6 e os menores consertos estao integrais no RC-T-100.md incorporado |
| research/oportunidades/OP-623-...-.log.md | historico append-only da oportunidade; o corpo com a tabela achado-a-achado esta no OP-623.md incorporado |
| research/tarefas/T-100/eventos/*.md | ledger de transicoes da propria tarefa; e rito, nao evidencia do conserto textual |
| research/oportunidades/OP-4xx e demais achados abertos | serie inteira de oportunidades do acervo: so OP-623, OP-337 e OP-349 alcancam esta ordem; as demais nao nomeiam T-100 nem os artefatos deste conserto |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
