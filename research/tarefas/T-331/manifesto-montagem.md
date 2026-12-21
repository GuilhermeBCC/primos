---
id: montagem:T-331:06f37aea-5430-4dbb-81f8-8cebbaad4a14
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-12-20
atualizado_em: 2026-12-20
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-331
papel: agente-cientifico
tarefa_sha256: 285da3a0511d00cee0472968d60fb82b2f07b7247749d51d47fb257ed495b154
tarefa_contrato_sha256: e1cad63c044cff068f3f40fd2d11842fd5dbbe39b34766ebdafc0c15e3fda9f0
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-331

## Instrucoes

Entradas: research/ferramentas/despertar.js (linhas 342, 805-850, 1015, 1224-1230, 1390, 1502), research/tarefas/T-220/tentativas.jsonl, OP-1096, OP-632, OP-581. Passos: (1) reproduzir a corrida em raiz sintetica com 3 atores ineditos sobre uma bloqueada de causa viva e registrar a saida; (2) implementar o freio reaproveitando atoresQueBateram(dir,'bloqueada') como em pareceresQueTravam/freioDoParecer; (3) escolher N, a condicao de retorno (mudanca de estado da OP de bloqueio exige gravar o estado da OP na visita; hoje tentativas.jsonl guarda so ator e estado) e o destino da tarefa retirada da faixa, e escrever o criterio no historico; (4) teste automatizado do freio; (5) rodar npm run research:preflight. Nao fazer: nao tocar T-325 nem T-328; nao editar AGENTS.md nem catraca-normativa.js; nao resolver OP-849 nem destravar T-220 a mao; nao mudar outras faixas da escada alem do necessario; nao declarar o conserto promovido (promocao e do integrador). Mudanca em FLUXO.md e nivel 2.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | bb1c8ad7fd7e8113ca5ac3acd455d5bb1935b18fb97647185274e76574077ea4 | perfil normativo e papel |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | 7290e881f7a806ca1ecc91e4aa48b8399717d302bf69666666df982be83b6542 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | b74a90fa9f383bc1a723cf47833bc2024f975b5f2d4ed6644b5bfc88991a080a | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 23b7ad9b2f0a51bd2bead13256b98775738a6c041acbd987aae9707f2c285f28 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.ferramentas.despertar | research/ferramentas/despertar.js | 6a7dafe36e15ecf39bc931bdf055655363a949aed61b39f19749fc027f8632c4 | OBJETO DA EDICAO (classe plataforma): faixas 7 e 13 da escada, atoresQueBateram, registrarTentativa, servirBloqueada | |
| research.testes.operacao | research/testes/operacao.test.js | 69e07c4cd280db27dd522ac6bd67cfd0cdf83177d08c5491d7e3fe14a4001038 | molde de fixture (bloquearParaTeste, escreverOportunidade, temporaryRoot) e testes Z-041/Z-056 que tocam a faixa 13 | |
| OP-1096 | research/oportunidades/OP-1096-escada-de-despertar-js-bloqueada-de-causa-viva-e-servida-ao-.md | 7da9569c7dc5f040d15ec0dc6e5a9e97e66e5d02a4300e24bfc0a822648c2d2e | oportunidade de origem: enunciado falseavel e criterio de morte | |
| OP-632 | research/oportunidades/OP-632-a-ausencia-de-freio-na-escada-de-despertar-js-e-desenho-de-v.md | ba97c2542a93bdebc05952798408c477616992c92213dc72c45468e3b3f2f561 | fusao possivel: desenho do freio em varias faixas | |
| OP-581 | research/oportunidades/OP-581-degrau-13-sem-freio-serve-t-080-por-35-rodadas-e-os-degraus-.md | 5244443255e6034eab438cca95af59fa41313b207eadb5995ba8ab78ed711d72 | mesmo defeito medido antes (degrau 13 sem freio) | |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/tarefas.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/revisao-critica.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/metadata.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/planejar.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/labs.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/zeladoria.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/papeis.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/lease.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/propor.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/evidencia.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| lib/legado.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/historico.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/retrospectiva.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/montar-contexto.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/preparar-linhagem.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/validar.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/portao-precedencia.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/propriedade.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/recertificar.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/oportunidades.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/projetar.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/painel/quadro.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/catraca-normativa.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/ferramentas/marcar-em-tarefa.js | dependencia estatica de despertar.js ou operacao.test.js (fechamento exigido por montar-contexto.js); a tarefa nao a edita e a consome so pela API publica; tarefas.js e catraca-normativa.js sao proibidas de edicao pelo contrato |
| research/governanca/DECISOES.md | wikilink normativo transitivo do perfil do papel; nao e objeto desta tarefa (conserto em despertar.js) e o orcamento de 1000000 bytes e consumido por despertar.js e operacao.test.js; o executor nao precisa dele (DECISOES.md e papeis dos outros atores nao entram na execucao) |
| research/governanca/papeis/planejador.md | wikilink normativo transitivo do perfil do papel; nao e objeto desta tarefa (conserto em despertar.js) e o orcamento de 1000000 bytes e consumido por despertar.js e operacao.test.js; o executor nao precisa dele (DECISOES.md e papeis dos outros atores nao entram na execucao) |
| research/governanca/papeis/curador.md | wikilink normativo transitivo do perfil do papel; nao e objeto desta tarefa (conserto em despertar.js) e o orcamento de 1000000 bytes e consumido por despertar.js e operacao.test.js; o executor nao precisa dele (DECISOES.md e papeis dos outros atores nao entram na execucao) |
| research/governanca/papeis/diretor.md | wikilink normativo transitivo do perfil do papel; nao e objeto desta tarefa (conserto em despertar.js) e o orcamento de 1000000 bytes e consumido por despertar.js e operacao.test.js; o executor nao precisa dele (DECISOES.md e papeis dos outros atores nao entram na execucao) |
| research/governanca/papeis/revisor-critico.md | wikilink normativo transitivo do perfil do papel; nao e objeto desta tarefa (conserto em despertar.js) e o orcamento de 1000000 bytes e consumido por despertar.js e operacao.test.js; o executor nao precisa dele (DECISOES.md e papeis dos outros atores nao entram na execucao) |
| research/governanca/papeis/revisor-integrador.md | wikilink normativo transitivo do perfil do papel; nao e objeto desta tarefa (conserto em despertar.js) e o orcamento de 1000000 bytes e consumido por despertar.js e operacao.test.js; o executor nao precisa dele (DECISOES.md e papeis dos outros atores nao entram na execucao) |
| research/governanca/papeis/zelador.md | wikilink normativo transitivo do perfil do papel; nao e objeto desta tarefa (conserto em despertar.js) e o orcamento de 1000000 bytes e consumido por despertar.js e operacao.test.js; o executor nao precisa dele (DECISOES.md e papeis dos outros atores nao entram na execucao) |
| research/migracao/MAPEAMENTO-LEGADO.md | wikilink normativo transitivo do perfil do papel; nao e objeto desta tarefa (conserto em despertar.js) e o orcamento de 1000000 bytes e consumido por despertar.js e operacao.test.js; o executor nao precisa dele (DECISOES.md e papeis dos outros atores nao entram na execucao) |
| research/schemas/cabecalho.schema.md | wikilink normativo transitivo do perfil do papel; nao e objeto desta tarefa (conserto em despertar.js) e o orcamento de 1000000 bytes e consumido por despertar.js e operacao.test.js; o executor nao precisa dele (DECISOES.md e papeis dos outros atores nao entram na execucao) |
| research/schemas/historico.schema.md | wikilink normativo transitivo do perfil do papel; nao e objeto desta tarefa (conserto em despertar.js) e o orcamento de 1000000 bytes e consumido por despertar.js e operacao.test.js; o executor nao precisa dele (DECISOES.md e papeis dos outros atores nao entram na execucao) |
| research/migracao/propriedade.md | wikilink normativo transitivo do perfil do papel; nao e objeto desta tarefa (conserto em despertar.js) e o orcamento de 1000000 bytes e consumido por despertar.js e operacao.test.js; o executor nao precisa dele (DECISOES.md e papeis dos outros atores nao entram na execucao) |
| research/migracao/DEC-002-regra-dos-talvez.md | wikilink normativo transitivo do perfil do papel; nao e objeto desta tarefa (conserto em despertar.js) e o orcamento de 1000000 bytes e consumido por despertar.js e operacao.test.js; o executor nao precisa dele (DECISOES.md e papeis dos outros atores nao entram na execucao) |
| research/oportunidades/DEC-003-decisao-das-oportunidades-abertas.md | wikilink normativo transitivo do perfil do papel; nao e objeto desta tarefa (conserto em despertar.js) e o orcamento de 1000000 bytes e consumido por despertar.js e operacao.test.js; o executor nao precisa dele (DECISOES.md e papeis dos outros atores nao entram na execucao) |
| research/migracao/equivalencias.md | wikilink normativo transitivo do perfil do papel; nao e objeto desta tarefa (conserto em despertar.js) e o orcamento de 1000000 bytes e consumido por despertar.js e operacao.test.js; o executor nao precisa dele (DECISOES.md e papeis dos outros atores nao entram na execucao) |
| research/migracao/PLANO-BRAIN.md | wikilink normativo transitivo do perfil do papel; nao e objeto desta tarefa (conserto em despertar.js) e o orcamento de 1000000 bytes e consumido por despertar.js e operacao.test.js; o executor nao precisa dele (DECISOES.md e papeis dos outros atores nao entram na execucao) |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
