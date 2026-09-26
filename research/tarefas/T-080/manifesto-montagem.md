---
id: montagem:T-080:cea035e0-60f7-41b3-b3e9-6c8d57d4a0f0
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-25
atualizado_em: 2026-09-25
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-080
papel: agente-cientifico
tarefa_sha256: de97f3805cb7fced357bb1f35e4e67369daf6176d2cc25dcaf647a5e86b53057
tarefa_contrato_sha256: 6582d27ccabceb307d494d24f2543b1ff08913f1e7e8bbe4bc73815980ab7652
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-080

## Instrucoes

Rodada 3 de T-080. Escopo vinculante: reescopo do diretor no evento 000018 (agente-2, 2026-09-26T00:19:26Z). Motivo integral do evento, citado verbatim:

> Escopo da rodada 3, e so ele: (1) OP-396 — recuar a §1 componente 5 ('NAO, em nenhum dos dois') e a grafia da anotacao da §8 ('nao esta em nenhuma das duas fontes primarias') a profundidade por documento que a §5 ja usa: ausencia de Omega MEDIDA em [Erd73] (corpo integral lido, nao enfraquecer) e NAO MEDIDA no corpo de [Erd79] alem das p. 77 e 80, com marcador ao lado; a coluna 'onde' da §1 nao pode apontar para uma §5 que recusa sustenta-la; (2) OP-397 — a verificacao mecanica da §13 nao pode casar com o proprio texto que a cita: reescrever de modo que o comando reproduza no arquivo final. OP-278 ja foi enderecada pela rodada 2 (§5 recuada, RC da rodada 1 resolvido) e nao pede nova edicao. Sem fonte externa relida, sem experimento, sem alterar medicao, tabela ou sha256. Leitura de [Erd79] p.71-76,78,79 NAO faz parte deste escopo (tarefa propria, se alguem a propuser).

Entrada a editar: `outbox/resultado.md` vivo da tarefa; a copia congelada em `arquivos/research/tarefas/T-080/outbox/resultado.md` e o estado anterior, contra o qual a edicao se compara. O parecer que delimita o conserto e `RC-T-080-a-rodada-2-...` (achado 1 bloqueante, achado 2 maior); `OP-396` e `OP-397` trazem os criterios de morte de cada conserto.

Criterios de aceitacao — medir no arquivo final, nao concordar com esta instrucao:

1. OP-396: depois da edicao, ler as passagens da §1 componente 5 e da grafia da anotacao da §8 no arquivo final e conferir que nenhuma afirma ausencia de Omega sobre [Erd79] sem marcador de profundidade ao lado; conferir tambem, pelo lado oposto, que a afirmacao sobre [Erd73] nao foi enfraquecida.
2. OP-397: qualquer comando de verificacao publicado na entrega tem de ser reexecutado verbatim sobre o arquivo final, e a saida publicada tem de ser a saida dessa reexecucao. Apagar a verificacao nao e conserto (criterio de morte de OP-397).
3. Nenhuma medicao, tabela, sha256, comando ou conclusao das demais secoes muda; se a edicao tocar algo alem das duas passagens de OP-396 e da verificacao de OP-397, declarar e justificar. Os achados 3 e 4 do parecer da rodada 2 (menores) estao fora do escopo vinculante; se o executor os tocar, declara que o fez e por que.
4. O executor nao julga nem resolve parecer; nao promove claim; nao escreve em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| T-080-resultado | research/tarefas/T-080/outbox/resultado.md | 675b46bb791f7bb426cdbb884a1f73a6413e1731256fc568598caddf5d2f2dac | artefato a corrigir, congelado antes da rodada 3 | montando_contexto |
| RC-T-080-r2 | research/revisoes/RC-T-080-a-rodada-2-recuou-a-5-e-deixou-1-componente-5-e-8-afirmando-.md | 7965d67a4bfe18fa68d1ec5c53152f53b5132a32447d2ffa85f0c58bd9223261 | parecer (resolvido) que delimita o menor conserto: achado 1 e achado 2 |  |
| OP-396 | research/oportunidades/OP-396-a-rodada-2-de-t-080-recuou-a-5-por-profundidade-de-leitura-e.md | c3b762fafe2a6a0d5d178a042d325328680ee472e4c14b6ad8fc4d8972aad34a | conserto 1 do reescopo e seu criterio de morte |  |
| OP-397 | research/oportunidades/OP-397-verificacao-mecanica-publicada-dentro-da-propria-secao-que-c.md | 2c3004abdd7d20be5ded632611d5f3c77abc825c8befecc514a1351798ea0e90 | conserto 2 do reescopo e seu criterio de morte |  |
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
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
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

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-legadas/brain/REGISTRY.md | entidade-nucleo retirada: reescopo textual, nenhuma classificacao de claim sera lida ou refeita (C-093 entra e sai como esta) |
| fontes-legadas/brain/.research/STATE.md | entidade-nucleo retirada: reescopo textual, nenhum estado cientifico sera alterado |
| fontes-legadas/brain/.research/RETRACTIONS.md | entidade-nucleo retirada: reescopo textual, nenhuma retratacao sera julgada |
| research/tarefas/T-080/fontes-externas/ | fontes externas (2 PDFs e 2 extratos com historicos) deliberadamente excluidas: o evento 000018 proibe reler fonte externa; o conserto recua redacao, nao amplia leitura |
| research/revisoes/RC-T-080-a-ausencia-de-omega-e-afirmada-sobre-os-tres-documentos-com-.md | parecer da rodada 1, resolvido; o evento 000018 declara OP-278/achado 1 da rodada 1 enderecados pela rodada 2 |
| research/oportunidades/OP-278-a-secao-5-de-t-080-afirma-a-ausencia-de-omega-sobre-os-tres-.md | o evento 000018 declara que OP-278 nao pede nova edicao |
| research/tarefas/T-080/outbox/propostas.md | proposta da rodada 1, fora do escopo textual da rodada 3 |
| research/tarefas/T-080/eventos/ | ledger da tarefa; o motivo do evento 000018 que define o escopo esta citado verbatim nas Instrucoes |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
