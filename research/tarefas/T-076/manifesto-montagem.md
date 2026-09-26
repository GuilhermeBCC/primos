---
id: montagem:T-076:5cfce39f-1a71-47d7-bc96-535875e1f042
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-25
atualizado_em: 2026-09-25
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-076
papel: agente-cientifico
tarefa_sha256: f72c9adb1fb585fb6f3f1d1b367889bea282deaa15b7daec577480d828bf41a1
tarefa_contrato_sha256: 34b509f7909841eb53b639f60d299e7ed1cf90e062bc686a1a48e76db9879cef
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-076

## Instrucoes

Nova volta de T-076 (conserto de OP-257). Escopo vinculante: reescopo do diretor no evento 000016 (agente-1, 2026-09-26T00:44:01Z). Motivo integral do evento, citado verbatim:

> Reescopo do diretor. Causas medidas agora: OP-420 encerrada (grep '^estado:' = encerrada; conserto de OP-157 tirou a parede de tarefa_sha256 na reentrada); RC-T-076 resolvida (grep '^estado:' = resolvida) e pareceres_bloqueantes da ordem = []; resta OP-257 (aceita), cujo conserto e o deadlock que a propria triagem de 2026-08-31 nomeou: outbox de tarefa bloqueada so muda numa nova volta, e bloqueada so sai por reescopo. Nao cancelo: a medicao (ramo 1 do criterio de morte disparou, 9 e 16 assinaturas > 8; ramo 2 nao, 0 violacoes) foi reproduzida por RC-T-076 e morreria sem chegar ao rito por uma linha. Escopo da nova volta, e so ele: (1) OP-257 — recuar outbox/resultado.md:358 ('O vizinho nunca testou o quociente', grep -n confirma linha 358, sha256 do arquivo 4db970cf0e77 inalterado desde 2026-08-20) para afirmacao sobre os tres arquivos congelados no bundle, e declarar ao lado a profundidade de leitura; grep -c '[LIDO' na entrega = 0 hoje. O LOG.md de 900.264 B que a frase cobria nao existe mais (find fontes-legadas/labs/sato_tate_vertical_cliques -iname 'LOG*' = 0 de 293 arquivos), entao ler o corpo nao e rota: so o recuo e. Morte do conserto = criterio de OP-257 (zero afirmacoes de ausencia sobre o lab vizinho sem marcador ou alem dos tres arquivos). (2) opcional, sem bloquear: achados 2 (maior) e 3 (menor) de RC-T-076, que seguem sem conserto. NAO remedir nem reinterpretar os numeros da secao de resultado; NAO promover claim. Precedente de forma: T-080 evento 000018.

Entrada a editar: `outbox/resultado.md` vivo da tarefa; a copia congelada em `arquivos/research/tarefas/T-076/outbox/resultado.md` (sha256 4db970cf0e77..., o mesmo que o evento 000016 cita) e o estado anterior, contra o qual a edicao se compara. O parecer que delimita o conserto e `RC-T-076` (estado: resolvida; achado 1 bloqueante e o objeto; achados 2 maior e 3 menor sao opcionais). `OP-257` traz o criterio de morte do conserto.

Os tres arquivos a que a afirmacao deve ser recuada sao os tres congelados no bundle da volta de 2026-08-20 (`validacao_perfil_valores_orbitas_A.py`, `validacao_orbitas_par_misto_MA.py`, `pesquisa/estado.md` do lab `sato_tate_vertical_cliques`). Nesta montagem so `pesquisa/estado.md` entra congelado (via `fontes-legadas/`); as duas validacoes .py nao sao origem declarada em `fontes-legadas/` e ficam em Exclusoes com o motivo — a medicao sobre elas que sustenta o recuo e a de RC-T-076 achado 1 (grep em tres arquivos, 4 linhas, nenhuma sobre o quociente), congelado aqui. O conserto recua redacao; nao pede reler as .py.

Criterios de aceitacao — medir no arquivo final, nao concordar com esta instrucao:

