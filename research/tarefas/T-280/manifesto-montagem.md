---
id: montagem:T-280:3eeb46ea-7bd5-4023-969c-946390789d6b
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-31
atualizado_em: 2026-10-31
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-280
papel: agente-cientifico
tarefa_sha256: deeba962fd0735f17501dc0e481b7d7b088781cd3eddbd33f0ca0c1c95fba03c
tarefa_contrato_sha256: eece50febd9eb81db64a9720b9c88ac7adac65cdb5b768e2e5d8e05c0edc20fb
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-280

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-963-horas-em-bloqueada-das-r05-de-t-278-mostram-distribuicao-ass.md (OP-963). Por que vale: T-279 (`research/tarefas/T-279/outbox/tabelas/horas_r05.tsv`, gerado por `medir_t279.js`): das 40 R05 com saida, mediana 114,646 h, Q1 9,504 h, Q3 490,845 h; 9 de 40 saem em <= 4 h e 17 em >= 168 h (`awk` sobre a coluna 9). A mediana mistura espera que uma aresta lateral atacaria com espera inevitavel; sem separar, ela nao e custo evitavel (RES-T-279 §7). Ao nao fazer, fica sem resposta se R05 e custo real. Custo estimado pela oportunidade: Um script de leitura sobre os mesmos eventos e `horas_r05.tsv`, mais classificacao do motivo de cada saida; um ciclo. Nao mede conserto. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Falha se menos de 20 das 40 saidas puderem ser classificadas sem ambiguidade entre espera por ator e espera por decisao; limiar proposto, o planejador pode ajustar.  REFORMULADO pelo planejador em 2026-10-31 (texto original acima, verbatim; o limiar 20 foi mantido). PRE-REGISTRO: as regras de classificacao e os limiares abaixo sao congelados com sha256 antes da primeira execucao do classificador sobre as 40 saidas, e nao sao ajustados depois. A tarefa so MEDE; nao implementa nem recomenda aresta, e nao altera `tarefas.js`, FLUXO.md nem papeis. Horas = tempo de relogio (parede, UTC) de `horas_r05.tsv` de T-279 (coluna 9). Classes: A = espera por ator (a saida de `bloqueada` e ato de ator do fluxo cujo `motivo` nao cita ordem/decisao do dono nem congelamento), D = espera por decisao do dono (o `motivo` da saida cita ordem, decisao ou destrava do dono), C = congelamento/pausa de pesquisa (o `motivo` cita pausa ou congelamento), N = ambigua (duas classes casam, ou nenhuma). As regras sao literais, sobre o campo `motivo` do evento de saida, no arquivo de regras versionado. A tarefa FALHA (resultado valido, e a resposta e "nao ha custo atacavel que justifique olhar a aresta") se qualquer uma ocorrer: (1) menos de 20 das 40 saidas ficarem em A, D ou C (isto e, 21 ou mais em N); (2) a soma das horas das saidas em A for menor que 25% da soma das horas das saidas em A, D e C (25% e escolha do planejador, pre-registrada: abaixo disso a parcela que uma aresta lateral poderia atacar e minoritaria); (3) o controle positivo falhar: o script, sobre o mesmo snapshot (commit `430d39ebf2efe25b53116d08d2652536352f1f04`), nao reproduzir as 40 saidas e a mediana 114,646 h de `horas_r05.tsv` (tolerancia 0,001 h). Pergunta que a tarefa responde: se a aresta `em_revisao -> devolvida` vale a pena, no sentido restrito de quanto da espera medida por T-279 e espera por ator; a rejeicao de T-274 (X/G = 0.793, relato de RES-T-274 §2) continua de pe e nao e reaberta pela tarefa, que so informa o denominador de custo. Mostrar, no resultado, as horas de A, D e C e a contagem de N, com a lista saida a saida. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

