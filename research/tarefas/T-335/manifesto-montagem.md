---
id: montagem:T-335:7cb0b822-7357-49ce-b317-2af4255410fa
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-12-21
atualizado_em: 2026-12-21
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-335
papel: agente-cientifico
tarefa_sha256: 2582c23542aa27c8a2ed25ae54855517d376d3cd7aaf8d2c8de8f3201996861e
tarefa_contrato_sha256: f5f4721f9034b68b38492e8c8a8e592337e405ee7a81fb67ec9e62b46bbd59be
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-335

## Instrucoes

Proposta pelo executor de T-334, confirmada por sub-wf1221-29. Motivo declarado: T-334 reprovou o gate (erro -0,9175, exato fora do IC95) com estratos por (a, faixa de |S|); em G(120;0,9) a massa da arvore vem de 3 raizes de 120 (falhou) que o estratificador por |S| nao separa das raizes theta de |S| quase igual; enumerar o topo exatamente remove essa fonte de variancia. Sem estimador que passe o gate, a faixa 82 a 723 h de T-332 segue sem medida alternativa e o prazo de 2027-01-31 depende dela; a alternativa e a rodada em profundidade com retomada por TSV (OP-1098), que mede o relogio rodando a arvore em vez de estima-lo. CRITERIO DE MORTE: o estimador erra o exato de 22983 nos por mais de 10 por cento ou o deixa fora do IC95 com orcamento de parede igual ao de T-334 (2550 s em 11 workers); ou, passando o gate, a meia largura do IC95 do tamanho de C500.9 passa de 50 por cento. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

