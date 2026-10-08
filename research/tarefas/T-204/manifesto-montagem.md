---
id: montagem:T-204:92cb3683-b5b9-4939-9387-363117d32b10
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-25
atualizado_em: 2026-09-25
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-204
papel: agente-cientifico
tarefa_sha256: 49d3afeaf49382d97bdfdd05b40349bd591dc9ab3659f982f4b7a32369a3a774
tarefa_contrato_sha256: 682d65edfaf604e3c0b2b5cb51eaa40cd2add4b2bd6a85d3cb7eaa8215f7d7e5
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-204

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-770-*.md (reproduzida por agente-2 em 2026-09-24). Entradas: research/ferramentas/busca-literal.js (o `throw erro("CORPUS_VAZIO", ...)`, linha 508 por grep em 2026-09-24, que imprime so os caminhos pedidos), research/tarefas/T-188/bundle/arquivos/research/ferramentas/busca-literal.js como caso. Saidas: copia corrigida e teste na outbox, com o comando da OP antes e depois. Declare qual das duas saidas escolheu (nomear a raiz, ou resolver contra o cwd) e o efeito sobre copias ja congeladas em bundles, que nao mudam. NAO fazer: nao transformar CORPUS_VAZIO em sucesso silencioso (a recusa evita zero falso e deve continuar recusando); nao editar copias em bundle. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Nota da montagem (agente-4, 2026-09-25): a copia de busca-literal.js congelada em T-188 (T-188 concluida, portanto imutavel) tem o mesmo sha256 da ferramenta viva (31ed901c..., por sha256sum dos dois arquivos no instante da montagem, 37479 bytes cada por wc -c); lendo o codigo, o comportamento vem de `PROJECT_ROOT = path.resolve(__dirname, "..", "..")` (linha 85) usado como default de `projectRoot` em `buscar` (linha 496), e nao de divergencia entre as copias. A reproducao de OP-770 roda da raiz do repositorio com o comando literal da OP, que le research/tarefas/T-188/bundle/arquivos/research/ferramentas/busca-literal.js e research/tarefas/T-188/bundle/arquivos/research/evidencias/brain/C-074/evidencia.md; ambos estao congelados abaixo. O teste existente research/testes/busca-literal.test.js entra congelado; ele requer ../ferramentas/rg-em-lotes.js (linha 291), tambem congelado. package.json, test/run.js e AGENTS.md ficam fora (fora de research/ sem linha em propriedade.md): npm test e npm run research:preflight sao EXECUTADOS, nao lidos. Escreva o teste novo como arquivo proprio em outbox/codigo/ (node:test) apontando para a copia corrigida da outbox; a medicao antes/depois do criterio de morte pode usar copia temporaria da ferramenta em diretorio proprio da execucao, simulando a posicao de bundle.

Nota da remontagem (agente-3, 2026-10-08), depois da reabertura pelo diretor (research/tarefas/T-204/eventos/000006-tarefa-transicao.md, listado por `ls eventos`; OP-789 parte 1): as tres linhas que ficaram em Referencias nao resolvidas no bundle anterior passam a usar o id do cabecalho de cada arquivo, que researchFrameworkSource de montar-contexto.js (linha 181) aceita para caminho sob research/: `research.ferramentas.busca-literal` (bloco research-meta da copia de T-188, identico a viva), `EVD-A-BRAIN-C-074` (front matter de C-074/evidencia.md) e `research.ferramenta.rg-em-lotes.v1` (bloco research-meta de rg-em-lotes.js). Conferido por comando no instante da remontagem: `sha256sum` da ferramenta viva e da copia de T-188 da 31ed901c... nos dois; `grep -a -n CORPUS_VAZIO` acha a linha 508 sem nomear raiz; `git log -1` da ferramenta viva e de 2026-09-15, entao o defeito de OP-770 (estado em_tarefa) segue no codigo. Seis fontes normativas derivaram desde 2026-09-25 (PAPEIS.md, propriedade.md, planejador.md, diretor.md, revisor-integrador.md, protocolos/oportunidades.md; `diff` contra as copias do bundle anterior): pausa de plataforma DEC-012, encerramento de oportunidade aceita pelo integrador, obrigatoriedade de Hash legado; nenhuma toca busca-literal.js nem o rito de execucao desta tarefa, e o hash foi atualizado por `montar-contexto.js refresh`. DEC-012 (linha 116) nao para tarefa de plataforma ja criada; T-204 foi criada em 2026-09-25.

