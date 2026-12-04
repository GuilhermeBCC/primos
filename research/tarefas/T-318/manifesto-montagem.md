---
id: montagem:T-318:625716f7-a04f-4bc7-bf97-efda5f224889
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-30
atualizado_em: 2026-11-30
autoria: Guilherme Farias Lima
gerado_por: planejador
tarefa_id: T-318
papel: planejador
tarefa_sha256: 17b8fa6d8c9a02364f3a569fdfce0a783ab337c4baca398b5d720c253d4860ef
tarefa_contrato_sha256: e7a4f377c9ef6410ca775b7fb8c9e58b768c8a2190f6d041866a093a2bf9d7ec
outbox: [resultado.md]
outbox_opcional: []
---

# Plano automático de contexto — T-318

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-1040-o-gate-de-quorum-fica-cego-por-test-skip-nas-rotas-a-e-b-de-.md (OP-1040). Por que vale: OP-1037 cobre o conferidor (QG e LE: `conferir`, `conferirCorpos`, `digestoDosCorpos`, `janelaDe`, `normalizar`), nao o gate de testes. QI e o caso em que o gate do preflight (`research:testes-quorum`, filtro por nome em `package.json`) fica cego: o parecer RC-T-317 achado 3 registrou que o portador era parcial. Sem portador proprio, o limite fica so em prosa no resultado de T-317, secao 5. Custo estimado pela oportunidade: EXIGENCIAS DO PLANEJADOR: (a) fazer o gate de quorum nao ser cego a test.skip, test.todo, only e a teste removido, por ex. a catraca ou o gate guarda a lista e a contagem esperada dos testes de quorum, ou falha se algum teste de quorum for pulado; desenho livre, declarado; (b) medir o laco que sobra: se a guarda mora num arquivo que o mesmo ato reescreve, quantas edicoes coordenadas ainda passam; declarar o limite honestamente, nenhuma guarda em codigo no mesmo repositorio e imune a reescrita total, e a tarefa nao finge que e; (c) teste novo escrito ANTES e vermelho contra o codigo atual, com saida guardada, e todo caso novo tambem visto vermelho; (d) reexecutar o experimento de T-317 (research/tarefas/T-317/outbox/codigo/exp-quorum-e-laco-t317.js) numa copia (worktree no scratchpad, nunca checkout ou stash na arvore principal): QI passa a ser recusado, Q0 continua aceito, LC e QC continuam recusados; (e) nenhuma ancora existente sai ou e afrouxada, vale o quorum de nivel 3, nao afrouxar AGENTS.md 2.5 nem 2.12; (f) fora do escopo: independencia real de rotulos (DEC-014), OP-1034 e OP-1037. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se, reexecutado exp-quorum-e-laco-t317.js na copia com o conserto, QI ainda for aceito (gate_quorum, catraca ou concluida com exit 0), ou se Q0 deixar de ser aceito, ou se LC ou QC deixarem de ser recusados, ou se alguma ancora existente sair ou for afrouxada, ou se o teste novo, escrito antes, passar tambem contra o codigo atual (nao falha antes, logo nao prova nada) ou se algum caso novo nao for visto vermelho antes de verde, ou se o gate que pega o skip nao rodar no fluxo (preflight ou transicao). Morre tambem se (b) ficar sem a contagem de edicoes coordenadas que ainda passam e sem a declaracao do limite. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | bb1c8ad7fd7e8113ca5ac3acd455d5bb1935b18fb97647185274e76574077ea4 | perfil normativo e papel |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | 5890a53e8713f69884c8fb656f6790d1682dceec95901b8fd0a4114309b0c234 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | be4d79e2bec5b386b87d75c206fc728d45d93d673f120df13755ef63da0529e3 | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | d46ac2908a6d94c510e3fd2eef130e4d2e523d658e361cc1aef9899fada43fb4 | perfil normativo e papel |  |
| research.governanca.decisoes | research/governanca/DECISOES.md | 363d06774cfbe97e5f882d61874d32f589d512585c42b10d65340c89e25384b8 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 4f75874a7d773190f0d6c3641680e9b3140155e41a6c381f731c975fb3e510bf | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 2f4eb0b8e337b8ae400e94df2c49d88fabffec84ab972e5ec4d940af43ef47dd | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | b243fa6f0d53744fd050779adbcc36ae1d2a60a16da6a71c613b42abd820f783 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 40ca4e852113b67a8904db074c6048afd38e0f489e3abf1938c0044015324e50 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | f8707622afcddb60350bd54864d43553bbb6654fc0529e923cbf6f3aa1651a32 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | a372087ec2deca8651aa6640d0850cec6ec89a8c59cf44ac3340ddbb1112df93 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 617579f28c8b440ce14eeebefe7e1882a0248e0872a139814f3dbce96a42b39c | Wikilink normativo de research/schemas/documento.schema.md |  |
| DEC-002 | research/migracao/DEC-002-regra-dos-talvez.md | 0c1a11f42a2d058d866b78549d3b5071e748a9cf22994c0bc6b56168d28c8215 | Wikilink normativo de research/governanca/DECISOES.md |  |
| DEC-003 | research/oportunidades/DEC-003-decisao-das-oportunidades-abertas.md | 3fd616682893f955c84b0b77a7a9ff8c9011b00237a74158cbace09c12a53b7a | Wikilink normativo de research/governanca/DECISOES.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.plano-brain.v1 | research/migracao/PLANO-BRAIN.md | 9e35ffd9bd393e698d94207ce1a805fca699ac1020838f9dd6f40bc69f15a620 | Wikilink normativo de research/migracao/DEC-002-regra-dos-talvez.md |  |
| AGENTS.md | AGENTS.md | 1941a6d2d2a8ef5a4e3efbcdecb8a535435406841c4cfd77e0c4795e515e93cf | norma de nivel 3 (objeto: nao editar) |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 1b9ddc2e83870c2cfeb45ce479ddeb44cb059cb6df0011d392f43d6d9915627a | mecanismo a consertar: ancoras, digesto de corpos, lista guardada de testes |  |
| research.testes.catraca-normativa | research/testes/catraca-normativa.test.js | 1d26d8f8b52e8787e1ce4bd259d0ca3d8cdc49e0435a4b40cec9d6606c2eeaa6 | testes de quorum (rotas A/B T-196, T-317 i) e espelhos de digesto |  |
| research.testes.linhagem-rotulo | research/testes/linhagem-rotulo.test.js | cb43de6c2d51c860f16ea82177a5fb12cdcd2bc3bd7df75e7c3caf57b3e3c33a | testes de linhagem por rotulo (no gate) |  |
| research.ferramentas.validar | research/ferramentas/validar.js | 5dc7ad48c1b4f756c618fc481a5b7c2704eba035fb583c6b12f65dc0e7dd9951 | chamada de conferirCatraca no preflight |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | fdf950f91418b9cdf7d951cf5f73a1638e61eb6910e8ae7204550a7fc0e78d4a | exigirQuorumNivel3, exigirCatracaNivel3 (concluida) |  |
| research.ferramentas.guardas-superficie | research/ferramentas/guardas-superficie.js | cb8bb20eb1d852989e54d72362b24ddd93b5eda8ccf1879d0d4353304dc0de09 | segunda metade do preflight (research:superficies) |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | mascararNaoCodigo usado pela catraca |  |
| research.testes.run | test/run.js | 6b2a1e024df8c8673dafbf89d3fa8aa543294e07d6c1a23c5d1be6416c23833a | runner de npm test |  |
| package.json | package.json | 5c7f892402d06d9c2a12660ee318e71863a7bb2de5fe66b955b8457266febe43 | scripts preflight e testes-quorum (ancoradas) |  |
| T-317-exp | research/tarefas/T-317/outbox/codigo/exp-quorum-e-laco-t317.js | a772269bc9b1ccb0504bedac3efde40c6b9a6166d3171d976d14902e0312fb35 | experimento a reexecutar na copia (QI, Q0, LC, QC) |  |
| T-317-resultado | research/tarefas/T-317/outbox/resultado.md | 0817d25711f12fb6874bea061b96f0a69a9115f92f85e06718ef7a24ccaee7b5 | secao 5: o limite do laco (caso QI) |  |
| T-317-tsv | research/tarefas/T-317/outbox/tabelas/quorum-e-laco-depois.tsv | b88d0fb3652bf65c251c9ba82b56775d318db265900290e2312911ec7d772eb7 | tabela depois de T-317 |  |
| OP-1040 | research/oportunidades/OP-1040-o-gate-de-quorum-fica-cego-por-test-skip-nas-rotas-a-e-b-de-.md | c28f9b9877ac0256c47959661228cd968c048f7f722bea8f25d2584aec634e50 | oportunidade de origem |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/metadata.js | dependencia estatica de codigo ja declarado; nao e o objeto da medicao; o experimento roda a arvore inteira em copia (git worktree) onde ela existe e funciona |
| research/ferramentas/propriedade.js | dependencia estatica de codigo ja declarado; nao e o objeto da medicao; o experimento roda a arvore inteira em copia (git worktree) onde ela existe e funciona |
| research/ferramentas/artefatos-aposentados.js | dependencia estatica de codigo ja declarado; nao e o objeto da medicao; o experimento roda a arvore inteira em copia (git worktree) onde ela existe e funciona |
| research/ferramentas/revisao-critica.js | dependencia estatica de codigo ja declarado; nao e o objeto da medicao; o experimento roda a arvore inteira em copia (git worktree) onde ela existe e funciona |
| research/ferramentas/historico.js | dependencia estatica de codigo ja declarado; nao e o objeto da medicao; o experimento roda a arvore inteira em copia (git worktree) onde ela existe e funciona |
| research/ferramentas/oportunidades.js | dependencia estatica de codigo ja declarado; nao e o objeto da medicao; o experimento roda a arvore inteira em copia (git worktree) onde ela existe e funciona |
| research/ferramentas/papeis.js | dependencia estatica de codigo ja declarado; nao e o objeto da medicao; o experimento roda a arvore inteira em copia (git worktree) onde ela existe e funciona |
| research/ferramentas/lease.js | dependencia estatica de codigo ja declarado; nao e o objeto da medicao; o experimento roda a arvore inteira em copia (git worktree) onde ela existe e funciona |
| research/ferramentas/propor.js | dependencia estatica de codigo ja declarado; nao e o objeto da medicao; o experimento roda a arvore inteira em copia (git worktree) onde ela existe e funciona |
| research/ferramentas/montar-contexto.js | dependencia estatica de codigo ja declarado; nao e o objeto da medicao; o experimento roda a arvore inteira em copia (git worktree) onde ela existe e funciona |
| research/ferramentas/marcar-em-tarefa.js | dependencia estatica de codigo ja declarado; nao e o objeto da medicao; o experimento roda a arvore inteira em copia (git worktree) onde ela existe e funciona |
| research/tarefas/T-317/outbox/tabelas/ (demais: npmtest-*.txt, preflight-final.txt, *.json, quorum-e-laco-antes.tsv) | saida de T-317 ja resumida em resultado.md; nao e o objeto; o experimento regenera |
| research/tarefas/T-316/outbox/codigo/exp-quorum-e-laco.js | original de T-316; T-317 e a copia com as 3 mudancas e e ela que se reexecuta |
| research/ferramentas/historico.js, oportunidades.js, lease.js, tarefas-auxiliares | ferramentas de rito, dependencias estaticas; o experimento roda a arvore inteira em copia onde existem |
| research/revisoes/RC-T-317-* | parecer sobre T-317 (nao encerrado no disco no instante da montagem); o limite de QI ja esta em OP-1040 e em T-317 resultado.md secao 5 |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
