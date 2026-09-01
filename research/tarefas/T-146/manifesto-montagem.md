---
id: montagem:T-146:7c75412a-512c-4eda-ac7b-310b3150e930
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-01
atualizado_em: 2026-09-01
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-146
papel: agente-cientifico
tarefa_sha256: 231f7d83209fa1646facbd2f182087b5d6973fc9157b59efd10607454f98805f
tarefa_contrato_sha256: 4b6982a9897f9eb3e9a381dfde44856f08a5aff1311f6dc6350f7fd9ae2699b4
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-146

## Instrucoes

ORIGEM: OP-564 (auditoria externa de 2026-09-01), aceita pelo planejador `sub-auditoria-planejador` e encaminhada para T-146. O texto integral da OP, inclusive a secao "Decisao" que corrige os numeros da medicao original, esta congelado em `research/oportunidades/OP-564-o-degrau-12-do-despertar-serve-tarefa-bloqueada-sem-olhar-se.md`.

OBJETIVO UNICO: fazer o degrau das bloqueadas de `research/ferramentas/despertar.js` (funcao `selecionar`, bloco que monta `bloqueadas` e serve `bloqueadas[0]` ao `diretor`, ~linhas 950-975 no fonte congelado) servir primeiro as tarefas `bloqueada` cuja oportunidade de bloqueio ja esta `encerrada` ou `recusada`, e dizer na ordem qual e a oportunidade e o estado dela.

EDICAO AUTORIZADA (e SOMENTE ela), no repositorio vivo, fora da outbox — precedente T-070, mesma classe e mesmo papel:
1. `research/ferramentas/despertar.js` — o degrau das bloqueadas;
2. `research/testes/operacao.test.js` — um ou mais testes de regressao nomeados com "OP-564".
Qualquer outro arquivo do repositorio e SOMENTE LEITURA. Em especial, NAO tocar: `research/governanca/FLUXO.md` (a POSICAO do degrau 12 na escada e norma, nao ferramenta — fora de escopo por declaracao da OP e do planejador), `research/governanca/DESPERTAR.md`, `research/ferramentas/tarefas.js` (o portao `BLOQUEIO_AINDA_ABERTO` de OP-418 e a direcao oposta e fica como esta), qualquer outra ferramenta, e a raiz legada.

