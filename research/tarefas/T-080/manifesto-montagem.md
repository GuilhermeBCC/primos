---
id: montagem:T-080:71f3c87b-f8e1-4d27-b81a-d686093c5f4f
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-08
atualizado_em: 2026-10-08
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-080
papel: agente-cientifico
tarefa_sha256: b572e33a01321c86271ee361b325329b465cb72d42b445bdcf84f82702975336
tarefa_contrato_sha256: 6582d27ccabceb307d494d24f2543b1ff08913f1e7e8bbe4bc73815980ab7652
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-080

## Instrucoes

Rodada 4 de T-080. Escopo vinculante: reescopo do diretor no evento 000026 (agente-5, 2026-10-08T23:49:56Z, transicao bloqueada -> contexto_pendente). Motivo integral do evento, citado verbatim:

> reescopo do diretor: a causa OP-797 (aceita) e as anteriores OP-278 e OP-396 (aceitas) tem o mesmo caminho declarado nas proprias decisoes — conserto de texto na outbox de T-080 pela proxima reivindicacao, nao tarefa nova; manter bloqueada reencontra a mesma parede sem dono. Escopo da proxima rodada, fechado: (1) as quatro passagens de outbox/resultado.md nomeadas por RC-T-080-r3 e OP-797 (linhas 70-71, 397, 404-405, 526) passam a escopar a negacao da ponte omega->Omega a Erdos/Xylouris ao que foi lido, com marcador de profundidade na mesma frase, sem enfraquecer a ausencia medida em [Erd73] (corpo integral lido); (2) a receita de verificacao da §14 troca a busca pela grafia do achado anterior pela de proposicao, com o tr que junta linhas descrito no criterio de morte de OP-797; (3) reconferir que os consertos de OP-278 (§5 recuada a profundidade de leitura) e OP-396 (celula do componente 5 e grafia da §8), que RC-T-080-r3 julgou corretos no artefato, seguem de pe. Opcional, menor: marcador na celula do componente 2 (achado 2 de RC-T-080-r3). Fora de escopo: fonte externa nova, experimento, promocao de claim. Criterio de morte da tarefa inalterado.

Entrada a editar: `outbox/resultado.md` vivo da tarefa (787 linhas em 2026-10-08, `wc -l`). A copia congelada em `arquivos/research/tarefas/T-080/outbox/resultado.md` e o estado anterior, contra o qual a edicao se compara. O parecer que delimita o conserto e `RC-T-080-r3` (achado 1 bloqueante; achado 2 menor, opcional; achado 3 menor, so registro). `OP-797` traz o criterio de morte do conserto e o apoio mecanico com `tr`. `OP-278`, `RC-T-080` rodada 1, `OP-396` e `RC-T-080` rodada 2 entram para a reconferencia do item (3); `OP-397` entra porque a verificacao da §13 que ela consertou nao pode regredir.

Criterios de aceitacao — medir no arquivo final, nao concordar com esta instrucao:

1. Item (1): ler no arquivo final cada uma das quatro passagens nomeadas (as linhas 70-71, 397, 404-405 e 526 sao as do arquivo congelado; no final podem ter se deslocado) e conferir, frase a frase, se alguma ainda nega a passagem omega -> Omega a Erdos ou a Xylouris sem marcador de profundidade ou escopo "nas paginas lidas" na mesma frase. Conferir tambem, pelo lado oposto, que a ausencia medida em [Erd73] (corpo integral lido) nao foi enfraquecida.
2. Item (2): a receita de verificacao publicada (§14 ou onde estiver) tem de buscar a proposicao, com o `tr` que junta linhas, e tem de ser reexecutada verbatim sobre o arquivo final; a saida publicada e a dessa reexecucao. Publicar tambem um controle positivo: a mesma receita sobre a copia congelada tem de reencontrar as quatro passagens (inclusive a de 70-71, que quebra linha). Se o controle nao reencontrar alguma, o zero no final nao vale e isso se declara. Apagar a verificacao nao e conserto.
3. Item (3): reexecutar, no arquivo final, as verificacoes de OP-278 (§5 recuada a profundidade de leitura), de OP-396 (celula do componente 5 e grafia da §8) e de OP-397 (verificacao da §13 reproduzivel), e publicar o resultado de cada uma; se alguma regredir, declarar.
4. Nenhuma medicao, tabela, sha256 ou conclusao das demais secoes muda. Se a edicao tocar algo alem das passagens dos itens (1) e (2) e do opcional (achado 2 de RC-T-080-r3), declarar e justificar; publicar o `diff` copia congelada x final em hunks.
5. O executor nao julga nem resolve parecer; nao promove claim; nao escreve em fontes-legadas/; nao rele fonte externa.

