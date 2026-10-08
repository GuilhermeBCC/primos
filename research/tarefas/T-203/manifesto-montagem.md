---
id: montagem:T-203:53b17f62-1d92-4392-83e7-766d48fda8d9
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-08
atualizado_em: 2026-10-08
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-203
papel: agente-cientifico
tarefa_sha256: 7bf7f93318ea3db0858a7f52d47567934b62ac416fd08c0ae5eff69a21f06178
tarefa_contrato_sha256: a0cf4ac470b4a83beda132933aa86c0e5b3af7d7fb31d5e1b66b914d8a815d9d
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-203

## Instrucoes

Oportunidades de origem: research/oportunidades/OP-609-*.md e research/oportunidades/OP-771-*.md. Mesmo arquivo e mesma decisao (o que fazer com caminho fora de research/ sem linha em propriedade.md), por isso uma tarefa so. Entradas: research/ferramentas/montar-contexto.js (bloco que empurra `entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/`, linha 358 por grep em 2026-09-24), research/migracao/propriedade.md, lib/legado.js, os bundles de T-186 e T-191 como casos reais (OP-766 mede que T-191 ficou sem package.json). Saidas: copia corrigida e testes na outbox, com um build antes/depois para cada caso. Declare a regra que separa 'nasceu neste repositorio' de 'em migracao sem linha'. NAO fazer: nao abrir a porta para caminho EM MIGRACAO sem linha em propriedade.md (e a guarda que OP-609 manda preservar); nao remontar bundle ja congelado de tarefa viva. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Nota da montagem (remontagem por agente-5 em 2026-10-08, depois do reescopo do evento 000011): esta volta parte da copia entregue em `outbox/codigo/montar-contexto.js` (congelada abaixo com `origem_estado: montando_contexto`), nao do zero. O defeito a consertar esta em RC-T-203 (A1, bloqueante; A2, menor) e em OP-791; RC-T-203-r2 acrescenta `.GIT/config`. O script de ataque citado por OP-791 (`ataque.js`) e as sondas de RC-T-203 (`sonda.js`, `sonda2.js`) viveram em scratchpads dos revisores e NAO estao no repositorio: nao ha como congela-los. O executor reconstroi o ataque dentro da propria outbox a partir da descricao dos seis pedidos (tarefa.md, criterio de morte; OP-791; RC-T-203 tabela de A1), e a entrega declara que o script e reconstrucao, nao o original.

Quatro entradas continuam nao congelaveis pela ferramenta viva, e o motivo e o proprio defeito: `lib/legado.js`, `test/run.js`, `package.json` e `AGENTS.md` estao fora de `research/` e sem linha em `research/migracao/propriedade.md` (lendo `resolveSources` da versao viva: ramo 'entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/'). Vao para Exclusoes com esse motivo. Consequencias: (a) `test/run.js`, `package.json` e `npm test` sao EXECUTADOS, nunca lidos; (b) de `lib/legado.js` o executor precisa so do que `montar-contexto.js` importa, transcrito abaixo; (c) as medicoes antes/depois usam raiz sintetica em diretorio temporario da execucao (o harness `montarRaiz`/`build` de `outbox/codigo/montar-contexto-t203.test.js` ja faz isso). Se o conserto exigir ler outra parte de `lib/legado.js` ou de `package.json`, devolva com ponto-alvo (papel secao 9).