O CONSERTO, ramo a ramo:
(1) Para cada tarefa `bloqueada`, ler a oportunidade do ultimo bloqueio (`ultimoBloqueio(root, id).payload.oportunidade`, `despertar.js:556`) e o `estado:` do front matter de `research/oportunidades/OP-NNN-*.md` (ignorando `.log.md`). A pasta de oportunidades e irma da raiz de tarefas: `congelamentoPesquisaAtivo` (`despertar.js:562`) resolve `path.join(path.dirname(path.resolve(PROJECT_ROOT, tarefasRoot)), "oportunidades")`. `tarefas.js` JA exporta `oportunidadeDoUltimoBloqueio(root, eventos)` (`tarefas.js:331-344`), que faz exatamente essa leitura (`{ id, estado, arquivo, bloqueio }`, `estado: null` quando a pasta ou o arquivo nao existe) — mas resolve `root` por `path.resolve(root)`, isto e, relativo ao cwd, e nao a `PROJECT_ROOT`. Reutilize o parser em vez de duplicar, passando a raiz ja resolvida contra `PROJECT_ROOT`, ou escreva o leitor local com a mesma convencao de `congelamentoPesquisaAtivo`; nao deixe duas convencoes de caminho no mesmo degrau.
(2) Ordenar: primeiro as cujo estado e `encerrada` ou `recusada` (bloqueio caiu), depois as demais (`aberta`, `aceita`, `em_tarefa`, ou estado desconhecido por OP ausente). Dentro de cada grupo, a mais antiga primeiro: menor `atualizado_em` (campo de `listTasks`, `tarefas.js:545`), desempate por menor id. Nunca mais `bloqueadas[0]` por ordem de diretorio.
(3) A ordem servida passa a carregar `oportunidade` (id), `estado_da_oportunidade` (string do front matter, ou `null`/"desconhecido" quando nao ha arquivo) e um `porque` que distinga os dois casos. Bloqueio caido: "OP-NNN esta encerrada: reabrir com `tarefas.js transition` para contexto_pendente, ou cancelar/decompor se a premissa mudou". Bloqueio vigente: "OP-NNN segue aberta/aceita/em_tarefa: decompor ou reescopar; sair exige `--superar-bloqueio true`". ATENCAO ao que `tarefas.js:1047-1073` de fato barra: `bloqueiosAbertos` so conta OP com `estado === "aberta"`; para `aceita`/`em_tarefa` a saida para `contexto_pendente` NAO exige `--superar-bloqueio`. Escreva o `porque` sem prometer ao diretor um portao que nao existe: diga que `--superar-bloqueio` e exigido quando a OP esta `aberta`, e que em `aceita`/`em_tarefa` a causa ainda nao caiu embora o portao nao barre.
(4) Manter INTACTOS: a exclusao de tarefa cujo ultimo bloqueio cita OP-378 (vai para `recusadas` com o motivo existente, nunca e servida) e a recusa do ator que produziu o bloqueio vigente (`bloqueio.payload.ator === ator` → `recusadas`, nao servida a ele). Os dois filtros vem ANTES da ordenacao; a ordenacao age so sobre o que sobrou.
(5) Teste de regressao em `research/testes/operacao.test.js`, nome contendo "OP-564", raiz temporaria (`temporaryRoot(t)`, linha 116, com `research/tarefas` e `research/oportunidades` irmas — o padrao do teste "OP-418", linha 1292; o teste "muro" da linha 1826 mostra como levar duas tarefas ate `bloqueada` e o que o despertar devolve nesse degrau). Caso A: duas tarefas bloqueadas, a primeira criada e bloqueada ANTES por OP com `estado: aberta`, a segunda por OP com `estado: encerrada`; `despertar({ root, ator })` com ator distinto dos bloqueadores serve a segunda, e a ordem traz `oportunidade`, `estado_da_oportunidade: "encerrada"` e `papel: "diretor"`. Caso B: a unica bloqueada cita OP-378 (`estado: aberta` na fixture, como no teste "OP-378" da linha 1320) e NAO e servida — asserte que a ordem, se houver, nao e essa tarefa e que `recusadas` a nomeia com o motivo de OP-378. Caso C (ramo e do criterio de morte): despertar com o ator que bloqueou a tarefa de OP encerrada NAO a recebe; `recusadas` a nomeia e a ordem, se houver, cai na outra. Observe o aviso do teste "muro": depois do degrau das bloqueadas, `selecionar` segue para degraus que leem `research/labs` e `research/oportunidades` a partir de `root` — na raiz temporaria eles encontram pastas vazias ou ausentes; nao dependa do que esses degraus devolvem, so do que o degrau das bloqueadas devolve ou deixa de devolver.

LINHA DE BASE, medida na montagem (2026-09-01, `listTasks` + `oportunidadeDoUltimoBloqueio` sobre `research/tarefas` e `research/oportunidades` reais, script de 20 linhas, nao congelado; o executor pode refazer a conta no fim, com a ferramenta consertada, sobre uma COPIA da fila — nunca sobre a fila real, porque `despertar` grava `tentativas.jsonl` na pasta da tarefa servida):

