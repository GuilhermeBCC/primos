---
id: montagem:T-316:92420e47-93be-448f-8e82-f4ffc77406ec
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-29
atualizado_em: 2026-11-29
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-316
papel: agente-cientifico
tarefa_sha256: 5f16d613f15e12e6e57d28dcb07d8759e32bc28ea5271ab6e27a357f24b10042
tarefa_contrato_sha256: e9911c881533845c7e17a7216dfb131588650cbd188e598b67842ecf61be84fc
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-316

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-1033-medir-se-op-681-morre-por-refutacao-ou-por-resposta-a-catrac.md (OP-1033). Por que vale: A OP-681 esta em sem_desfecho desde 2026-11-28 (T-176 falhou por gatilho que nao e nenhuma das tres mortes da OP), e T-315 criou a saida sem_desfecho -> encerrada, ato do revisor-integrador com artefato; o integrador de T-311 notou (entrada 7 do log da OP-681) que os testes da catraca talvez ja refutem a OP, e depois vieram DEC-010, a catraca de nivel 3, o quorum de nivel 3, DEC-013 e DEC-014. Sem medir, a OP segue parada e a lacuna que ela declara fica sem veredito. Custo estimado pela oportunidade: EXIGENCIAS DO PLANEJADOR: (1) para CADA uma das quatro condicoes de AGENTS.md 2.5 e para o texto da lista de 2.12, num experimento em COPIA TEMPORARIA do repositorio (nunca no original), aplicar uma edicao que a remova e outra que a enfraqueca (banner, apendice revogado, troca de 'e' por 'ou', troca de ator exigido) e mostrar com a saida literal do comando (catraca-normativa.js, npm run research:preflight, node --test research/testes/catraca-normativa.test.js) se a edicao e RECUSADA em codigo, ou PASSA; incluir controle positivo (edicao inocua e aceita) e nomear o motor, a versao e o denominador; (2) dizer o que acontece com as superficies antigas escalada-ao-dono.md e DEC-009 depois de DEC-013 (consolidadas em AGENTS.md 2.12 e DECISOES.md): o que existe hoje, onde mora a lista, quem a guarda, com o comando que mostrou; (3) medir o laco: da para afrouxar reescrevendo a propria catraca (catraca-normativa.js), ANCORAS ou ANCORAS_SHA256 num ato so, e o quorum de nivel 3 em tarefas.js cobre esse ato (quantos atores distintos exige, e quem conta); mostrar com experimento em copia; (4) declarar qual desfecho vale para OP-681 (morre por refutacao, por resposta, ou nenhum dos dois) e o LIMITE do que se afirma (ex.: recusa em codigo nao e independencia de atores; DEC-005 admite um so refutador); (5) NAO editar AGENTS.md, catraca-normativa.js, ancoras nem encerrar OP-681 (encerrar e do revisor-integrador, via oportunidades.js encerrar com --artefato apontando o relatorio desta tarefa); (6) OP-681 esta em sem_desfecho, estado que planejar.js criar() recusaria por triar() e cuja marca em_tarefa criaria aresta nova proibida (FLUXO 7), por isso esta OP nova a mede, sem reabrir a antiga; (7) afirmacao de ausencia pede motor, denominador e controle positivo (AGENTS 2.10). NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Desfecho refutacao: morre a hipotese 'nada recusa o afrouxamento' se o experimento mostrar, para as QUATRO condicoes de AGENTS.md 2.5 e para o texto da lista de 2.12, ao menos uma edicao de remocao e uma de enfraquecimento RECUSADA em codigo, com a saida do comando e o controle positivo (edicao inocua aceita) na mesma copia; basta UMA condicao ou a lista passar sem recusa para a refutacao ser parcial e a tarefa declarar quais passam. O laco falha (e o desfecho vira 'nenhum') se uma edicao que reescreva a catraca, ANCORAS ou ANCORAS_SHA256 e afrouxe 2.5 ou 2.12 num ato so for aceita pelo preflight e pelo quorum de nivel 3. A tarefa falha se algum experimento rodar no repositorio original e nao em copia, se a entrega nao trouxer a saida literal dos comandos, se editar AGENTS.md ou a catraca ou as ancoras, se encerrar OP-681, ou se concluir 'refutacao' ou 'resposta' sem registrar o limite do que afirma. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 2f4eb0b8e337b8ae400e94df2c49d88fabffec84ab972e5ec4d940af43ef47dd | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.decisoes | research/governanca/DECISOES.md | 7dd8f13b7401c0d32a5100125805102775ad0344bd0f8c40aa2f269bd592a263 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | d46ac2908a6d94c510e3fd2eef130e4d2e523d658e361cc1aef9899fada43fb4 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 4f75874a7d773190f0d6c3641680e9b3140155e41a6c381f731c975fb3e510bf | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | b243fa6f0d53744fd050779adbcc36ae1d2a60a16da6a71c613b42abd820f783 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 40ca4e852113b67a8904db074c6048afd38e0f489e3abf1938c0044015324e50 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | f8707622afcddb60350bd54864d43553bbb6654fc0529e923cbf6f3aa1651a32 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | a372087ec2deca8651aa6640d0850cec6ec89a8c59cf44ac3340ddbb1112df93 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 617579f28c8b440ce14eeebefe7e1882a0248e0872a139814f3dbce96a42b39c | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| DEC-002 | research/migracao/DEC-002-regra-dos-talvez.md | 0c1a11f42a2d058d866b78549d3b5071e748a9cf22994c0bc6b56168d28c8215 | Wikilink normativo de research/governanca/DECISOES.md |  |
| DEC-003 | research/oportunidades/DEC-003-decisao-das-oportunidades-abertas.md | 3fd616682893f955c84b0b77a7a9ff8c9011b00237a74158cbace09c12a53b7a | Wikilink normativo de research/governanca/DECISOES.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.plano-brain.v1 | research/migracao/PLANO-BRAIN.md | 9e35ffd9bd393e698d94207ce1a805fca699ac1020838f9dd6f40bc69f15a620 | Wikilink normativo de research/migracao/DEC-002-regra-dos-talvez.md |  |
| AGENTS.md | AGENTS.md | 1941a6d2d2a8ef5a4e3efbcdecb8a535435406841c4cfd77e0c4795e515e93cf | norma de nivel 3: secoes 2.5 e 2.12 (objeto da medicao; nao editar) |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 642575ea2b58d2a144a9f57bd28f705be12f822f2dd561b6b8f637a8907b59b9 | mecanismo sob medicao: ancoras, janelas, marcadores, digesto (nao editar) |  |
| research.testes.catraca-normativa | research/testes/catraca-normativa.test.js | 62087d1d6d01a2aeed71de727014d2cb4801d6a3bfea722976c8c2bfe6365303 | testes do mecanismo; espelha ANCORAS_SHA256 (nao editar) |  |
| research.ferramentas.validar | research/ferramentas/validar.js | 5dc7ad48c1b4f756c618fc481a5b7c2704eba035fb583c6b12f65dc0e7dd9951 | chamada de conferirCatraca no preflight |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | d9e859b94d9394e0e26928cfadd98d5425570431be075fef4bf78bf339a5057d | exigirQuorumNivel3 e fotografiaAncorados |  |
| research.ferramentas.guardas-superficie | research/ferramentas/guardas-superficie.js | cb8bb20eb1d852989e54d72362b24ddd93b5eda8ccf1879d0d4353304dc0de09 | segunda metade do preflight |  |
| T-176-resultado | research/tarefas/T-176/outbox/resultado.md | eb144670fb884787592bda54fb17e93cacb1b45cc9d655a365f926a661fb858b | desenho original da catraca e do laco |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/metadata.js | dependencia estatica de validar.js, tarefas.js ou guardas-superficie.js, nao e o objeto da medicao; o experimento roda a arvore inteira em copia (worktree do commit 87df1880), onde esta dependencia existe e funciona |
| research/ferramentas/propriedade.js | dependencia estatica de validar.js, tarefas.js ou guardas-superficie.js, nao e o objeto da medicao; o experimento roda a arvore inteira em copia (worktree do commit 87df1880), onde esta dependencia existe e funciona |
| research/ferramentas/artefatos-aposentados.js | dependencia estatica de validar.js, tarefas.js ou guardas-superficie.js, nao e o objeto da medicao; o experimento roda a arvore inteira em copia (worktree do commit 87df1880), onde esta dependencia existe e funciona |
| research/ferramentas/revisao-critica.js | dependencia estatica de validar.js, tarefas.js ou guardas-superficie.js, nao e o objeto da medicao; o experimento roda a arvore inteira em copia (worktree do commit 87df1880), onde esta dependencia existe e funciona |
| research/ferramentas/historico.js | dependencia estatica de validar.js, tarefas.js ou guardas-superficie.js, nao e o objeto da medicao; o experimento roda a arvore inteira em copia (worktree do commit 87df1880), onde esta dependencia existe e funciona |
| research/ferramentas/oportunidades.js | dependencia estatica de validar.js, tarefas.js ou guardas-superficie.js, nao e o objeto da medicao; o experimento roda a arvore inteira em copia (worktree do commit 87df1880), onde esta dependencia existe e funciona |
| research/ferramentas/papeis.js | dependencia estatica de validar.js, tarefas.js ou guardas-superficie.js, nao e o objeto da medicao; o experimento roda a arvore inteira em copia (worktree do commit 87df1880), onde esta dependencia existe e funciona |
| research/ferramentas/lease.js | dependencia estatica de validar.js, tarefas.js ou guardas-superficie.js, nao e o objeto da medicao; o experimento roda a arvore inteira em copia (worktree do commit 87df1880), onde esta dependencia existe e funciona |
| research/ferramentas/propor.js | dependencia estatica de validar.js, tarefas.js ou guardas-superficie.js, nao e o objeto da medicao; o experimento roda a arvore inteira em copia (worktree do commit 87df1880), onde esta dependencia existe e funciona |
| research/ferramentas/montar-contexto.js | dependencia estatica de validar.js, tarefas.js ou guardas-superficie.js, nao e o objeto da medicao; o experimento roda a arvore inteira em copia (worktree do commit 87df1880), onde esta dependencia existe e funciona |
| research/ferramentas/marcar-em-tarefa.js | dependencia estatica de validar.js, tarefas.js ou guardas-superficie.js, nao e o objeto da medicao; o experimento roda a arvore inteira em copia (worktree do commit 87df1880), onde esta dependencia existe e funciona |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