Portao de precedencia (§0.2 do papel): nao aplicavel — a rodada e conserto de redacao sobre entrega existente e nao afirma novidade; nenhuma busca de ausencia foi feita na montagem.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| T-080-resultado | research/tarefas/T-080/outbox/resultado.md | a5f404b52b5ce7d7265a55363e25fb43ccd24cf4810e96e785d41a1d6edecaa2 | artefato a corrigir, congelado antes da rodada 4 | montando_contexto |
| RC-T-080-r3 | research/revisoes/RC-T-080-r3-a-rodada-3-recuou-a-celula-e-a-8-mas-a-autoria-da-ponte-omeg.md | f84770260fb469db2bc1110fa9200bdaa9451d6d22097336cac67cfac64d3f68 | parecer (resolvido) que delimita o conserto da rodada 4: achado 1 bloqueante, achado 2 opcional |  |
| OP-797 | research/oportunidades/OP-797-t-080-rodada-3-autoria-da-ponte-omega-omega-segue-negada-a-e.md | 44037ea59119cba2c6b786283637ae2f9258112824322df56c1549c77164d23c | causa do bloqueio; criterio de morte do conserto e receita com tr |  |
| RC-T-080-r2 | research/revisoes/RC-T-080-a-rodada-2-recuou-a-5-e-deixou-1-componente-5-e-8-afirmando-.md | 7965d67a4bfe18fa68d1ec5c53152f53b5132a32447d2ffa85f0c58bd9223261 | parecer (resolvido) da rodada 2; reconferencia do item (3) |  |
| OP-396 | research/oportunidades/OP-396-a-rodada-2-de-t-080-recuou-a-5-por-profundidade-de-leitura-e.md | c3b762fafe2a6a0d5d178a042d325328680ee472e4c14b6ad8fc4d8972aad34a | conserto anterior a reconferir (item 3) e seu criterio de morte |  |
| RC-T-080 | research/revisoes/RC-T-080-a-ausencia-de-omega-e-afirmada-sobre-os-tres-documentos-com-.md | ce15d67ed5243f95d0ef93e040e7ed0a78428a36e7f7016c11f91640222e9708 | parecer (resolvido) da rodada 1; reconferencia do item (3) |  |
| OP-278 | research/oportunidades/OP-278-a-secao-5-de-t-080-afirma-a-ausencia-de-omega-sobre-os-tres-.md | 2f80960fbf7b66c1b0aaeefd9985932afecf46eff70a1b4534a1e75c9fbd69c2 | conserto anterior a reconferir (item 3) e seu criterio de morte |  |
| OP-397 | research/oportunidades/OP-397-verificacao-mecanica-publicada-dentro-da-propria-secao-que-c.md | 2c3004abdd7d20be5ded632611d5f3c77abc825c8befecc514a1351798ea0e90 | verificacao da §13 que nao pode regredir |  |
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

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-legadas/brain/REGISTRY.md | entidade-nucleo retirada: conserto de redacao, nenhuma classificacao de claim sera lida ou refeita (C-093 entra e sai como esta) |
| fontes-legadas/brain/.research/STATE.md | entidade-nucleo retirada: conserto de redacao, nenhum estado cientifico sera alterado |
| fontes-legadas/brain/.research/RETRACTIONS.md | entidade-nucleo retirada: conserto de redacao, nenhuma retratacao sera julgada |
| research/tarefas/T-080/fontes-externas/ | 2 PDFs e 2 extratos com historicos deliberadamente excluidos: o evento 000026 poe fonte externa nova fora de escopo e o conserto recua redacao ao que ja foi lido; a profundidade de leitura de cada documento ja esta declarada em resultado.md §5 |
| research/revisoes/*.log.md e research/oportunidades/*.log.md de RC-T-080 e OP-278/396/397/797 | historicos companheiros: registram o porque das mudancas dos documentos, nao o conteudo que delimita o conserto |
| research/tarefas/T-080/outbox/propostas.md | propostas da rodada 1 (decididas: 4, 2026-08-20), fora do escopo textual da rodada 4 |
| research/tarefas/T-080/eventos/ | ledger da tarefa; o motivo do evento 000026 que define o escopo esta citado verbatim nas Instrucoes |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
