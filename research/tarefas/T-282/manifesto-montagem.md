---
id: montagem:T-282:19f54942-79f0-4f3a-88a4-3f8991048d49
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-31
atualizado_em: 2026-10-31
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-282
papel: agente-cientifico
tarefa_sha256: d6a949db999dbf67e3c7f7651d1f8f467bbdaa6a332a1262005de78e06399eef
tarefa_contrato_sha256: 683724df88c6b22737bb819641cf87ee839e8204adf6d4ee773fa071a9a5cbc1
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-282

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-962-anthropic-publicou-refutacao-independente-de-eth-anthropics-.md (OP-962). Por que vale: Para o Objetivo 7 (clique maximo polinomial), a Nota 2 de `research/objetivos/OBJETIVOS.md` deriva clique em 2^{o(v)} condicional a 378 e a um circuito de limiar nao lido. Se o paper da Anthropic declara a implicacao para Clique direto, a derivacao deixa de depender do circuito nao lido e ganha segunda fonte independente. Continua subexponencial e nao polinomial: nao muda o status do Objetivo 7. Dois grupos chegando ao mesmo resultado independentemente nao e verificacao: Williams, Impagliazzo e Paturi organizam revisao externa, ainda sem resultado (fonte secundaria). Custo estimado pela oportunidade: Uma tarefa de leitura: copiar verbatim para `fontes-tNNN/` (README, MainResults.lean, LICENSE, NOTICE, paper.pdf), ler o paper na secao da implicacao para Clique e o Apendice E. Compilar o Lean e opcional e caro (README: cerca de 8 min em 24 vCPUs e 7 GB). NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se o paper (corpo lido, nao abstract) nao enunciar implicacao para Clique e se `MainTheorem` nao cobrir k-CNF com k>3 no Lean; nesse caso nada muda na Nota 2.  REFORMULADO pelo planejador em 2026-10-31 (texto original acima, verbatim). Razao, pela pergunta 1 do papel: o original e uma conjuncao (sem implicacao para Clique E sem cobertura de k>3), e a propria oportunidade registra [LIDO - README completo, por curl em 2026-10-29, relato do arquiteto em "Oportunidade"] que o README declara `MainTheorem` como algoritmo de contagem para k-CNF; se isso for verdade o segundo termo e falso e a conjuncao nunca dispara, isto e, a tarefa nasceria sem morte possivel no dominio declarado. PRE-REGISTRO: a tarefa FALHA (resultado valido: "nada muda na Nota 2") se o corpo do paper, lido nas secoes que enunciam consequencias para problemas de grafo e no Apendice E, NAO enunciar a implicacao para Clique (ou para Independent Set, Vertex Cover ou Dominating Set com a reducao explicita para Clique) como teorema, corolario ou proposicao numerada, com a reducao e o expoente declarados. Cobertura de k>3 no Lean e medida descritiva do resultado, nao gatilho. Se o corpo do `paper.pdf` nao puder ser lido (PDF nao extraivel, download falho, copia que nao confere com o sha256 do sidecar), a tarefa NAO conta isso como morte nem conclui nada sobre ausencia: entrega o que leu, declara a profundidade por afirmacao (`[LIDO - ...]`, AGENTS.md 2.11) e registra o vao de literatura pelo protocolo de oportunidades. Reforco: afirmacao de ausencia ("o paper nao trata Clique") so vale com o corpo lido e com motor, denominador e controle positivo (AGENTS.md 2.10); abstract nao sustenta nenhuma. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

