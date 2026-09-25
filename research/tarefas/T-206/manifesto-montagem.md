---
id: montagem:T-206:521e6d04-ba6e-4ff3-b2f9-22f7e0dfdb42
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-25
atualizado_em: 2026-09-25
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-206
papel: agente-cientifico
tarefa_sha256: 6d6aae7679daa5b71a99f4affb70348f6fcdb2f8bd3f1dfec0bfe36b9659803e
tarefa_contrato_sha256: d6a3885dbb8a9e9c927024cb5dd30475c7694813323b86f27b67b0219cbf800d
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-206

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-754-*.md (medida em T-179). Entradas: research/ferramentas/planejar.js linha 371 (`.slice(0, 400)`, grep em 2026-09-24), research/testes/planejar.test.js. Saidas: copia corrigida e teste na outbox, com um caso acima e um abaixo do limite. NAO fazer: nao reescrever o `## Objetivo` de tarefas ja criadas (sao historico); nao mudar tituloDeTarefa nem o criterio de morte gravado. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

Nota da montagem (agente-1, 2026-09-25): planejar.js linha 371 grava `objective: (op.oportunidade || op.titulo).split(<quebra de linha>).join(" ").slice(0, 400)` (sed -n 371p). createTask em tarefas.js faz `String(input.objective || input.title || "").trim()` (linha 1032) e o parse de volta le `## Objetivo` ate `## Instrucoes` (linha 1096); o conserto nao pode produzir texto que quebre esse parse. "Identico ao de hoje" abaixo do limite significa: para entrada de ate 400 caracteres depois do join, o objective novo e byte a byte igual ao antigo. O caso real acima do limite e T-179 (objetivo gerado de OP-694, ambos no bundle). Os testes novos vao em outbox/codigo/ como arquivo proprio com node:test.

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
| research.ferramentas.planejar | research/ferramentas/planejar.js | 52fcc87b30e17699ce557a66f89fcb223e09626b2d1f3170f7bb9b0d64e0d4f2 | alvo do conserto (linha 371, .slice(0, 400)) |  |
| research.testes.planejar | research/testes/planejar.test.js | 5a630fe97e45d90beeddd517a2414b003908118525b79dd2314ac94ed2c0c669 | testes existentes de criar(); base para o caso acima/abaixo do limite |  |
| OP-754 | research/oportunidades/OP-754-objetivo-de-tarefa-md-e-truncado-a-meio-de-palavra-t-179-cor.md | a343e67705dfa97ad463674d287220d670546d0fdb225610ea42a731d6f9d58c | oportunidade de origem |  |
| T-179 | research/tarefas/T-179/tarefa.md | 1545d98a6b0a5c158162f32fc0f460029acea286463c4a442ef6aca72c44c096 | caso real medido por OP-754 (objetivo termina em "a pa") |  |
| OP-694 | research/oportunidades/OP-694-nenhum-artefato-do-acervo-tem-prova-de-existencia-fora-deste.md | 37186dc9aa01618572d7f43f64287fd59c9fa0434617fd18057da1bca0bc7101 | texto integral de onde veio o objetivo cortado de T-179 (caso real acima do limite) |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | c5e9933edffaeedf8b2544732f9abadb97cc6dbaa709bcce7670e9d055d43cf4 | dependencia estatica direta de planejar.js (createTask, tituloDeTarefa; trim e parse do ## Objetivo) |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | dependencia estatica direta de planejar.js |  |
| research.ferramentas.papeis | research/ferramentas/papeis.js | 18e5294b075bc50f25f3f374d3cdd047c96fbdaad6e807d5187c159b07d84c24 | dependencia estatica direta de planejar.js |  |
| research.ferramentas.evidencia | research/ferramentas/evidencia.js | 8cece8d220cbacab6ecfa5c0b134910b36809911fbe71406583d3865d6539adc | dependencia estatica direta de planejar.js |  |
| research.ferramentas.historico | research/ferramentas/historico.js | c0d8247080b40c056f1da45aa438c18425ff14e16d4d72a02fd137cd93d94742 | dependencia estatica direta de planejar.js |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/retrospectiva.js | require tardio dentro de planejar() (linha 290), nao de criar(); 83241 bytes por wc -c; fora do objeto do conserto. Executado por npm test, nao lido |
| research/ferramentas/revisao-critica.js | require tardio dentro de planejar() (linha 291), nao de criar(); fora do objeto do conserto |
| research/ferramentas/lease.js | dependencia estatica de tarefas.js, fora do objeto do conserto (criar em planejar.js); executada pelos testes, nao lida |
| research/ferramentas/catraca-normativa.js | dependencia estatica de tarefas.js, fora do objeto do conserto (criar em planejar.js); executada pelos testes, nao lida |
| research/ferramentas/propor.js | dependencia estatica de tarefas.js, fora do objeto do conserto (criar em planejar.js); executada pelos testes, nao lida |
| research/ferramentas/montar-contexto.js | dependencia estatica de tarefas.js, fora do objeto do conserto (criar em planejar.js); executada pelos testes, nao lida |
| research/tarefas/*/tarefa.md (demais tarefas criadas por planejar.js) | historico: a tarefa proibe reescrever objetivos ja criados; so T-179 entra como caso medido |
| research/testes/*.test.js (demais) e test/* | suite executada por npm test como regressao, nao lida |
| package.json, test/run.js, AGENTS.md | fora de research/ e sem linha em propriedade.md (OP-609/OP-771); npm test e preflight sao executados, nao lidos |
| research/oportunidades/OP-*.md (demais, inclusive OP-784..OP-788 trazidas pela ordem do despertar) | OP-784..788 tratam de sato-tate/c3, outbox de T-198, subator de T-202 e lease de veredito de T-208 (lidas pelo titulo na ordem); nenhuma trata do corte do objetivo |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
