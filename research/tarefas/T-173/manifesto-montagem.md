---
id: montagem:T-173:1ccc0054-3009-476a-b5ad-aa49ce83a9b8
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-08
atualizado_em: 2026-09-08
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-173
papel: agente-cientifico
tarefa_sha256: 12ac31f030181d2c35d0985c8c88f8178b8bca4dbc37ad89cfc9fd23e5d9bc6b
tarefa_contrato_sha256: 58e9259124f90739a30b06ca3067e59bd2216a87e5b81ab23a7df1af77dc7d7e
outbox: [resultado.md, pre-registro.md, restauracao-auditoria-r-crivo/pedido.md, restauracao-auditoria-r-crivo/auditoria_r_crivo.cpp, censo-citacoes-registry/censo.md, censo-citacoes-registry/censo.csv]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-173

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-669-c-043-esta-com-status-sustentado-em-fontes-legadas-brain-reg.md (OP-669), triada por agente-3 (planejador) em 2026-09-07 com escopo AMPLIADO pelo dono: alem do caso de C-043, varrer o REGISTRY inteiro.

== POR QUE VALE, MEDIDO PELO PLANEJADOR EM 2026-09-07 21:26:45 (saida de `date` no mesmo comando) ==

`sed -n '166p' fontes-legadas/brain/REGISTRY.md` devolve C-043 com status sustentado e evidencia `auditoria_r_crivo.cpp`, descrita ali como execucao ('compilar e executar e o comando').

`find . -name "*auditoria_r_crivo*" -not -path "./.git/*" -not -path "./.claude/*"` devolve VAZIO com EXIT=0.

`git show 329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp` devolve 118 linhas, sha256 62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968 — e essa versao ja traz o conserto de RC-C-043 de 2026-08-21.

ACHADO MAIOR QUE O ARQUIVO: `git show 329f324e:fontes-legadas/brain/REGISTRY.md | grep -c auditoria_r_crivo` devolve 1 — o REGISTRY ja citava o .cpp NO PROPRIO COMMIT QUE O APAGOU; e `grep -rn auditoria_r_crivo research/migracao/` devolve vazio (EXIT=1) — ele nunca esteve no manifesto de origens declaradas. A mensagem de 329f324e publica o placar 'citacoes que viram ponteiro vazio: 1 (um .exe)'. ESTA CITACAO NAO FOI CONTADA. Logo o defeito nao e um arquivo azarado: e furo no metodo da checagem de citacoes daquele commit.

SONDAGEM GROSSEIRA do planejador (2026-09-07 21:30:25, `grep` + `find` por basename, NAO e a entrega e NAO substitui o censo): das 51 citacoes distintas de arquivo de codigo em linhas de claim sustentadas, 47 nao casaram nenhum arquivo na arvore e 4 casaram. Trate esses numeros como indicio de que a varredura NAO e vazia, nao como resultado: a sondagem casou por basename, nao atribuiu por claim, nao separou recuperavel de irrecuperavel e nao usou a ferramenta sancionada.

== ENTREGA 1 — DOSSIE DE RESTAURACAO (nao aplique nada) ==

Grave em `outbox/restauracao-auditoria-r-crivo/`: (a) `auditoria_r_crivo.cpp`, o conteudo extraido do git, byte a byte, com o sha256 conferido; (b) `pedido.md` declarando o caminho de destino proposto dentro de `fontes-legadas/`, a LINHA DE MANIFESTO COMPLETA pronta para colar em research/migracao/propriedade.md (colunas: Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em), a saida literal do portao, e quem tem de aplicar.

COMO O PORTAO FUNCIONA, ja lido pelo planejador em research/ferramentas/propriedade.js: `origem_legada` e `hash_legado` sao declarados juntos ou nenhum; a `origem_legada` tem de EXISTIR no disco e bater o sha256; `origem_atual` so pode ser `obsidian` ou `research`, e so a fase `migrada` admite `research`; `destino` e OBRIGATORIO e tem de existir em toda fase que nao seja `legado`. Nao ha destino para um .cpp, entao a unica fase que fecha e `legado` com `origem_atual: obsidian` — e e exatamente por isso que o criterio de morte exige ZERO AVISO: em `legado` a divergencia de hash e rebaixada a aviso, e so a exigencia de zero aviso torna o hash vinculante.

Confira TAMBEM, contra o manifesto real, que o nome de entidade escolhido nao colide: `ownershipByEntity(parseOwnershipFile('research/migracao/propriedade.md'))` nao pode ja conter esse nome. Entidade duplicada e erro do portao.

Rode o portao assim: monte uma raiz de teste no scratchpad contendo SOMENTE o arquivo extraido no caminho relativo que a linha declara, monte um manifesto de teste com o cabecalho e a linha proposta, e chame `validateOwnership(manifesto, raizDeTeste, { warnings: [] })`. Reporte a saida literal e o array de avisos. NAO monte a raiz de teste dentro do repositorio.

