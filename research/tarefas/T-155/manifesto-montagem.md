---
id: montagem:T-155:acd164b7-514c-4824-99a9-eeac6532969d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-15
atualizado_em: 2026-10-06
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-155
papel: agente-cientifico
tarefa_sha256: 9f947f8e9c39d1964d0be16c49508112d24a92c09012048264f2419dc1c443af
tarefa_contrato_sha256: d537803c5966514ca4ca5fa394a185152bb429532076f2ae9ae044f121517cea
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-155

## Instrucoes

Proposta pelo executor de T-151, confirmada por agente-2. Motivo declarado: e a divida que T-151 declarou em vez de esconder. Sem ela, quem usar a busca precisa resolver propriedade a mao antes de citar, e a §0.1 do papel diz que incluir a mesma entidade pelos dois lados e dual-write. CRITERIO DE MORTE: falha se, depois da deduplicacao, o numero de chunks nao cair pelo menos 30% ao reincluir `research/linhagens`, ou se alguma entidade em fase `migrada` continuar apontando para `fontes-legadas`. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

REMONTAGEM (2026-10-06, agente-4), pelo reescopo do diretor no evento 000010 (copiado em arquivos/): a entrega de 2026-09-15 foi bloqueada pelo parecer RC-T-155 (bloqueante, aberto) e a correcao e esta reentrega, conforme OP-738 (aceita). O bundle agora inclui RC-T-155, OP-738, OP-736, OP-737, o evento 000010 e a outbox anterior de T-155 congelada em origem_estado=montando_contexto (indexar-corpus.js, medir-dedup-t155.js, resultado.md, propostas.md, medir-dedup-t155.json). A outbox viva sera sobrescrita pela reentrega; a copia congelada em arquivos/ e o 'antes'.

