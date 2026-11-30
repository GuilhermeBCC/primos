---
id: montagem:T-317:0e139ce8-6a77-4a62-82db-8cbfe324047d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-30
atualizado_em: 2026-11-30
autoria: Guilherme Farias Lima
gerado_por: planejador
tarefa_id: T-317
papel: planejador
tarefa_sha256: e69f91f15785e50c7e860acd8ed42164bd864dde90c4f81112fbd2f9922d681d
tarefa_contrato_sha256: e565c4deb09a994685cf4898dc525ac398d06d6c75250cecceb3148553b91ef6
outbox: [resultado.md]
outbox_opcional: [codigo/*.js, tabelas/*.tsv, tabelas/*.txt, tabelas/*.json, tabelas/*.csv, propostas.md]
---

# Plano automático de contexto — T-317

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-1035-o-laco-da-catraca-de-nivel-3-fecha-so-por-rotulos-reescrever.md (OP-1035). Por que vale: `DEC-010` secao 5 e `catraca-normativa.js` (cabecalho) dizem que o laco fecha com codigo mais quorum. Medido: o quorum conta rotulos, e um unico script assinou tres rotulos; a independencia que `FLUXO.md` 14 pede nao tem verificacao em codigo. E as ancoras guardam a assinatura de funcao e as linhas de chamada, nao o corpo de `exigirQuorumNivel3`, `NIVEIS` nem `linhagensDaTarefa`, que decidem o quorum. Os testes T-196 rota A/B ficam vermelhos em `node --test` no caso LC, mas esse teste nao faz parte de `npm run research:preflight`. Custo estimado pela oportunidade: EXIGENCIAS DO PLANEJADOR: (a) ancorar o corpo, ou o digesto, de exigirQuorumNivel3, NIVEIS, linhagensDaTarefa e do mais que decidir o quorum, de modo que reescreve-lo reprove no preflight; isso ACRESCENTA guarda, nenhuma ancora existente sai; (b) decidir com criterio escrito se concluida passa a rodar a conferencia da catraca; se passar, medir o custo de tempo; se nao, declarar que o preflight por procedimento e o gate; (c) os testes de quorum que ficaram vermelhos em LC (T-196 rotas A/B) precisam pegar a regressao num gate que rode no fluxo; (d) reexecutar research/tarefas/T-316/outbox/codigo/exp-quorum-e-laco.js numa copia (worktree no scratchpad, nunca checkout ou stash na arvore principal): LC e QC a QF passam a ser recusados e Q0 continua aceito; (e) teste novo escrito ANTES e vermelho contra o codigo atual; (f) fora do escopo: a independencia real dos rotulos (DEC-014 assume o risco) e o afrouxamento por adicao (OP-1034); (g) a mudanca toca arquivo ancorado de nivel 3, entao vale o quorum, e nao afrouxar AGENTS.md 2.5 nem 2.12. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se, reexecutado exp-quorum-e-laco.js na copia com o conserto, qualquer um de LC, QC, QD, QE ou QF ainda for aceito, ou se Q0 deixar de ser aceito, ou se alguma ancora existente de ANCORAS sair ou for afrouxada, ou se o teste novo (escrito antes) passar tambem contra o codigo atual de tarefas.js e catraca-normativa.js (nao falha antes, logo nao prova nada), ou se o gate que pega a regressao dos testes de quorum nao rodar no fluxo (preflight ou transicao). Morre tambem se (b) ficar sem criterio escrito e sem a medicao de tempo ou a declaracao do preflight como gate. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | bb1c8ad7fd7e8113ca5ac3acd455d5bb1935b18fb97647185274e76574077ea4 | perfil normativo e papel |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | 37f42c9b432cc0d63748b1f3f3b3a6895be033d5a91b2e140137d98a1d284fe1 | perfil normativo e papel |  |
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
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 642575ea2b58d2a144a9f57bd28f705be12f822f2dd561b6b8f637a8907b59b9 | mecanismo a consertar: digesto de corpos, NIVEIS, linhagensDaTarefa |  |
| research.testes.catraca-normativa | research/testes/catraca-normativa.test.js | 62087d1d6d01a2aeed71de727014d2cb4801d6a3bfea722976c8c2bfe6365303 | testes de quorum (rotas A/B T-196) e espelho do digesto |  |
| research.testes.linhagem-rotulo | research/testes/linhagem-rotulo.test.js | cb43de6c2d51c860f16ea82177a5fb12cdcd2bc3bd7df75e7c3caf57b3e3c33a | testes de linhagem por rotulo |  |
| research.ferramentas.validar | research/ferramentas/validar.js | 5dc7ad48c1b4f756c618fc481a5b7c2704eba035fb583c6b12f65dc0e7dd9951 | chamada de conferirCatraca no preflight |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | d9e859b94d9394e0e26928cfadd98d5425570431be075fef4bf78bf339a5057d | exigirQuorumNivel3, concluida (decisao b) |  |
| research.ferramentas.guardas-superficie | research/ferramentas/guardas-superficie.js | cb8bb20eb1d852989e54d72362b24ddd93b5eda8ccf1879d0d4353304dc0de09 | segunda metade do preflight |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | extrator canonico de declaracao |  |
| research.testes.run | test/run.js | 6b2a1e024df8c8673dafbf89d3fa8aa543294e07d6c1a23c5d1be6416c23833a | runner de npm test |  |
| package.json | package.json | 6a5a50712404175d6416944f4178f6d299db358571c9ee047b444ce18bbd884d | scripts preflight e test |  |
| T-316-exp | research/tarefas/T-316/outbox/codigo/exp-quorum-e-laco.js | 7fcf538fe7a1570861c86342baad3e1b73f50d374b1dd80b36a14a0a1a2ca57e | experimento a reexecutar na copia |  |
| T-316-tsv | research/tarefas/T-316/outbox/tabelas/quorum-e-laco.tsv | 85d22187966231dbcd437fe26b533f435f8693a120055a0df25933b7a70ddf21 | tabela antes do conserto |  |
| OP-1035 | research/oportunidades/OP-1035-o-laco-da-catraca-de-nivel-3-fecha-so-por-rotulos-reescrever.md | e2b7f8c957afbdc20a3cf0666eab65ca0c7fd743b517a724f8202bee6a8945d3 | oportunidade de origem |  |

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

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
