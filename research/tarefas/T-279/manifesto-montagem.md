---
id: montagem:T-279:283c1ec2-db45-43d3-bff5-682eb2d5740b
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-29
atualizado_em: 2026-10-29
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-279
papel: agente-cientifico
tarefa_sha256: 38ebf3c547418abe39648973bebdf6a98da53c3d7c1c26433bd584cd9517212c
tarefa_contrato_sha256: 4cc9e13bc073c67b62089985e901d3b7e9e1f0f47c4c137d5cdc5d8d288b836c
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-279

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-960-medir-horas-em-bloqueada-das-42-entradas-r05-de-t-278-e-a-re.md (OP-960). Por que vale: Base obrigatoria da tarefa: `RES-T-278` e `RC-T-278` (`research/tarefas/T-278/outbox/`, `research/revisoes/RC-T-278-*.md`) E OBRIGATORIAMENTE `RES-T-274` e `RC-T-274` (`research/tarefas/T-274/outbox/resultado.md`, `research/revisoes/RC-T-274-*.md`): T-274 mediu e rejeitou a aresta `em_revisao -> devolvida` com X/G = 0.793 [relato: RES-T-274 §2, lido] > 0.5 em devolucoes `maior|menor` (G = 29, X = 23), e `RC-T-278` achado 1 apontou que `RES-T-278` omitiu isso; o resultado da nova tarefa deve dizer como a medida nova se compara a de T-274 (mesma definicao de X/G, populacao diferente), e T-278 contou entradas (42 nao e custo) sem medir horas. Ao nao fazer, fica sem resposta se a frequencia de R05 e custo real ou so o evento mais comum do fluxo, e o conserto nomeado por T-278 segue sem a comparacao que o rejeitou noutra populacao. Custo estimado pela oportunidade: Um script de leitura sobre os eventos de `research/tarefas/T-*/eventos` e os pareceres, no molde de `research/tarefas/T-274/outbox/codigo/medir_aresta_t274.js` (64 linhas); um ciclo de execucao. Cara so se o snapshot exigir copiar eventos de um commit; barato com `git archive`. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: PRE-REGISTRO (limiares escolhidos pelo planejador em 2026-10-29, antes de qualquer medida de horas; o executor os congela com sha256 antes de rodar e nao os ajusta). A tarefa MEDE; nao implementa nem recomenda aresta, e nao altera `tarefas.js`, FLUXO.md nem papeis. Horas = tempo de relogio (parede, UTC) entre o evento de entrada em `bloqueada` e o primeiro evento seguinte da mesma tarefa com `estado_anterior: bloqueada`; entradas sem saida no snapshot ficam fora da mediana e sao contadas a parte. A tarefa FALHA (a medicao nao sustenta custo, resultado negativo valido) se qualquer uma ocorrer: (1) a mediana de horas em `bloqueada` das entradas R05 com saida observada for menor que 4 h (referencia: mediana de 33.9 h por tarefa em `bloqueada` em `RES-T-272` item 4; o 4 e escolha do planejador); (2) menos de 20 entradas R05 tiverem saida observada; (3) G, na populacao de parecer bloqueante (mesmo G de T-274, trocando apenas a severidade para `bloqueante` e o evento para `em_revisao -> bloqueada`), for menor que 18 (R0 de T-274), caso em que X/G fica declarado nao estimavel e nao se compara; (4) o controle positivo falhar: o mesmo script, sobre o mesmo snapshot, nao reproduzir os numeros de T-274 (G = 29, X = 23, X/G = 0.793, relato de RES-T-274 §2) ou a contagem R05 = 42 de T-278, ou nao explicar a diferenca por evento posterior ao snapshot. A comparacao com T-274 e obrigatoria no resultado e nao e condicao de morte. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

