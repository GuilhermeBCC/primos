---
id: montagem:T-167:5875bcd9-fa61-43c2-9d3b-c8e13a265cbc
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-07
atualizado_em: 2026-09-07
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-167
papel: agente-cientifico
tarefa_sha256: a11f2cde6094fdb10a020cda70a6f7cb384801d98d1a22e99c9e80c83300277c
tarefa_contrato_sha256: 48f22f4b4d4ca549865442cd7ae1e41ed9b8dae107504a1a306ea82126344f9f
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-167

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a-.md (OP-651). Por que vale: **Quem escreve o campo `estado` de uma oportunidade, medido em 2026-09-07** com Custo estimado pela oportunidade: **A medicao e barata; o que e caro e a decisao, e ela nao e de quem registra.** Este item NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A tarefa derivada **falha** se:  1. a reproducao por caminho proprio **nao** confirmar a faixa: se `orfas` vier abaixo de 10 ou    se qualquer uma das 15 listadas tiver, no disco daquele dia, tarefa vinculada em estado    **nao** terminal, a medicao central caiu e o item volta ao diretor em vez de crescer; 2. for encontrado **um** dos tres refutadores do enunciado — escrita automatica do `estado` da    oportunidade de origem na transicao terminal, portao que a exija, ou varredura de alcance    geral que falhe por causa do par. Achar qualquer um deles **encerra** este item por engano    de premissa, e isso e desfecho legitimo; 3. a entrega **decidir** qual estado e o certo em vez de instruir a decisao: escolher entre    `encerrada`, `aceita`, `aberta` ou estado novo muda a secao 5 de    `research/governanca/protocolos/oportunidades.md`, que e norma, e norma e do dono. Entrega    que a altera sem decisao do dono falhou, mesmo que o conserto funcione; 4. a entrega mexer em `OP-626`, `OP-632`, `RC-T-159-r2` ou `T-161` para "arrumar o rotulo" antes    de a decisao 1 existir. `OP-626` e o caso vivo que este item protege, nao o que ele conserta. ORCAMENTO DECLARADO (o criterio nomeia faixa): O criterio de morte nomeia **faixa** (a contagem de orfas), entao a conta vai declarada. | item | conta | resultado | |---|---|---| | taxa do gerador desta OP | 3 execucoes cronometradas em 2026-09-07: 249, 241, 225 ms | **~0,25 s/rodada** | | reproducao do numero central | 1 rodada | ~0,25 s | | reproducao mais leitura dos 15 documentos citados | `15 x ~2 s` de leitura | ~30 s | | levantamento dos 9 sem classificar por um terceiro caminho | leitura dirigida, 9 documentos | ~5 min | **Teto declarado para a parte de MEDICAO: 15 minutos de tempo de parede**, em maquina nao quiescente. Nada aqui exige GPU, rede, Ollama nem execucao de `despertar`. O custo real da tarefa derivada esta na **decisao** das tres perguntas acima, que nao tem orcamento de relogio. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

ESCOPO DESTA MONTAGEM (agente-2, etapa 0, 2026-09-07). O bundle congela DUAS coisas: (a) o codigo
que pode conter um dos tres REFUTADORES do criterio de morte 2 e que por isso e lido linha a linha
— tarefas.js (transicao terminal, TERMINAL da linha 38, portao PROJECTION_MISMATCH da linha 966),
planejar.js (a entrada automatica em em_tarefa da linha 376, `triar` e a guarda de duplicata por
titulo), oportunidades.js (o unico `encerrar`), retrospectiva.js (`medirNaoAplicado`, o unico
medidor que ja reconhece o sintoma), validar.js e despertar.js (as duas varreduras de alcance
geral do repositorio), propor.js, zeladoria.js e revisao-critica.js (os outros tres que escrevem
campo `estado:` em algum documento); e (b) os documentos que a tarefa manda LER: OP-651 com seu
.log.md, e as nove oportunidades `sem_vinculo` (OP-003 007 008 009 010 011 012 015 105) com os
nove .log.md companheiros, que sao o material do terceiro caminho de vinculo da peca 4.

O ACERVO NAO E CONGELADO, E ISSO E DECLARADO. As oportunidades de research/oportunidades/ e as
tarefas de research/tarefas/ sao o OBJETO MEDIDO, nao fonte lida: elas entram na etapa 1 por
EXECUCAO de um medidor proprio, escrito na outbox/codigo/, cuja saida vai para outbox/tabelas/.
Congela-las estouraria o teto de 1.000.000 B por varias vezes. LIMITE DECLARADO: a entrega nao
afirma nada sobre o interior de nenhum desses documentos alem do que o comando publicado mostra, e
todo numero sai carimbado com a hora, porque ha outros atores escrevendo neste repositorio na
mesma janela (o proprio item mudou de 647/15 para 653/16 durante a triagem).