| tarefa | classe | atualizado_em | OP do ultimo bloqueio | estado da OP | ator do bloqueio |
|---|---|---|---|---|---|
| T-066 | pesquisa | 2026-08-25T15:32:24.670Z | OP-405 | encerrada | agente-2 |
| T-072 | pesquisa | 2026-08-25T17:11:57.231Z | OP-408 | aceita | agente-1 |
| T-076 | pesquisa | 2026-08-26T02:35:41.021Z | OP-420 | encerrada | agente-2 |
| T-077 | pesquisa | 2026-08-25T05:11:31.069Z | OP-383 | encerrada | agente-1 |
| T-078 | pesquisa | 2026-08-27T02:35:58.371Z | OP-486 | encerrada | sub-agente-2-c |
| T-080 | pesquisa | 2026-08-25T12:58:40.528Z | OP-396 | aceita | agente-3 |
| T-082 | pesquisa | 2026-08-26T03:13:05.466Z | OP-422 | encerrada | agente-1 |
| T-092 | pesquisa | 2026-08-26T08:53:46.203Z | OP-442 | encerrada | agente-3 |
| T-100 | pesquisa | 2026-08-26T09:28:34.770Z | OP-444 | encerrada | agente-2 |
| T-104 | pesquisa | 2026-08-26T06:32:00.626Z | OP-434 | encerrada | agente-2 |
| T-106 | plataforma | 2026-08-31T01:38:12.096Z | OP-375 | aceita | codex-root |
| T-112 | plataforma | 2026-08-26T10:54:46.571Z | OP-448 | encerrada | agente-3 |
| T-119 | plataforma | 2026-08-27T13:27:24.342Z | OP-508 | aceita | agente-2 |
| T-124 | pesquisa | 2026-08-31T21:10:37.223Z | OP-523 | encerrada | agente-1 |
| T-126 | migracao | 2026-09-01T13:09:56.141Z | OP-556 | encerrada | agente-1 |
| T-128 | plataforma | 2026-08-31T22:00:53.002Z | OP-530 | encerrada | agente-3 |
| T-133 | migracao | 2026-09-01T15:14:50.544Z | OP-541 | aceita | agente-3 |
| T-134 | pesquisa | 2026-09-01T12:20:11.415Z | OP-539 | aceita | agente-2 |
| T-135 | plataforma | 2026-09-01T12:27:06.074Z | OP-553 | encerrada | agente-2 |
| T-138 | plataforma | 2026-09-01T12:50:59.285Z | OP-554 | encerrada | agente-3 |
| T-139 | pesquisa | 2026-09-01T18:25:43.458Z | OP-560 | aceita | agente-2 |

Leitura: 21 em `bloqueada`; 14 esperam OP `encerrada` (confere com a Decisao do planejador, que corrigiu o 13 da OP para 14); 7 esperam OP `aceita`; ZERO esperam OP `aberta`; ZERO tem OP-378 como ultimo bloqueio (OP-378 encerrou em 2026-08-26 e a tarefa que a OP-564 atribuia a ela, T-104, esta atras de OP-434). Com a ordenacao do conserto, a primeira servida seria T-077 (OP-383 encerrada, atualizado_em mais antigo entre as 14); hoje o degrau serve T-066, a primeira por ordem de diretorio. Nao ha, hoje, tarefa no grupo "OP aberta" — o caso A do teste e a unica forma de exercitar o ramo (a) do criterio de morte, e e por isso que ele e obrigatorio.

PORTAO DE PRECEDENCIA (papel, 0.2): nao se aplica — tarefa de classe `plataforma`, nao afirma novidade cientifica nem toca claim. A busca de duplicata da OP-564 (12 OPs vizinhas; OP-418 e a direcao oposta, encerrada) e a contestacao do planejador estao no arquivo congelado da OP.

O QUE NAO FAZER: nao promover claim, nao classificar, nao escrever na raiz legada, nao mudar `FLUXO.md`, nao mudar o portao de OP-418 em `tarefas.js`, nao transicionar nem despertar tarefa real da fila para "testar" (`despertar` grava `tentativas.jsonl`), nao mexer em `research/ferramentas/planejar.js` (estava com modificacao nao commitada de outro agente no instante da montagem: Z-033 da zeladoria).

