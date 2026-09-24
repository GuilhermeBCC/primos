---
id: montagem:T-192:3749710b-d5d3-4f1e-9a84-56030e894477
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-23
atualizado_em: 2026-09-23
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-192
papel: agente-cientifico
tarefa_sha256: c4a3018f53bf884d3d91594fce38e32b8616a61d7ef38b9e2d85d1450c245fba
tarefa_contrato_sha256: 1cc4bec8dd887cd99b0de717d4b399cecd0e4adac0492268c2cdca20f5861410
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-192

## Instrucoes

Origem research/oportunidades/OP-755-validar-js-falha-para-sempre-em-evento-imutavel-de-t-179-000.md (defeito, achado em Z-076; Z-077 e duplicata de Z-076 e ambas estao promovida para OP-755). Triada e aceita por planejador-g1 em 2026-09-23 por ordem do dono; as seis respostas estao na secao Decisao da OP. DEFEITO MEDIDO pelo planejador em 2026-09-23 com npm run research:preflight: exit 1, '[RESEARCH] FALHOU (5 erro(s))', os cinco sao Wikilink nao resolvido sobre o texto literal de exemplo da sintaxe de wikilink, em T-179/eventos/000004 (linha 18), OP-755.log.md (duas linhas), Z-076.log.md e Z-077.log.md. Eventos e historicos .log.md sao append-only e nao se reescrevem, entao o erro nao tem canal de correcao. validar.js ja mascara codigo (maskMarkdownCode, usado em validateLinksAndBlocks); o texto nessas linhas esta sem crase. CONSERTO NOMEADO PELA OP: em validateLinksAndBlocks de research/ferramentas/validar.js, nao verificar resolucao de wikilink em arquivos append-only: research/tarefas/*/eventos/** e qualquer *.log.md. A varredura de block ID duplicado nao muda. Custo medido pelo planejador (grep -rno sobre research): em *.log.md ha 5 wikilinks em 4 arquivos, dos quais so 1 e link real (research/oportunidades/agrupamentos/OP-001-120-causas-raiz.log.md:13, que hoje resolve) e 4 sao o exemplo literal; em eventos ha 2, ambos o exemplo literal em T-179/000004. O conserto deixa de conferir aquele 1 link real; declarar isso na entrega. O QUE FAZER. (0) Passo 0, antes de editar: git status de validar.js e nucleo.test.js (mudanca alheia se le, nao se sobrescreve); base de npm test (total, pass, fail); base de node research/ferramentas/validar.js (lista de erros); node research/ferramentas/catraca-normativa.js conferir. Escrever o teste novo e roda-lo contra validar.js SEM a mudanca, registrando a falha. (1) Conserto: a exclusao de caminho acima, com comentario citando OP-755 e a razao (append-only nao tem canal de correcao). (2) Teste em research/testes/nucleo.test.js, modelado nos testes de wikilink existentes (perto da linha 671), em raiz temporaria: wikilink quebrado em .md comum e acusado; o mesmo em evento de tarefa e em .log.md nao e acusado. (3) Rodar npm run research:preflight e registrar a saida. QUORUM DE NIVEL 3 DISPARA: validar.js esta em ARQUIVOS_N3 de catraca-normativa.js; conferir com node research/ferramentas/catraca-normativa.js quorum --id desta tarefa. As duas linhas ancoradas de validar.js nao podem mudar de texto. NAO FACA. Nao reescrever nem apagar T-179/eventos/000004, nem qualquer .log.md, para tirar o texto. Nao alterar oportunidades.js nem zeladoria.js (a gravacao verbatim do titulo no historico e causa a montante, fora deste escopo; se quiser, registrar oportunidade). Nao isentar outras pastas nem afrouxar a regra para .md comum. Nao editar norma (historico-de-arquivo.md, FLUXO.md). Nao tocar OP-754 (outro defeito, em planejar.js). Nao escrever o exemplo literal da sintaxe de wikilink sem crase em nenhum arquivo novo, inclusive nos motivos de transicao desta tarefa. Nao usar grep -i -F junto. NAO promover claim e nao escrever em fontes-legadas/, research/migracao/ nem research/linhagens/. CRITERIO DE MORTE: a tarefa falha se (1) com o conserto, node research/ferramentas/validar.js ainda acusar 'Wikilink nao resolvido' em research/tarefas/T-179/eventos/000004-tarefa-transicao.md, em OP-755...log.md, em Z-076...log.md ou em Z-077...log.md; (2) o teste novo em research/testes/nucleo.test.js, rodado no passo 0 contra validar.js SEM o conserto, nao falhar; ou, com o conserto, um wikilink quebrado em documento comum (.md que nao e .log.md nem evento) deixar de ser acusado, ou um wikilink quebrado dentro de evento ou .log.md continuar sendo acusado; (3) validar.js acusar erro que nao esta na base do passo 0; (4) npm test tiver algum fail, ou total diferente da base do passo 0 mais os testes novos; (5) catraca-normativa.js conferir nao der PASSOU, ou mudar o texto de qualquer das duas linhas ancoradas de validar.js (o require de ./catraca-normativa e a chamada conferirCatraca(projectRoot, issues)); (6) a tarefa chegar a concluida sem 3 linhagens distintas com papel entre executor, critico e integrador (validar.js esta em ARQUIVOS_N3) Criterio de aceitacao: npm run research:preflight sai com 0 (ou apenas com erros que ja estavam fora destes cinco na base do passo 0, listados), o teste novo falha antes e passa depois, e a entrega declara o que mediu, o que nao mediu e o limite do que afirma.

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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | 31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | f19be1a434f4bf73d34425a8f345bb429136c6e26601085ebae932a6c5b0a6a2 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 5d9c215a03ffd5fb18944d9743c24905dcd76799ada11ccef698906bd5cf9da1 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| T192-SRC-VALIDAR | research/ferramentas/validar.js | 7f10fcfd9150938ab4c60a7933c29b0e106458e57b310d5139c8db90aeb06559 | o arquivo a consertar (validateLinksAndBlocks); em ARQUIVOS_N3 da catraca |  |
| T192-SRC-NUCLEO-TEST | research/testes/nucleo.test.js | 5c5a45052ae744e27344aa404813015ccd993671f1a9cc58cbd49dd82917f766 | onde entra o teste novo; modelo nos testes de wikilink existentes |  |
| T192-SRC-CATRACA | research/ferramentas/catraca-normativa.js | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | ARQUIVOS_N3, ancoras de validar.js e quorum de nivel 3 |  |
| T192-SRC-PACKAGE | package.json | 689dadb9e128413775f519447f11e9befe96159ef52540daaa6f3633a669a321 | scripts npm test e research:preflight |  |
| T192-OP-755 | research/oportunidades/OP-755-validar-js-falha-para-sempre-em-evento-imutavel-de-t-179-000.md | fecd45741c7d0c40b90e2dbfba41860777cd8c50f02613b7daae7a08bc8fe4fd | origem da tarefa (defeito e secao Decisao) |  |
| T192-OP-755-LOG | research/oportunidades/OP-755-validar-js-falha-para-sempre-em-evento-imutavel-de-t-179-000.log.md | 2b5a0f5df0e156c14fe3267690e676ddc0ab7c4dcd1738ddf7ffb00798535406 | um dos 4 arquivos com falso-positivo medido |  |
| T192-T179-EV4 | research/tarefas/T-179/eventos/000004-tarefa-transicao.md | ed9d530ae8ba19774054f3c4aa32254e44b299c29c525b7f4a47b3b9ee1e4f37 | evento imutavel com falso-positivo medido |  |
| T192-Z-076 | research/zeladoria/Z-076-evento-imutavel-de-t-179-000004-carrega-o-texto-literal-wiki.md | 6db996f1e03df14c5481a7a44f7e27e7f9099ba64a5068b494af793076864360 | achado de origem |  |
| T192-Z-076-LOG | research/zeladoria/Z-076-evento-imutavel-de-t-179-000004-carrega-o-texto-literal-wiki.log.md | 0c10d54d5613c226848ecd5b8c6dd3a563d3c9790f028781351b386b847a93d5 | historico com falso-positivo medido |  |
| T192-Z-077 | research/zeladoria/Z-077-validar-js-falha-para-sempre-em-evento-imutavel-de-t-179-000.md | 993be79269e4a02a5f9a0b3a260a4e3da9fdd0c42f074ed4ec0821f0b6608538 | duplicata de Z-076 |  |
| T192-Z-077-LOG | research/zeladoria/Z-077-validar-js-falha-para-sempre-em-evento-imutavel-de-t-179-000.log.md | ac742ef0b84ba6a2a0fec5ff3028ce51ca6e4265827e4631d57be13533fd3b9b | historico com falso-positivo medido |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/oportunidades/agrupamentos/OP-001-120-causas-raiz.log.md | o unico wikilink real em .log.md medido pelo planejador; o conserto deixa de conferi-lo e a entrega declara isso; o conteudo nao muda o conserto |
| research/testes/ (demais arquivos de teste) | npm test roda a suite inteira; so nucleo.test.js recebe teste novo |
| demais research/tarefas/*/eventos/ e *.log.md | a classe isentada; a medicao de quais acusam vem de rodar validar.js, nao de lê-los |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
