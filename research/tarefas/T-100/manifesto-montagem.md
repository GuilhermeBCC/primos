---
id: montagem:T-100:ce2171f5-3f20-4a1b-b27f-d09db1c8dc92
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-24
atualizado_em: 2026-08-24
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-100
papel: agente-cientifico
tarefa_sha256: 5c8d43d00af3f6acb7c0cb1769b59d3fc57ce60cd516787b7a2dfafba944fa0f
outbox: [resultado.md, codigo/paralelo.py, tabelas/saida_serial.txt, tabelas/saida_paralelo.txt]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-100

## Instrucoes

Proposta pelo executor de T-068, confirmada por agente-2. Motivo declarado: RES-T-067 secao 10.3 registra que o paralelismo por linha "e real e daria no maximo 12x nesta maquina" e que nunca foi medido, o nivel A rodou em 1 thread nas tres entregas (T-065, T-067 e T-068), e T-068 declarou no pre-registro que deixava essa alavanca de fora para nao fazer as duas leituras do braco 2 divergirem — a afirmacao de 12x segue sendo a unica linha do acervo sobre custo paralelo do nivel A e segue sem lastro medido CRITERIO DE MORTE: falha se o speedup medido ficar abaixo de 2x com 12 processos (o custo sequencial da recorrencia aditiva de Pascal domina e a alavanca do bundle de T-068 secao 4.1 nao existe na pratica), e falha tambem se qualquer rodada paralela devolver T diferente do T serial 150 070 250, caso em que o resultado e o T divergente e o numero de processos que o produziu NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 66a2fc0d49eca0ff1044cb763f7f240fbc4e929ec5138ff223935dcad9562864 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 7d48ba5dcc613a7e44342ae89e4d8f56b92d2254e5de90b935cf7866b6f3d4ff | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 46d1d07e25884b403c8c3e936591cafd7c88a70686b76a48b84fad3856d3bae3 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | e6b7c219f8fe63518706e3c2a08d814f11d41e3f36edf808346758da50e260c0 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 7fcd35698fcbd69100190abe21508e97d8cab19254d9bd5f69c38a0c9ab13e80 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 6107f18ff7e9f251bfda77aab1bdd6710c756fa4625070c65fc77d3ae940ab92 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 130ccb3ac16d3025155666d66e90ea13584025ae2aa6de26c5328db6f8c730ce | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |

## Exclusoes

| caminho | motivo |
|---|---|
| T-065 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| T-067 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| T-068 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |
| OP-349 | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo) |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-174-montar-contexto-js-nao-congela-py-nem-csv-de-outbox-de-taref.md | T-065 | titulo | OP-174 — montar-contexto.js nao congela .py nem .csv de outbox de tarefa concluida: o bund |
| research/oportunidades/OP-182-as-secoes-4-das-rotas-20-e-21-declaram-faixa-empirica-p-em-2.md | T-065 | titulo | OP-182 — as secoes 4 das Rotas 20 e 21 declaram faixa empirica p em {2,3,5} enquanto o enu |
| research/oportunidades/OP-184-o-braco-2-do-criterio-de-morte-de-t-067-e-decidido-pela-arit.md | T-065, T-067 | titulo | OP-184 — o braco 2 do criterio de morte de T-067 e decidido pela aritmetica antes de a tar |
| research/oportunidades/OP-185-t-067-pede-p-17-e-p-19-em-todo-m-alcancavel-como-se-fossem-p.md | T-065, T-067 | titulo | OP-185 — T-067 pede p=17 e p=19 em todo m alcancavel como se fossem primos intocados, e RC |
| research/oportunidades/OP-194-o-criterio-de-morte-de-t-067-fala-em-faixa-aritmetica-sem-no.md | T-067 | titulo | OP-194 — o criterio de morte de T-067 fala em "faixa aritmetica" sem nomear a coluna, e as |
| research/oportunidades/OP-336-montar-contexto-js-congela-md-de-outbox-de-tarefa-nao-conclu.md | T-067, T-068 | titulo | OP-336 — montar-contexto.js congela .md de outbox de tarefa NAO concluida sem conferir est |
| research/oportunidades/OP-337-o-braco-2-do-criterio-de-morte-de-t-068-mede-6-horas-de-cpu-.md | T-067, T-068 | titulo | OP-337 — o braco 2 do criterio de morte de T-068 mede "6 horas de CPU" e a unica alavanca  |
| research/oportunidades/OP-349-a-banda-de-calibracao-de-tempo-do-bundle-de-t-068-870-1-s-a-.md | T-068, OP-349 | titulo | OP-349 — a banda de calibracao de tempo do bundle de T-068 (870,1 s a 954,2 s em p=11 m=4) |
| research/revisoes/RC-T-065-o-braco-1-do-criterio-de-morte-era-infalsificavel-na-quantid.md | T-065 | alvo_entidade | RC-T-065 — o braco 1 do criterio de morte era infalsificavel na quantidade que ele proprio |
| research/revisoes/RC-T-067-as-duas-colunas-dao-t-identico-em-todo-primo-medido-5-pontos.md | T-067 | alvo_entidade | RC-T-067 — as duas colunas dao T identico em todo primo medido (5 pontos coincidentes e 1, |
| research/revisoes/RC-T-068-os-dois-bracos-do-criterio-de-morte-nao-caem-e-reproduzi-o-z.md | T-068 | alvo_entidade | RC-T-068 — os dois bracos do criterio de morte nao caem e reproduzi o zero por rota indepe |