EXIGENCIAS DO PLANEJADOR (planejador-OP962-964-s1, 2026-10-31; acrescentadas a mao porque `planejar.js` repassa so a primeira linha de cada secao da OP). (E1) Copia verbatim, na etapa 0 e no mesmo ato dos sidecars (`research/governanca/FONTES-E-ESCRITA.md` secao 8): pasta `fontes-t282/` na raiz do repositorio, com `README.md`, `MainResults.lean`, `LICENSE`, `NOTICE` e `paper.pdf` da pasta `eth/` do commit fixado `16a5ce41304fcdaea4e0be7c132e1c361dc26da5` de `https://github.com/anthropics/formal-math` (Apache-2.0), cada um com sidecar `<arquivo>.meta.md` (`alvo`, `alvo_sha256`, `alvo_bytes`, tarefa de origem `T-282`, `fonte_referencia` com a URL do commit e o comando exato de recuperacao) e historicos `.log.md` (para o `README.md`) e `.meta.log.md` (para cada sidecar). Se `LICENSE` ou `NOTICE` nao estiverem em `eth/` e sim na raiz do repositorio no mesmo commit, copia de la e declara no sidecar. Bytes imutaveis depois de criados; nada de edicao na copia. Se algum sidecar nao puder ser gravado, nao cria a raiz. (E2) Leia o CORPO de `paper.pdf` (AGENTS.md 2.11; resumo nao sustenta nenhuma afirmacao de ausencia): a parte que enuncia consequencias para problemas de grafo (a OP relata, so por fonte secundaria `cellcog.ai`, Clique, Independent Set, Vertex Cover e Dominating Set com 2^{dn} para todo d>0, e refutacao de SETH; isso e ponto de partida a conferir, nao fato) e o Apendice E (diferencas entre `MainResults.lean` e o paper). Declare para cada afirmacao o que foi lido (`[LIDO - secao, teorema]`), o programa de extracao de texto com versao, o numero de paginas e o denominador. Se o PDF nao for extraivel ou legivel, isso e vao de literatura (registrar por `node research/ferramentas/oportunidades.js criar` e deixar a conclusao pendente), nao morte. (E3) Compare por afirmacao, em tabela, com `RES-T-276` e `RC-T-276` (`research/tarefas/T-276/outbox/resultado.md`, `research/revisoes/RC-T-276-*.md`): para cada item de T-276 sobre clique (o enunciado do Teorema 1.1 da 378, o que a 378 diz sobre Clique, a derivacao propria de clique em 2^{O(v log log v/sqrt(log v))} via circuito de limiar, a ressalva "nao polinomial"), diga se o paper da Anthropic confirma, amplia ou contradiz, com a profundidade de leitura de cada lado. Compare tambem com a Nota 2 do Objetivo 7 em `research/objetivos/OBJETIVOS.md` (linhas da nota; bloco do dono nao se toca). (E4) Independencia: relate o que o paper e o README dizem sobre a relacao com a 378 da OpenAI (citam-na? usam o mesmo metodo?) e nada alem; a tarefa nao afirma que as duas fontes sao independentes nem que o Lean esta verificado (README declara dois kernels e depende de `propext`, `Classical.choice`, `Quot.sound`; isso e relato do README, nao verificacao do projeto). Compilar o Lean esta FORA do contrato; se o executor o fizer, declara comando, versao, tempo e resultado e nao conta como verificacao independente. (E5) `OBJETIVOS.md` nao e editado pela tarefa. Se houver algo a dizer, a tarefa propoe em `outbox` uma nota datada fora do bloco do dono, no formato da secao 9 de `FONTES-E-ESCRITA.md` (data, tarefa, OP-962, objetivo e linha-alvo, texto entre `<!-- inicio-nota ... -->` e `<!-- fim-nota ... -->`), sem retratar nem enfraquecer o objetivo; o `revisor-integrador` aplica depois de parecer de merito. (E6) Criterio de morte, na forma reformulada do corpo de OP-962: a tarefa falha se o corpo do paper nao enunciar a implicacao para Clique (ou para Independent Set, Vertex Cover ou Dominating Set com reducao explicita para Clique) como teorema, corolario ou proposicao numerada, com reducao e expoente; cobertura de k>3 no Lean e descritiva. Afirmacao de ausencia pede motor, denominador (paginas e arquivos varridos, ilegiveis) e controle positivo (AGENTS.md 2.10; `grep` com `-i` e `-F` juntos e proibido; use `research/ferramentas/busca-literal.js`). (E7) NAO promover claim, nao classificar, nao fabricar numero: todo valor do paper citado traz o marcador de leitura, e todo numero do repositorio traz o comando.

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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 59139b2f8c9a1db5b9335dc75f98424845a91cf229f1466a08496e92dc251899 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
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

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
