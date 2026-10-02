---
id: montagem:T-211:1f2c5756-de83-4f0c-b1f4-122a7b2e2863
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-02
atualizado_em: 2026-10-02
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-211
papel: agente-cientifico
tarefa_sha256: a00ff97296a25a11c5559a8788c2cd8485a1046de452c57dfacb1845a49ce0f8
tarefa_contrato_sha256: 96e271920dc1b551c622d259bd088970298f5824a98001aeef247a4b47cae666
outbox: [resultado.md, codigo-recuperado/m2_ec_logdetrend.cpp]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-211

## Instrucoes

Origem: research/oportunidades/OP-813-t-089-e-t-104-nao-destravam-por-reescopo-do-diretor-o-contra.md (defeito, registrada pelo diretor agente-2 em 2026-10-02; causa-mae OP-576). Triada e aceita por planejador-g1 em 2026-10-02; respostas as seis perguntas na secao Decisao da OP.

CONTEXTO. T-089 e T-104 estao `bloqueada` (`grep -h '^estado_operacional:' research/tarefas/T-089/tarefa.md research/tarefas/T-104/tarefa.md`, 2026-10-02) porque m2_ec_logdetrend.cpp nao existe em raiz legada: `test -e fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp` -> ausente. Os bytes existem no git: `git cat-file blob 7f3d13b21bc59742e64b9cf61d11fdd0bc10106c | sha256sum` -> bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a; `git show '329f324e^:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp' | wc -c -l` -> 337 linhas, 13510 bytes; `git rev-parse '329f324e^'` -> 4dcad5c430476578a5aa6779f8776a7ff8592e62. As seis copias congeladas listadas no criterio de morte tem o mesmo sha256 (`sha256sum`, 6 de 6, reconferido pelo planejador em 2026-10-02). Nenhuma outbox carrega esses bytes (`find research/tarefas/*/outbox -type f` restrito a *.cpp e *.c, `sha256sum`, `grep -c bcedb551` -> 0). A rota: artefato na outbox de tarefa `concluida` e resolvido por `artefatoOutboxConcluida` em research/ferramentas/montar-contexto.js (linha 196; chamada em `resolveSources`, linha 346). O QUE NAO ESTA MEDIDO: OP-813 mediu a funcao isolada sobre um artefato analogo de T-173; ninguem rodou `montar-contexto.js build` com manifesto que cite um .cpp em outbox. O item (3) do criterio de morte existe para isso.

ENTRADAS, por caminho e commit. (a) O blob git 7f3d13b21bc59742e64b9cf61d11fdd0bc10106c, alcancavel por `4dcad5c430476578a5aa6779f8776a7ff8592e62:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp`. (b) As seis copias congeladas como testemunhas. (c) research/ferramentas/montar-contexto.js. (d) research/tarefas/T-173/tarefa.md e research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/ como precedente do mesmo ato (extracao byte a byte do git para a outbox, tarefa `concluida`).

SOBRE LER O GIT NA EXECUCAO. O objeto git e o OBJETO desta tarefa, nomeado aqui com blob e sha256 antes do congelamento; le-lo por `git cat-file blob` e o ato pedido, como na Entrega 1 de T-173, e nao consulta de fonte fora do bundle. Se a montagem conseguir congelar uma das seis copias no bundle, melhor: a execucao confere o blob contra ela. Se quem montar ou executar julgar que o papel proibe a leitura do git na etapa 1, BLOQUEIE citando esta frase e registre; nao improvise outra rota (nao copie de bundle alheio para a outbox sem conferir contra o blob).

O QUE FAZER. (1) Extrair os bytes do blob para outbox/codigo-recuperado/m2_ec_logdetrend.cpp SEM passar por shell nem por redirecionamento: `execFileSync('git', ['cat-file', 'blob', '7f3d13b21bc59742e64b9cf61d11fdd0bc10106c'])` devolvendo Buffer e `fs.writeFileSync` do Buffer. Motivos medidos no projeto: no Windows o `^` de `329f324e^` e consumido por cmd.exe (agente-cientifico.md secao 6.5), por isso use o blob ou o SHA do pai por extenso; `>` do PowerShell recodifica; `git config core.autocrlf` -> true neste repositorio, e checkout converteria fim de linha (cat-file nao converte). (2) Conferir sha256 e tamanho do arquivo gravado contra o criterio (1) e contra as seis testemunhas. (3) Chamar `artefatoOutboxConcluida` sobre o caminho real e publicar a saida literal (antes de `concluida` o esperado e objeto nao nulo com `mutable: true` e o estado corrente; null e morte). (4) Fixture do criterio (3), em pasta descartavel FORA do repositorio: raiz minima com copia desta tarefa em estado `concluida` (so na copia), o arquivo na outbox dela, e uma tarefa consumidora cujo manifesto cite `research/tarefas/<id>/outbox/codigo-recuperado/m2_ec_logdetrend.cpp`; rodar `montar-contexto.js plan` e `build` com `--project-root` na fixture; publicar comando, saida e o sha256 do arquivo congelado. Declare o que a fixture tem de diferente do repositorio real. (5) outbox/resultado.md com: comando e saida de cada passo, blob, commit pai por extenso, sha256, bytes, linhas, o que NAO foi medido e o limite do que afirma; e a frase exata que o diretor pode usar em `--reason` ao transitar T-089 e T-104 (caminho da outbox).