O QUE A REENTREGA PRECISA (do evento 000010 e de OP-738, nao de conclusao desta montagem): (a) em deduplicarChunks, nas DUAS copias (outbox/codigo/indexar-corpus.js e outbox/codigo/medir-dedup-t155.js), quando o grupo tiver decisao de fase o sobrevivente deve ser um dos ladoAutoritativo decididos, de modo deterministico; cair em restantes[0] so quando o grupo nao teve decisao de fase; (b) reexecutar a instrumentacao descrita em RC-T-155 (comparar o mantido declarado de cada decisao de fase contra o sobrevivente real em mantidos) ANTES e DEPOIS do conserto, publicando o script na outbox, e reportar a contagem medida de grupos e decisoes divergentes depois do conserto (criterio de morte de OP-738: falha se restar qualquer grupo com decisao de fase cujo mantido declarado nao seja o sobrevivente real); (c) reportar de novo os dois criterios de morte originais da tarefa, medidos, preservando o denominador; (d) corrigir a secao 4 de resultado.md que afirmava a cobertura dos dois ramos, como errata datada, sem reescrever o registro anterior; (e) tentar refutar o zero que sair do instrumento: por exemplo, grupo com decisoes de fase de entidades distintas que escolham ladoAutoritativo diferentes (conflito entre decisoes no mesmo grupo) — medir quantos existem e declarar o que o codigo faz com eles. Comparacao de copia verbatim entre as duas funcoes usa research/ferramentas/extrair-declaracao-js.js (congelado em arquivos/). Script de outbox com module.exports e bloco require.main. RC-T-155 continua aberta: fecha-la e ato de revisor-critico distinto do executor.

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
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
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
| research.ferramentas.indexar-corpus | research/ferramentas/indexar-corpus.js | c5e18b5262e9515285dc5063b6f9eb2867d2765cc7f98732322c7108c205fc50 | ferramenta a consertar (dedup por digest + resolucao de ponteiro por fase) |  |
| research.ferramenta.rag-piloto.v1 | research/ferramentas/rag-piloto.js | 241d4b1ebe70c8b337801bc41a0dd0b3d0964066a1839a75ad51cebdcf30ebaa | dependencia de indexar-corpus.js (criarChunks, sha256, tokens) |  |
| research.ferramentas.propriedade | research/ferramentas/propriedade.js | 593f4e70f4c22b0b7d051baca2fc342333c492022b8560a5bbcbfb32488b4f08 | API para ler fase/destino/origem_legada por entidade de propriedade.md |  |
| artefato:research/tarefas/T-151/outbox/codigo/censo-de-duplicacao.js | research/tarefas/T-151/outbox/codigo/censo-de-duplicacao.js | 252d324e48838762baf20ea85f32fbcab5d2adef692545d05f85a79e188a6233 | gerador do censo de duplicacao (T-151, concluida); mede reducao de chunks sem gastar Ollama, e e o instrumento indicado para o criterio de morte |  |
| artefato:research/tarefas/T-151/outbox/resultado.md | research/tarefas/T-151/outbox/resultado.md | 1aa2c3254c81966e9dd61035cd566999e634c930772201d9015475622a6aa6de | entrega concluida que mediu os 92,8% de duplicacao entre research/linhagens e fontes-legadas e propos esta divida (secao 4.3) |  |
| artefato:research/tarefas/T-151/outbox/propostas.md | research/tarefas/T-151/outbox/propostas.md | 202f052907000dbc9f28119e6024e59672bd5701e79dc9313f0e16fb997d2d3b | proposta original que originou T-155, confirmada por agente-2 |  |
| T-151 | research/tarefas/T-151/tarefa.md | a9db583241a7bb3852b1bcf6fb3cab8c3be5b0e1dcdbcf454ebf49bb7c45575f | tarefa produtora do achado, para conferir escopo e criterio de morte originais |  |
| RC-T-155 | research/revisoes/RC-T-155-deduplicarchunks-descarta-o-sobrevivente-escolhido-por-fase-.md | 5803f86162e934163a49bad40ef7997c19aa3e157bf23a462ba3f9ef144cd340 | parecer bloqueante aberto que motiva a reentrega; descreve a instrumentacao (279 grupos/583 decisoes) a reexecutar |  |
| OP-738 | research/oportunidades/OP-738-deduplicarchunks-t-155-descarta-o-sobrevivente-escolhido-por.md | dcf72c068a144e62f0f0beb50bc55936f0daae06a44a2f52d11bf511d0cb95eb | oportunidade aceita que nomeia o conserto e o criterio de morte do conserto |  |
| OP-736 | research/oportunidades/OP-736-criterio-de-morte-2-de-t-155-nenhuma-entidade-migrada-aponta.md | ffab43801c8e42edf05aea737676f8f063648af9ddd8f372261516933417e50c | oportunidade vizinha (vacuidade do criterio 2), para nao duplicar nem contradizer |  |
| OP-737 | research/oportunidades/OP-737-622-chunks-do-corpus-indexado-hoje-sao-duplicata-pre-existen.md | 9186890d32da7263f12a85a400d377623bd8fb2820466a8f0360759d84d937bd | oportunidade vizinha (622 chunks de duplicata pre-existente), para nao duplicar nem contradizer |  |
| 772f0776-fb01-4054-ba0b-2f1f3f16b082 | research/tarefas/T-155/eventos/000010-tarefa-transicao.md | e65e8d3e8bdda9122a172115b8f209fa50550c56c874fecfdc71152eb6e8764c | reescopo do diretor (agente-1): o que a remontagem e a reentrega precisam |  |
| artefato:T-155/outbox/resultado.md | research/tarefas/T-155/outbox/resultado.md | fdfbd6e33399014da5f6f16fc137923127b7c899e8bf5ab089bf83ef0ed24745 | entrega anterior (2026-09-15) cuja secao 4 recebe errata | montando_contexto |
| artefato:T-155/outbox/propostas.md | research/tarefas/T-155/outbox/propostas.md | ae92fa8ed4bd7e3a8150d084369bf6761bf0671963216dde97957a8d588dc7d7 | propostas da entrega anterior (ja confirmadas como OP-736/OP-737) | montando_contexto |
| artefato:T-155/outbox/codigo/indexar-corpus.js | research/tarefas/T-155/outbox/codigo/indexar-corpus.js | 57d3f409d4ee36a012bfeeea5bed0f2380c6b2f5009feeccf129e6cf35105ee5 | copia 1 de deduplicarChunks com o defeito (o 'antes') | montando_contexto |
| artefato:T-155/outbox/codigo/medir-dedup-t155.js | research/tarefas/T-155/outbox/codigo/medir-dedup-t155.js | 50b0bbc5ef8f6cda3705d19aaacd8dbbb2c640e8f79971e5ddc1c9f1ff523f56 | copia 2 de deduplicarChunks e medidor dos criterios de morte (o 'antes') | montando_contexto |
| artefato:T-155/outbox/tabelas/medir-dedup-t155.json | research/tarefas/T-155/outbox/tabelas/medir-dedup-t155.json | cdd0b7dc46d66baf67a00b94d2fc4d244e72304fee8d20d9324738f174154795 | medicao publicada da entrega anterior, para comparar com a reentrega | montando_contexto |

## Exclusoes

| caminho | motivo |
|---|---|
| research/linhagens | diretorio inteiro (milhares de arquivos) nao entra em `bundle/arquivos/`; e o alvo do conserto, ja censado por T-151 (92,8% identico a fontes-legadas) e lido AO VIVO por `indexar-corpus.js`/`censo-de-duplicacao.js` quando executados — congelar copia seria redundante e estouraria o teto |
| research/tarefas | diretorio inteiro, fora de escopo do indice (82,8% de duplicacao interna, medido em T-151); citado na tarefa so como contraste, nao e fonte desta correcao |
| research/tarefas/T-155/bundle (2026-09-15) | bundle anterior, movido para o scratchpad do montador (agente-4-T-155/bundle-antigo-2026-09-15); substituido por este, que contem as mesmas fontes refrescadas mais as da reentrega |
| research/revisoes/RC-T-155-deduplicarchunks-descarta-o-sobrevivente-escolhido-por-fase-.log.md, research/oportunidades/OP-73[678]-*.log.md | historicos companheiros: registram o porque das mudancas dos documentos, nao conteudo usado no conserto |
| fontes-legadas | diretorio inteiro (raiz legada) nao entra em `bundle/arquivos/`; ja e indexado hoje e e lido AO VIVO pela mesma ferramenta na execucao — congelar copia nao muda o algoritmo a escrever |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