EXIGENCIAS DO PLANEJADOR (planejador-OP960-s1, 2026-10-29; acrescentadas a mao porque `planejar.js` repassa so a primeira linha de cada secao da OP). (E1) Base obrigatoria no bundle e citada no resultado: `RES-T-278` e `RC-T-278` (`research/tarefas/T-278/outbox/`, `research/revisoes/RC-T-278-*.md`) E `RES-T-274` e `RC-T-274` (`research/tarefas/T-274/outbox/resultado.md`, `research/revisoes/RC-T-274-*.md`), mais `research/tarefas/T-278/outbox/tabelas/entradas_t278.tsv`. `RC-T-278` achado 1 apontou que T-278 omitiu a rejeicao de T-274 (X/G com G em devolucoes `maior|menor`); o resultado diz, com numero, como a medida nova se compara a de T-274 (mesma definicao de X/G, populacao diferente). (E2) Medir horas em `bloqueada` das entradas R05 e o X/G na populacao de parecer bloqueante, com o X/G definido como em `research/tarefas/T-274/outbox/codigo/medir_aresta_t274.js`. (E3) Script versionado em `research/tarefas/T-279/outbox/codigo/`, com sha256 registrado no resultado e pre-registro dos limiares (sha256) antes da primeira execucao. O script le de snapshot declarado (commit do repositorio ou copia congelada dos eventos e pareceres, com o identificador e o numero de eventos no resultado) e grava SOMENTE em `research/tarefas/T-279/outbox/`; recusa gravar fora dela. (E4) OP-961: o `classificar_bloqueios_t278.js` regrava a propria saida e depende do repositorio vivo; NAO rodar esse script gravando na outbox de T-278. Se precisar reproduzir R05 = 42, use copia ou `--saida-dir` na outbox de T-279. (E5) NAO consertar nada: `tarefas.js`, FLUXO.md, papeis e outbox de T-274/T-278 ficam intactos; so medir e relatar.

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
| RES-T-278 | research/tarefas/T-278/outbox/resultado.md | 721b20716fe575ecbed76a5d0075714f61a864ef7cda0a040d4e2ba56047d3e6 | base obrigatoria E1: resultado de T-278 (R05=42) |  |
| RC-T-278 | research/revisoes/RC-T-278-t-278-contagem-reproduz-r05-42-mas-omite-que-o-conserto-nome.md | e1a5d145126d40c6be687a925b0195a6ce29414d3fbab4b81bf72368228bb2bd | base obrigatoria E1: parecer de T-278, achado 1 (omissao de T-274) |  |
| RES-T-274 | research/tarefas/T-274/outbox/resultado.md | f923f54bbb4e8371fc5586ab925f03db6d677bccdca284c5d43a6496437a14f2 | base obrigatoria E1: resultado de T-274 (G=29, X=23, X/G=0.793) |  |
| RC-T-274 | research/revisoes/RC-T-274-t-274-sobrevive-a-refutacao-rejeicao-pela-regra-pre-registra.md | 1fba6f0940a4373465fa381390b43d8d5e2a8624565fa4d7523ae355972ed09c | base obrigatoria E1: parecer de T-274 |  |
| ENTRADAS-T278 | research/tarefas/T-278/outbox/tabelas/entradas_t278.tsv | 02d418a01e28372325dcf60e7a826f60e4d0da9376d5b57021902da30d47e149 | lista das 138 entradas em bloqueada de T-278 (R05=42) |  |
| COD-T278 | research/tarefas/T-278/outbox/tabelas/codificacao_causas.json | 3056319ac4a0cad20b7c3c9886986a6c16cdb48725eda3ec01999113944e188d | codificacao congelada de causas (regra R05) |  |
| PREREG-T278 | research/tarefas/T-278/outbox/tabelas/pre-registro.txt | da5c3020af010445a26bb9ed8e8e2df620c30a5d61e3ff503b8af0569d6b30ec | sha256 pre-registrado da codificacao de T-278 |  |
| CLASSIF-T278 | research/tarefas/T-278/outbox/codigo/classificar_bloqueios_t278.js | f019ef01ac80c64db9c717df04c6317775c98291688fb63ecb94dd215a2bc12f | script de T-278 (lido, NAO executado gravando em T-278: OP-961) |  |
| MEDIR-T274 | research/tarefas/T-274/outbox/codigo/medir_aresta_t274.js | 787e0e04c36a80eee4a5dff65487d397b9390816b0dabe30334c8f345831edfc | definicao exata de G, X, X/G de T-274 |  |
| SAIDA-T274 | research/tarefas/T-274/outbox/tabelas/medir_aresta_t274.json | e0a98ebd99513d94ac2ac6a51f9e38b8d23ff264411d6bfb7c672448f2d4307c | saida de T-274 (G=29, X=23) para controle positivo |  |
| PREREG-T274 | research/tarefas/T-274/outbox/tabelas/pre-registro-escolha.txt | e7a74d6d25ce90cfa207a1f5400501075d29855d4810658f487ae662197aa95c | pre-registro de T-274 (limiar 0.5, R0=18) |  |
| DEVOL-T272 | research/tarefas/T-272/outbox/tabelas/devolucoes.tsv | 657ab29f5058c52c485d155e46c946954f57f210d62494da4a9d566673664ae7 | lista E de T-274 (entrada do script de T-274) |  |
| RES-T-272 | research/tarefas/T-272/outbox/resultado.md | d38004242a0a090102b4d9793553b04ecd2274e1ec98eeb06d0371b5720052a8 | referencia 33.9 h por tarefa em bloqueada (item 4) |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | b684a22780540d1c677dca1f2126fb9ec76d344344e227f795e590633b2bfee2 | readEvents usado por medir_aresta_t274 |  |
| research.ferramentas.revisao-critica | research/ferramentas/revisao-critica.js | 37e8be1dd6eb89f63edaf84d9c9093d11444979220e8511776d022c6a44f28f5 | pareceresEm usado por medir_aresta_t274 |  |
| OP-960 | research/oportunidades/OP-960-medir-horas-em-bloqueada-das-42-entradas-r05-de-t-278-e-a-re.md | 52667b4ee6541b9123e617524826601e58692fe0f1cf3e0808d37a687b7ebd75 | oportunidade de origem |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/catraca-normativa.js | dependencia estatica de tarefas.js ou revisao-critica.js; nao lida na etapa 1: o script usa so readEvents e pareceresEm |
| research/ferramentas/metadata.js | dependencia estatica de tarefas.js ou revisao-critica.js; nao lida na etapa 1: o script usa so readEvents e pareceresEm |
| research/ferramentas/montar-contexto.js | dependencia estatica de tarefas.js ou revisao-critica.js; nao lida na etapa 1: o script usa so readEvents e pareceresEm |
| research/ferramentas/papeis.js | dependencia estatica de tarefas.js ou revisao-critica.js; nao lida na etapa 1: o script usa so readEvents e pareceresEm |
| research/ferramentas/evidencia.js | dependencia estatica de tarefas.js ou revisao-critica.js; nao lida na etapa 1: o script usa so readEvents e pareceresEm |
| research/ferramentas/historico.js | dependencia estatica de tarefas.js ou revisao-critica.js; nao lida na etapa 1: o script usa so readEvents e pareceresEm |
| research/ferramentas/zeladoria.js | dependencia estatica de tarefas.js ou revisao-critica.js; nao lida na etapa 1: o script usa so readEvents e pareceresEm |
| research/ferramentas/lease.js | dependencia estatica de tarefas.js ou revisao-critica.js; nao lida na etapa 1: o script usa so readEvents e pareceresEm |
| research/ferramentas/propor.js | dependencia estatica de tarefas.js ou revisao-critica.js; nao lida na etapa 1: o script usa so readEvents e pareceresEm |
| research/tarefas/*/eventos/*.md, research/revisoes/*.md (exceto os do bundle) | dados medidos: lidos pelo script de um SNAPSHOT DE COMMIT declarado (git archive de HEAD no instante do congelamento), nao do disco vivo; milhares de arquivos, teto de 1000000 B. O resultado publica commit e contagens |
| research/tarefas/T-278/outbox/tabelas/resumo_t278.json, saida_classificacao.txt | derivados de entradas_t278.tsv ja no bundle |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
