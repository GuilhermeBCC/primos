---
id: montagem:T-311:5e2b1bbc-be28-45c2-a63d-15f4cf775cf5
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-28
atualizado_em: 2026-11-28
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-311
papel: agente-cientifico
tarefa_sha256: c9be8e6d448d06337b67d6be43ebd518bf4f89503dd3f27e38c50659f07b3dfc
tarefa_contrato_sha256: 8725c8c999a4f8521cebe6e9e0d95db066b61c3cda39a0db7d130d15ddf11792
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-311

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-670-a-subfaixa-falhou-cancelada-de-dec-006-secao-6b-perdeu-o-uni.md (OP-670). Por que vale: DEC-006 6b deixou a faixa aberta; sem regra, 4 OPs ficam em_tarefa com tarefa terminal (medido em 2026-11-28 por script do planejador) e o rotulo mente para a triagem seguinte; a ordem do dono de 2026-11-28 e DEC-009 secao 4 tiram a decisao do dono e a devolvem ao fluxo. Custo estimado pela oportunidade: Uma tarefa: regra escrita, codigo em oportunidades.js com teste de regressao, texto de oportunidades.md secao 5, quatro aplicacoes com historico; arquivos de nivel 2 e 1, sem catraca de nivel 3. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se (a) a regra escrita para qualquer dos tres casos (falhou por criterio de morte; falhou com --oportunidade; cancelada) contradisser DEC-006 secao 2 ou 6b ou a linha 47 de research/schemas/oportunidade.schema.md, por exemplo mandando uma OP para encerrada sem artefato que a resolveu; (b) o teste de regressao novo passar tambem contra a versao de research/ferramentas/oportunidades.js do commit 9527a087 (nao reprova a versao antiga); (c) node research/ferramentas/validar.js ou a catraca acusar ancora removida em AGENTS.md, escalada-ao-dono.md ou DEC-009; (d) ao fim, qualquer das OPs OP-1020, OP-681, OP-598, OP-694 continuar em_tarefa com a tarefa terminal. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

ORDEM DO DONO (chat, 2026-11-28): "uma das premissas do projeto e ele andar sozinho sem mim, entao nao existe 'e uma decisao que so voce pode tomar', tem que ter um fluxo de validacao que siga sem mim". Por DEC-009 secao 4 a norma se decide pelo fluxo; "escalar ao dono" nao e saida. O contrato completo esta em tarefa.md, secao EXIGENCIAS DO PLANEJADOR (7 itens), e vale integralmente.

ORDEM DO ARQUITETO (ator cientifico-T311-s1): decidir a faixa falhou/cancelada de DEC-006 6b em tres casos ((i) falhou por criterio de morte, (ii) falhou com oportunidade, (iii) cancelada), com destino da OP e quem aplica, justificado pelos casos reais (OP-1020->T-310, OP-681->T-176, OP-598->T-150, OP-694->T-179, OP-018->T-032) e por DEC-006 secao 2; implementar em research/ferramentas/oportunidades.js com teste de regressao em research/testes/ registrado em test/run.js que reprove o oportunidades.js do commit 9527a087; atualizar oportunidades.md secao 5, o item 10 e o limite de revisor-integrador.md e nota datada em DEC-006 6b (que tambem resolve a parte (2) de Z-111); confirmar nivel de cada arquivo tocado pela catraca (nenhum previsto nivel 3); aplicar a regra as quatro OPs presas com historico em cada; NAO editar AGENTS.md, nao tocar as quatro condicoes de AGENTS.md 2.5 nem os itens 3-5 da escalada. Esta tarefa edita arquivos no lugar (ordem direta do arquiteto, como no resto das tarefas de plataforma deste ciclo), e nao entrega diffs.