CRITERIO DE MORTE (herdado intacto de OP-564): a tarefa FALHA se (a) com duas tarefas `bloqueada`, uma por OP `aberta` e outra por OP `encerrada`, o despertar servir a de OP aberta primeiro; (b) a ordem servida nao carregar o id e o estado da oportunidade do bloqueio; (c) uma tarefa bloqueada por OP-378 passar a ser servida; (d) `npm test` ou `node research/ferramentas/validar.js` regredirem; (e) o filtro de ator deixar de valer. Cada ramo e medido pelos casos A, A, B, a suite inteira mais validar.js, e C, respectivamente.

CRITERIO DE ACEITACAO: `outbox/resultado.md` declara, com o comando ao lado de cada numero: o resultado de cada um dos cinco ramos; as linhas `ℹ pass`/`ℹ fail` de `npm test` e a linha final de `validar.js`; o diff conceitual de cada arquivo editado (o que o degrau fazia, o que passa a fazer); o que NAO foi medido (por exemplo: efeito real sobre as 14 tarefas — o conserto muda a ORDEM e o TEXTO servidos ao diretor, nao move tarefa nenhuma; se isso basta e pergunta da OP e do planejador, nao desta entrega). Numero sem comando e nao verificado.

SENTINELA-T-146-INSTRUCOES-COMPLETAS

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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | a29dadf6408b456db895fa289c860dbb88066f60ae88150a8cc4929e96d024dd | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 3abc383ec02d8201157e52cc4290eb240873f9525a944e3b219d9f76eca8a1d7 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | b688137baad8a4b9521353845070149b6cc1137e5425b75cc25a58924a2f0e76 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | b05a40715a870ab759a85ba8079c4ab80660a45a37aa1b3c77be18a9c2002bd5 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| research.ferramentas.despertar | research/ferramentas/despertar.js | 05af3c18284ab1dc42a9a7333d6c29d2d10118cad563b8e4dc1713cd930c0f40 | ALVO DA EDICAO: degrau das bloqueadas em `selecionar` (~950-975), `ultimoBloqueio` (556), `congelamentoPesquisaAtivo` (562), forma da ordem servida ao diretor |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | 6e957e55592530bf1f52b21c96b39498aa7841e7c2bb0982d85e466c99adfcd2 | SOMENTE LEITURA: `listTasks` (523, campo atualizado_em), `oportunidadeDoUltimoBloqueio` (331-344, leitor exportado do estado da OP), `bloqueiosAbertos` (316) e o portao BLOQUEIO_AINDA_ABERTO de OP-418 (1047-1073) que define o que `--superar-bloqueio` de fato exige |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 1f0dc41070e2d5224088edc9f108af6f3a109bebcf72957283694eb572ee3ba3 | SOMENTE LEITURA: `parseMarkdownFile`, o parser de front matter que le `estado:` da OP |  |
| research.testes.operacao | research/testes/operacao.test.js | 77c2b010b8a4a46caa00be7b235812dde8cf4190e08baa35db81eb5ff194e978 | ALVO DA EDICAO: teste(s) de regressao nomeado(s) com OP-564; padroes de fixture em `temporaryRoot` (116), teste OP-418 (1292), teste OP-378 (1320) e teste do muro T-800/T-801 (1826) |  |
| research.governanca.despertar.v1 | research/governanca/DESPERTAR.md | 97c130a4bdab1c19ff3b8dba6f17ecb973b71196f737e78de60796a2448ecccd | SOMENTE LEITURA: norma do despertar, secao 5.5 (bloquear e destravar) — o `porque` novo tem de ser coerente com ela |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | c1fc81f982516ad762c2799fd56ab00d7f2e698c941d7e6d6b68a4a0c8e991dd | SOMENTE LEITURA, FORA DE ESCOPO EDITAR: escada de degraus (linha 47, degrau 12 = ha tarefa bloqueada → diretor); a posicao do degrau nao muda nesta tarefa |  |
| OP-564 | research/oportunidades/OP-564-o-degrau-12-do-despertar-serve-tarefa-bloqueada-sem-olhar-se.md | de2f82109a149190bf16a3516788d07ef077f4b21cff0673879cfbc03c60a8cf | oportunidade de origem, com a secao Decisao do planejador que corrige a atribuicao de quatro tarefas e conta 14 de 21 |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/revisao-critica.js | dependencia estatica (require relativo) de despertar.js, tarefas.js ou operacao.test.js, fora do bundle por decisao: o conserto nao a toca nem depende do corpo dela, e o executor roda `npm test` e `validar.js` no repositorio vivo (precedente T-070), nao de dentro do bundle. Fechamento transitivo medido na montagem: 475.631 B para despertar.js e 936.519 B para operacao.test.js — o segundo sozinho estoura o teto de 1.000.000 B com o fecho normativo |
| research/ferramentas/planejar.js | dependencia estatica (require relativo) de despertar.js, tarefas.js ou operacao.test.js, fora do bundle por decisao: o conserto nao a toca nem depende do corpo dela, e o executor roda `npm test` e `validar.js` no repositorio vivo (precedente T-070), nao de dentro do bundle. Fechamento transitivo medido na montagem: 475.631 B para despertar.js e 936.519 B para operacao.test.js — o segundo sozinho estoura o teto de 1.000.000 B com o fecho normativo |
| research/ferramentas/labs.js | dependencia estatica (require relativo) de despertar.js, tarefas.js ou operacao.test.js, fora do bundle por decisao: o conserto nao a toca nem depende do corpo dela, e o executor roda `npm test` e `validar.js` no repositorio vivo (precedente T-070), nao de dentro do bundle. Fechamento transitivo medido na montagem: 475.631 B para despertar.js e 936.519 B para operacao.test.js — o segundo sozinho estoura o teto de 1.000.000 B com o fecho normativo |
| research/ferramentas/zeladoria.js | dependencia estatica (require relativo) de despertar.js, tarefas.js ou operacao.test.js, fora do bundle por decisao: o conserto nao a toca nem depende do corpo dela, e o executor roda `npm test` e `validar.js` no repositorio vivo (precedente T-070), nao de dentro do bundle. Fechamento transitivo medido na montagem: 475.631 B para despertar.js e 936.519 B para operacao.test.js — o segundo sozinho estoura o teto de 1.000.000 B com o fecho normativo |
| research/ferramentas/papeis.js | dependencia estatica (require relativo) de despertar.js, tarefas.js ou operacao.test.js, fora do bundle por decisao: o conserto nao a toca nem depende do corpo dela, e o executor roda `npm test` e `validar.js` no repositorio vivo (precedente T-070), nao de dentro do bundle. Fechamento transitivo medido na montagem: 475.631 B para despertar.js e 936.519 B para operacao.test.js — o segundo sozinho estoura o teto de 1.000.000 B com o fecho normativo |
| research/ferramentas/lease.js | dependencia estatica (require relativo) de despertar.js, tarefas.js ou operacao.test.js, fora do bundle por decisao: o conserto nao a toca nem depende do corpo dela, e o executor roda `npm test` e `validar.js` no repositorio vivo (precedente T-070), nao de dentro do bundle. Fechamento transitivo medido na montagem: 475.631 B para despertar.js e 936.519 B para operacao.test.js — o segundo sozinho estoura o teto de 1.000.000 B com o fecho normativo |
| research/ferramentas/propor.js | dependencia estatica (require relativo) de despertar.js, tarefas.js ou operacao.test.js, fora do bundle por decisao: o conserto nao a toca nem depende do corpo dela, e o executor roda `npm test` e `validar.js` no repositorio vivo (precedente T-070), nao de dentro do bundle. Fechamento transitivo medido na montagem: 475.631 B para despertar.js e 936.519 B para operacao.test.js — o segundo sozinho estoura o teto de 1.000.000 B com o fecho normativo |
| research/ferramentas/montar-contexto.js | dependencia estatica (require relativo) de despertar.js, tarefas.js ou operacao.test.js, fora do bundle por decisao: o conserto nao a toca nem depende do corpo dela, e o executor roda `npm test` e `validar.js` no repositorio vivo (precedente T-070), nao de dentro do bundle. Fechamento transitivo medido na montagem: 475.631 B para despertar.js e 936.519 B para operacao.test.js — o segundo sozinho estoura o teto de 1.000.000 B com o fecho normativo |
| research/ferramentas/evidencia.js | dependencia estatica (require relativo) de despertar.js, tarefas.js ou operacao.test.js, fora do bundle por decisao: o conserto nao a toca nem depende do corpo dela, e o executor roda `npm test` e `validar.js` no repositorio vivo (precedente T-070), nao de dentro do bundle. Fechamento transitivo medido na montagem: 475.631 B para despertar.js e 936.519 B para operacao.test.js — o segundo sozinho estoura o teto de 1.000.000 B com o fecho normativo |
| research/ferramentas/historico.js | dependencia estatica (require relativo) de despertar.js, tarefas.js ou operacao.test.js, fora do bundle por decisao: o conserto nao a toca nem depende do corpo dela, e o executor roda `npm test` e `validar.js` no repositorio vivo (precedente T-070), nao de dentro do bundle. Fechamento transitivo medido na montagem: 475.631 B para despertar.js e 936.519 B para operacao.test.js — o segundo sozinho estoura o teto de 1.000.000 B com o fecho normativo |
| research/ferramentas/retrospectiva.js | dependencia estatica (require relativo) de despertar.js, tarefas.js ou operacao.test.js, fora do bundle por decisao: o conserto nao a toca nem depende do corpo dela, e o executor roda `npm test` e `validar.js` no repositorio vivo (precedente T-070), nao de dentro do bundle. Fechamento transitivo medido na montagem: 475.631 B para despertar.js e 936.519 B para operacao.test.js — o segundo sozinho estoura o teto de 1.000.000 B com o fecho normativo |
| research/ferramentas/preparar-linhagem.js | dependencia estatica (require relativo) de despertar.js, tarefas.js ou operacao.test.js, fora do bundle por decisao: o conserto nao a toca nem depende do corpo dela, e o executor roda `npm test` e `validar.js` no repositorio vivo (precedente T-070), nao de dentro do bundle. Fechamento transitivo medido na montagem: 475.631 B para despertar.js e 936.519 B para operacao.test.js — o segundo sozinho estoura o teto de 1.000.000 B com o fecho normativo |
| research/ferramentas/validar.js | dependencia estatica (require relativo) de despertar.js, tarefas.js ou operacao.test.js, fora do bundle por decisao: o conserto nao a toca nem depende do corpo dela, e o executor roda `npm test` e `validar.js` no repositorio vivo (precedente T-070), nao de dentro do bundle. Fechamento transitivo medido na montagem: 475.631 B para despertar.js e 936.519 B para operacao.test.js — o segundo sozinho estoura o teto de 1.000.000 B com o fecho normativo |
| research/ferramentas/portao-precedencia.js | dependencia estatica (require relativo) de despertar.js, tarefas.js ou operacao.test.js, fora do bundle por decisao: o conserto nao a toca nem depende do corpo dela, e o executor roda `npm test` e `validar.js` no repositorio vivo (precedente T-070), nao de dentro do bundle. Fechamento transitivo medido na montagem: 475.631 B para despertar.js e 936.519 B para operacao.test.js — o segundo sozinho estoura o teto de 1.000.000 B com o fecho normativo |
| research/ferramentas/propriedade.js | dependencia estatica (require relativo) de despertar.js, tarefas.js ou operacao.test.js, fora do bundle por decisao: o conserto nao a toca nem depende do corpo dela, e o executor roda `npm test` e `validar.js` no repositorio vivo (precedente T-070), nao de dentro do bundle. Fechamento transitivo medido na montagem: 475.631 B para despertar.js e 936.519 B para operacao.test.js — o segundo sozinho estoura o teto de 1.000.000 B com o fecho normativo |
| research/ferramentas/projetar.js | dependencia estatica (require relativo) de despertar.js, tarefas.js ou operacao.test.js, fora do bundle por decisao: o conserto nao a toca nem depende do corpo dela, e o executor roda `npm test` e `validar.js` no repositorio vivo (precedente T-070), nao de dentro do bundle. Fechamento transitivo medido na montagem: 475.631 B para despertar.js e 936.519 B para operacao.test.js — o segundo sozinho estoura o teto de 1.000.000 B com o fecho normativo |
| research/ferramentas/oportunidades.js | dependencia estatica (require relativo) de despertar.js, tarefas.js ou operacao.test.js, fora do bundle por decisao: o conserto nao a toca nem depende do corpo dela, e o executor roda `npm test` e `validar.js` no repositorio vivo (precedente T-070), nao de dentro do bundle. Fechamento transitivo medido na montagem: 475.631 B para despertar.js e 936.519 B para operacao.test.js — o segundo sozinho estoura o teto de 1.000.000 B com o fecho normativo |
| lib/legado.js | dependencia estatica de operacao.test.js fora de research/ e da raiz legada: irresoluvel por construcao para montar-contexto.js (mesma classe registrada em T-071, T-115, T-117, T-141). O conserto nao a toca |
| lib/registry-parser.js | dependencia transitiva (via validar.js) fora de research/, mesma classe de lib/legado.js. Nao tocada |
| research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js | dependencia estatica de operacao.test.js (testes do gate de tautologia, outra frente); artefato de outbox de tarefa concluida, nao tocado por este conserto |
| research/migracao/propriedade.md | excluida deliberadamente (precedente T-070): 195.033 B, ledger de MIGRACAO de entidade cientifica; T-146 nao toca entidade nenhuma — altera um degrau de despertar.js e acrescenta um teste. Nao esta na tabela de Arquivos e nao foi congelada |
| research/projecoes/retrospectiva-2026-09-01.md | citada em medido_em da OP-564 como evidencia de que `bloqueada` e o gargalo (3508 h em 91 passagens). Sustenta o POR QUE VALE, nao o conserto; o executor nao precisa dela para implementar nem para medir os cinco ramos |
| research/oportunidades/OP-564-o-degrau-12-do-despertar-serve-tarefa-bloqueada-sem-olhar-se.log.md | historico de arquivo da OP (protocolo historico-de-arquivo); o conteudo vigente esta no .md congelado |
| research/tarefas/T-066 a T-139 (as 21 pastas em `bloqueada` listadas na linha de base das Instrucoes), research/oportunidades/OP-375, OP-383, OP-396, OP-405, OP-408, OP-420, OP-422, OP-434, OP-442, OP-444, OP-448, OP-486, OP-508, OP-523, OP-530, OP-539, OP-541, OP-553, OP-554, OP-556 | lidas na montagem SO para a linha de base (id da OP do ultimo bloqueio, estado, ator, atualizado_em), transcrita integral nas Instrucoes. Congelar 21 pastas de tarefa e 20 OPs nao muda o conserto, que e testado em raiz temporaria; a fila real nao deve ser despertada nem transicionada por esta tarefa |
| research/tarefas/T-070/ (bundle e outbox) | precedente de tarefa de plataforma que editou tarefas.js e despertar.js no repositorio vivo com EDICAO AUTORIZADA declarada nas Instrucoes; citado como precedente do rito, nao como fonte do conserto |
| research/ferramentas/planejar.js (modificacao nao commitada) | no instante da montagem o arquivo estava modificado na arvore de trabalho por outro agente (Z-033 da zeladoria, `marcarEmTarefa`). Nao e desta tarefa, nao entra no bundle e nao pode ser commitado por ela |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
