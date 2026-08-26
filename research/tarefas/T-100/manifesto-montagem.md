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

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | 4dabc19036e25dd9a1642ea0e80d9a88577c61b8850e1729c4777e4a551b8d33 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 1e693143e54f4406940adb97cbd0dc991266825e3807b943475f5ae1c4d4fd52 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 1880b834c16dd5e5a304c9cbaae614aade0cf47beed9b0eed39a833f7873c739 | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 3e7aa07685b9de1f791253e7af6d38dde40dc666c552691bf5dbb7d77562a403 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 3882ea46f057ad0370f36aa1504140a7c7ea8f79ca666d9f374c5bc33e117f22 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | cb3b4fc9c5a5dd1465aa53712e209b99f72bc20efa561ee3eb6ef45dbe49f27d | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | e6b7c219f8fe63518706e3c2a08d814f11d41e3f36edf808346758da50e260c0 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | f5085811192b5bda4d2e40514c531c13740c44cb913ebb417f9e08527f4205ce | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 61e461af0d8269320e974579fa79b14c6ea0f4f4fd70541bf321f98abf5d111e | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | ca9aac3ac3e2ec06afa5bf17e96f9ca579c27dcbdc3ea029a7579d41ef6a6c52 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | b558037fe0f217a127ddd88168cafdfe7465f99c4d35347f34429936028d5aac | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| T-068-fatoracao-literal-py | research/tarefas/T-068/outbox/fatoracao-literal.py | 52fe26f46afe0e3bf2355da808bbd14b5f214ddf170fcd87b7b523cc8ab02b71 | implementacao serial do nivel A que esta rodada paraleliza (baseline de corretude e de tempo) |
| RES-T-068 | research/tarefas/T-068/outbox/resultado.md | ff536dad16c9512026a6112abc9662b91b604aced8585cde281aaba574539ec0 | baseline serial: 362,057 s de parede em p=11 m=4 e T=150 070 250; ambiente declarado |
| T-068-fatoracao-literal-csv | research/tarefas/T-068/outbox/fatoracao-literal.csv | a4417d09ea1f6ca8a66c447a42384472a0bbaaf0b5cbd77a65b484c94a9c6282 | tabela medida do baseline serial, com colunas processos e threads |
| bundle:cf579b66-a197-4981-90f1-0e49250709d1:instrucoes | research/tarefas/T-068/bundle/instrucoes.md | 0cfd1eaa799e09899d138f4f0b862935eeb97d8920d0e78938552d9420350782 | secao 4.1: a alavanca de paralelismo que esta tarefa mede, e a banda de calibracao 4.2 |
| RES-T-067 | research/tarefas/T-067/outbox/resultado.md | 1d7fc715facc2f573f27a72dea30e5da2ed0b6beb6e34f97310e6867356d70e9 | secao 10.3: a afirmacao de 12x sem lastro que esta tarefa testa |
| RES-T-065 | research/tarefas/T-065/outbox/resultado.md | 7c121e394c6601e8e4e8069581d42c16a9926b089e7085a37d5436dba44007ee | primeira entrega do nivel A no mesmo ponto p=11 m=4 (870,1 s), extremo inferior da banda |
| OP-349 | research/oportunidades/OP-349-a-banda-de-calibracao-de-tempo-do-bundle-de-t-068-870-1-s-a-.md | 8854221b92a4222c132423ba2863f564669cad61d59b4a414cb438481440730e | achado aberto sobre a banda de calibracao contra a qual o baseline serial e lido |
| OP-337 | research/oportunidades/OP-337-o-braco-2-do-criterio-de-morte-de-t-068-mede-6-horas-de-cpu-.md | cbb8af2f355083a7f30407bd18ac59ad4520d1c4dae6d90a95c0cd6400ec7635 | achado aberto sobre parede x CPU somada: a distincao que o speedup desta tarefa torna mensuravel |
| RC-T-068 | research/revisoes/RC-T-068-os-dois-bracos-do-criterio-de-morte-nao-caem-e-reproduzi-o-z.md | 65fb8dc07d373fa4acbec6e376ac53b272dd4f1fc2473280fc772c51dda2e8a5 | parecer critico sobre o baseline serial que esta rodada usa como referencia |
| RC-T-067 | research/revisoes/RC-T-067-as-duas-colunas-dao-t-identico-em-todo-primo-medido-5-pontos.md | b0dbe231888a80229694776de24739b2c9cffbd61e75e533d3b86d605962f7ff | parecer critico sobre a entrega que publicou a afirmacao de 12x |

## Exclusoes

| caminho | motivo |
|---|---|

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
