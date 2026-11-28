---
id: montagem:T-312:778ee0aa-af65-42b5-bebe-4f4bad20a2d1
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-28
atualizado_em: 2026-11-28
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-312
papel: agente-cientifico
tarefa_sha256: 71cfc7434f8b3650003ce6f885dc8340bdeb1521cfe00874f4022cec546adf06
tarefa_contrato_sha256: 2629c64475e3387ea7b5939735493f4facbb4319a62a791d70644da24e7ed778
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-312

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-1029-t-311-nao-conclui-quorum-de-nivel-3-conta-arquivos-tocados-p.md (OP-1029). Por que vale: Sem isso T-311 nao conclui (OP-1029) e nenhuma mudanca de nivel 3 fecha sob DEC-013, que opera com um orquestrador. Custo estimado pela oportunidade: Uma funcao em catraca-normativa.js, dois trechos de FLUXO.md e um teste. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se o conserto exigir alterar ANCORAS ou ANCORAS_SHA256, ou se fizer a catraca reprovar (research/ferramentas/catraca-normativa.js sem PASSOU com 28 ancoras), ou se nao couber sem reescrever exigirQuorumNivel3. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | bb1c8ad7fd7e8113ca5ac3acd455d5bb1935b18fb97647185274e76574077ea4 | perfil normativo e papel |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | 6adeb728d1e215bc2833f1b755e359fa1e22aefa7d3d360dc1669f32173c67cf | perfil normativo e papel |  |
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
| research.governanca.decisoes | research/governanca/DECISOES.md | dbd100b7eff272d96aa260f902e97e86879c7ca74c9ce3ab97ac97e2ce8cce26 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | d46ac2908a6d94c510e3fd2eef130e4d2e523d658e361cc1aef9899fada43fb4 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 4f75874a7d773190f0d6c3641680e9b3140155e41a6c381f731c975fb3e510bf | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | b243fa6f0d53744fd050779adbcc36ae1d2a60a16da6a71c613b42abd820f783 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 1617aca43d3840d731bd852bd67a6c32c59f8e2bfcbd96e81b0b29b4a92b7a09 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | f8707622afcddb60350bd54864d43553bbb6654fc0529e923cbf6f3aa1651a32 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | a372087ec2deca8651aa6640d0850cec6ec89a8c59cf44ac3340ddbb1112df93 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 617579f28c8b440ce14eeebefe7e1882a0248e0872a139814f3dbce96a42b39c | Wikilink normativo de research/schemas/documento.schema.md |  |
| DEC-002 | research/migracao/DEC-002-regra-dos-talvez.md | 0c1a11f42a2d058d866b78549d3b5071e748a9cf22994c0bc6b56168d28c8215 | Wikilink normativo de research/governanca/DECISOES.md |  |
| DEC-003 | research/oportunidades/DEC-003-decisao-das-oportunidades-abertas.md | 3fd616682893f955c84b0b77a7a9ff8c9011b00237a74158cbace09c12a53b7a | Wikilink normativo de research/governanca/DECISOES.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.plano-brain.v1 | research/migracao/PLANO-BRAIN.md | 9e35ffd9bd393e698d94207ce1a805fca699ac1020838f9dd6f40bc69f15a620 | Wikilink normativo de research/migracao/DEC-002-regra-dos-talvez.md |  |
| AGENTS.md | AGENTS.md | 4250753576ac4cedb87a9b8aa02080564f4e17e3dd33a71b2811403046e0de08 | norma: secao 2.5 e 2.12, nivel 3 |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | d810fd550d73d9a46be493121c312684285325065a980f74b5095ecd9b48265d | codigo a alterar: linhagensDaTarefa |  |
| research.testes.catraca-normativa | research/testes/catraca-normativa.test.js | 7457e7ef6abf6be468ce18994b868c759173317ecfd9406e1ab44d38ddad6d55 | teste a acrescentar e testes T-196 a ajustar |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | 7fdd3bd36eda35f05a5a0ccdd5217f58209102795d6c7bf87d7557d207db3402 | leitura: exigirQuorumNivel3 e texto de erro (nao alterado salvo frase sem ancora) |  |
| OP-1029 | research/oportunidades/OP-1029-t-311-nao-conclui-quorum-de-nivel-3-conta-arquivos-tocados-p.md | 971312a53088515b25642c54a02fb55d769f1f148035d40d15ae471c2a448eba | oportunidade de origem |  |
| RUN | test/run.js | bed73c5cce10f10f2bf81801a66e13c1e5b2a445a399248287a35608fb0b3226 | registro de testes |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/governanca/FLUXO.log.md | historico append-only: so recebe entrada nova por historico.js, o conteudo antigo nao muda a conclusao; entidade nao nascida no manifesto de propriedade |
| research/ferramentas/metadata.js | dependencia estatica de tarefas.js, declarado em Arquivos so para leitura; o executor nao a le nem a altera (T-312 toca catraca-normativa.js, seu teste e FLUXO.md); existe no repositorio |
| research/ferramentas/lease.js | dependencia estatica de tarefas.js, declarado em Arquivos so para leitura; o executor nao a le nem a altera (T-312 toca catraca-normativa.js, seu teste e FLUXO.md); existe no repositorio |
| research/ferramentas/papeis.js | dependencia estatica de tarefas.js, declarado em Arquivos so para leitura; o executor nao a le nem a altera (T-312 toca catraca-normativa.js, seu teste e FLUXO.md); existe no repositorio |
| research/ferramentas/propor.js | dependencia estatica de tarefas.js, declarado em Arquivos so para leitura; o executor nao a le nem a altera (T-312 toca catraca-normativa.js, seu teste e FLUXO.md); existe no repositorio |
| research/ferramentas/montar-contexto.js | dependencia estatica de tarefas.js, declarado em Arquivos so para leitura; o executor nao a le nem a altera (T-312 toca catraca-normativa.js, seu teste e FLUXO.md); existe no repositorio |
| research/ferramentas/marcar-em-tarefa.js | dependencia estatica de tarefas.js, declarado em Arquivos so para leitura; o executor nao a le nem a altera (T-312 toca catraca-normativa.js, seu teste e FLUXO.md); existe no repositorio |
| research/ferramentas/revisao-critica.js | dependencia estatica de tarefas.js, declarado em Arquivos so para leitura; o executor nao a le nem a altera (T-312 toca catraca-normativa.js, seu teste e FLUXO.md); existe no repositorio |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
