---
id: montagem:T-334:6768f2ed-cae6-4a12-82a9-afa778f4052a
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-12-21
atualizado_em: 2026-12-21
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-334
papel: agente-cientifico
tarefa_sha256: 9baff0703f40d9e82d0cd07819298799b5f4e1213d489c43c44daecd47c05800
tarefa_contrato_sha256: 63e3befda2faf6a59fb534f25c3b606b7e057b83efbec4c08090ac70a9990c44
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-334

## Instrucoes

Proposta pelo executor de T-333, confirmada por sub-wf1221-27. Contrato (tarefa.md, copiado): dar IC95 para o relogio da arvore de C500.9 (alvo 73) por amostragem estratificada por nivel a e faixa de |S| (ou sonda com importancia proporcional a |S|), depois de reproduzir o tamanho exato de 22983 nos de G(120;0,9, semente 20261221) com aRaiz 33. CRITERIO DE MORTE: o estimador erra o tamanho exato de 22983 nos por mais de 10 por cento ou o deixa fora do IC95 com 20000 sondas (o estimador de T-333 errou -96,47 por cento); ou, passando o gate, a meia largura do IC95 do tamanho de C500.9 passa de 50 por cento. NAO promover claim e nao escrever em legacy/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

ETAPAS (da montagem; o contrato nao muda). Tudo sob research/tarefas/T-334/: leia so o bundle (bundle/arquivos/...) e escreva so na outbox. Entradas no bundle: T-333 (resultado.md com o gate reprovado e o diagnostico; codigo sonda.js com processaNo verbatim, worker, preparar, gerarAleatorio e enumerar; theta-escala.js; conferir-copia.js), T-332 (resultado.md; arvore-c500.js, theta-escala.js, calib-theta.js), a instancia C500.9.clq (fontes/fontes-t332/), fronteira.md e arvore-c1000-2026-12-03.md do lab, OP-1098. Os scripts de T-333 nao rodam no lugar: copie para outbox/codigo/ (processaNo verbatim, conferido por extrair-declaracao-js.js; theta-escala.js sem edicao salvo o id) e declare por sha256. (1) PRE-REGISTRO antes de qualquer rodada do estimador novo, em outbox/tabelas/preregistro.txt: o estratificador (nivel a x faixa de |S|), a largura da faixa, a regra de escolha do representante, o numero de replicas, as sementes, a formula do intervalo e a regra de aprovacao do gate; declare tudo que ja foi visto antes (o exato de 22983 nos e do gate; o desempenho da sonda simples). NAO ajuste estratificador, largura nem replicas depois de ver o gate ou o intervalo da C500.9. (2) GATE antes da estimativa principal: G(120;0,9, semente 20261221) aRaiz 33, EST0=0 EST1=0 MARGEM 0.5 ITMAX 3000 R 40 K 140 (as de T-333): o tamanho exato e 22983 nos (theta 108, falhou 1883, grande 90, dsatur 870, livre 20032), custo 140560 ms (T-333, resultado.md e gate-enumeracao); o estimador novo roda com o orcamento declarado (comparavel a 20000 sondas em processaNo nao triviais) e passa se o exato esta no IC95 e o erro relativo da media <= 10 por cento. Se nao passar, a tarefa morre e o numero medido e registrado; nao ha estimativa principal. (3) Estimativa principal: C500.9, ALVO 73 (aRaiz 71, 500 raizes), EST0=41.77 EST1=0.0925 ITMAX=3000 R=40 K=140 MARGEM=0.5 (as do piloto de T-332), em 11 workers; declare carga da maquina e CPU somada sobre parede (agente-cientifico.md secao 5); IC95 do tamanho e do relogio em 11 workers (soma dos custos / 11) com a cauda declarada; compare a meia largura relativa com 50 por cento; compare o relogio com 400 h so como contexto (criterio (a) de T-333, nao e de morte aqui) e com a faixa de T-332 (82 a 723 h). (4) Nao promova, nao altere C-114 nem as copias de T-332/T-333, nao escreva em research/evidencias/ nem em fontes-legadas/; nao afirme omega(C500.9) <= 72 nem teto novo.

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
| research.tarefas.T-332.outbox.resultado | research/tarefas/T-332/outbox/resultado.md | ab9a971369ffeddb25f81f7a514cfb1ea36671a194218cc03f6fd3b7163888ed | resultado de T-332: projecao 82 a 723 h, desenho A/B, piloto, calibracao (concluida, imutavel) |  |
| research.tarefas.t-332.outbox.codigo.arvore-c500 | research/tarefas/T-332/outbox/codigo/arvore-c500.js | 40dbb755fdd61523cef476009bfcc068d89c5627aee26ede721c462eb6e52805 | driver da arvore primeiro-vertice com processaNo (decisoes livre/dsatur/grande/theta/falhou); NAO editar no lugar, copiar |  |
| research.tarefas.t-332.outbox.codigo.theta-escala | research/tarefas/T-332/outbox/codigo/theta-escala.js | 922d7a4fa95b8bca2488f60fe9242692257853824be30f61011a801acf1edc50 | theta com Cholesky, dsatur, induzido, lerDimacs, tetoTheta (require de arvore-c500.js) |  |
| research.tarefas.t-332.outbox.codigo.c500-amostra-custo | research/tarefas/T-332/outbox/codigo/c500-amostra-custo.js | 0b91650a50c4738f8a95081b89b84224fc6ed70f0dd772a9e270691bd5fd6314 | amostra de custo por celula (a, |S|): modelo do harness de workers |  |
| research.tarefas.t-332.outbox.codigo.calib-theta | research/tarefas/T-332/outbox/codigo/calib-theta.js | 5a7a1d518b1f15baa72e2acd0373e6fc4db2f51a4feeec3db5c2ce9562d0c262 | calibracao do lambda por tamanho |  |
| research.tarefas.t-332.outbox.codigo.c500-contar | research/tarefas/T-332/outbox/codigo/c500-contar.js | 4c357d1952611b0bd358f0d6876da714bbba59371cf649daaad473adf03d17cc | contagem de nos sem theta (interpolacao de 9 pontos) que a sonda substitui |  |
| research.tarefas.t-332.outbox.codigo.c500-projetar | research/tarefas/T-332/outbox/codigo/c500-projetar.js | d16a0aebdf99f83102f08ce96c40f5e69bdf0cac355a3204fddcb73a85167dd5 | projecao por celula (desenho A) de T-332 |  |
| research.labs.clique-maximo-espacos.experimentos.theta-escala | research/labs/clique-maximo-espacos/experimentos/theta-escala.js | 44d70087d4dada1c6758dbaa28cdcf26e2399800b14fddba0f3c62625e781cac | theta com Cholesky do lab (require de arvore-c1000-conferir.js; copiar, nao editar) |  |
| research.labs.clique-maximo-espacos.experimentos.arvore-c1000-conferir | research/labs/clique-maximo-espacos/experimentos/arvore-c1000-conferir.js | cc914b2df483a9c15412bf4aecd4f19a39869a39fd5fc2a86381cbc828b21c00 | conferencia estrutural do lab (modelo) |  |
| OP-1098 | research/oportunidades/OP-1098-o-driver-arvore-c1000-js-e-a-variante-arvore-c500-js-guarda-.md | 8ee03f7a71353eb1218e312bd64a13bf3f83ed4f3d562766fd4e08641f4dd717 | OP-1098: o driver guarda a fila inteira em memoria; contexto da rodada longa seguinte |  |
| fonte-externa.fontes-t332-c500-9-clq | fontes/fontes-t332/C500.9.clq | 333fd5b53f980fdf531c653d81fc31315cc8e0161ab6914010e869a561926cd0 | instancia C500.9 (DIMACS, 500 vertices, 112332 arestas), copia verbatim com sidecar |  |
| research.labs.clique-maximo-espacos.arvore-c1000-2026-12-03 | research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md | 406245464f941e7d0b7a8fbab586617b9c58b3786d0c3b8b45b3752db19fe2c4 | relatorio da arvore de C1000.9: metodo e custo (modelo) |  |
| research.labs.clique-maximo-espacos.fronteira | research/labs/clique-maximo-espacos/fronteira.md | 89684aaa5cc167689ec2f31c52810d8af3e030f0208acf166ca6a16dd136ff0c | delta alvo C500.9 <= 72 e melhor resultado publicado |  |
| research.tarefas.T-333.outbox.resultado | research/tarefas/T-333/outbox/resultado.md | a8fb479ffa5fcb60426c35ea59968651f507df6aa32a8ed5c7b14f4a37b5bed5 | resultado de T-333: gate (c) reprovado, -0,9647, diagnostico, cauda (falhou, imutavel) | falhou |
| research.tarefas.t-333.outbox.codigo.sonda | research/tarefas/T-333/outbox/codigo/sonda.js | ef23912af3e0fc7d02d23d3f30f52ff5dfbf223bdbde1dc9775e530530cf87d0 | sonda de Knuth de T-333: processaNo verbatim, worker, preparar, gerarAleatorio, enumerar; NAO editar, copiar | falhou |
| research.tarefas.t-333.outbox.codigo.theta-escala | research/tarefas/T-333/outbox/codigo/theta-escala.js | 9cbedaba0884a08286065cce25259a6fe944559a425d9d795e7b38458d81801d | copia de theta-escala.js de T-332 com id trocado (diff so linha 2) | falhou |
| research.tarefas.t-333.outbox.codigo.conferir-copia | research/tarefas/T-333/outbox/codigo/conferir-copia.js | 67923bb0090057c0b5b184b0de8d4546f67bc8f61af8145fa093d05541c0d062 | confere processaNo por extrair-declaracao-js.js | falhou |
| research.tarefas.T-333.outbox.propostas | research/tarefas/T-333/outbox/propostas.md | 73eb4e799c27eec831a15120b16edc4df50276b6f33dc6bf224e24958795791a | proposta que originou T-334 | falhou |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-333/outbox/tabelas/*.txt (preregistro, gate-enumeracao, gate-sondas, diagnostico-a34) | saidas de T-333 sem cabecalho research-meta nem sidecar; os numeros que governam esta tarefa (22983 nos e composicao, custo 140560 ms, -0,9647, diagnostico) estao em resultado.md de T-333 (incluido) |
| research/tarefas/T-332/outbox/tabelas/*.txt e *.tsv, research/tarefas/T-332/outbox/codigo/c500-contar.js e c500-projetar.js | saidas e scripts de T-332 nao necessarios; o estimador novo mede por conta propria e a faixa 82 a 723 h esta em resultado.md de T-332 |
| research/labs/clique-maximo-espacos/ (demais notas, estado-do-lab-*, dados/C500.9.clq, experimentos/*, arvore-c1000/*.tsv) | a instancia entra por fontes/fontes-t332/ (copia verbatim, mesmo sha256); o resto nao esta nas entradas da tarefa |
| research/evidencias/brain/C-114/ | a tarefa nao toca C-114 nem o usa como premissa |
| research/oportunidades/ (OP-1009, OP-1014, OP-1015, OP-1055, OP-1080 e demais listadas pelo despertar como papel_alvo agente-cientifico) | de outras linhas (teorema de Sander, ressonador, kummer, ferramentas); leitura de titulos, nao do corpo |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| busca externa de estimadores estratificados de tamanho de arvore (Knuth 1975; Chen 1992, amostragem estratificada/heuristic sampling) | sem rede nesta etapa. [NAO LIDO]: a existencia do metodo de Chen e citada de memoria; a nao-viesabilidade do esquema (escolher o representante do estrato com probabilidade proporcional ao peso) e derivacao propria registrada no pre-registro, nao fonte. Ausencia de precedente NAO fica estabelecida e a tarefa nao afirma originalidade (AGENTS.md 2.12, 2.13). |