Medicao previa do executor (script medir-faixa.js, scratchpad, nao entra no bundle): 71 tarefas terminais falhou/cancelada; das 33 falhou, 31 por criterio de morte, 2 so com oportunidade; das 38 cancelada, 0 trazem `oportunidade` no evento terminal (o campo vive no evento de bloqueio anterior).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | bb1c8ad7fd7e8113ca5ac3acd455d5bb1935b18fb97647185274e76574077ea4 | perfil normativo e papel |  |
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
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | a372087ec2deca8651aa6640d0850cec6ec89a8c59cf44ac3340ddbb1112df93 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 617579f28c8b440ce14eeebefe7e1882a0248e0872a139814f3dbce96a42b39c | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | d46ac2908a6d94c510e3fd2eef130e4d2e523d658e361cc1aef9899fada43fb4 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 4f75874a7d773190f0d6c3641680e9b3140155e41a6c381f731c975fb3e510bf | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | b243fa6f0d53744fd050779adbcc36ae1d2a60a16da6a71c613b42abd820f783 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 1617aca43d3840d731bd852bd67a6c32c59f8e2bfcbd96e81b0b29b4a92b7a09 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | f8707622afcddb60350bd54864d43553bbb6654fc0529e923cbf6f3aa1651a32 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 3e730e33f2ad87ad209f345a44e1d4ec5df6eaefd247d5133272e076f334ea3e | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| research.ferramentas.oportunidades | research/ferramentas/oportunidades.js | a9dfa11153fce0d32f8a94e0b5d6dcb99dbacf84e38384088da8544651505db1 | ferramenta a estender (marcarSemDesfecho) |  |
| research.ferramentas.historico | research/ferramentas/historico.js | c8ef57ea3e7cb6310fe171ea9656d5cd4c1a3ab1f5d1be56deee5379901d411b | appendHistory |  |
| research.ferramentas.planejar | research/ferramentas/planejar.js | 5320b3c4a58b1338a2871ef3049769af4598b4a94b9119be2094f518fa510357 | triar: guarda de duplicata a remedir |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | dc68b8dd4e9bda04f5b0bb6d9ee0032a786002a9b4e7a104568f18bf2d70cb00 | ARQUIVOS_N3 e arquivosNivel3Tocados; leitura |  |
| research.testes.planejar | research/testes/planejar.test.js | 5a630fe97e45d90beeddd517a2414b003908118525b79dd2314ac94ed2c0c669 | teste vizinho de sem-desfecho |  |
| RUN | test/run.js | 374a84ebf5e0ccbf782f9c68ca5349ad8f77ed9f67a23e3efa833539436df88b | registro de testes |  |
| OP-670 | research/oportunidades/OP-670-a-subfaixa-falhou-cancelada-de-dec-006-secao-6b-perdeu-o-uni.md | 20dd80d55137f6697b7a4fae70e32d60b03e4ed8e7da7bd01baa9809240db9be | oportunidade de origem |  |
| OP-1020 | research/oportunidades/OP-1020-google-research-cogentic-gemini-4-publicou-fatoracao-incondi.md | f9607779b42ee003e87cf76dde19ef903daed6eac2537442f7da7e161eb4233e | OP presa (T-310 falhou) |  |
| research.historico.oportunidades-op-1020-google-research-cogentic-gemini-4-publicou-fatoracao-incondi | research/oportunidades/OP-1020-google-research-cogentic-gemini-4-publicou-fatoracao-incondi.log.md | 4aaeb4d3bc77ab729cbcfb9f19d851ec4a9a5ea182f1679bdcfe2d88febf399a | historico |  |
| OP-681 | research/oportunidades/OP-681-guardiao-da-barra-de-evidencia-o-que-impede-o-fluxo-de-afrou.md | dae843ec00f87a4ab91fb9fa864ffbe1bcea4701d2ab0345b68005b41565ff29 | OP presa (T-176 falhou) |  |
| research.historico.oportunidades-op-681-guardiao-da-barra-de-evidencia-o-que-impede-o-fluxo-de-afrou | research/oportunidades/OP-681-guardiao-da-barra-de-evidencia-o-que-impede-o-fluxo-de-afrou.log.md | 87a15c526bcef331c975a191953da707c55fc9ccbe72681104473343a101da15 | historico |  |
| OP-598 | research/oportunidades/OP-598-grep-i-f-aborta-exit-134-neste-ambiente-e-sob-pipe-devolve-z.md | 2deb28c2b81811b9e4d57289e6f6b7f3d1d37d83925ade34c745d8d21bf0a591 | OP presa (T-150 cancelada) |  |
| research.historico.oportunidades-op-598-grep-i-f-aborta-exit-134-neste-ambiente-e-sob-pipe-devolve-z | research/oportunidades/OP-598-grep-i-f-aborta-exit-134-neste-ambiente-e-sob-pipe-devolve-z.log.md | e35480c289a24981d7a120342d98a708e43c0e10ca2d934054d69d580d4ea942 | historico |  |
| OP-694 | research/oportunidades/OP-694-nenhum-artefato-do-acervo-tem-prova-de-existencia-fora-deste.md | 2bb3d79ef7edfed383fde79eefe11b305a5fb63ec7ad64f451e0a549552cc775 | OP presa (T-179 cancelada) |  |
| research.historico.oportunidades-op-694-nenhum-artefato-do-acervo-tem-prova-de-existencia-fora-deste | research/oportunidades/OP-694-nenhum-artefato-do-acervo-tem-prova-de-existencia-fora-deste.log.md | 4c7e2708beef4a2bf786726af8a7cd4ba46de55f1e7b30a026cc7e114ae2e036 | historico |  |
| OP-018 | research/oportunidades/OP-018-3-entidade-s-com-parecer-bloqueante-aberto-c-020-c-043-c-097.md | 4c122b2e4327bca7865fc9daa9286e359acf892fae8acae5016004b8a0b5ab8a | caso historico (T-032 falhou) |  |
| research.historico.oportunidades-op-018-3-entidade-s-com-parecer-bloqueante-aberto-c-020-c-043-c-097 | research/oportunidades/OP-018-3-entidade-s-com-parecer-bloqueante-aberto-c-020-c-043-c-097.log.md | 4123c3fe8a652e5bbbb8a53a0205740e3a83a4d08cfb206800411ea512306bcb | historico |  |
| T-310 | research/tarefas/T-310/tarefa.md | 34a878fbd651c5664345202e00db6b3f073ab4961f5b6f1fcfa88037eb2b8a16 | tarefa de OP-1020: criterio de morte |  |
| 72b970bb-8094-40b5-acb3-cc3dd30fec53 | research/tarefas/T-310/eventos/000009-tarefa-transicao.md | 46de7b59b9530bff4e33cfda8c79273de6c65712d58e0787624270b7cf3bf312 | evento terminal: falhou por criterio de morte, ator integrador |  |
| T-176 | research/tarefas/T-176/tarefa.md | 144895f953f058403c707e3fe9a52c24783cb928062515ae995b5502c80e9fc3 | tarefa de OP-681: criterio de morte |  |
| 588d8419-326f-4112-8387-26910f7d450b | research/tarefas/T-176/eventos/000009-tarefa-transicao.md | 5c6800c0ac6e3f7d86b9ed9c18d98397898fcd257f212074e468ee8903279f0e | evento terminal: falhou por criterio de morte, ator agente-3 (em_revisao) |  |
| 3e193c28-016e-48f6-8b1d-469c4347b3a2 | research/tarefas/T-150/eventos/000009-tarefa-transicao.md | 795a6cdb1fb0342d58478dfdd1ba96bb20cfcda2e560aa789566ec7e996dd6d3 | evento de bloqueio: traz oportunidade OP-606 (causa) |  |
| 21dc572e-37c7-4ce2-9fa0-26c38f5db0f4 | research/tarefas/T-150/eventos/000010-tarefa-transicao.md | 7e69de69747e8407021abf839bf2c1f750eba19eac40102c668f138e21dc1e80 | evento terminal: cancelada, SEM campo oportunidade |  |
| c82195dc-9e3f-4532-8104-04c73e65e4de | research/tarefas/T-179/eventos/000006-tarefa-transicao.md | ee51296e70f0e0a7e8a2bc6f0e402cfaad975673601fd95bb2ef040cd63dc789 | evento de bloqueio: traz oportunidade OP-758 (causa) |  |
| 926762de-b720-4f69-8160-815a0ffc9426 | research/tarefas/T-179/eventos/000007-tarefa-transicao.md | 02a250dd6439a417982ae26c156943c0842fd9bae6bd01a42f6056546901594a | evento terminal: cancelada pelo diretor, SEM campo oportunidade |  |
| f1f0d825-bdba-4cc8-877a-32d613b553f2 | research/tarefas/T-032/eventos/000012-tarefa-transicao.md | d5c6488aec095be04a11464290ad845d581f40382fb2409373c452b38546b786 | evento terminal: falhou com oportunidade OP-027, sem por_criterio_de_morte |  |
| Z-111 | research/zeladoria/Z-111-dec-009-secao-4-nao-chegou-aos-textos-que-mudou-dec-006-prot.md | 2890bb1c48dac3d9378a7214c7a0d946bf1e1ba0305515ca16418a7fef167856 | zeladoria: textos que citam DEC-009 zero vezes |  |
| Z-112 | research/zeladoria/Z-112-dec-009-secao-4-nao-chegou-aos-textos-que-mudou-dec-006-prot.md | 47a08b9163c82c71f459b16b03dbddacd3a98980b77c4b4a63b4ea994364f324 | zeladoria vizinha de Z-111 |  |

