---
id: montagem:T-203:d763298a-026b-4d68-89cc-02c82ec26302
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-24
atualizado_em: 2026-09-24
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-203
papel: agente-cientifico
tarefa_sha256: 2f4643ae21de18ab8c7f3471563d13905192f75cf93b3b411dfd35b9b7a6381b
tarefa_contrato_sha256: 4831f9f6687dbcc58aa0d65b96a555fe75b66616a7ad8eb895827e4527e0cfc3
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-203

## Instrucoes

Oportunidades de origem: research/oportunidades/OP-609-*.md e research/oportunidades/OP-771-*.md. Mesmo arquivo e mesma decisao (o que fazer com caminho fora de research/ sem linha em propriedade.md), por isso uma tarefa so. Entradas: research/ferramentas/montar-contexto.js (bloco que empurra `entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/`, linha 358 por grep em 2026-09-24), research/migracao/propriedade.md, lib/legado.js, os bundles de T-186 e T-191 como casos reais (OP-766 mede que T-191 ficou sem package.json). Saidas: copia corrigida e testes na outbox, com um build antes/depois para cada caso. Declare a regra que separa 'nasceu neste repositorio' de 'em migracao sem linha'. NAO fazer: nao abrir a porta para caminho EM MIGRACAO sem linha em propriedade.md (e a guarda que OP-609 manda preservar); nao remontar bundle ja congelado de tarefa viva. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Nota da montagem (retomada por agente-1 em 2026-09-25, depois de codex-ator-d ter iniciado a etapa 0): quatro entradas nomeadas acima ou no criterio de morte NAO podem ser congeladas por este bundle, e o motivo e o proprio defeito que a tarefa conserta — `lib/legado.js`, `test/run.js`, `package.json` e `AGENTS.md` estao fora de `research/` e sem linha em `research/migracao/propriedade.md` (lendo `resolveSources` em montar-contexto.js, ramo da linha 358). Elas vao para Exclusoes com esse motivo, nao em silencio. Consequencias para a execucao: (a) `test/run.js`, `package.json` e `npm test` sao EXECUTADOS, nunca lidos, e o criterio de aceitacao so pede a saida deles; (b) de `lib/legado.js` o executor precisa apenas do que `montar-contexto.js` importa, e isso vai transcrito abaixo com o sha256 do arquivo inteiro no instante da montagem; (c) a medicao antes/depois do criterio de morte usa fixture montada em diretorio temporario da propria execucao (ex.: `test/run.js` de uma linha dentro de uma raiz de projeto sintetica), nao a leitura do arquivo real. Se o conserto exigir ler outra parte de `lib/legado.js` ou de `package.json`, devolva com ponto-alvo (papel secao 9) em vez de abrir o repositorio.

Transcricao de `lib/legado.js` (sha256 dos bytes brutos `718a8bad76137a5358206b6f46381819eb5de6fa1c547b88eac2458074277dbe`, 5193 bytes por `wc -c lib/legado.js`, medido por `node <scratchpad>/agente-1-T-203/fecho.js` com `crypto.createHash('sha256')`): cabecalho `research-meta` com `id: research.lib.legado`; exporta `{ RAIZES, caminhoLegado, raizDuravel, raizLegada, relativoLegado }`; `const RAIZES = ["legacy", "obsidian", "fontes-legadas"];`; `raizLegada(projectRoot)` devolve a primeira de RAIZES que existe em disco, ou RAIZES[0]; `caminhoLegado(projectRoot, ...partes)` = `path.join(projectRoot, raizLegada(projectRoot), ...partes)`; `raizDuravel(projectRoot, ...partes)` devolve `fontes-legadas` quando `path.join(projectRoot, "fontes-legadas", ...partes)` existe, senao `raizLegada`; `relativoLegado(projectRoot, ...partes)` = `[raizDuravel(projectRoot, ...partes), ...partes].join("/")`. `montar-contexto.js` importa somente `RAIZES` (como `RAIZES_LEGADAS`). Nenhuma outra linha do arquivo e codigo executavel; o resto e comentario.