Transcricao de `lib/legado.js` (sha256 dos bytes brutos `718a8bad76137a5358206b6f46381819eb5de6fa1c547b88eac2458074277dbe`, 5193 bytes por `fs.statSync`, medido por `node <scratchpad>/t203/mesclar.js` em 2026-10-08; o mesmo sha256 que a montagem de 2026-09-25 transcreveu, logo o arquivo nao mudou): exporta `{ RAIZES, caminhoLegado, raizDuravel, raizLegada, relativoLegado }`; `const RAIZES = ["legacy", "obsidian", "fontes-legadas"];`; `raizLegada(projectRoot)` devolve a primeira de RAIZES que existe em disco, ou RAIZES[0]; `caminhoLegado(projectRoot, ...partes)` = `path.join(projectRoot, raizLegada(projectRoot), ...partes)`; `raizDuravel` devolve `fontes-legadas` quando `path.join(projectRoot, "fontes-legadas", ...partes)` existe, senao `raizLegada`; `relativoLegado` = `[raizDuravel(...), ...partes].join("/")`. `montar-contexto.js` importa somente `RAIZES` (como `RAIZES_LEGADAS`).

Fecho de dependencias: `montar-contexto.js` requer `./metadata.js`, `./papeis.js`, `./propriedade.js`, `./tarefas.js` e `../../lib/legado.js`. Os tres primeiros entram congelados. `tarefas.js` (107808 bytes por `fs.statSync`) fica em Exclusoes nesta volta: nao e objeto do conserto, e com ele o bundle encostaria no teto de 1.000.000 bytes ao lado das duas versoes de `montar-contexto.js`. Os testes existentes de montar-contexto moram em `research/testes/operacao.test.js` (418158 bytes por `fs.statSync`) e ficam de fora pelo teto; testes novos vao em arquivo proprio em `outbox/codigo/`, e `npm test` inteiro roda so como regressao.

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
| research.ferramentas.montar-contexto | research/ferramentas/montar-contexto.js | c0b00150502d5113080f4fdd848c130ae8bf08147d6105eb4bd87634da7130a4 | versao viva (antes): base contra a qual a copia corrigida se compara |  |
| OP-609 | research/oportunidades/OP-609-montar-contexto-js-recusa-rag-artigos-agents-md-e-package-js.md | e177921b4a546f9b0d8e11870e55afc0fc287b01139d459fcca86e66a4817e40 | alvo ou precedente diretamente pertinente a OP-609, OP-771 e OP-791 |  |
| OP-771 | research/oportunidades/OP-771-montar-contexto-js-build-congela-bundle-com-linha-de-arquivo.md | a69d87ad7d78a0a53de58c584d576201d4f1d77fc1b28e2143ff0a5db44a4677 | alvo ou precedente diretamente pertinente a OP-609, OP-771 e OP-791 |  |
| OP-791 | research/oportunidades/OP-791-t-203-nascidonorepositorio-compara-prefixo-textual-sem-norma.md | 92fdf203b1064e4f37ff556360381425a814f7941b5580b20b0e9b2f4216517d | causa do bloqueio e item (3) do contrato reescopado; carrega o criterio de morte do conserto |  |
| OP-176 | research/oportunidades/OP-176-agents-md-nao-pode-ser-congelado-em-bundle-nenhum-o-resolved.md | 64de54d859a95af212165e86b20b05f1098f12b51af4c94f42432ec641d2026f | alvo ou precedente diretamente pertinente a OP-609, OP-771 e OP-791 |  |
| OP-766 | research/oportunidades/OP-766-t-191-bundle-congelado-omite-corpus-e-ambiente-de-teste-exig.md | cc94bdcf4f7463f23f661e7014023a6f08d7a54cd8a5e04c90e0cf3d62556807 | alvo ou precedente diretamente pertinente a OP-609, OP-771 e OP-791 |  |
| RC-T-203 | research/revisoes/RC-T-203-nascidonorepositorio-compara-grafia-crua-research-e-research.md | 20c4fb076578173e947b3078327c8c67b895cc1849115d63869d8c95668a78d4 | parecer de merito da volta anterior: achado A1 (bloqueante) e A2 (menor) |  |
| RC-T-203-r2 | research/revisoes/RC-T-203-r2-nascidonorepositorio-decide-raiz-por-prefixo-textual-researc.md | c8cf537ebd2b2d1afed617dd8a0d272daeba60fced8e75e94374a4a666f234ee | reproducao independente de A1, acrescenta .GIT/config |  |
| bundle:bee78fce-4235-4e9d-bfc5-de91ba75d6c9:prova-contexto | research/tarefas/T-186/bundle/prova-contexto.md | 6dbf902026148f1368c8f388c2b06f7234966f781268f93b802f9201f24cc2a4 | alvo ou precedente diretamente pertinente a OP-609, OP-771 e OP-791 |  |
| bundle:48b97452-79f0-4d57-916d-7c6a22c6075f:prova-contexto | research/tarefas/T-191/bundle/prova-contexto.md | 1af50b1c51f474e41a87b65fe57ab2abd96ab7f49099264c7b2bd990fbb660d9 | alvo ou precedente diretamente pertinente a OP-609, OP-771 e OP-791 |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | dependencia estatica direta de montar-contexto.js (fecho de require) |  |
| research.ferramentas.papeis | research/ferramentas/papeis.js | 18e5294b075bc50f25f3f374d3cdd047c96fbdaad6e807d5187c159b07d84c24 | dependencia estatica direta de montar-contexto.js (fecho de require) |  |
| research.ferramentas.propriedade | research/ferramentas/propriedade.js | 593f4e70f4c22b0b7d051baca2fc342333c492022b8560a5bbcbfb32488b4f08 | dependencia estatica direta de montar-contexto.js (fecho de require) |  |
| T-203:outbox/codigo/montar-contexto.js | research/tarefas/T-203/outbox/codigo/montar-contexto.js | d13caca1a112480a2c54fcb30d39c3f91b55955c483f8178c6430edd8e9d9a3a | entrega da volta anterior (base do conserto; nao do zero) | montando_contexto |
| T-203:outbox/codigo/montar-contexto-t203.test.js | research/tarefas/T-203/outbox/codigo/montar-contexto-t203.test.js | be12318a939e677de59ab00336fffcdd2fee0ab8e3f58da7bb4c77d3cac09398 | entrega da volta anterior (base do conserto; nao do zero) | montando_contexto |
| T-203:outbox/codigo/substituir-modulo.js | research/tarefas/T-203/outbox/codigo/substituir-modulo.js | b047dbceb347bcf1ce76a50ad0d99e1e89efea5c2cbd19927e67e1d9ca787198 | entrega da volta anterior (base do conserto; nao do zero) | montando_contexto |
| T-203:outbox/resultado.md | research/tarefas/T-203/outbox/resultado.md | 542961eda1d5920d4d7a9fedbe090d9c37b5f9abab5deba45ec721c4e82dfeee | entrega da volta anterior (base do conserto; nao do zero) | montando_contexto |
| T-203:outbox/tabelas/npm-test-antes.txt | research/tarefas/T-203/outbox/tabelas/npm-test-antes.txt | 6bccdf8bbf234fe7bac4147ebecd4f1a1cc34ef18052fa5954198767111e43ee | entrega da volta anterior (base do conserto; nao do zero) | montando_contexto |
| T-203:outbox/tabelas/npm-test-depois.txt | research/tarefas/T-203/outbox/tabelas/npm-test-depois.txt | f3a0913f1164f454ce7b4f31e68f781020c76fa710b493463659c5d4943e5018 | entrega da volta anterior (base do conserto; nao do zero) | montando_contexto |
| T-203:outbox/tabelas/t203-antes.txt | research/tarefas/T-203/outbox/tabelas/t203-antes.txt | 3e5787bedf43a8c2cbca6a28b6d868f8281a0797b45e61e735d3f0a50e35e8a2 | entrega da volta anterior (base do conserto; nao do zero) | montando_contexto |
| T-203:outbox/tabelas/t203-depois.txt | research/tarefas/T-203/outbox/tabelas/t203-depois.txt | 5299cde9bb603774053e6dd451a463bd699c6e0113de3f6cc1c2f83bb7a4c557 | entrega da volta anterior (base do conserto; nao do zero) | montando_contexto |
| T-203:outbox/tabelas/t203-repositorio-real.txt | research/tarefas/T-203/outbox/tabelas/t203-repositorio-real.txt | a8fc5911226b0a212398e17802afec574f5628862ebbe18ed35017ff39c1cd7e | entrega da volta anterior (base do conserto; nao do zero) | montando_contexto |