ETAPAS (da montagem; o contrato de tarefa.md nao muda). Tudo sob research/tarefas/T-335/: leia so o bundle (bundle/arquivos/...) e escreva so na outbox. Entradas no bundle: T-334 (resultado.md com o gate reprovado e o diagnostico; codigo estrat.js com processaNo verbatim, worker, preparar, gerarAleatorio, enumerar e replicas; theta-escala.js; preregistro.txt; gate-enumeracao.saida.txt com o exato 22983 e a composicao; gate-replicas.saida.txt), T-332 (resultado.md com a faixa 82 a 723 h; arvore-c500.js, theta-escala.js, calib-theta.js, c500-contar.js, c500-projetar.js), a instancia C500.9.clq (fontes/fontes-t332/), fronteira.md e arvore-c1000-2026-12-03.md do lab, OP-1098. Scripts de T-334 nao rodam no lugar: copie para outbox/codigo/ (processaNo verbatim, conferido por extrair-declaracao-js.js; theta-escala.js sem edicao salvo o id) e declare por sha256 (LF). (1) PRE-REGISTRO antes de qualquer rodada do estimador novo, em outbox/tabelas/preregistro.txt: o nivel de corte L (ou a regra do teto de fronteira declarado ANTES), o numero de replicas por no de fronteira ou a regra de alocacao (por exemplo proporcional a um peso conhecido na fronteira, nao ao resultado das replicas), as sementes, a formula do estimador e do IC95 (variancia entre estratos somada, nao a de uma replica unica), a derivacao da nao-viesabilidade, a regra de aprovacao do gate e o orcamento de parede (igual ao de T-334: 2550 s em 11 workers); declare tudo que ja foi visto (o exato de 22983 nos e a composicao theta 108 / falhou 1883 / grande 90 / dsatur 870 / livre 20032; os 3 nos-raiz falhou de |S| 92 a 97 que carregam quase toda a arvore; o desempenho de T-333 e T-334). NAO ajuste teto, replicas nem alocacao depois de ver o gate ou o IC de C500.9. (2) GATE antes da estimativa principal: G(120;0,9, semente 20261221) aRaiz 33, EST0=0 EST1=0 MARGEM 0.5 ITMAX 3000 R 40 K 140 (as de T-333 e T-334); o estimador processa exatamente os niveis de cima, estima as subarvores da fronteira por replicas e passa se o exato 22983 esta no IC95 e o erro relativo da media <= 10 por cento; se o topo enumerado ja contem toda a arvore, o gate e vacuo e deve ser declarado como tal: nesse caso use um teto menor declarado antes. Se nao passar, a tarefa morre e o numero medido e registrado; nao ha estimativa principal. (3) Estimativa principal: C500.9, ALVO 73 (aRaiz 71, 500 raizes), EST0=41.77 EST1=0.0925 ITMAX=3000 R=40 K=140 MARGEM=0.5 (as do piloto de T-332), em 11 workers; declare carga da maquina e CPU somada sobre parede (agente-cientifico.md secao 5); IC95 do tamanho e do relogio em 11 workers (soma dos custos / 11) com a cauda declarada; compare a meia largura relativa com 50 por cento; compare o relogio com a faixa de T-332 (82 a 723 h). (4) Nao promova, nao altere C-114 nem as copias de T-332/T-333/T-334, nao escreva em research/evidencias/ nem em fontes-legadas/; nao afirme omega(C500.9) <= 72 nem teto novo.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | bb1c8ad7fd7e8113ca5ac3acd455d5bb1935b18fb97647185274e76574077ea4 | perfil normativo e papel |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | 66683541a59deed31d6fcdc3d16e0d4b0015cae4407db43a88af00a3dcbeb690 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | b74a90fa9f383bc1a723cf47833bc2024f975b5f2d4ed6644b5bfc88991a080a | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 23b7ad9b2f0a51bd2bead13256b98775738a6c041acbd987aae9707f2c285f28 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.decisoes | research/governanca/DECISOES.md | cdc1d3fe9cfbcf87486f53e8ac2c9c2e63f02b3b638b710f22574f9cbadae71b | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 78452f061e20e9311a269c522171e895e4a3d9f448068195c414d4da23f0cbad | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 3c3454204eea58fbac397f2b85fedba8a7a8e22de8b6bd284fdb1ec41159e20a | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | b243fa6f0d53744fd050779adbcc36ae1d2a60a16da6a71c613b42abd820f783 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 40ca4e852113b67a8904db074c6048afd38e0f489e3abf1938c0044015324e50 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | f8707622afcddb60350bd54864d43553bbb6654fc0529e923cbf6f3aa1651a32 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | a372087ec2deca8651aa6640d0850cec6ec89a8c59cf44ac3340ddbb1112df93 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 617579f28c8b440ce14eeebefe7e1882a0248e0872a139814f3dbce96a42b39c | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| DEC-002 | research/migracao/DEC-002-regra-dos-talvez.md | 0c1a11f42a2d058d866b78549d3b5071e748a9cf22994c0bc6b56168d28c8215 | Wikilink normativo de research/governanca/DECISOES.md |  |
| DEC-003 | research/oportunidades/DEC-003-decisao-das-oportunidades-abertas.md | 3fd616682893f955c84b0b77a7a9ff8c9011b00237a74158cbace09c12a53b7a | Wikilink normativo de research/governanca/DECISOES.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.plano-brain.v1 | research/migracao/PLANO-BRAIN.md | 9e35ffd9bd393e698d94207ce1a805fca699ac1020838f9dd6f40bc69f15a620 | Wikilink normativo de research/migracao/DEC-002-regra-dos-talvez.md |  |
| research.tarefas.t.334.outbox.resultado.md | research/tarefas/T-334/outbox/resultado.md | 4b79d068d0d27bb49867c5de718272158194a9cb6a52438cd04e20c959b31d43 | resultado de T-334: gate reprovado (-0,9175), diagnostico, o que a morte diz e nao diz | falhou |
| research.tarefas.t.334.outbox.propostas.md | research/tarefas/T-334/outbox/propostas.md | 9422a80a767ed6bb3b3e8449fedeb96c3f36616ba167aca0434143567483b5ce | proposta que originou T-335 | falhou |
| research.tarefas.t.334.outbox.codigo.estrat.js | research/tarefas/T-334/outbox/codigo/estrat.js | ec2142b563a6012a45e6c63d38146f9bf98c25e009f3be7f3b4d86c57ce4ae22 | estimador de T-334: processaNo verbatim, worker, preparar, gerarAleatorio, enumerar, replicas; copiar, nao editar no lugar | falhou |
| research.tarefas.t.334.outbox.codigo.theta.escala.js | research/tarefas/T-334/outbox/codigo/theta-escala.js | f2998b8025169495cc5487699896923ff8b0c2ed0b7aa78945df297560efe73f | copia de theta-escala.js de T-332 com id trocado | falhou |
| research.tarefas.t.334.outbox.tabelas.preregistro.txt | research/tarefas/T-334/outbox/tabelas/preregistro.txt | f932d0a43a607dc22a67aeef471dadfbdd76601840bff9393c214f2f9a2123d2 | pre-registro e errata de T-334 (modelo) | falhou |
| research.tarefas.t.334.outbox.tabelas.gate.enumeracao.saida.txt | research/tarefas/T-334/outbox/tabelas/gate-enumeracao.saida.txt | dad73c8fec9c5f3440458b2d8795593697ad39d54ca6cd609f8c167dc3bb857d | enumeracao exata do gate: 22983 nos e composicao | falhou |
| research.tarefas.t.334.outbox.tabelas.gate.replicas.saida.txt | research/tarefas/T-334/outbox/tabelas/gate-replicas.saida.txt | a5c96f0f0b8ca02519ca8aa0274f61379a3b1c21fc2ed0cc369270ce539a81cf | saida das 2000 replicas do gate de T-334 | falhou |
| research.tarefas.t.332.outbox.resultado.md | research/tarefas/T-332/outbox/resultado.md | ab9a971369ffeddb25f81f7a514cfb1ea36671a194218cc03f6fd3b7163888ed | resultado de T-332: projecao 82 a 723 h | concluida |
| research.tarefas.t.332.outbox.codigo.arvore.c500.js | research/tarefas/T-332/outbox/codigo/arvore-c500.js | 40dbb755fdd61523cef476009bfcc068d89c5627aee26ede721c462eb6e52805 | processaNo e driver da arvore de C500.9 de T-332 | concluida |
| research.tarefas.t.332.outbox.codigo.theta.escala.js | research/tarefas/T-332/outbox/codigo/theta-escala.js | 922d7a4fa95b8bca2488f60fe9242692257853824be30f61011a801acf1edc50 | theta de T-332 | concluida |
| research.tarefas.t.332.outbox.codigo.calib.theta.js | research/tarefas/T-332/outbox/codigo/calib-theta.js | 5a7a1d518b1f15baa72e2acd0373e6fc4db2f51a4feeec3db5c2ce9562d0c262 | calibracao do theta de T-332 | concluida |
| research.tarefas.t.332.outbox.codigo.c500.contar.js | research/tarefas/T-332/outbox/codigo/c500-contar.js | 4c357d1952611b0bd358f0d6876da714bbba59371cf649daaad473adf03d17cc | contagem por nivel de T-332 | concluida |
| research.tarefas.t.332.outbox.codigo.c500.projetar.js | research/tarefas/T-332/outbox/codigo/c500-projetar.js | d16a0aebdf99f83102f08ce96c40f5e69bdf0cac355a3204fddcb73a85167dd5 | projecao por celula de T-332 | concluida |
| research.labs.clique-maximo-espacos.arvore-c1000-2026-12-03 | research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md | 406245464f941e7d0b7a8fbab586617b9c58b3786d0c3b8b45b3752db19fe2c4 | relatorio da arvore de C1000.9: metodo e custo (modelo) |  |
| research.labs.clique-maximo-espacos.fronteira | research/labs/clique-maximo-espacos/fronteira.md | 89684aaa5cc167689ec2f31c52810d8af3e030f0208acf166ca6a16dd136ff0c | delta alvo C500.9 <= 72 e melhor resultado publicado |  |
| OP-1098 | research/oportunidades/OP-1098-o-driver-arvore-c1000-js-e-a-variante-arvore-c500-js-guarda-.md | 8ee03f7a71353eb1218e312bd64a13bf3f83ed4f3d562766fd4e08641f4dd717 | OP-1098: driver guarda a fila inteira em memoria; rodada longa com retomada por TSV |  |
| fontes.fontes.t332.c500.9.clq | fontes/fontes-t332/C500.9.clq | 333fd5b53f980fdf531c653d81fc31315cc8e0161ab6914010e869a561926cd0 | instancia C500.9 (DIMACS, 500 vertices, 112332 arestas), copia verbatim com sidecar |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-334/outbox/tabelas/gate-replicas.tsv | 69840 B de linhas por replica; os agregados (media, dp, IC, max, fracao) estao em resultado.md e gate-replicas.saida.txt; o executor regenera |
| research/tarefas/T-334/outbox/tabelas/diagnostico-g60-*.saida.txt e estrat-sha256-rodada-gate.txt | diagnostico de G(60) e pino do arquivo rodado; os numeros estao em resultado.md de T-334 secoes 1 e 3 |
| research/tarefas/T-334/outbox/codigo/conferir-copia.js | script de 1116 B que requer o extrator pelo caminho do bundle de T-334 (dependencia estatica fora do bundle novo); o executor escreve o proprio conferir-copia.js apontando para bundle/arquivos/research/ferramentas/extrair-declaracao-js.js, que ja esta no bundle |
| research/tarefas/T-333/ (todo o outbox) | T-333 falhou e foi superada por T-334; seus numeros relevantes (22983 nos, composicao) estao em T-334/resultado.md e gate-enumeracao.saida.txt |
| research/tarefas/T-332/outbox/tabelas/*.txt e *.tsv | saidas de T-332 nao necessarias; a faixa 82 a 723 h esta em resultado.md de T-332; o executor mede por conta propria |
| research/labs/clique-maximo-espacos/ (demais notas, estado-do-lab-*, dados/C500.9.clq, experimentos/*, arvore-c1000/*.tsv) | a instancia entra por fontes/fontes-t332/ (copia verbatim); theta-escala.js do lab e arvore-c1000-conferir.js dispensados porque a copia de T-332 (theta-escala.js) ja esta incluida e e a usada por estrat.js |
| research/evidencias/brain/C-114/ | a tarefa nao toca C-114 nem o usa como premissa |
| research/oportunidades/ (OP-1009, OP-1014, OP-1015, OP-1055, OP-1080, OP-786, OP-829, OP-833, OP-834, OP-837, OP-839, OP-845 e demais da lista do despertar) | de outras linhas (teorema de Sander, ressonador, kummer, ferramentas de migracao); lidos so os titulos, nao o corpo |
| research/tarefas/T-325, research/tarefas/T-328 | proibido tocar por ordem do orquestrador |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| busca externa de estimadores de tamanho de arvore de busca (Knuth 1975; Chen 1992, amostragem estratificada; Kilby-Slaney-Thiebaux-Walsh 2006 para estimativa de tamanho de arvore) | sem rede nesta etapa. [NAO LIDO]: citados de memoria, a nao-viesabilidade do estimador de dois estagios (enumeracao exata do topo mais media de replicas por no de fronteira, cada replica sendo estimador de Knuth nao viesado do subarvore) e derivacao propria a registrar no pre-registro, nao fonte. Ausencia de precedente NAO fica estabelecida e a tarefa nao afirma originalidade (AGENTS.md 2.12, 2.13). |
