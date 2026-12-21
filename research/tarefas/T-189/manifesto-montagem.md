---
id: montagem:T-189:29086a0a-aafc-4776-8a88-ce8df22e488d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-12-21
atualizado_em: 2026-12-21
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-189
papel: agente-cientifico
tarefa_sha256: 73b08c3f0d39fd9ab6048c020874cac74075a8d3d79ef022c7c9240e9921c971
tarefa_contrato_sha256: 94122d16d308938f4740ac96d983136d71079623e3b2f9801b57bd192f310dc5
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-189

## Instrucoes


Proposta pelo executor de T-147, confirmada por agente-2. Motivo declarado: decisão registrada em `outbox/resultado.md` desta tarefa. Resumo: os quatro achados de OP-581 são reais (confirmados por leitura direta de `despertar.js`), moram na mesma vizinhança de código, e o achado 2 é pré-condição do achado 1 — por isso permanecem uma tarefa só, na ordem (b) depende de (a) primeiro. CRITERIO DE MORTE: Morre se, contra o despertar.js vivo de hoje, os testes novos de (a), (c) e (d) NAO falharem antes do conserto (o defeito nao existe mais), ou se, depois dele, o freio do parecer e o freio por assinatura da faixa 13 se somarem ou um silenciar o outro (servir a ordem de parecer ATORES_ANTES_DE_ESCALAR vezes para tarefa tambem elegivel a faixa 13 por causa viva: o freio do parecer dispara sem consumir nem ser consumido pelo da faixa 13, e vice-versa); ou se npm test ou validar.js ficarem vermelhos por causa do conserto; ou se a tabela de FLUXO.md divergir do array PRIORIDADE (conferir por script). NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Nota da montagem (sub-wf1221-4, 2026-12-21): bundle remontado depois do reescopo do diretor (evento 000013): o escopo caiu para (a), (c) e (d) sobre o despertar.js VIVO, que ja traz o freio da faixa 13 por assinatura (T-331). A copia antiga de outbox/codigo/despertar.js (2012 linhas) e anterior a T-331 e NAO se instala. O bundle traz despertar.js e operacao.test.js vivos (molde de fixture e testes Z-041/Z-056/T-331 que tocam a faixa 13) e T-331/outbox como entrada. Classe plataforma: a tarefa autoriza editar os vivos research/ferramentas/despertar.js, research/testes/operacao.test.js, o paragrafo de research/governanca/FLUXO.md; o diff vai tambem em outbox/tabelas. Nao tocar T-325, T-328, AGENTS.md, catraca-normativa.js.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | bb1c8ad7fd7e8113ca5ac3acd455d5bb1935b18fb97647185274e76574077ea4 | perfil normativo e papel |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | 020e768da49c6c21166525d718ba4a3a5be251a465b38e1bf4448d1fcf5e28f4 | perfil normativo e papel |  |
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
| research.ferramentas.despertar | research/ferramentas/despertar.js | 66594d99368533be6521fbe8d0bd45e48be22c5946baa279c0888812ad8c423c | OBJETO DA EDICAO (classe plataforma): faixas 7 e 13 da escada, atoresQueBateram, registrarTentativa, servirBloqueada | |
| research.testes.operacao | research/testes/operacao.test.js | bf05d40eba6439d21243c3f7dfde3be0f7a90de317d6e214bfdc755db140bb27 | molde de fixture (bloquearParaTeste, escreverOportunidade, temporaryRoot) e testes Z-041/Z-056 que tocam a faixa 13 | |
| OP-581 | research/oportunidades/OP-581-degrau-13-sem-freio-serve-t-080-por-35-rodadas-e-os-degraus-.md | 5244443255e6034eab438cca95af59fa41313b207eadb5995ba8ab78ed711d72 | origem dos achados 1-4 |  |
| Z-047 | research/zeladoria/Z-047-fechar-o-caminho-ate-os-degraus-de-lab-freio-no-degrau-13-co.md | 26a50fa6281fb2353f02badd3148812c4ed43053772dbeb49b63c33f6c861d79 | corpo dos oito pontos de OP-581 |  |
| OP-566 | research/oportunidades/OP-566-nenhum-degrau-da-escada-serve-parecer-de-merito-bloqueante-a.md | cfff177f825aede2ec2449b15679271712b8478972ede15a0bccc7337095e624 | origem do achado do parecer sem rota |  |
| OP-850 | research/oportunidades/OP-850-com-contadores-independentes-t-189-a-mesma-pasta-pode-ser-se.md | e34647ea16853715cdc83eee156288e4b5f33de657b8f2b4efff5034ed05e923 | oportunidade que nomeia ou alcanca T-189 |  |
| OP-851 | research/oportunidades/OP-851-tentativas-jsonl-vivos-trazem-linhas-bloqueada-gravadas-por-.md | b6955e7f55f0a3759989d9a4fed663cfd2d564eb85459846ed98b1ee9fff4a2b | oportunidade que nomeia ou alcanca T-189 |  |
| OP-852 | research/oportunidades/OP-852-pontos-5-a-7-de-op-581-z-047-ficaram-fora-de-t-189-ator-mont.md | dbca2ae09c47f9b231e90565afa584e19f215584107bae03c67ad7f61d47950a | oportunidade que nomeia ou alcanca T-189 |  |
| OP-853 | research/oportunidades/OP-853-instalado-o-despertar-js-de-t-189-npm-test-reprova-z-056-ope.md | 037338447127f9e902cbf31563065d3ac110ba68dc409affc6b40f9c99dcd517 | oportunidade que nomeia ou alcanca T-189 |  |
| OP-1096 | research/oportunidades/OP-1096-escada-de-despertar-js-bloqueada-de-causa-viva-e-servida-ao-.md | c24fd39055af558715bb67ad16e50347682fff77849df0b01c62b6b7c38590d2 | oportunidade que nomeia ou alcanca T-189 |  |
| T-331-resultado | research/tarefas/T-331/outbox/resultado.md | 1633a8239f59e293bd8244b3fce317a1055939d5df97ad48d04d5724b8241cb0 | entrega de T-331: freio por assinatura ja instalado no vivo; ler antes de editar |  |
| T-331-propostas | research/tarefas/T-331/outbox/propostas.md | f8f78fb1d49f214108350e86c9ebd5c8f526ca9898fcf79b0bc05dd62575d9b1 | achado lateral da faixa 7 (causa caida) |  |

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
