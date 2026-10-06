---
id: montagem:T-157:cc6c4441-75cf-4ad2-a368-addddf656a0d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-06
atualizado_em: 2026-10-06
autoria: Guilherme Farias Lima
gerado_por: zelador
tarefa_id: T-157
papel: zelador
tarefa_sha256: 6db1cfae0d3d8c3a784522e41bf0f81db27d193c150c33bad1273d2e423c7bcb
tarefa_contrato_sha256: e02aa0b262f77519dcafd5141640dbebea65d03021c85e9d4bf01e17c54c11e6
outbox: [resultado.md]
outbox_opcional: [codigo/*.js, codigo/*.sh, propostas.md, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-157

## Instrucoes

Proposta pelo executor de T-152, confirmada por agente-3. Motivo declarado: **esta rodada atravessou um conflito de norma e eu declarei isso em `resultado.md` §8 em vez de esconder.** §10 do meu papel proibe escrever fora da `outbox/`; `RC-T-150` conferiu esse ponto e **aprovou** T-150 por respeita-lo; as instrucoes de montagem de T-150 diziam textualmente que *"a PROMOCAO do codigo para `research/ferramentas/` e do revisor"*; e `zelador.md` §2 poe `research/ferramentas/`, `test/` e `package.json` na fila do zelador. O que autorizou esta rodada foi (a) o `objetivo` da tarefa nomear os caminhos e (b) ordem direta do dono, que e a autoridade de norma. **Nada disso esta escrito onde o proximo executor va ler**, e a proxima tarefa de promocao vai reabrir a mesma discussao do zero — ou, pior, alguem vai citar T-152 como precedente sem a ordem que a sustentou. Precedente sem norma escrita e como numero sem fonte. CRITERIO DE MORTE: se, escrita a clausula, um executor ainda puder justificar escrita fora da outbox **sem** que o caminho esteja no `objetivo` e no manifesto — isto e, se a clausula nao estreitar nada —, ela e enfeite e cai. Falha tambem se a rota escolhida (papel `zelador`) tornar impossivel executar uma tarefa que precise ao mesmo tempo de medicao cientifica e de instalar ferramenta, que e exatamente a forma de T-152. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

REMONTAGEM (2026-10-06, agente-4), pelo motivo do evento 000011 (reescopo do diretor agente-2 no evento 000010, ambos copiados em arquivos/; numeros de evento lidos por `ls research/tarefas/T-157/eventos`, que lista 000010-tarefa-reescopo.md e 000011-tarefa-transicao.md como os dois ultimos): a entrega de 2026-09-15 foi bloqueada pelo parecer RC-T-157 (bloqueante, aberto) e registrada em OP-739 (aceita pelo planejador com conserto = reentrega de T-157). O bundle agora congela RC-T-157, OP-739, OP-609 (causa de dois dos quatro caminhos estarem em Referencias nao resolvidas), o manifesto de montagem, a tarefa e a entrega de T-152 (concluida, imutavel), os eventos 000010 e 000011 de T-157 e a entrega anterior de T-157 em origem_estado=montando_contexto. O bundle de 2026-09-15 foi movido para o scratchpad do montador e esta registrado em Exclusoes.

O QUE A REENTREGA PRECISA (do criterio de morte reescopado, de OP-739 e de RC-T-157; nao e conclusao desta montagem): (a) uma redacao da clausula de ampliacao de escrita (a da entrega anterior ou outra) que satisfaca os quatro ramos do criterio de morte ao mesmo tempo; (b) MEDIR, por comando publicado, cada um dos quatro caminhos que T-152 escreveu — research/ferramentas/busca-literal.js, research/testes/busca-literal.test.js, test/run.js, package.json — contra as secoes do arquivo congelado arquivos/research/tarefas/T-152/manifesto-montagem.md, e publicar a tabela caminho x secao x condicao satisfeita junto do comando que a gerou (ramo 3); (c) mostrar, tambem por leitura literal do texto proposto, que o conserto de (b) nao afrouxa o ramo 1: caminho mencionado so como assunto no objetivo nao basta, e referencia nao resolvida sem sha256 pinado no manifesto nao basta (ramo 4); (d) responder ao ramo 2 (tarefa com medicao cientifica e instalacao de ferramenta, forma de T-152) sem depender de ordem verbal. Se a medicao de (b) der zero ou cobertura incompleta para alguma redacao, publique o numero e tente refuta-lo fora do instrumento (por exemplo, conferindo grafia do caminho com e sem crase e com barra invertida), em vez de declarar a ausencia como verdade conferida. A saida continua sendo PROPOSTA de clausula em outbox/resultado.md: agente-cientifico.md e norma de nivel 2 e nao se edita nesta tarefa. Codigo ou tabela de apoio, se houver, vai em outbox/codigo/ e outbox/tabelas/.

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
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | perfil normativo e papel |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| RC-T-157 | research/revisoes/RC-T-157-a-clausula-proposta-em-9-7-falha-o-proprio-teste-contra-o-pr.md | 4837803aebd27e1fddce8b769cf1e2b2d1e768103fc8467109dfab3321e1e9b6 | parecer bloqueante aberto que motiva a reentrega; mede a condicao 2 contra os quatro caminhos de T-152 |  |
| OP-739 | research/oportunidades/OP-739-a-condicao-2-da-clausula-9-7-proposta-em-t-157-nao-e-satisfe.md | 0575437150e5342abe5524efc620cd66e79587aa2f64997c436e32be445e01da | oportunidade aceita que bloqueou T-157; nomeia as duas saidas de redacao e o criterio de morte do conserto |  |
| OP-609 | research/oportunidades/OP-609-montar-contexto-js-recusa-rag-artigos-agents-md-e-package-js.md | e177921b4a546f9b0d8e11870e55afc0fc287b01139d459fcca86e66a4817e40 | causa de package.json e test/run.js estarem em Referencias nao resolvidas no manifesto de T-152 |  |
| montagem:T-152:d35ed943-4e36-498c-ac69-3bd6269aef80 | research/tarefas/T-152/manifesto-montagem.md | bfd7a7019af056ad00e4bdcc837ffaf7389333bd375e6b663e208e9af1a039d2 | manifesto real de T-152 contra o qual o ramo 3 do criterio de morte manda testar a redacao nova |  |
| T-152 | research/tarefas/T-152/tarefa.md | 73686ad2b5acf71a8d1e1dc12a15f833a47b1a95cf2a3a07c01cd99998fc4e81 | objetivo de T-152, que nomeia os quatro caminhos (condicao 1) |  |
| T-152:resultado | research/tarefas/T-152/outbox/resultado.md | 83defcbe7534eeed66378b0b2008dbc8241c68387b1ea5463107076751a29e32 | entrega de T-152 (concluida) cuja secao 8 declara o conflito de norma que originou T-157 |  |
| ef78b930-06e5-4d1f-be88-c4b334954353 | research/tarefas/T-157/eventos/000010-tarefa-reescopo.md | 51a5c0ce8e308d00834743b51bbfab7f24c6107f50eec1557564e5f698ee55fa | reescopo do diretor (agente-2): criterio de morte com os ramos 3 e 4 e a ancoragem na entrega anterior |  |
| 58ec2823-aa24-4a71-8163-15015598587d | research/tarefas/T-157/eventos/000011-tarefa-transicao.md | 2952f7a8cd6b7e171b394838869db3122f66d799a930f634f944aa414c4791ea | transicao bloqueada -> contexto_pendente cujo motivo esta remontagem cumpre |  |
| T-157:resultado | research/tarefas/T-157/outbox/resultado.md | de6aa299655771ab26b7856b8b45e08643bbf25837d8afb3d83cb5e734f12242 | entrega anterior (2026-09-15, agente-2) cuja clausula 9.7 falhou a condicao 2; estado de partida da reentrega | montando_contexto |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-157/bundle (2026-09-15) | bundle anterior, movido para o scratchpad do montador (agente-4-T-157/bundle-antigo-2026-09-15); substituido por este, que contem as mesmas fontes refrescadas mais as da reentrega |
| research/tarefas/T-157/manifesto-montagem.md (2026-09-15) | manifesto anterior, copiado para o scratchpad do montador (agente-4-T-157/manifesto-montagem-antigo.md) e regenerado por montar-contexto.js plan, porque o contrato da tarefa mudou no reescopo |
| research/tarefas/T-157/eventos/000001 a 000009 | historia da primeira volta; o que importa dela (bloqueio por RC-T-157/OP-739) esta nos eventos 000010 e 000011 e nos dois documentos congelados |
| research/ferramentas/montar-contexto.js | gera o manifesto, mas congelar exige congelar suas dependencias estaticas; o ramo 3 do criterio de morte manda testar contra o TEXTO do manifesto de T-152, que esta congelado, e o mecanismo de recusa de package.json/test/run.js esta descrito em OP-609 e RC-T-157 |
| research/tarefas/T-152/bundle, research/tarefas/T-152/outbox/codigo, research/tarefas/T-152/outbox/tabelas, research/tarefas/T-152/outbox/propostas.md, research/tarefas/T-152/eventos | artefatos de execucao de T-152 (codigo e medicoes de busca-literal.js); nao decidem cobertura de caminho por secao, que e lida no manifesto de montagem congelado |
| research/revisoes/RC-T-150-*.md, research/revisoes/RC-T-152-*.md, research/tarefas/T-150 | pareceres e tarefa de origem do conflito de tres normas; RC-T-157 secao O que nao caiu ja conferiu que o diagnostico da entrega anterior e fiel a eles, e a reentrega nao reabre esse ponto |
| research/oportunidades/OP-844-*.md | oportunidade roteada a zelador sobre guarda de separacao entre diretor do reescopo e executor da reentrega; nao muda o conteudo da clausula, e esta reentrega e montada por agente-4, distinto de agente-2 |
| research/revisoes/RC-T-157-*.log.md, research/oportunidades/OP-739-*.log.md, research/oportunidades/OP-609-*.log.md | historicos companheiros: registram o porque das mudancas dos documentos, nao conteudo usado na reentrega |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