## Exclusoes

| caminho | motivo |
|---|---|
| lib/legado.js | fora de research/ e sem linha em propriedade.md: nao congelavel pela ferramenta viva, e esse e o defeito objeto da tarefa; o que montar-contexto.js importa dele esta transcrito em Instrucoes com sha256 |
| test/run.js | fora de research/ e sem linha em propriedade.md (objeto do defeito, OP-771); executado via npm test, nao lido |
| package.json | fora de research/ e sem linha em propriedade.md (objeto do defeito, OP-609/OP-766); so executado via npm test |
| AGENTS.md | fora de research/ e sem linha em propriedade.md (objeto do defeito, OP-609/OP-176); nao e entrada de leitura do conserto |
| research/ferramentas/tarefas.js | dependencia de require de montar-contexto.js, fora do objeto do conserto; 107808 bytes, excluida pelo teto |
| research/ferramentas/lease.js, catraca-normativa.js, propor.js, revisao-critica.js, historico.js | dependencias transitivas de tarefas.js, fora do objeto do conserto |
| research/testes/operacao.test.js | testes existentes de montar-contexto; 418158 bytes, excede o teto junto com as fontes; npm test o executa como regressao |
| research/testes/*.test.js (demais) e test/*.test.js | suite executada por npm test, nao lida; nenhuma e objeto do conserto |
| ataque.js, sonda.js, sonda2.js (scratchpads de agente-2 e agente-3) | nunca estiveram no repositorio; descritos em OP-791, RC-T-203 e RC-T-203-r2, que entram; o executor reconstroi o ataque na outbox |
| research/oportunidades/OP-*.md (demais, inclusive as 12 trazidas pela ordem do despertar de 2026-10-08: OP-786, OP-829, OP-833, OP-834, OP-837, OP-839, OP-845, OP-846, OP-853, OP-855, OP-856, OP-867) | entram so OP-609, OP-771 (origem), OP-791 (causa do bloqueio), OP-176 (precedente de AGENTS.md) e OP-766 (caso T-191); as doze da ordem tratam, pelo titulo, de escalada de subator, preparar-linhagem, T-139, T-105, transporte de secoes do manifesto (OP-839, outra porta da mesma ferramenta, fora deste contrato), T-155, busca-literal em CRLF, Z-056, T-191 log, retrospectiva.js e T-223 |
| research/revisoes/RC-T-203*.log.md, research/oportunidades/OP-791*.log.md | historicos companheiros; o estado vigente e o corpo dos documentos entram, e a entrada 4 do log de RC-T-203 (roteamento para OP-791) esta resumida no evento 000011 citado em tarefa.md |
| research/tarefas/T-203/eventos/*.md, research/tarefas/T-203/tentativas.jsonl | ledger da tarefa; os motivos que importam (entrega 000008, bloqueio 000010, reescopo 000011) estao refletidos em tarefa.md, RC-T-203 e OP-791 |
| research/tarefas/T-203/bundle/** (bundle de 2026-09-25) | bundle da volta anterior, substituido por esta remontagem |
| research/tarefas/T-186/bundle/** e research/tarefas/T-191/bundle/** (exceto prova-contexto.md) | dos dois bundles-caso so a prova de contexto registra o que ficou irresolvido; o resto nao e objeto |
| research/tarefas/T-186/manifesto-montagem.md e research/tarefas/T-191/manifesto-montagem.md | a prova de contexto de cada bundle ja reproduz Exclusoes e Referencias nao resolvidas do build |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
