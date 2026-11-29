---
id: montagem:T-314:c3a03434-f42f-4be8-8856-cd45e5d4b9f8
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-29
atualizado_em: 2026-11-29
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-314
papel: agente-cientifico
tarefa_sha256: b0d6fa7feb2f1c5094850209625c96dc33209279028da395855fb55b6fff7c1b
tarefa_contrato_sha256: 6e9550dc29c09c59a8f9c4ae99ece070509b4fdce9be6625a468b14cf586ab55
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-314

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-1031-rotulo-sub-sub-critico-e-sub-sozinho-ainda-contam-como-linha.md (OP-1031). Por que vale: Fecha a ultima variante de nome de papel que passa o filtro. Menor: o filtro nunca foi barreira de independencia (DEC-014). Custo estimado pela oportunidade: Uma linha de regex e um caso em research/testes/linhagem-rotulo.test.js; toca nivel 3, exige tres linhagens. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se o conserto fizer sub-orq-a e orq-a deixarem de contar como duas linhagens (caso f), se exigir alterar ANCORAS ou ANCORAS_SHA256, se tocar rotuloDe, se sub-sub-critico ou sub- sozinho continuarem contando como linhagem depois do conserto, ou se o teste novo passar tambem contra a versao atual do arquivo (nao falha antes, logo nao prova nada). Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | bb1c8ad7fd7e8113ca5ac3acd455d5bb1935b18fb97647185274e76574077ea4 | perfil normativo e papel |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | 5fea6cce84aa5e32ccf50165fd3c4d8f97f24223ec0e3900ed726e4a6121af8c | perfil normativo e papel |  |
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
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | a372087ec2deca8651aa6640d0850cec6ec89a8c59cf44ac3340ddbb1112df93 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 617579f28c8b440ce14eeebefe7e1882a0248e0872a139814f3dbce96a42b39c | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| DEC-002 | research/migracao/DEC-002-regra-dos-talvez.md | 0c1a11f42a2d058d866b78549d3b5071e748a9cf22994c0bc6b56168d28c8215 | Wikilink normativo de research/governanca/DECISOES.md |  |
| DEC-003 | research/oportunidades/DEC-003-decisao-das-oportunidades-abertas.md | 3fd616682893f955c84b0b77a7a9ff8c9011b00237a74158cbace09c12a53b7a | Wikilink normativo de research/governanca/DECISOES.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.plano-brain.v1 | research/migracao/PLANO-BRAIN.md | 9e35ffd9bd393e698d94207ce1a805fca699ac1020838f9dd6f40bc69f15a620 | Wikilink normativo de research/migracao/DEC-002-regra-dos-talvez.md |  |
| AGENTS.md | AGENTS.md | 1941a6d2d2a8ef5a4e3efbcdecb8a535435406841c4cfd77e0c4795e515e93cf | norma: secao 2.5 e 2.12, nivel 3 |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | f12e5d389780d46daf6c16d2722af7db2b9cce1c8759526b5668722aceb8c984 | codigo a alterar: ehNomeDePapel (so ela) |  |
| research.testes.linhagem-rotulo | research/testes/linhagem-rotulo.test.js | fa4d4472d23e0e13b09ccde182622f0e823a80ab2c38dd246db0b7d4afd31815 | teste a acrescentar: caso (h) |  |
| research.testes.catraca-normativa | research/testes/catraca-normativa.test.js | 62087d1d6d01a2aeed71de727014d2cb4801d6a3bfea722976c8c2bfe6365303 | ancora de teste: linhagemDe nao muda |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | d9e859b94d9394e0e26928cfadd98d5425570431be075fef4bf78bf339a5057d | leitura: consumidor de linhagensDaTarefa |  |
| OP-1031 | research/oportunidades/OP-1031-rotulo-sub-sub-critico-e-sub-sozinho-ainda-contam-como-linha.md | 69103a9f3d0998e931f5fdde2c9274902b3349307de069103e40e1b068931f28 | oportunidade de origem |  |
| RUN | test/run.js | 374a84ebf5e0ccbf782f9c68ca5349ad8f77ed9f67a23e3efa833539436df88b | registro de testes |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/metadata.js | dependencia estatica de tarefas.js, declarado em Arquivos so para leitura; o executor nao a le nem a altera (T-314 toca so ehNomeDePapel em catraca-normativa.js e linhagem-rotulo.test.js); existe no repositorio |
| research/ferramentas/lease.js | dependencia estatica de tarefas.js, declarado em Arquivos so para leitura; o executor nao a le nem a altera (T-314 toca so ehNomeDePapel em catraca-normativa.js e linhagem-rotulo.test.js); existe no repositorio |
| research/ferramentas/papeis.js | dependencia estatica de tarefas.js, declarado em Arquivos so para leitura; o executor nao a le nem a altera (T-314 toca so ehNomeDePapel em catraca-normativa.js e linhagem-rotulo.test.js); existe no repositorio |
| research/ferramentas/propor.js | dependencia estatica de tarefas.js, declarado em Arquivos so para leitura; o executor nao a le nem a altera (T-314 toca so ehNomeDePapel em catraca-normativa.js e linhagem-rotulo.test.js); existe no repositorio |
| research/ferramentas/montar-contexto.js | dependencia estatica de tarefas.js, declarado em Arquivos so para leitura; o executor nao a le nem a altera (T-314 toca so ehNomeDePapel em catraca-normativa.js e linhagem-rotulo.test.js); existe no repositorio |
| research/ferramentas/marcar-em-tarefa.js | dependencia estatica de tarefas.js, declarado em Arquivos so para leitura; o executor nao a le nem a altera (T-314 toca so ehNomeDePapel em catraca-normativa.js e linhagem-rotulo.test.js); existe no repositorio |
| research/ferramentas/revisao-critica.js | dependencia estatica de tarefas.js, declarado em Arquivos so para leitura; o executor nao a le nem a altera (T-314 toca so ehNomeDePapel em catraca-normativa.js e linhagem-rotulo.test.js); existe no repositorio |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
