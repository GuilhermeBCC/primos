---
id: montagem:T-308:3d1712ae-2941-4037-8167-804c32261da1
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-27
atualizado_em: 2026-11-27
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-308
papel: agente-cientifico
tarefa_sha256: acbc6d86c3738210b2254d826ac390133cfa0024101193b8c59cb6ed783662b8
tarefa_contrato_sha256: dcdb8fdb55c92088c33434ca13242831f38a278541ff241a517532e71fdb112c
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-308

## Instrucoes

Ordem do dono (Guilherme) em chat 2026-11-27: Fazer Z-109. Contexto: research/zeladoria/Z-109-falta-subcomando-oportunidades-js-aceitar-e-tarefas-js-creat.md, research/oportunidades/OP-1018-*.md (Decisao, leitura C), research/ferramentas/oportunidades.js (sem-desfecho por volta da linha 500 e 656; encerrar e ORIGENS_QUE_ENCERRAM na 372), research/testes/operacao.test.js (teste T-307 como molde). Entregar diffs na outbox, nao editar a ferramenta nem o protocolo no lugar; quem instala e o revisor-integrador. Rodar a suite com o diff aplicado numa copia e relatar contagens com o comando. oportunidades.js nao e nivel 3. Nao modificar README, AGENTS, MANIFESTO, OBJETIVOS, validar.js, catraca-normativa.js. Nunca grep com -i e -F juntos; sem commit; Write/Edit, nada de heredoc ou node -e com barras; scripts em arquivo.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| research.ferramentas.oportunidades | research/ferramentas/oportunidades.js | 68cc200407ca8578d833a253458ae74013cd3c76ec0a77da3a39ea7ce0291eca | ferramenta a estender (molde: marcarSemDesfecho, encerrarOportunidade) |  |
| research.testes.operacao | research/testes/operacao.test.js | db06c6215427d7392ccaa4109545175cfda7047b16c047d640b558efd9a70558 | molde do teste T-307 e fixtures |  |
| T308-RUN | test/run.js | 8eb7d2071f16ec5a2d3cbf4d7c3d27a9df960198267a120e13cc38c235d276ab | runner de npm test |  |
| Z-109 | research/zeladoria/Z-109-falta-subcomando-oportunidades-js-aceitar-e-tarefas-js-creat.md | ed5da1ca3ca699694eca8e89667e7865aedab3446f9a4878341d405b543f7785 | item de origem da T-308 |  |
| research.historico.zeladoria-z-109-falta-subcomando-oportunidades-js-aceitar-e-tarefas-js-creat | research/zeladoria/Z-109-falta-subcomando-oportunidades-js-aceitar-e-tarefas-js-creat.log.md | 12dd2afd800c33be191ae03ebbf443b0596e902b09f3e2690df68f2e278d8f86 | historico do item de origem |  |
| OP-1018 | research/oportunidades/OP-1018-oportunidades-js-encerrar-aceita-qualquer-estado-de-origem-a.md | 9d910cfa391c414172c9febc051bb196a9a59cb3c63b7b4d5319b1f8e9a3a556 | Decisao, leitura C |  |
| research.historico.oportunidades-op-1018-oportunidades-js-encerrar-aceita-qualquer-estado-de-origem-a | research/oportunidades/OP-1018-oportunidades-js-encerrar-aceita-qualquer-estado-de-origem-a.log.md | 2fc82f5c10dea3045ec9db6e1ab36653b1dc0da23fb974d28da2f246ae6e25e3 | historico da OP |  |
| DEC-004 | research/governanca/DEC-004-autonomia-total.md | 137898dfc1f5082347c703f263db3e0809ed519b6dbf21dfb988f7a08f48e33d | norma: aceita/recusada sao do planejador |  |
| DEC-006 | research/governanca/DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md | fadd3a15006033814ff1be8da435a55d5c39795a9f976cf46d972c78e0d1fd5e | norma: maquina de estados da OP; 6d/6e decisao aberta do dono |  |
| DEC-007 | research/governanca/DEC-007-quem-move-a-oportunidade-e-o-revisor-integrador.md | c45aad7f0a007a37b91747d5a782553a614ba3bb5090ed0d2a64311150d01814 | norma: quem move a OP |  |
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
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | bb48cfd268662deef361ae1492ce01b8817bd60478f7ab39209ad21b99bd3c43 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 36d0a74d7b4a9f0e31c1a0e9cc2a518d29923cd1d55f3ac0aaf909b756e5f20f | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-legadas/brain/REGISTRY.md | fora do escopo da T-308 (plataforma de oportunidades); retirado do plano automatico; o executor nao o le |
| fontes-legadas/brain/.research/STATE.md | fora do escopo da T-308; retirado do plano automatico; o executor nao o le |
| fontes-legadas/brain/.research/RETRACTIONS.md | fora do escopo da T-308; retirado do plano automatico; o executor nao o le |
| research/migracao/propriedade.md | fora do escopo da T-308 (plataforma de oportunidades); retirado do plano automatico para caber em 1000000 bytes; o executor nao o le |
| research/migracao/MAPEAMENTO-LEGADO.md | fora do escopo da T-308 (plataforma de oportunidades); retirado do plano automatico para caber em 1000000 bytes; o executor nao o le |
| research/ferramentas/busca-literal.js | fora do escopo da T-308 (plataforma de oportunidades); retirado do plano automatico para caber em 1000000 bytes; o executor nao o le |
| research/oportunidades/ (demais ~2040 arquivos) | fora de escopo; o teste usa fixtures sinteticas |
| lib/legado.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/despertar.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/evidencia.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/historico.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/labs.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/lease.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/metadata.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/montar-contexto.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/painel/quadro.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/papeis.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/planejar.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/portao-precedencia.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/preparar-linhagem.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/projetar.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/propor.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/propriedade.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/recertificar.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/retrospectiva.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/revisao-critica.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/tarefas.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/validar.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/zeladoria.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js | dependencia estatica de oportunidades.js, operacao.test.js ou test/run.js; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/governanca/DEC-001,003,005,008..012 | fora de escopo da T-308; DEC-004/006/007 sao as que tratam de aceita e de quem move a OP |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