1. OP-257: reler o `outbox/resultado.md` final e varrer as grafias do criterio de morte de OP-257 ("nunca testou", "nao trata", "nao cita", "nao cobre", "o vizinho nao", com e sem acento) com `research/ferramentas/busca-literal.js` e controle positivo (por exemplo a frase original na copia congelada); publicar o comando e a contagem. Toda afirmacao de ausencia sobre `sato_tate_vertical_cliques` que sobrar tem de ter escopo ate os tres arquivos e marcador de profundidade de leitura ao lado.
2. Nenhuma medicao, tabela, sha256, comando ou conclusao das secoes de resultado muda (evento 000016: NAO remedir nem reinterpretar). Se a edicao tocar algo alem da linha 358 e dos marcadores, declarar e justificar. Achados 2 e 3 de RC-T-076 sao opcionais: se o executor os tocar, declara que o fez e por que.
3. O executor nao julga nem resolve parecer; nao promove claim; nao escreve em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| T-076-resultado | research/tarefas/T-076/outbox/resultado.md | 4db970cf0e776e23390e6dda7b9199cb5acd0b230355c104ca01e69b0b83a391 | artefato a corrigir, congelado antes da nova volta | montando_contexto |
| RC-T-076 | research/revisoes/RC-T-076-a-afirmacao-de-ausencia-sobre-o-lab-vizinho-nunca-testou-o-q.md | b3e681f0a69d02d799e0a9774d2c3f455074bbac702b375b03477de0d4187c0b | parecer (resolvido) que delimita o menor conserto e mede os tres arquivos |  |
| OP-257 | research/oportunidades/OP-257-resultado-md-358-de-t-076-afirma-o-vizinho-nunca-testou-o-qu.md | 5fac1738e454d69a71178233503ed1886969f5e6f9ab307c4220ed7a157c1acf | conserto do reescopo e seu criterio de morte |  |
| STV-ESTADO | fontes-legadas/labs/sato_tate_vertical_cliques/pesquisa/estado.md | 640903a2b55f3e82f26833d36961e88c60563b832bcca1890ddebc773ab93227 | um dos tres arquivos a que a afirmacao e recuada (mesmo sha256 da copia de 2026-08-20) |  |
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
| fontes-legadas/brain/REGISTRY.md | entidade-nucleo retirada: reescopo textual (evento 000016), nenhuma classificacao de claim sera lida ou refeita |
| fontes-legadas/brain/.research/STATE.md | entidade-nucleo retirada: reescopo textual, nenhum estado cientifico sera alterado |
| fontes-legadas/brain/.research/RETRACTIONS.md | entidade-nucleo retirada: reescopo textual, nenhuma retratacao sera julgada |
| legacy/labs/sato_tate_vertical_cliques/validacoes/validacao_perfil_valores_orbitas_A.py | nao e origem declarada em fontes-legadas/ (ls = No such file); copia congelada em 2026-08-20 preservada no git (commit 5eb9ceee, research/tarefas/T-076/bundle/arquivos/legacy/...); o conserto recua redacao e a medicao sobre o arquivo esta em RC-T-076 achado 1, congelado |
| legacy/labs/sato_tate_vertical_cliques/validacoes/validacao_orbitas_par_misto_MA.py | idem: nao declarada em fontes-legadas/; copia de 2026-08-20 preservada no git (commit 5eb9ceee); medicao em RC-T-076 achado 1 |
| legacy/labs/sato_tate_vertical_cliques/LOG.md | nao existe mais (evento 000016: find em fontes-legadas/labs/sato_tate_vertical_cliques -iname 'LOG*' = 0); ler o corpo nao e rota, so o recuo |
| research/tarefas/T-076/bundle/ (volta de 2026-08-20, bundle:bce86169) | bundle anterior retirado do disco por OUTPUT_EXISTS, preservado no git (commit 5eb9ceee); seu instrucoes.md e o do experimento original, fora do escopo textual desta volta |
| research/tarefas/T-076/outbox/propostas.md | propostas da volta de 2026-08-20, fora do escopo textual |
| research/tarefas/T-076/eventos/ | ledger da tarefa; o motivo do evento 000016 que define o escopo esta citado verbatim nas Instrucoes |
| research/oportunidades/OP-420-*, OP-250-*, OP-157-* | encerradas ou sobre o criterio de morte/pin; evento 000016 declara OP-420 encerrada e nao pede edicao por elas |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