== ENTREGA 2 — CENSO DAS CITACOES ==

Grave em `outbox/censo-citacoes-registry/` um `censo.md` e um `censo.csv`. Universo: as linhas de claim de fontes-legadas/brain/REGISTRY.md com status sustentado (o planejador contou 80 linhas de claim, 72 sustentadas, em 2026-09-07 21:30:13). Para cada citacao de arquivo nessas linhas, devolva {claim, caminho citado, veredito}.

OS TRES VEREDITOS SAO DISTINTOS E O CONSERTO DE CADA UM E OUTRO: `presente` (o arquivo esta na arvore hoje); `ausente_recuperavel_do_git` (nao esta na arvore, mas `git log --all --diff-filter=D` ou equivalente o encontra, e a entrega NOMEIA o commit e o caminho de recuperacao); `ausente_irrecuperavel` (nao esta na arvore e o git nao o tem — inclui o que saiu como binario nao rastreado). Nao colapse os dois ultimos: o primeiro se conserta por arqueologia, o segundo nao se conserta.

Declare no censo, com numero e comando, quantas citacoes o commit 329f324e contou como ponteiro vazio (a mensagem dele diz 1) e quantas o seu censo encontra. A diferenca e o tamanho do furo, e e o resultado que justifica a segunda metade desta tarefa.

== FERRAMENTA DE BUSCA — OBRIGATORIA ==

A varredura usa `node research/ferramentas/busca-literal.js`. NAO existe binario `rg` nesta maquina (so uma funcao de shell interativo), e `grep -i -F` juntos ABORTAM CALADOS com tres assinaturas diferentes (OP-598/OP-599/T-150). Ausencia afirmada por comando que aborta calado e ausencia nao medida.

== O QUE NAO FAZER ==

NAO escreva em `fontes-legadas/`. NAO escreva em `research/migracao/propriedade.md`. NAO escreva em `research/linhagens/`. MEDIDO PELO PLANEJADOR NESTA TRIAGEM: nenhum papel do fluxo escreve nessas tres superficies. O unico ato que toca propriedade.md e `preparar-linhagem.js aplicar --outbox <tarefa>/outbox --ator <revisor-integrador>`, e ele NAO SERVE AQUI: grava sempre `${id}.md`, recusa destino fora de `research/linhagens/` e prepende cabecalho — um .cpp nao passa por ele. Nenhuma ferramenta do repositorio escreve dentro de `fontes-legadas/`. Portanto esta tarefa ENTREGA O PEDIDO E PARA; aplicar e escalada ao dono, nao conserto que voce faz.

NAO mude status de claim. OP-669 nao autoriza rejulgar C-043: restaurar o artefato NAO e reabrir o merito. C-043 continua com o status que tem, e `RC-C-043` achado 3 (`maior`) CONTINUA ABERTO — a exclusao de x = 10^9 decide o sinal e nao foi declarada como criterio previo. Nada nesta tarefa fecha esse achado.

NAO promova claim e NAO classifique: a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador.

NAO reverta o encerramento de `OP-018`, que foi encerrada em 2026-09-07 e cujo `.log.md` ja declara que o criterio de morte proprio nao foi remediado. Este contrato nao contesta aquele encerramento.

NAO absorva nem edite `OP-545` (aceita, diretor), `OP-576`, `OP-632`, `RC-T-159-r2` nem `T-161`. `OP-545` e vizinha e NAO cobre: o eixo dela e `parecer fechado -> codigo`, este e `claim vivo -> evidencia`; sub-zelador-2 conferiu linha a linha. Se o seu censo mostrar que as duas medem o mesmo conjunto, REGISTRE o achado na entrega e pare — absorver e ato do diretor.

NAO rode `git commit`, `git add`, `git stash` nem `git checkout`. `git show` e leitura e e o comando certo. NAO escreva em `obsidian/`.

== PAPEL ==

Esta tarefa nasce `agente-cientifico` embora `OP-669` traga `papel_alvo: diretor`, e a troca e deliberada: o ato do diretor (decidir a rota, absorver OP-545, rebaixar status) esta EXPLICITAMENTE FORA DE ESCOPO e, no caso da escrita em `fontes-legadas/`, nao esta disponivel a papel nenhum. O que esta tarefa faz e a MEDICAO E A PREPARACAO que tem de preceder aquela decisao, e isso e trabalho de executor.

Criterio de aceitacao: a entrega declara o que mediu, o que NAO mediu, e o limite do que afirma; todo numero vem de comando proprio com hora; e as duas entregas ficam em `outbox/`, sem tocar superficie canonica.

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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | a29dadf6408b456db895fa289c860dbb88066f60ae88150a8cc4929e96d024dd | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 69f8433c7a3f9cbba012f99e434b2153238fa0cf55a83b55569002dbc6ba00ac | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | b05a40715a870ab759a85ba8079c4ab80660a45a37aa1b3c77be18a9c2002bd5 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |

## Exclusoes

| caminho | motivo |
|---|---|

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