O QUE ESTA TAREFA NAO FAZ, e e portao de conduta e nao medicao: nao decide qual estado e o certo
para oportunidade orfa (criterio 3 — isso muda a secao 5 de
research/governanca/protocolos/oportunidades.md, que e norma do dono); nao toca OP-626, OP-632,
RC-T-159-r2 nem T-161 (criterio 4); nao aplica o conserto; nao move o campo `estado` de
oportunidade nenhuma; nao promove claim e nao classifica.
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
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | b688137baad8a4b9521353845070149b6cc1137e5425b75cc25a58924a2f0e76 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | b05a40715a870ab759a85ba8079c4ab80660a45a37aa1b3c77be18a9c2002bd5 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| research.evidencias.oportunidade-em-tarefa-sem-desfecho | research/evidencias/oportunidade-em-tarefa-sem-desfecho.js | b342cdbb935772f0913dcee7bce2fd891695e153e5b548374843ddaa0c3e3aef | o gerador versionado de OP-651: e o objeto da AUDITORIA linha a linha da peca 1, e o alvo do medidor independente que a etapa 1 escreve para confrontar |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | 2c27f29303c9dd269b688816e9c2d479be1ec79c2ceafff80c56c77c39954c7b | refutador (a) e (b): a transicao terminal e onde uma escrita automatica do estado da OP de origem existiria; TERMINAL (linha 38) e a lista que o gerador copiou; PROJECTION_MISMATCH (linha 966) e o portao da peca 2 |  |
| research.ferramentas.planejar | research/ferramentas/planejar.js | b3ee4cf2f3abbac309b266194d5f54962331fd13fda9bf79dc8b880a0b09595a | a UNICA entrada automatica em em_tarefa (linha 376, marcarEmTarefa); triar (linha 222) e a guarda de duplicata por titulo; lerOportunidades e de onde sai o campo titulo que a guarda le |  |
| research.ferramentas.oportunidades | research/ferramentas/oportunidades.js | 1d69b0004e0c48e5560bd2e7b1c5452b5541a9250ea989956468eb8405f1afa2 | o unico encerrar (linha 365) e a projecao renderQueue que junta aceita com em_tarefa na mesma secao; onde a saida da maquina de estados existiria se existisse |  |
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | 840ed268f04cb904604c2b344fa43a98344c4927a74ec5d4ea9c18b697e57bf2 | medirNaoAplicado (linhas 969-1009): o unico medidor do acervo que ja reconhece o par OP em_tarefa mais tarefa terminal, com o filtro MARCA e o limite declarado nas linhas 866-870 |  |
| research.ferramentas.validar | research/ferramentas/validar.js | 95cfa1e6d19025b7c6a2ea43b09b02e62455d09b9cb8757d8e0c470cedfd1b89 | refutador (c): a varredura de alcance geral que npm run research:preflight executa. Se alguma regra dela falhasse por causa do par, o enunciado de OP-651 cairia |  |
| research.ferramentas.despertar | research/ferramentas/despertar.js | 2b9b752ad024ec6d84c480764169b1ed8981e9df407460115a75dc66f048689d | refutador (b) e (c): a segunda varredura de alcance geral e a que tem portoes (muro, BLOQUEIO_AINDA_ABERTO). Le estado de oportunidade nas linhas 84, 569, 576, 595 e 661 — precisa ser lido para dizer se le a de ORIGEM ou so a causadora de bloqueio |  |
| research.ferramentas.propor | research/ferramentas/propor.js | 8079505618d555225da93659af0a1dd5549516b96e5e54f4d48f1e12a10d5f4c | le estado de oportunidade (linhas 170, 178, 203) em recusasCondicionaisSuperadas; entra para eu poder afirmar, por leitura e nao por grep, se essa varredura alcanca o par ou so o gate de recusa condicional |  |
| research.ferramentas.zeladoria | research/ferramentas/zeladoria.js | fd6e2fb8c37c0338d27867f3f279bdf1ecca5d459f781fcef948b1b9f05d4d1e | um dos cinco arquivos que o grep de OP-651 devolve escrevendo estado:; o item afirma que ele escreve ITEM DE ZELADORIA e nao oportunidade, e essa afirmacao precisa de leitura para ser confirmada ou derrubada |  |
| research.ferramentas.revisao-critica | research/ferramentas/revisao-critica.js | a803da658d18f223acfdf43cab86396205ba3572122894168a2548cf745a8c3d | o outro dos cinco; o item afirma que ele escreve PARECER e nao oportunidade — mesma razao da linha acima |  |
| OP-651 | research/oportunidades/OP-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a-.md | eb33701d06546348c2ccfb921ee242507ec64bd4fb87ed45615d5c487610ee6e | a oportunidade de origem, inclusive a secao Decisao do planejador (escopo das cinco pecas) e a secao O que NAO se sustenta, que lista o que o zelador declarou nao ter medido |  |
| research.historico.oportunidades-op-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a- | research/oportunidades/OP-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a-.log.md | 9bb877725b123151f563ae19b09e081c6a000965b6f46dfb6c46e5b6e24eb6f1 | o historico da OP de origem: mostra o carimbo que planejar.js:395 grava, que e o caminho B de vinculo do gerador |  |
| OP-003 | research/oportunidades/OP-003-duas-causas-distintas-para-o-mesmo-sobreajuste-de-w3.md | c110e598c9c2db0ea91f541032cb9bead6533676f56dfc1201420d44a4c49e96 | peca 4: uma das nove sem_vinculo; leitura dirigida atras de um TERCEIRO caminho de vinculo que nao seja o campo oportunidade: dos eventos (descartado por registrar bloqueio, nao origem) |  |
| research.historico.oportunidades-op-003-duas-causas-distintas-para-o-mesmo-sobreajuste-de-w3 | research/oportunidades/OP-003-duas-causas-distintas-para-o-mesmo-sobreajuste-de-w3.log.md | da155de985b9d112b80e3b9f93ce03ecac47c47536b1837d2cb6c9027e82e31a | peca 4: o .log.md companheiro, onde um carimbo de encaminhamento apareceria se existisse |  |
| OP-007 | research/oportunidades/OP-007-c-020-confirmado-no-registro-sem-evidencia-que-sustente-qual.md | 04c5c3a7c2608d7b395f81e364a7ece8b32f2fbccbd480676cacaa5aeaa5f283 | peca 4: uma das nove sem_vinculo |  |
| research.historico.oportunidades-op-007-c-020-confirmado-no-registro-sem-evidencia-que-sustente-qual | research/oportunidades/OP-007-c-020-confirmado-no-registro-sem-evidencia-que-sustente-qual.log.md | 42fd1193a8e415a312da26cefb866f0692694fe67dfdebc16bf63ac97effb442 | peca 4: o .log.md companheiro |  |
| OP-008 | research/oportunidades/OP-008-c-041-cita-script-que-nao-alcanca-a-escala-que-o-claim-afirm.md | 5531bac9b78947f81cd27190e23b3dff431df1aa30a2fd7e9787c13997daeb3a | peca 4: uma das nove sem_vinculo |  |
| research.historico.oportunidades-op-008-c-041-cita-script-que-nao-alcanca-a-escala-que-o-claim-afirm | research/oportunidades/OP-008-c-041-cita-script-que-nao-alcanca-a-escala-que-o-claim-afirm.log.md | 1ee497addc6ed3cfa51a4bbbac976dce4710e1b7f61204788c358dafd8dee33c | peca 4: o .log.md companheiro |  |
| OP-009 | research/oportunidades/OP-009-c-097-empacota-equivalencia-e-barreira-espectral-num-claim-s.md | d942a4ba6f835fe86e99a6f715ecab6abe8ad57a663aae336d0545acaa542984 | peca 4: uma das nove sem_vinculo |  |
| research.historico.oportunidades-op-009-c-097-empacota-equivalencia-e-barreira-espectral-num-claim-s | research/oportunidades/OP-009-c-097-empacota-equivalencia-e-barreira-espectral-num-claim-s.log.md | ef1737634f9a29322ace47bca863a9babf15a8444b9b39c8208818d229f98bd4 | peca 4: o .log.md companheiro |  |
| OP-010 | research/oportunidades/OP-010-c-043-cita-como-evidencia-um-script-que-refuta-o-proprio-cla.md | 768b431aeacd68deee9c067ac4d8ce3c5fa8c060fb5a7c5a08c77cf16e49c810 | peca 4: uma das nove sem_vinculo |  |
| research.historico.oportunidades-op-010-c-043-cita-como-evidencia-um-script-que-refuta-o-proprio-cla | research/oportunidades/OP-010-c-043-cita-como-evidencia-um-script-que-refuta-o-proprio-cla.log.md | 9681c9597a7ba7b114a4825ead7524484c962d5497b3ab0085c82879290d8385 | peca 4: o .log.md companheiro |  |
| OP-011 | research/oportunidades/OP-011-10-das-13-retratacoes-nao-tem-claim-que-se-declare-retratado.md | 5ad63898052b2f0d5c30df463c34298a17c5ac5149db20c188eab78649591f40 | peca 4: uma das nove sem_vinculo |  |
| research.historico.oportunidades-op-011-10-das-13-retratacoes-nao-tem-claim-que-se-declare-retratado | research/oportunidades/OP-011-10-das-13-retratacoes-nao-tem-claim-que-se-declare-retratado.log.md | 98d7efabdf8a9857331c6898af4859825754b24b89b4fe42b669da058b8fa05b | peca 4: o .log.md companheiro |  |
| OP-012 | research/oportunidades/OP-012-f-08-tem-7-claims-na-espinha-e-nenhum-documento-de-fronteira.md | 66c82140e6a3be6b4c4cdffbd20242fa04ed3c129a936f3a5680d7250a4dd5bf | peca 4: uma das nove sem_vinculo |  |
| research.historico.oportunidades-op-012-f-08-tem-7-claims-na-espinha-e-nenhum-documento-de-fronteira | research/oportunidades/OP-012-f-08-tem-7-claims-na-espinha-e-nenhum-documento-de-fronteira.log.md | 31321dce9ea83313cdb4e39db6b006f88c1dfb0fc3990be6c777cbb14e38c65e | peca 4: o .log.md companheiro |  |
| OP-015 | research/oportunidades/OP-015-auditoria-conclui-que-ambos-os-ajustes-contradizem-o-claim-m.md | 72147294d8aa0b7c3b980e769fdabed828720d3e734ed09df7c694e382a93aea | peca 4: uma das nove sem_vinculo |  |
| research.historico.oportunidades-op-015-auditoria-conclui-que-ambos-os-ajustes-contradizem-o-claim-m | research/oportunidades/OP-015-auditoria-conclui-que-ambos-os-ajustes-contradizem-o-claim-m.log.md | b4ada9a07c2b69e032213392b6454c3da34c1c849f78bdc78fc0d992a8061fa7 | peca 4: o .log.md companheiro |  |
| OP-105 | research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md | 8736cea7daaeb893208220a8a281d6c906fcbf1560dfa3f80b21a5207fb5230e | peca 4: a nona sem_vinculo, e a mais recente das nove |  |
| research.historico.oportunidades-op-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem | research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.log.md | dc005180a40220231a58136e8f772b152d6974989801c0635acfd7d279f0f117 | peca 4: o .log.md companheiro |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/metadata.js | dependencia estatica de um dos arquivos congelados, EXERCITADA POR EXECUCAO e nao por leitura: o medidor da etapa 1 roda require de verdade sobre esses modulos e o que eles fazem aparece na saida. Congela-los somaria mais de 200 KB sem mudar nenhuma decisao desta tarefa. LIMITE DECLARADO: a entrega nao afirma nada sobre o INTERIOR deles. |
| research/ferramentas/papeis.js | dependencia estatica de um dos arquivos congelados, EXERCITADA POR EXECUCAO e nao por leitura: o medidor da etapa 1 roda require de verdade sobre esses modulos e o que eles fazem aparece na saida. Congela-los somaria mais de 200 KB sem mudar nenhuma decisao desta tarefa. LIMITE DECLARADO: a entrega nao afirma nada sobre o INTERIOR deles. |
| research/ferramentas/lease.js | dependencia estatica de um dos arquivos congelados, EXERCITADA POR EXECUCAO e nao por leitura: o medidor da etapa 1 roda require de verdade sobre esses modulos e o que eles fazem aparece na saida. Congela-los somaria mais de 200 KB sem mudar nenhuma decisao desta tarefa. LIMITE DECLARADO: a entrega nao afirma nada sobre o INTERIOR deles. |
| research/ferramentas/historico.js | dependencia estatica de um dos arquivos congelados, EXERCITADA POR EXECUCAO e nao por leitura: o medidor da etapa 1 roda require de verdade sobre esses modulos e o que eles fazem aparece na saida. Congela-los somaria mais de 200 KB sem mudar nenhuma decisao desta tarefa. LIMITE DECLARADO: a entrega nao afirma nada sobre o INTERIOR deles. |
| research/ferramentas/evidencia.js | dependencia estatica de um dos arquivos congelados, EXERCITADA POR EXECUCAO e nao por leitura: o medidor da etapa 1 roda require de verdade sobre esses modulos e o que eles fazem aparece na saida. Congela-los somaria mais de 200 KB sem mudar nenhuma decisao desta tarefa. LIMITE DECLARADO: a entrega nao afirma nada sobre o INTERIOR deles. |
| research/ferramentas/labs.js | dependencia estatica de um dos arquivos congelados, EXERCITADA POR EXECUCAO e nao por leitura: o medidor da etapa 1 roda require de verdade sobre esses modulos e o que eles fazem aparece na saida. Congela-los somaria mais de 200 KB sem mudar nenhuma decisao desta tarefa. LIMITE DECLARADO: a entrega nao afirma nada sobre o INTERIOR deles. |
| research/ferramentas/artefatos-aposentados.js | dependencia estatica de um dos arquivos congelados, EXERCITADA POR EXECUCAO e nao por leitura: o medidor da etapa 1 roda require de verdade sobre esses modulos e o que eles fazem aparece na saida. Congela-los somaria mais de 200 KB sem mudar nenhuma decisao desta tarefa. LIMITE DECLARADO: a entrega nao afirma nada sobre o INTERIOR deles. |
| research/ferramentas/propriedade.js | dependencia estatica de um dos arquivos congelados, EXERCITADA POR EXECUCAO e nao por leitura: o medidor da etapa 1 roda require de verdade sobre esses modulos e o que eles fazem aparece na saida. Congela-los somaria mais de 200 KB sem mudar nenhuma decisao desta tarefa. LIMITE DECLARADO: a entrega nao afirma nada sobre o INTERIOR deles. |
| research/ferramentas/montar-contexto.js | dependencia estatica de research/ferramentas/tarefas.js e a ferramenta que produz ESTE bundle. Nao e objeto da tarefa: ela nao escreve, nao le e nao varre research/oportunidades/ atras de estado. LIMITE DECLARADO: nao afirmo nada sobre o interior dele. |
| research/migracao/propriedade.md | consultado na etapa 0 (secao 0.1 do papel) e excluido do bundle por orcamento: 196.083 B, 40,2% dos 487.612 B do plano automatico. NENHUMA fonte desta tarefa e entidade cientifica — todas vem de research/ferramentas, research/evidencias, research/governanca, research/oportunidades e research/schemas, e nenhuma vem da raiz legada fontes-legadas/. Nao ha conflito de propriedade a resolver e nao ha dual-write possivel. A consulta fica registrada em prova-contexto.md, e o hash-pin do arquivo continua sendo calculado por mountContext. |
| research/oportunidades/ (as demais oportunidades) e research/tarefas/ (as tarefas) | OBJETO MEDIDO, nao fonte lida. Entram na etapa 1 por EXECUCAO do medidor proprio da outbox, cuja saida vai para outbox/tabelas/. Congela-los estouraria o teto de 1.000.000 B em varias vezes. LIMITE DECLARADO: a entrega nao afirma nada sobre o interior de nenhum desses documentos alem do que o comando publicado mostra, e cada numero sai carimbado com a hora da medicao. |
| research/oportunidades/OP-626-*, research/oportunidades/OP-632-*, research/revisoes/RC-T-159-r2-* e research/tarefas/T-161/ | excluidos DE PROPOSITO pelo criterio de morte 4 da tarefa, que proibe mexer neles. Nao lidos e nao congelados para que nenhuma afirmacao desta entrega dependa do conteudo deles. Eles aparecem apenas como IDs nas contagens agregadas do medidor, do mesmo jeito que qualquer outra OP do acervo. |
| research/ferramentas/painel/quadro.js e research/ferramentas/painel/servidor.js | candidatos a refutador (c) descartados na etapa 0 por comando, e nao por opiniao: grep -rn sem_tarefa_viva research/ --include=*.js mostra que o unico cruzamento estado-x-tarefa do painel e sobre LAB (l.estado_lab, l.tarefas_vivas), nao sobre oportunidade; e grep -rn oportunidade research/ferramentas/painel/*.js devolve so leitura por estado para renderizar coluna. LIMITE DECLARADO: descartados por essas duas saidas, nao por leitura integral. |
| research/testes/operacao.test.js | 379.538 B, 78% do plano automatico sozinho. A parte relevante (o teste de medirNaoAplicado, linhas 2476-2512) foi lida na etapa 0 e o que ela prova esta transcrito em prova-contexto.md: o teste exercita PROSA (assert.match sobre r.itens[0].situacao), nao transicao de estado nem portao. LIMITE DECLARADO: o resto do arquivo nao foi lido. |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
