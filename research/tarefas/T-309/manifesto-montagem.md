---
id: montagem:T-309:f51ecff2-f1cc-45e2-a907-8886fd6df3e9
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-27
atualizado_em: 2026-11-27
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-309
papel: agente-cientifico
tarefa_sha256: 8a00cefbe5dc7cd0c77a0e2d20b3b45a3d42ad023520e5633728383d076fd202
tarefa_contrato_sha256: 56366ad58b6d55c5839702f417716987abcf9837a6e0f6c8c1667c727454ec0d
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-309

## Instrucoes

Decisao do dono (Guilherme) em chat 2026-11-27, texto literal: Sim, ligar OP à tarefa, respondendo a pergunta se decidia agora a parte (b) da Z-109 (tarefas.js create --oportunidade), que DEC-006 secao 6d/6e deixava aberta como acoplamento novo tarefas.js -> research/oportunidades/. A decisao autoriza esse acoplamento so para este ato. Nao decide o gancho de saida (quem move em_tarefa ao concluir, 6d) nem a faixa falhou/cancelada (6b). Contexto: research/zeladoria/Z-109-*.md, research/tarefas/T-308/ (molde recente), research/ferramentas/planejar.js marcarEmTarefa, research/ferramentas/oportunidades.js aceitarOportunidade. Verificar se tarefas.js esta em ARQUIVOS_N3 (research/ferramentas/catraca-normativa.js:64-71); se estiver, declarar e seguir o quorum que a catraca exigir. Entregar diffs na outbox, nao editar no lugar; quem instala e o revisor-integrador. Rodar node test/run.js < /dev/null com o diff numa copia (git archive HEAD; git -c core.autocrlf=false apply) e relatar contagens. Nao modificar README, AGENTS, MANIFESTO, OBJETIVOS, validar.js, catraca-normativa.js. Nunca grep com -i e -F juntos; sem commit; Write/Edit, nada de heredoc ou node -e com barras; scripts em arquivo.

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
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | df6e37ca988db4686659cce58c1cbaca74a331d6f155e0447e30ce3397d71248 | Wikilink normativo de research/governanca/PAPEIS.md |  |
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
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | fdf8ac4af9b35613c912cd2d2c48092b628753fb882a9ad61b01a47242e5ea1d | Wikilink normativo de research/governanca/papeis/planejador.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | b684a22780540d1c677dca1f2126fb9ec76d344344e227f795e590633b2bfee2 | ferramenta a estender (createTask, parseFlags, main) |  |
| research.ferramentas.oportunidades | research/ferramentas/oportunidades.js | ea8a1acf0d4a4a164986d58513145d583ee5c65b90bc9ec36634b671f5dbc3a8 | ferramenta que recebe a funcao compartilhada (molde: aceitarOportunidade, T-308) |  |
| research.ferramentas.planejar | research/ferramentas/planejar.js | 1a02b5eb1f3e9e501833ab8fc60312b44918f7d692d08824504cc8e2ba1ee367 | origem de marcarEmTarefa (linhas 415+); candidata a delegar |  |
| research.ferramentas.historico | research/ferramentas/historico.js | c0d8247080b40c056f1da45aa438c18425ff14e16d4d72a02fd137cd93d94742 | appendHistory, usado pela funcao compartilhada |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | ARQUIVOS_N3 (linhas 64-71) e comentario das linhas 113 e 127; leitura, nao se altera |  |
| research.testes.operacao | research/testes/operacao.test.js | 03d018c2456eded31b696d2af0bb13300f49c76b21e3e1a7c2843ed929f945f4 | molde do teste T-308 e fixtures; local do teste novo |  |
| research.testes.planejar | research/testes/planejar.test.js | 5a630fe97e45d90beeddd517a2414b003908118525b79dd2314ac94ed2c0c669 | teste Z-033 de marcarEmTarefa, que a delegacao nao pode quebrar |  |
| T309-RUN | test/run.js | 8eb7d2071f16ec5a2d3cbf4d7c3d27a9df960198267a120e13cc38c235d276ab | runner de npm test |  |
| Z-109 | research/zeladoria/Z-109-falta-subcomando-oportunidades-js-aceitar-e-tarefas-js-creat.md | e3fda00c80fb9ac0b6c006145557ee89d2dac73ee83bf2090464655c3844ca54 | item de origem; parte (b) e esta tarefa |  |
| research.historico.zeladoria-z-109-falta-subcomando-oportunidades-js-aceitar-e-tarefas-js-creat | research/zeladoria/Z-109-falta-subcomando-oportunidades-js-aceitar-e-tarefas-js-creat.log.md | ce0abff555a076ca452472e4dc6fbec25b744b43c01e1225db71ca69bc53576f | historico do item de origem |  |
| DEC-004 | research/governanca/DEC-004-autonomia-total.md | 137898dfc1f5082347c703f263db3e0809ed519b6dbf21dfb988f7a08f48e33d | norma: aceita/recusada sao do planejador |  |
| DEC-006 | research/governanca/DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md | fadd3a15006033814ff1be8da435a55d5c39795a9f976cf46d972c78e0d1fd5e | norma: maquina de estados da OP; secao 6d/6e recebe a nota |  |
| research.historico.governanca-dec-006-oportunidade-sem-desfecho-ganha-estado-proprio | research/governanca/DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.log.md | f4d31dc2d6a2571101a6920296b470656cb29c483227af4e5a00c4d09c5fbc98 | historico da DEC-006 |  |
| DEC-007 | research/governanca/DEC-007-quem-move-a-oportunidade-e-o-revisor-integrador.md | c45aad7f0a007a37b91747d5a782553a614ba3bb5090ed0d2a64311150d01814 | norma: quem move a OP |  |
| T309-T308-RESULTADO | research/tarefas/T-308/outbox/resultado.md | b8304fd88fa9157778e4064290c4146c74fd5cac83440869159c17cb2b027909 | molde recente (tarefa concluida, outbox imutavel) |  |
| research.tarefas.t-308.codigo.mutar-aceitar | research/tarefas/T-308/outbox/codigo/mutar-aceitar.js | 5782d66d5d5c54a4696ccd8fcb4d841a601bbd75ccef79908d0a91b1e14aa2ac | molde dos mutantes |  |

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-legadas/brain/REGISTRY.md | fora do escopo da T-309 (plataforma de oportunidades/tarefas); retirado do plano automatico; o executor nao o le |
| fontes-legadas/brain/.research/STATE.md | fora do escopo da T-309; retirado do plano automatico; o executor nao o le |
| fontes-legadas/brain/.research/RETRACTIONS.md | fora do escopo da T-309; retirado do plano automatico; o executor nao o le |
| research/ferramentas/busca-literal.js | fora do escopo da T-309; retirado do plano automatico para caber em 1000000 bytes; o executor nao o le |
| research/migracao/MAPEAMENTO-LEGADO.md | fora do escopo da T-309; retirado do plano automatico para caber em 1000000 bytes; o executor nao o le |
| research/migracao/propriedade.md | fora do escopo da T-309; retirado do plano automatico para caber em 1000000 bytes; o executor nao o le |
| research/oportunidades/ (demais ~2040 arquivos) | fora de escopo; o teste usa fixtures sinteticas |
| research/tarefas/ (demais tarefas, exceto T-308/outbox) | fora de escopo; o teste usa raiz temporaria |
| research/governanca/DEC-001,003,005,008..012 | fora de escopo; DEC-004/006/007 sao as que tratam de aceita, em_tarefa e de quem move a OP |
| lib/legado.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/despertar.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/evidencia.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/labs.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/lease.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/metadata.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/montar-contexto.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/painel/quadro.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/papeis.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/portao-precedencia.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/preparar-linhagem.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/projetar.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/propor.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/propriedade.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/recertificar.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/retrospectiva.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/revisao-critica.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/validar.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/ferramentas/zeladoria.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |
| research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js | dependencia estatica de codigo declarado; o diff nao a altera; o executor nao a le; existe so no clone de teste |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