EXIGENCIAS DO PLANEJADOR (planejador-OP962-964-s1, 2026-10-31; acrescentadas a mao porque `planejar.js` repassa so a primeira linha de cada secao da OP). (E1) Base obrigatoria no bundle e citada no resultado: `RES-T-279` e `RC-T-279` e `RC-T-279-r2` (`research/tarefas/T-279/outbox/resultado.md`, `research/revisoes/RC-T-279-*.md`), `RES-T-278` (`research/tarefas/T-278/outbox/`) e `RES-T-274` e `RC-T-274` (`research/tarefas/T-274/outbox/resultado.md`, `research/revisoes/RC-T-274-*.md`), mais `research/tarefas/T-279/outbox/tabelas/horas_r05.tsv`. (E2) Snapshot declarado: o commit `430d39ebf2efe25b53116d08d2652536352f1f04` de RES-T-279 §1, extraido por `git archive` para diretorio temporario fora do repositorio; nada lido do disco vivo; o resultado declara o identificador e o numero de eventos lidos. (E3) Script versionado em `research/tarefas/T-280/outbox/codigo/`, com sha256 registrado no resultado; ele grava SOMENTE em `research/tarefas/T-280/outbox/` e recusa gravar fora dela (molde: `gravar()` de `research/tarefas/T-279/outbox/codigo/medir_t279.js`). (E4) Criterio de morte pre-registrado e congelado: as regras de classificacao A/D/C/N e os tres limiares (20 em A, D ou C; 25% das horas em A; controle positivo com tolerancia de 0,001 h) vao para um arquivo de pre-registro com sha256 gravado ANTES da primeira execucao do classificador sobre as 40 saidas; nao ajustar depois de ver o resultado; se uma regra precisar mudar, a tarefa registra a errata e o sha256 antigo, e a medida valida e a do pre-registro. (E5) So medir: nao implementar nem recomendar aresta, nao reabrir a rejeicao de T-274, nao alterar `tarefas.js`, FLUXO.md, papeis, nem a outbox de T-274, T-278 ou T-279. OP-961: nao rodar `classificar_bloqueios_t278.js` gravando na outbox de T-278. (E6) A pergunta que a tarefa responde e se a aresta `em_revisao -> devolvida` vale a pena no sentido restrito de quanto das horas em `bloqueada` e espera por ator; o resultado mostra, saida a saida, a classe, as horas e a regra que a produziu, e diz o que NAO mediu (por exemplo, o custo de implementar a aresta, que e de T-274).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 59139b2f8c9a1db5b9335dc75f98424845a91cf229f1466a08496e92dc251899 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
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
| RES-T-279 | research/tarefas/T-279/outbox/resultado.md | 8700ed7a5a42c706f484bed4f56e0f81286525742d7547ef699812580270bb60 | base E1: resultado de T-279 (40 saidas, mediana 114,646 h; snapshot 430d39eb) |  |
| RC-T-279 | research/revisoes/RC-T-279-t-279-horas-reproduzem-mas-x-g-0-385-contra-0-793-nao-susten.md | c49377916ba4e566b8406ce650fa99158d8be529d14e93488e77d859ec76ad73 | base E1: parecer de T-279 |  |
| RC-T-279-r2 | research/revisoes/RC-T-279-r2-t-279-reentrega-intervalo-x-g-0-385-0-654-atende-o-achado-ma.md | e1d07207fc08c598b99a931e814398c48a23b4d1099d0aab42229da2d7cf9fe9 | base E1: parecer da reentrega de T-279 |  |
| HORAS-R05-T279 | research/tarefas/T-279/outbox/tabelas/horas_r05.tsv | fdd86e23fe6d875d51044c99ec64fd2eee55645f94806b2374dcc020cfabaf8d | tabela-alvo: 42 entradas R05, 40 com saida (coluna 9 = horas); controle positivo |  |
| MEDIR-T279 | research/tarefas/T-279/outbox/codigo/medir_t279.js | 3352955cd74f7dd315cff1baf1c7d814e1e6d0b0582c16d0728f990f946f8525 | molde de leitura de snapshot e gravar() restrito a outbox |  |
| RES-T-278 | research/tarefas/T-278/outbox/resultado.md | 721b20716fe575ecbed76a5d0075714f61a864ef7cda0a040d4e2ba56047d3e6 | base E1: resultado de T-278 (R05=42) |  |
| COD-T278 | research/tarefas/T-278/outbox/tabelas/codificacao_causas.json | 3056319ac4a0cad20b7c3c9886986a6c16cdb48725eda3ec01999113944e188d | codificacao congelada de causas (R05); usada para reencontrar as 42 entradas |  |
| RES-T-274 | research/tarefas/T-274/outbox/resultado.md | f923f54bbb4e8371fc5586ab925f03db6d677bccdca284c5d43a6496437a14f2 | base E1: resultado de T-274 (X/G 0.793; rejeicao nao reaberta) |  |
| RC-T-274 | research/revisoes/RC-T-274-t-274-sobrevive-a-refutacao-rejeicao-pela-regra-pre-registra.md | 1fba6f0940a4373465fa381390b43d8d5e2a8624565fa4d7523ae355972ed09c | base E1: parecer de T-274 |  |
| OP-963 | research/oportunidades/OP-963-horas-em-bloqueada-das-r05-de-t-278-mostram-distribuicao-ass.md | 64faea2c2820a31ea5ca97d77d768cadce2822a62c6c245ac6205e1c7c51df81 | oportunidade de origem |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | b684a22780540d1c677dca1f2126fb9ec76d344344e227f795e590633b2bfee2 | dependencia estatica de medir_t279.js (molde); T-280 nao a executa |  |
| research.ferramentas.revisao-critica | research/ferramentas/revisao-critica.js | 37e8be1dd6eb89f63edaf84d9c9093d11444979220e8511776d022c6a44f28f5 | dependencia estatica de medir_t279.js (molde); T-280 nao a executa |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/catraca-normativa.js | dependencia estatica de tarefas.js ou revisao-critica.js; nao lida na etapa 1: T-280 nao executa essas ferramentas |
| research/ferramentas/metadata.js | dependencia estatica de tarefas.js ou revisao-critica.js; nao lida na etapa 1: T-280 nao executa essas ferramentas |
| research/ferramentas/montar-contexto.js | dependencia estatica de tarefas.js ou revisao-critica.js; nao lida na etapa 1: T-280 nao executa essas ferramentas |
| research/ferramentas/papeis.js | dependencia estatica de tarefas.js ou revisao-critica.js; nao lida na etapa 1: T-280 nao executa essas ferramentas |
| research/ferramentas/evidencia.js | dependencia estatica de tarefas.js ou revisao-critica.js; nao lida na etapa 1: T-280 nao executa essas ferramentas |
| research/ferramentas/historico.js | dependencia estatica de tarefas.js ou revisao-critica.js; nao lida na etapa 1: T-280 nao executa essas ferramentas |
| research/ferramentas/zeladoria.js | dependencia estatica de tarefas.js ou revisao-critica.js; nao lida na etapa 1: T-280 nao executa essas ferramentas |
| research/ferramentas/lease.js | dependencia estatica de tarefas.js ou revisao-critica.js; nao lida na etapa 1: T-280 nao executa essas ferramentas |
| research/ferramentas/propor.js | dependencia estatica de tarefas.js ou revisao-critica.js; nao lida na etapa 1: T-280 nao executa essas ferramentas |
| research/tarefas/*/eventos/*.md (exceto os do bundle) | dados medidos: lidos pelo script de um SNAPSHOT DE COMMIT declarado (git archive do commit 430d39ebf2efe25b53116d08d2652536352f1f04), nao do disco vivo; milhares de arquivos, teto de 1000000 B. O resultado publica commit e contagens |
| research/revisoes/RC-T-278-*.md | RC-T-278 nao esta em E1; a contagem R05=42 chega por RES-T-278 e COD-T278 |
| research/tarefas/T-278/outbox/codigo/classificar_bloqueios_t278.js, tabelas/entradas_t278.tsv, resumo_t278.json, saida_classificacao.txt | OP-961: nao executar gravando em T-278; as 42 entradas se reencontram por COD-T278 sobre o snapshot, e horas_r05.tsv ja traz as 42 |
| research/tarefas/T-279/outbox/codigo/intervalo_xg_t279.js, tabelas/medida_t279.json, intervalo_xg_t279.json | X/G de T-274/T-279 e outra grandeza; T-280 so mede a espera por classe, nao reabre X/G |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
