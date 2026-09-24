---
id: montagem:T-193:59212c65-b74a-45a2-b988-bb30caa4bbec
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-23
atualizado_em: 2026-09-23
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-193
papel: agente-cientifico
tarefa_sha256: 8036e75ddaab800f97c86548fd3249e047019a3962a87088254070928ba52067
tarefa_contrato_sha256: 858720535d2dd6fcc2b9e5aa259a06a5ad3bda6a0768f828e2862ff270710588
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-193

## Instrucoes

Origem research/oportunidades/OP-742-busca-de-existencia-de-artefato-em-t-160-varre-so-o-working-.md (defeito, achado em RC-T-160; OP-743 foi encerrada como duplicata dela e transferiu o escopo). Triada e aceita por planejador-g1 em 2026-09-23; respostas na secao Decisao da OP. CONTEXTO. T-160 (estado falhou) declarou C-083 e C-044 sem evidencia localizavel porque buscou so no working tree. O planejador conferiu em 2026-09-23: git show 329f324e^:legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md | wc -l devolve 212; git ls-tree -r --name-only 329f324e^ lista os tres artefatos de C-044 nos caminhos do criterio de morte. T-127 (bloqueada) e a tarefa que precisa desses dois campos. O QUE FAZER. (1) Ler os quatro artefatos so por git show, sem gravar copia no working tree; registrar para cada um o commit, o caminho, o numero de linhas e o sha256 do conteudo. (2) Para C-083 e C-044, propor rigor e modo_sustentacao com a linha do artefato que sustenta cada valor, no mesmo formato de campo que T-127 usa; onde o artefato nao decidir, dizer o que falta. (3) Entregar em outbox/resultado.md, com os comandos. NAO FACA. Nao restaurar arquivo do git para o working tree nem para fontes-legadas/ (decisao de destino citavel fica fora deste escopo; se for necessaria, registrar oportunidade). Nao editar research/evidencias/, REGISTRY, propriedade.md nem T-127. Nao alterar ferramenta de busca nem norma para passar a olhar git history: a parte estrutural de OP-742 fica fora desta tarefa. Nao promover claim nem classificar no canonico: a proposta de campo e insumo para T-127. Nao usar grep -i -F junto. CRITERIO DE MORTE: a tarefa falha se (1) algum dos quatro artefatos nomeados (legacy/labs_archive/ramsey_paley_clique/docs/CONJECTURA_REPULSAO_FORMAL.md; legacy/brain/codigo/shared/algoritmos/em_validacao_3/entropia_salto_quadratico.js; legacy/brain/objetivos/obj_5_fisica_termodinamica/README.md; legacy/brain/objetivos/obj_5_fisica_termodinamica/analises/horizonte_eventos_primos.md) nao sair por git show 329f324e^:<caminho> com o sha256 do blob registrado na entrega; (2) a entrega propuser valor de rigor ou modo_sustentacao para C-083 ou C-044 sem citar linha do artefato recuperado que o sustenta; (3) a entrega escrever em legacy/, obsidian/, fontes-legadas/ ou research/evidencias/, ou restaurar arquivo no working tree. Se os artefatos existirem e ainda assim nao decidirem os campos, a entrega registra por campo o que falta, e isso e desfecho valido, nao morte Criterio de aceitacao: os dois claims tem cada campo proposto com linha citada ou declarado nao decidivel com o motivo, e a entrega declara o que mediu, o que nao mediu e o limite do que afirma.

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

## Exclusoes

| caminho | motivo |
|---|---|
| C-083 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| C-044 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-742-busca-de-existencia-de-artefato-em-t-160-varre-so-o-working-.md | C-083, C-044 | titulo | OP-742 — busca de existencia de artefato em T-160 varre so o working tree e nunca git hist |
| research/oportunidades/OP-743-t-160-busca-de-existencia-de-artefato-varre-so-o-working-tre.md | C-083, C-044 | titulo | OP-743 — T-160: busca de existencia de artefato varre so o working tree, nunca git history |
| research/revisoes/RC-T-127-os-artefatos-que-a-entrega-declara-ausentes-do-disco-estao-n.md | C-083 | titulo | RC-T-127 — os artefatos que a entrega declara ausentes do disco estao no git do proprio re |
| research/revisoes/RC-T-160-docs-conjectura-repulsao-formal-md-e-os-tres-artefatos-de-c-.md | C-044 | titulo | RC-T-160 — docs/CONJECTURA_REPULSAO_FORMAL.md e os tres artefatos de C-044 estao recuperav |