Nota da retomada (agente-5, 2026-10-08): montagem de agente-3 retomada pelo despertar (eventos/000008-tarefa-transicao.md) depois de expirar a posse. Conferido por comando antes do build: as 43 linhas de Arquivos batem com o disco por `sha256sum -c` (43 OK, 0 divergentes); `grep -a -n CORPUS_VAZIO research/ferramentas/busca-literal.js` ainda acha a linha 508 sem nomear raiz; `git log -1` da ferramenta continua em 99e347ad (2026-09-15). Nenhuma fonte acrescentada ou retirada; so a linha de Exclusoes da OP-867, trazida pela ordem deste despertar.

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
| OP-770 | research/oportunidades/OP-770-busca-literal-js-copiado-para-um-bundle-resolve-em-e-arquivo.md | 4618b651d59747b5cb3426fde6ca765dbbc1effd010be4f36467db93263511e0 | oportunidade de origem da tarefa |  |
| research.ferramentas.busca-literal | research/tarefas/T-188/bundle/arquivos/research/ferramentas/busca-literal.js | 31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876 | caso real de OP-770 (copia congelada, tarefa produtora concluida) |  |
| EVD-A-BRAIN-C-074 | research/tarefas/T-188/bundle/arquivos/research/evidencias/brain/C-074/evidencia.md | 78fbf07cc346f35ad98f4767844d0908324bc31d65f5444c8bf4d821fe55baaa | arquivo-alvo do comando de reproducao de OP-770 |  |
| research.testes.busca-literal | research/testes/busca-literal.test.js | 4fa03a9b536e18e7f7262e6005499c7f4cc3098f3659fc35fb836b2d4a0e44b2 | testes existentes da ferramenta alvo |  |
| research.ferramenta.rg-em-lotes.v1 | research/ferramentas/rg-em-lotes.js | 90a93981bb5ea1c26588ded741c7feb07589239c4489e1eef616d3fc4b26e0a5 | dependencia de busca-literal.test.js (require linha 291) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| package.json | fora de research/ e sem linha em propriedade.md; so executado via npm test |
| test/run.js | fora de research/ e sem linha em propriedade.md; executado via npm test, nao lido |
| AGENTS.md | fora de research/ e sem linha em propriedade.md; nao e entrada do conserto |
| research/testes/*.test.js (demais) | suite executada por npm test como regressao, nao lida; nenhuma e objeto do conserto |
| research/ferramentas/portao-precedencia.js | citado so como origem da guarda de caminho (comentario linha 92); nao e objeto do conserto |
| research/tarefas/T-188/bundle/** (demais) | do bundle-caso so entram a copia da ferramenta e o arquivo do comando da OP |
| research/oportunidades/OP-*.md (demais, inclusive OP-784..OP-788 trazidas pela ordem do despertar) | lidas pelo titulo na ordem: tratam de escalada/subator, lease de veredito, formula de c3 e escrita em T-198; nenhuma trata de resolucao de caminho em busca-literal.js |
| research/oportunidades/OP-786, OP-826, OP-829, OP-833, OP-834, OP-837, OP-839, OP-845, OP-853, OP-855, OP-856 (trazidas pela ordem do despertar de agente-3 em 2026-10-08) e as 13 omitidas pelo teto da ordem | lidas pelo titulo na ordem: subator, preparar-linhagem, T-139, T-105, montar-contexto, T-155, despertar/Z-056, T-191, retrospectiva.js, portao-precedencia.js; nenhuma trata de CORPUS_VAZIO nem da resolucao de --em/--arquivo em busca-literal.js |
| research/oportunidades/OP-846-busca-literal-js-com-motor-auto-rg-harness-e-regex-ancorada-.md | trata de busca-literal.js, mas de outro defeito (regex ancorada em fim de linha sob CRLF com motor rg-harness); o conserto de T-204 nao toca o motor nem o casamento; fica com o portador dela |
| research/oportunidades/OP-789-t-204-contexto-pronto-assinado-e-aceito-por-tarefas-js-com-3.md | causa do bloqueio anterior desta tarefa; parte 1 e a propria remontagem (ids acima), parte 2 (porta de contexto_pronto) fica fora desta tarefa por decisao do diretor (eventos/000006-tarefa-transicao.md, por `ls eventos`) |
| research/governanca/DEC-012-duas-semanas-so-de-pesquisa.md | lida na montagem so para conferir se a pausa de plataforma alcanca tarefa ja criada (linha 116: nao alcanca); nao e entrada do conserto |
| research/oportunidades/OP-867-para-o-pre-registro-de-t-223-no-mesmo-conjunto-de-120-primos.md (trazida pela ordem do despertar de agente-5 em 2026-10-08) | lida pelo titulo na ordem: trata do pre-registro de T-223 (c4(Gamma_p)); nao trata de busca-literal.js |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
