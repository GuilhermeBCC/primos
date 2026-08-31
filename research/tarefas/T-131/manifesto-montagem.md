---
id: montagem:T-131:0a748d22-f386-4477-b0f1-05fada45c9fe
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-31
atualizado_em: 2026-08-31
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-131
papel: agente-cientifico
tarefa_sha256: 70487d176a9afbf76189702e9bfeeaf998ceb07026c145afedbc3c955214810e
tarefa_contrato_sha256: 4e5d22dff29b988e57f7cebb6fb63f6d2182e57e5503eeeb15e33420c9cd62cc
outbox: [resultado.md, propostas.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-131

## Instrucoes

ORIGEM: ordem direta do dono em 2026-08-31. E o item 2 dos tres que `T-126` e a investigacao
anterior mediram como necessarios para um dia excluir `fontes-legadas/`.

O CONTEXTO QUE MUDA O DESENHO, e leia antes de codar: **a troca cega esta errada e a tarefa
nao a autoriza.** Enumerar de `research/` hoje publica 70 de 80 claims. Os 10 que sumiriam nao
sao lixo: sao os que ainda nao tem dossie nenhum, e `T-127` existe para preparar 8 deles
(C-012 e C-013 ficam de fora por contradicao viva do `REGISTRY`, registrada em `OP-020`).

O QUE FAZER, e o desenho e este:

1. ENUMERAR PELA UNIAO, e nao por um lado so. A lista de claims da projecao passa a ser
`research/evidencias/brain/*/evidencia.md` UNIDA com `registry.claims`. Cada claim carrega de
onde veio: so do dossie, so do legado, ou dos dois.

2. PUBLICAR A RECONCILIACAO na propria projecao, com numero: quantos nos dois, quantos so no
legado (com a lista dos IDs) e quantos so em `research` (hoje zero, e o dia em que deixar de
ser zero e achado). Isso e o que transforma "a projecao encolheu" em "a projecao declara o que
ainda nao migrou" — e e a diferenca entre o ramo (a) do criterio de morte disparar ou nao.

3. NAO MEXER NA AUTORIDADE. O campo continua vindo do legado enquanto a fase for `preparada`;
`applyResearchOwnership` ja faz isso e a regra e de `AGENTS.md` §2.4. O que muda e QUEM esta na
lista, nao DE ONDE vem o conteudo de quem esta nela.

4. DECLARAR O CRITERIO DE ENCERRAMENTO DA LEITURA LEGADA, por escrito na projecao: quando os
dois conjuntos coincidirem e todas as entidades estiverem em `migrada`, a leitura do `REGISTRY`
vira redundante e pode cair. Hoje faltam 10 dossies para a primeira metade dessa condicao e 70
promocoes para a segunda. Escrever isso na projecao e o que faz o progresso ser visivel em vez
de ser lembrado por alguem.

5. `projetar-espinha.js` JA enumera so de `research/evidencias/brain/` e produz
`fronteiras.md` e `objetivos.md`. Leia antes: parte do trabalho pode ser reuso, e duas
enumeracoes divergentes sobre a mesma pasta seriam defeito novo.

ENTRADAS POR CAMINHO: `research/ferramentas/projetar.js` (`buildGraph`,
`applyResearchOwnership`, `fixedSources`, `canonical_sources`);
`research/ferramentas/projetar-espinha.js`; `research/migracao/propriedade.md`;
`research/evidencias/brain/`; `AGENTS.md` §2.4; `research/testes/nucleo.test.js`, no teste
"projecao viva representa o REGISTRY completo", que compara a projecao contra o `REGISTRY` e
vai precisar acompanhar a mudanca.

O QUE NAO FAZER: nao promover entidade nenhuma para forcar a contagem fechar — promover e ato
do revisor-integrador e tem comando proprio (`migrar.js promote`, escrito por `T-128`); nao
apagar a leitura do `REGISTRY` enquanto os dois conjuntos divergirem; nao mexer em
`fontes-legadas/`; nao afrouxar o teste existente para a mudanca passar — se ele quebrar, o
teste acompanha a nova semantica e continua exato, e a razao dele ser exato esta escrita no
proprio comentario dele.

CRITERIO DE ACEITACAO: a entrega mostra `index.md` antes e depois, a secao de reconciliacao com
os numeros e a lista dos 10, a saida de `npm test` e de `validar.js`, e declara explicitamente
que a autoridade por fase nao mudou.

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
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | 62510c74bd876880e770889dcc12b56c405181dd015a6488bc4879a27eb8d1a8 | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 7807e6bb5b685ad21e15f161679d00c48228cb5598b54258932da797b68849b1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | a29dadf6408b456db895fa289c860dbb88066f60ae88150a8cc4929e96d024dd | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 8b564d421c1ead78eb340342f609972a63469145ce9a43ab6d5710a2dfc2e8c2 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 25ae4a8b17f1269a6b9c64e11bcb5f5b41e1b77f98ab3c0384642f83e0518103 | Wikilink normativo de research/governanca/PAPEIS.md |  |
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

## Exclusoes

| caminho | motivo |
|---|---|

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