## Exclusoes

| caminho | motivo |
| research/governanca/protocolos/isolamento-aplicacao.md | removido do repositorio pela consolidacao de DEC-013 (commit 348f3182 guarda o original); nova rodada de T-311 (desbloqueio de OP-1029) nao o congela e a entrega nao depende dele; norma viva esta em AGENTS.md e FLUXO.md |
| research/governanca/protocolos/ciclo-tarefa.md | removido do repositorio pela consolidacao de DEC-013 (commit 348f3182 guarda o original); nova rodada de T-311 (desbloqueio de OP-1029) nao o congela e a entrega nao depende dele; norma viva esta em AGENTS.md e FLUXO.md |
| research/governanca/PAPEIS.md | removido do repositorio pela consolidacao de DEC-013 (commit 348f3182 guarda o original); nova rodada de T-311 (desbloqueio de OP-1029) nao o congela e a entrega nao depende dele; norma viva esta em AGENTS.md e FLUXO.md |
| research/governanca/papeis/aposentados/montador-contexto.md | removido do repositorio pela consolidacao de DEC-013 (commit 348f3182 guarda o original); nova rodada de T-311 (desbloqueio de OP-1029) nao o congela e a entrega nao depende dele; norma viva esta em AGENTS.md e FLUXO.md |
| research/governanca/protocolos/melhoria-continua.md | removido do repositorio pela consolidacao de DEC-013 (commit 348f3182 guarda o original); nova rodada de T-311 (desbloqueio de OP-1029) nao o congela e a entrega nao depende dele; norma viva esta em AGENTS.md e FLUXO.md |
| research/governanca/protocolos/pulso-da-pesquisa.md | removido do repositorio pela consolidacao de DEC-013 (commit 348f3182 guarda o original); nova rodada de T-311 (desbloqueio de OP-1029) nao o congela e a entrega nao depende dele; norma viva esta em AGENTS.md e FLUXO.md |
| research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | removido do repositorio pela consolidacao de DEC-013 (commit 348f3182 guarda o original); nova rodada de T-311 (desbloqueio de OP-1029) nao o congela e a entrega nao depende dele; norma viva esta em AGENTS.md e FLUXO.md |
| research/governanca/protocolos/historico-de-arquivo.md | removido do repositorio pela consolidacao de DEC-013 (commit 348f3182 guarda o original); nova rodada de T-311 (desbloqueio de OP-1029) nao o congela e a entrega nao depende dele; norma viva esta em AGENTS.md e FLUXO.md |
| research/governanca/protocolos/oportunidades.md | removido do repositorio pela consolidacao de DEC-013 (commit 348f3182 guarda o original); nova rodada de T-311 (desbloqueio de OP-1029) nao o congela e a entrega nao depende dele; norma viva esta em AGENTS.md e FLUXO.md |
| research/governanca/DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md | removido do repositorio pela consolidacao de DEC-013 (commit 348f3182 guarda o original); nova rodada de T-311 (desbloqueio de OP-1029) nao o congela e a entrega nao depende dele; norma viva esta em AGENTS.md e FLUXO.md |
| research/governanca/DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.log.md | removido do repositorio pela consolidacao de DEC-013 (commit 348f3182 guarda o original); nova rodada de T-311 (desbloqueio de OP-1029) nao o congela e a entrega nao depende dele; norma viva esta em AGENTS.md e FLUXO.md |
| research/governanca/DEC-007-quem-move-a-oportunidade-e-o-revisor-integrador.md | removido do repositorio pela consolidacao de DEC-013 (commit 348f3182 guarda o original); nova rodada de T-311 (desbloqueio de OP-1029) nao o congela e a entrega nao depende dele; norma viva esta em AGENTS.md e FLUXO.md |
| research/governanca/DEC-009-diretrizes-primarias.md | removido do repositorio pela consolidacao de DEC-013 (commit 348f3182 guarda o original); nova rodada de T-311 (desbloqueio de OP-1029) nao o congela e a entrega nao depende dele; norma viva esta em AGENTS.md e FLUXO.md |
| research/governanca/DEC-010-o-quorum-de-norma-escala-com-o-nivel-dela.md | removido do repositorio pela consolidacao de DEC-013 (commit 348f3182 guarda o original); nova rodada de T-311 (desbloqueio de OP-1029) nao o congela e a entrega nao depende dele; norma viva esta em AGENTS.md e FLUXO.md |
| research/governanca/protocolos/escalada-ao-dono.md | removido do repositorio pela consolidacao de DEC-013 (commit 348f3182 guarda o original); nova rodada de T-311 (desbloqueio de OP-1029) nao o congela e a entrega nao depende dele; norma viva esta em AGENTS.md e FLUXO.md |
|---|---|
| research/tarefas/T-310/eventos/000001..000008-*.md; research/tarefas/T-176/eventos/000001..000008-*.md; research/tarefas/T-150/eventos/000001..000008-*.md; research/tarefas/T-179/eventos/000001..000005-*.md; research/tarefas/T-032/eventos/000001..000011-*.md | eventos anteriores ao terminal: a regra le o evento terminal e, para cancelada, o de bloqueio; a cadeia inteira nao muda o destino de nenhum caso |
| research/tarefas/T-310/outbox/**, research/tarefas/T-176/outbox/** | resultados de outras tarefas: o que a regra precisa deles (T-176 Pergunta 2 sobre niveis) e reconferido por comando contra catraca-normativa.js, nao por leitura do resultado |
| research/oportunidades/OP-606-*, OP-758-* | causas de bloqueio de T-150 e T-179: a regra nao as move e o campo oportunidade do evento de bloqueio nao e a origem; basta o id |
| research/oportunidades/** (demais ~1000 OPs) | fora do escopo: a regra vale para as quatro presas; a populacao de 71 terminais e medida por script que le o disco, nao o bundle |
| research/governanca/DEC-008-*, DEC-011-*, DEC-012-*, FLUXO.md, DESPERTAR.md | DEC-011 e OP-694 so se tocam pela nota da tarefa; o resto nao define a faixa falhou/cancelada |
| research/ferramentas/retrospectiva.js, despertar.js, validar.js | consumidores de sem_desfecho ja tratam terminal arbitrario (retrospectiva.js 1025-1031 imprime t.status); validar.js e nivel 3 e nao e tocado |
| lib/legado.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/ferramentas/despertar.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/ferramentas/evidencia.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/ferramentas/labs.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/ferramentas/lease.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/ferramentas/marcar-em-tarefa.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/ferramentas/metadata.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/ferramentas/montar-contexto.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/ferramentas/painel/quadro.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/ferramentas/papeis.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/ferramentas/portao-precedencia.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/ferramentas/preparar-linhagem.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/ferramentas/projetar.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/ferramentas/propor.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/ferramentas/propriedade.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/ferramentas/recertificar.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/ferramentas/retrospectiva.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/testes/operacao.test.js | 440636 bytes: estoura o teto sozinho. Lido na montagem em 6255-6420 (teste T-170 de sem_desfecho, cuja assercao de recusa de cancelada muda com esta regra); o executor o edita no lugar por ordem do arquiteto |
| research/ferramentas/tarefas.js | 117264 bytes: lido por trecho (readTask, tarefasVinculadasA 499-519, FALHA_SEM_RASTRO 1515-1521, arquivosNivel3Tocados); nao e alterado |
| research/ferramentas/revisao-critica.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/ferramentas/validar.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/ferramentas/zeladoria.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |
| research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js | dependencia estatica de codigo declarado em Arquivos; o executor nao a le nem a altera (T-311 toca so oportunidades.js, testes e normas); existe no repositorio |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