Fecho de dependencias: `montar-contexto.js` requer `./metadata.js`, `./papeis.js`, `./propriedade.js`, `./tarefas.js` e `../../lib/legado.js`; os quatro primeiros entram congelados. `tarefas.js` requer ainda `./lease.js`, `./catraca-normativa.js`, `./propor.js` e `./revisao-critica.js` (e estes, `./historico.js`), que ficam em Exclusoes: nao sao objeto do conserto e somam 94024 bytes (soma de 9950+31900+28163+15659+8352, tamanhos impressos por `fecho.js`). Os testes existentes de montar-contexto moram em `research/testes/operacao.test.js` (405525 bytes por `wc -c research/testes/operacao.test.js`, 51 linhas citando montar-contexto/mountContext/planContext por `grep -c`) e ficam de fora pelo teto de contexto; escreva os testes novos como arquivo proprio em `outbox/codigo/`, com `node:test`, e rode `npm test` inteiro so como regressao.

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
| research.ferramentas.montar-contexto | research/ferramentas/montar-contexto.js | c0b00150502d5113080f4fdd848c130ae8bf08147d6105eb4bd87634da7130a4 | alvo ou precedente diretamente pertinente a OP-609 e OP-771 |  |
| OP-609 | research/oportunidades/OP-609-montar-contexto-js-recusa-rag-artigos-agents-md-e-package-js.md | e177921b4a546f9b0d8e11870e55afc0fc287b01139d459fcca86e66a4817e40 | alvo ou precedente diretamente pertinente a OP-609 e OP-771 |  |
| OP-771 | research/oportunidades/OP-771-montar-contexto-js-build-congela-bundle-com-linha-de-arquivo.md | a69d87ad7d78a0a53de58c584d576201d4f1d77fc1b28e2143ff0a5db44a4677 | alvo ou precedente diretamente pertinente a OP-609 e OP-771 |  |
| OP-176 | research/oportunidades/OP-176-agents-md-nao-pode-ser-congelado-em-bundle-nenhum-o-resolved.md | 64de54d859a95af212165e86b20b05f1098f12b51af4c94f42432ec641d2026f | alvo ou precedente diretamente pertinente a OP-609 e OP-771 |  |
| OP-766 | research/oportunidades/OP-766-t-191-bundle-congelado-omite-corpus-e-ambiente-de-teste-exig.md | 3bd75c4f1fe3f7eda2c2aa1c97c5a2425b7ff558e6dd30e0ebb4cccc81db4424 | alvo ou precedente diretamente pertinente a OP-609 e OP-771 |  |
| bundle:bee78fce-4235-4e9d-bfc5-de91ba75d6c9:prova-contexto | research/tarefas/T-186/bundle/prova-contexto.md | 6dbf902026148f1368c8f388c2b06f7234966f781268f93b802f9201f24cc2a4 | alvo ou precedente diretamente pertinente a OP-609 e OP-771 |  |
| bundle:251c9385-7b59-4a88-bbf1-0b41451e9f10:prova-contexto | research/tarefas/T-191/bundle/prova-contexto.md | ccd2526a06ed3eb0983eb8132d850d0ba7bc94b48d1d9002bf6fe2ef7dcb31ea | alvo ou precedente diretamente pertinente a OP-609 e OP-771 |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | dependencia estatica direta de montar-contexto.js (fecho de require) |  |
| research.ferramentas.papeis | research/ferramentas/papeis.js | 18e5294b075bc50f25f3f374d3cdd047c96fbdaad6e807d5187c159b07d84c24 | dependencia estatica direta de montar-contexto.js (fecho de require) |  |
| research.ferramentas.propriedade | research/ferramentas/propriedade.js | e57af4eb63c69eead3e4f57f0f1710fc093eaff2f9f73e6cc70313eb52ba2a29 | dependencia estatica direta de montar-contexto.js (fecho de require) |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | c5e9933edffaeedf8b2544732f9abadb97cc6dbaa709bcce7670e9d055d43cf4 | dependencia estatica direta de montar-contexto.js (fecho de require) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| lib/legado.js | fora de research/ e sem linha em propriedade.md: nao congelavel pela ferramenta atual, e esse e o defeito objeto da tarefa (ramo da linha 358); o que montar-contexto.js importa dele esta transcrito em Instrucoes com sha256 |
| test/run.js | fora de research/ e sem linha em propriedade.md (objeto do defeito, OP-771); o executor o executa via npm test, nao o le |
| package.json | fora de research/ e sem linha em propriedade.md (objeto do defeito, OP-609/OP-766); so executado via npm test |
| AGENTS.md | fora de research/ e sem linha em propriedade.md (objeto do defeito, OP-609/OP-176); nao e entrada de leitura do conserto |
| research/ferramentas/lease.js | dependencia transitiva de tarefas.js, fora do objeto do conserto; excluida pelo teto |
| research/ferramentas/catraca-normativa.js | dependencia transitiva de tarefas.js, fora do objeto do conserto; excluida pelo teto |
| research/ferramentas/propor.js | dependencia transitiva de tarefas.js, fora do objeto do conserto; excluida pelo teto |
| research/ferramentas/revisao-critica.js | dependencia transitiva de tarefas.js, fora do objeto do conserto; excluida pelo teto |
| research/ferramentas/historico.js | dependencia transitiva (via propor.js/revisao-critica.js), fora do objeto do conserto |
| research/testes/operacao.test.js | testes existentes de montar-contexto; 405525 bytes por wc -c, excede o teto junto com as fontes; npm test o executa como regressao |
| research/testes/*.test.js (demais) e test/*.test.js | suite executada por npm test, nao lida; nenhuma e objeto do conserto |
| research/oportunidades/OP-*.md (demais, inclusive OP-778..OP-785 trazidas pela ordem do despertar) | serie de oportunidades: entram so OP-609, OP-771 (origem), OP-176 (precedente de AGENTS.md) e OP-766 (caso T-191); as demais nao tratam de caminho fora de research/ no build (OP-778..OP-785 tratam de quorum, piloto.jsonl, T-196, T-198 e T-200, lidas pelo titulo na ordem) |
| research/tarefas/T-186/bundle/** e research/tarefas/T-191/bundle/** (exceto prova-contexto.md) | dos dois bundles-caso so a prova de contexto registra o que ficou irresolvido; o resto do conteudo congelado nao e objeto |
| research/tarefas/T-186/manifesto-montagem.md e research/tarefas/T-191/manifesto-montagem.md | a prova de contexto de cada bundle ja reproduz Exclusoes e Referencias nao resolvidas do build; o manifesto de entrada seria redundante para o caso |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
