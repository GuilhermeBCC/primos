---
id: montagem:T-189:add32851-e001-4d2a-b347-94ada7d8437c
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-23
atualizado_em: 2026-09-23
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-189
papel: agente-cientifico
tarefa_sha256: 50a1de7a32fba6c42e5929e569e1f881acf0c4fee22dc6b68b21f58e475fd394
tarefa_contrato_sha256: 5f9da04ba10233cbcf1c04b9a882874ceded9a5d12bd9e03a6150922d4347b37
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-189

## Instrucoes

Proposta pelo executor de T-147, confirmada por agente-2. Motivo declarado: decisão registrada em `outbox/resultado.md` desta tarefa. Resumo: os quatro achados de OP-581 são reais (confirmados por leitura direta de `despertar.js`), moram na mesma vizinhança de código, e o achado 2 é pré-condição do achado 1 — por isso permanecem uma tarefa só, na ordem (b) depende de (a) primeiro. CRITERIO DE MORTE: o `criterio_de_morte` de `T-147`, verbatim — simular a fila real numa cópia descartável e mostrar que a escada alcança o degrau 15 em vez de repetir a mesma pasta mais de `ATORES_ANTES_DE_ESCALAR` vezes seguidas; cada teste novo tem de falhar contra o código de hoje (freio do degrau 13, contadores independentes, filtros herdados, `porque` condicional, separação de atores do degrau 7 — critério (a) de `OP-566`); `npm test` e `validar.js` verdes; tabela de `FLUXO.md` conferida contra o array `PRIORIDADE` por script. Teste adicional que este diretor acrescenta, porque mede exatamente o que tornou o achado 2 caro: servir a ordem de parecer (`servirParecerQueTrava`) `ATORES_ANTES_DE_ESCALAR` vezes para uma tarefa que TAMBÉM está elegível ao degrau 13 por causa viva, e confirmar que o freio do parecer dispara sem consumir nem ser consumido pelo orçamento do degrau 13 (e vice-versa) — se as duas contagens se somarem ou uma silenciar a outra, o achado 2 não foi fechado, só disfarçado. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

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

| research.ferramentas.despertar | research/ferramentas/despertar.js | a784c05c1d09594ddbe66be0540caa1e83dafc508a8c2bfb925671bfca1c90cf | entrada especifica da T-189 |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | d8f9ba950a9ea3b9015140de32eca9bf3863bde0b61170349e533bc752434c6a | entrada especifica da T-189 |  |
| Z-047 | research/zeladoria/Z-047-fechar-o-caminho-ate-os-degraus-de-lab-freio-no-degrau-13-co.md | 26a50fa6281fb2353f02badd3148812c4ed43053772dbeb49b63c33f6c861d79 | entrada especifica da T-189 |  |
| OP-566 | research/oportunidades/OP-566-nenhum-degrau-da-escada-serve-parecer-de-merito-bloqueante-a.md | a72c844331594c5b6ec23687ea90e532f22ddc8fb083f02b55e9f90d85f08e30 | entrada especifica da T-189 |  |
| OP-581 | research/oportunidades/OP-581-degrau-13-sem-freio-serve-t-080-por-35-rodadas-e-os-degraus-.md | 5244443255e6034eab438cca95af59fa41313b207eadb5995ba8ab78ed711d72 | entrada especifica da T-189 |  |
| T-147 | research/tarefas/T-147/tarefa.md | 9db4d730ea24727d3958b6067dfb882ebec87037fa45a57409ebefe579b6ede7 | entrada especifica da T-189 |  |

| research.ferramentas.tarefas | research/ferramentas/tarefas.js | b53eafa24b754ca7829b8f328358e54750d0a89c7d86b814308b5f5366bdd78c | dependencia estatica do despachante |  |
| research.ferramentas.revisao-critica | research/ferramentas/revisao-critica.js | 37e8be1dd6eb89f63edaf84d9c9093d11444979220e8511776d022c6a44f28f5 | dependencia estatica do despachante |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | dependencia estatica do despachante |  |
| research.ferramentas.planejar | research/ferramentas/planejar.js | 52fcc87b30e17699ce557a66f89fcb223e09626b2d1f3170f7bb9b0d64e0d4f2 | dependencia estatica do despachante |  |
| research.ferramentas.labs | research/ferramentas/labs.js | 32a8bd5a0aec4852cec9e72d4cce70582b102c78e3af700526a6faee219702a6 | dependencia estatica do despachante |  |
| research.ferramentas.zeladoria | research/ferramentas/zeladoria.js | b5eedd073effcd9d97c047de8ceabede9b8569a866f52ff0ff84c66c98e8fb65 | dependencia estatica do despachante |  |
| research.ferramentas.papeis | research/ferramentas/papeis.js | 18e5294b075bc50f25f3f374d3cdd047c96fbdaad6e807d5187c159b07d84c24 | dependencia estatica do despachante |  |
| research.ferramentas.lease | research/ferramentas/lease.js | ce71df7653ad315d99dc2b05d2d43924a84265608feecee2d1ea6474e6d47ed2 | dependencia estatica do despachante |  |
| research.ferramentas.propor | research/ferramentas/propor.js | e3ef753fd1af026d951e90b9781bb5ca4820a8e17913ae5da078df0a490fc591 | dependencia estatica do despachante |  |

| research.ferramentas.historico | research/ferramentas/historico.js | c0d8247080b40c056f1da45aa438c18425ff14e16d4d72a02fd137cd93d94742 | dependencia estatica do despachante |  |
| research.ferramentas.evidencia | research/ferramentas/evidencia.js | 8cece8d220cbacab6ecfa5c0b134910b36809911fbe71406583d3865d6539adc | dependencia estatica do despachante |  |
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | aa59305547cf940f7ec0a87effcb3713178c477e19802cdbd6682323a759e45e | dependencia estatica do despachante |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | dependencia estatica do despachante |  |
| research.ferramentas.montar-contexto | research/ferramentas/montar-contexto.js | c0b00150502d5113080f4fdd848c130ae8bf08147d6105eb4bd87634da7130a4 | dependencia estatica do despachante |  |

| research.ferramentas.propriedade | research/ferramentas/propriedade.js | e57af4eb63c69eead3e4f57f0f1710fc093eaff2f9f73e6cc70313eb52ba2a29 | dependencia estatica do despachante |  |
| research.ferramentas.oportunidades | research/ferramentas/oportunidades.js | a5e79c0a2104570559b67460ecc096db18affca1fa35237b44d918cff48ce2a6 | dependencia estatica do despachante |  |

| research.lib.legado | lib/legado.js | 718a8bad76137a5358206b6f46381819eb5de6fa1c547b88eac2458074277dbe | dependencia estatica do montador |  |

## Exclusoes

| caminho | motivo |
|---|---|

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
