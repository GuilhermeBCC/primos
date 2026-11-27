---
id: montagem:T-307:6ad20b88-f665-451d-8d34-b794200c7e24
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-27
atualizado_em: 2026-11-27
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-307
papel: agente-cientifico
tarefa_sha256: fad593dcbe7db0bde8c698e68001144a1b474347de40a91c68e40ff3adbc30ae
tarefa_contrato_sha256: f5ef718a924051433b2fb3b9d8fa77337a11907aecd2aa5b9c9ef3d6b65be3ff
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-307

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-27: 'Consertar OP-1018'. Contexto: research/oportunidades/OP-1018-oportunidades-js-encerrar-aceita-qualquer-estado-de-origem-a.md, research/governanca/papeis/revisor-integrador.md (secao 1, aceita->encerrada), os .log.md das quatro OPs. Entregar diffs na outbox (nao editar a ferramenta no lugar); quem instala e o revisor-integrador. Se a norma for ambigua, nao decidir a norma: entregar as duas leituras e o diff para a mais estrita, e marcar a decisao como do planejador ou do dono. oportunidades.js nao e nivel 3 (ARQUIVOS_N3 em catraca-normativa.js:64-71). Nao modificar README, AGENTS, MANIFESTO, OBJETIVOS, validar.js, catraca-normativa.js. Nunca grep com -i e -F juntos; sem commit; Write/Edit, nada de heredoc ou node -e com barras; scripts em arquivo.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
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
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 59139b2f8c9a1db5b9335dc75f98424845a91cf229f1466a08496e92dc251899 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | db74adb4d2c49d1e33b4368289a86be2b00bdd476ccfaee339d46539a2435c63 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 4f75874a7d773190f0d6c3641680e9b3140155e41a6c381f731c975fb3e510bf | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| research.ferramentas.oportunidades | research/ferramentas/oportunidades.js | a5e79c0a2104570559b67460ecc096db18affca1fa35237b44d918cff48ce2a6 | ferramenta a alterar (encerrarOportunidade:378) |  |
| research.testes.operacao | research/testes/operacao.test.js | 52d6893253b5b2a39496083949d2edd7af072bd6159d9c5c90f69141d0b705ec | testes existentes de encerrar (Z-003, Z-065) e fixtures |  |
| T307-TEST-RUN | test/run.js | 8eb7d2071f16ec5a2d3cbf4d7c3d27a9df960198267a120e13cc38c235d276ab | runner de npm test |  |
| DEC-003 | research/oportunidades/DEC-003-decisao-das-oportunidades-abertas.md | 3fd616682893f955c84b0b77a7a9ff8c9011b00237a74158cbace09c12a53b7a | norma: encerramento de OP-013/OP-014 a partir de aberta |  |
| DEC-004 | research/governanca/DEC-004-autonomia-total.md | 137898dfc1f5082347c703f263db3e0809ed519b6dbf21dfb988f7a08f48e33d | norma: aceita/recusada sao do planejador |  |
| DEC-006 | research/governanca/DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md | fadd3a15006033814ff1be8da435a55d5c39795a9f976cf46d972c78e0d1fd5e | norma: maquina de estados da OP |  |
| DEC-007 | research/governanca/DEC-007-quem-move-a-oportunidade-e-o-revisor-integrador.md | c45aad7f0a007a37b91747d5a782553a614ba3bb5090ed0d2a64311150d01814 | norma: quem move a OP |  |
| research.historico.oportunidades-op-1018-oportunidades-js-encerrar-aceita-qualquer-estado-de-origem-a | research/oportunidades/OP-1018-oportunidades-js-encerrar-aceita-qualquer-estado-de-origem-a.log.md | aafad8a7d1161a31efc8ec37f3b4acceb0cf4e8e1aae44dcbd655998ded33d81 | OP em escopo da T-307 |  |
| OP-1018 | research/oportunidades/OP-1018-oportunidades-js-encerrar-aceita-qualquer-estado-de-origem-a.md | 79bb307b5a3a5e49733fb38b3d44a70635859351d8e2600baafbe7034b22696d | OP em escopo da T-307 |  |
| research.historico.oportunidades-op-1000-demonstrar-ou-refutar-que-ln-a-n-sqrt-2n-de-c-091-fatoracao- | research/oportunidades/OP-1000-demonstrar-ou-refutar-que-ln-a-n-sqrt-2n-de-c-091-fatoracao-.log.md | d7f364d0c1083157f79e90d1e144f754f7428f937f30fcf7549ed094b03df091 | OP em escopo da T-307 |  |
| OP-1000 | research/oportunidades/OP-1000-demonstrar-ou-refutar-que-ln-a-n-sqrt-2n-de-c-091-fatoracao-.md | cfad39791abb61b8eaec2b37630e06e27f93dc66f42bcf18022682b6a1f83735 | OP em escopo da T-307 |  |
| research.historico.oportunidades-op-982-enunciado-de-c-091-escreve-1-sqrt2-zeta-1-2-1-1048986-o-prod | research/oportunidades/OP-982-enunciado-de-c-091-escreve-1-sqrt2-zeta-1-2-1-1048986-o-prod.log.md | 946023da055bc70980e9e1074fa98c56d671a81bacce04dd8c2870dd8992887d | OP em escopo da T-307 |  |
| OP-982 | research/oportunidades/OP-982-enunciado-de-c-091-escreve-1-sqrt2-zeta-1-2-1-1048986-o-prod.md | 570bd97d71cee2f2a9481f43cac286ce77f395e6d1fba1fe87fdf544fcb29551 | OP em escopo da T-307 |  |
| research.historico.oportunidades-op-1010-montar-contexto-js-usa-allowlist-padrao-so-com-resultado-md- | research/oportunidades/OP-1010-montar-contexto-js-usa-allowlist-padrao-so-com-resultado-md-.log.md | 768a06ada7ccf2d5892608699bb7975091f2a1011d1cba0f44787d242c087459 | OP em escopo da T-307 |  |
| OP-1010 | research/oportunidades/OP-1010-montar-contexto-js-usa-allowlist-padrao-so-com-resultado-md-.md | f35f98cd6818abc5b4ff7cea0a75d5f680b6de88bafcf3e73716d2a10c0ccb94 | OP em escopo da T-307 |  |
| research.historico.oportunidades-op-1012-t-174-e3-7-e-e3-8-usam-git-show-e-falham-em-copia-do-reposit | research/oportunidades/OP-1012-t-174-e3-7-e-e3-8-usam-git-show-e-falham-em-copia-do-reposit.log.md | 7b316e00e2c47e497b9962ba4fd9f7179bbb00899f8300daca39a02a53ba6e90 | OP em escopo da T-307 |  |
| OP-1012 | research/oportunidades/OP-1012-t-174-e3-7-e-e3-8-usam-git-show-e-falham-em-copia-do-reposit.md | ba05e8ff0cf4ba9e630434b016d29cc1075f88356dacdeb023c0edac78391423 | OP em escopo da T-307 |  |

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-legadas/brain/REGISTRY.md | fora do escopo da T-307 (plataforma de oportunidades); retirado do plano automatico para caber em 1000000 bytes; o executor nao o le |
| fontes-legadas/brain/.research/STATE.md | fora do escopo da T-307 (plataforma de oportunidades); retirado do plano automatico para caber em 1000000 bytes; o executor nao o le |
| fontes-legadas/brain/.research/RETRACTIONS.md | fora do escopo da T-307 (plataforma de oportunidades); retirado do plano automatico para caber em 1000000 bytes; o executor nao o le |
| research/ferramentas/busca-literal.js | fora do escopo da T-307 (plataforma de oportunidades); retirado do plano automatico para caber em 1000000 bytes; o executor nao o le |
| research/migracao/MAPEAMENTO-LEGADO.md | fora do escopo da T-307 (plataforma de oportunidades); retirado do plano automatico para caber em 1000000 bytes; o executor nao o le |
| research/migracao/propriedade.md | fora do escopo da T-307 (plataforma de oportunidades); retirado do plano automatico para caber em 1000000 bytes; o executor nao o le |
| research/ferramentas/metadata.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/historico.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/evidencia.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/papeis.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/revisao-critica.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/tarefas.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/zeladoria.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/lease.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/despertar.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/planejar.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| lib/legado.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/labs.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/propor.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/retrospectiva.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/montar-contexto.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/preparar-linhagem.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/validar.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/portao-precedencia.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/propriedade.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/recertificar.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/projetar.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/painel/quadro.js | dependencia estatica de oportunidades.js ou operacao.test.js; o diff nao a altera, o executor nao a le; ficam so no clone de teste |
| research/ferramentas/{historico,revisao-critica,tarefas}.js e lib/ | dependencias chamadas por encerrarOportunidade; o diff nao as altera e o executor nao as le |
| research/oportunidades/ (demais 1000+ OPs) | fora de escopo; a medicao do item 1 usa fixtures sinteticas |
| research/governanca/DEC-001,005,008..012 | grep por encerrad/encerrar em DEC-001/009/012 feito na etapa 0 (DEC-009:349 cita so o --motivo); sem aresta de OP |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