NAO FACA. Nao escreva em fontes-legadas/ nem em research/migracao/propriedade.md (escrita na raiz legada e do dono; OP-813 cita escalada-ao-dono.md secao 1 item 2). Nao altere um byte do programa: nao normalize fim de linha, nao acrescente cabecalho research-meta DENTRO do .cpp (se o portao exigir cabecalho, use sidecar .meta.md e registre; se o portao recusar o arquivo sem alteracao de bytes, bloqueie com a saida). Nao reescreva, nao corrija, nao compile e nao execute o programa: medir theta e de T-089. Nao recupere nenhum outro arquivo: os quatro artefatos de T-193/OP-768 sao citados por claim (C-083, C-044) e os 43 de RES-T-141 secao 3(c) sao decisao do dono. Nao transite, nao desbloqueie e nao remonte T-089, T-104 nem T-193: e ato do diretor depois desta tarefa `concluida`. Nao encerre OP-576 nem OP-813. Nao execute git que altere arvore ou historico (so leitura: cat-file, show, rev-parse, ls-tree, log). Nao deixe a fixture dentro do repositorio. Nao use `grep -i -F` juntos.

Criterio de aceitacao: o arquivo existe em outbox/codigo-recuperado/m2_ec_logdetrend.cpp com sha256 bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a e 13510 bytes, conferido por comando publicado; `artefatoOutboxConcluida` sobre o caminho real nao devolve null; a fixture mostra `build` congelando o arquivo com o mesmo sha256 a partir da outbox de tarefa concluida, OU a entrega declara `build` nao medido e entrega a conferencia a etapa 0 de T-089; `git status --short fontes-legadas research/migracao` sem linha desta tarefa; a entrega declara o que mediu, o que nao mediu e o limite do que afirma.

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
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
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
| research.ferramentas.montar-contexto | research/ferramentas/montar-contexto.js | c0b00150502d5113080f4fdd848c130ae8bf08147d6105eb4bd87634da7130a4 | entrada (c) da tarefa: ferramenta sob medicao (artefatoOutboxConcluida, resolveSources, plan, build); fotografia da versao exercitada |  |
| T-173 | research/tarefas/T-173/tarefa.md | ee07c2b4c33a8f8a139daccc64aad8ba9b2628eaec1a5abeeafbbd2e42420974 | entrada (d) da tarefa: contrato do precedente do mesmo ato (extracao byte a byte do git para a outbox) |  |
| artefato:T-173:auditoria_r_crivo.cpp | research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/auditoria_r_crivo.cpp | 62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968 | entrada (d) da tarefa: artefato .cpp do precedente, em outbox de tarefa concluida |  |
| T-173-pedido-restauracao-auditoria-r-crivo | research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/pedido.md | 76ff90e74f996f27a95e2e74b2d82022e9a643278f9769d7d45cfffa1be638cd | entrada (d) da tarefa: dossie do precedente |  |
| OP-813 | research/oportunidades/OP-813-t-089-e-t-104-nao-destravam-por-reescopo-do-diretor-o-contra.md | a8687f3dcc2f40278972dccf82bae5ad0fa48bfc51afa05f4f22204ada3fd5c2 | oportunidade de origem, com a tabela de medicoes do diretor e a decisao do planejador |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/metadata.js | dependencia estatica de research/ferramentas/montar-contexto.js; nao e objeto da medicao; exercitada por execucao, nao por leitura |
| research/ferramentas/papeis.js | dependencia estatica de research/ferramentas/montar-contexto.js; nao e objeto da medicao; exercitada por execucao, nao por leitura |
| research/ferramentas/propriedade.js | dependencia estatica de research/ferramentas/montar-contexto.js; nao e objeto da medicao; exercitada por execucao, nao por leitura |
| research/ferramentas/tarefas.js | dependencia estatica de research/ferramentas/montar-contexto.js (resolveWithin, taskContractDigest); 106427 bytes (`wc -c research/ferramentas/tarefas.js`, 2026-10-02); nao e objeto da medicao; exercitada por execucao, nao por leitura |
| lib/legado.js | dependencia estatica de research/ferramentas/montar-contexto.js (RAIZES); nao e objeto da medicao; exercitada por execucao, nao por leitura |
| blob git 7f3d13b21bc59742e64b9cf61d11fdd0bc10106c (4dcad5c430476578a5aa6779f8776a7ff8592e62:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp) | entrada (a): OBJETO da tarefa, nao fonte do bundle. Nao e arquivo do disco e nenhuma raiz o resolve. A execucao o le por `git cat-file blob` (so leitura), como o contrato nomeia com blob e sha256 antes do congelamento (secao SOBRE LER O GIT NA EXECUCAO; precedente T-173 Entrega 1). Na etapa 0 foi conferido uma vez: `execFileSync('git',['cat-file','blob','7f3d13b2...'])` em node -> 13510 bytes, sha256 bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a, 0 CR, 337 LF (2026-10-02 22:38 UTC); e `git cat-file blob 7f3d13b2... | wc -c -l` -> 337 linhas, 13510 bytes |
| research/tarefas/T-087/bundle/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp e o mesmo caminho em T-090, T-093, T-096, T-097, T-104 | entrada (b): as seis testemunhas do criterio de morte (1). Nao congelaveis: por leitura de resolveSources, caminho sob bundle/ de outra tarefa nao e outbox, nao tem research-meta e nao esta em raiz legada (OP-813 linha 4 mediu null em artefatoOutboxConcluida). A execucao as le NO LUGAR, sem escrita e somente por sha256 e tamanho, porque o criterio de morte (1) as nomeia por caminho. Nao medidas na etapa 0 |
| fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp | arquivo ausente da raiz legada (contrato: `test -e` -> ausente); `grep -c 'm2_ec_logdetrend\.cpp' research/migracao/propriedade.md` nao foi rodado com esse padrao na etapa 0: `grep -n m2_ec_logdetrend research/migracao/propriedade.md` -> 2 linhas (242 e 243), ambas de resultados_m2_ec_logdetrend*.md, nenhuma do .cpp. A tarefa proibe escrever ali |
| research/tarefas/T-173/outbox/ (resultado.md, pre-registro.md, censo-citacoes-registry/, gerador/) | resto da outbox do precedente (`ls research/tarefas/T-173/outbox/*`): censo de citacoes e gerador, que sao a Entrega 2 de T-173 e nao o ato de extracao; a entrada (d) do contrato nomeia so tarefa.md e restauracao-auditoria-r-crivo/ |
| research/revisoes/RC-T-173-*.md e RC-T-173-r2-*.md | pareceres contra T-173 (`ls research/revisoes` filtrado por T-173 -> 2 pareceres); pelos titulos tratam do placar de 329f324e e de constante literal em derivados.js, isto e, da Entrega 2 (censo), nao do .cpp extraido; nao lidos alem do titulo |
| research/testes/operacao.test.js | 412364 bytes (`wc -c research/testes/operacao.test.js`, 2026-10-02), nao cabe com o resto no teto de 1000000. Lidas na etapa 0 as linhas 2725-2800: o teste 'OP-174' ja exercita mountContext com .py e .csv em outbox de tarefa concluida numa fixture sintetica; nao ha caso com .cpp nem com os bytes deste arquivo. Serve de receita da fixture; nao e executado nem editado |
| research/tarefas/T-089/, research/tarefas/T-104/, research/tarefas/T-193/ | tarefas bloqueadas que esta entrega destrava ou cita; a tarefa manda NAO transitar, desbloquear nem remontar; nao sao fonte |
| research/oportunidades/OP-576-*.md, OP-768-*.md e research/tarefas/T-141 (RES-T-141) | causa-mae e vizinhas; a tarefa manda nao encerrar OP-576 nem OP-813 e nao recuperar outro arquivo; o que importa delas esta transcrito em OP-813 (congelada) |
| research/oportunidades/OP-786-*.md, OP-814-*.md, OP-815-*.md | chegaram na ordem do despertar (OP-786 por papel_alvo declarado, `estado: recusada`; OP-814 e OP-815 por 'cita ferramenta ou artefato desta ordem'); pelos titulos tratam de nome de subator em despertar.js e de T-080/T-082; fora do escopo |
| portao de precedencia (papel secao 0.2) | nao rodado: a secao vale para tarefa que afirme novidade; esta e de plataforma, nao afirma resultado cientifico e nao toca claim (planejador: `grep -c m2_ec_logdetrend fontes-legadas/brain/REGISTRY.md` -> 0, transcrito de OP-813, nao remedido aqui) |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
