---
id: montagem:T-325:3c2fe94b-1147-42ac-a2c5-e110f25dc857
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-12-08
atualizado_em: 2026-12-08
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-325
papel: agente-cientifico
tarefa_sha256: 6c8aa80504643942e6edf6a5bdfac83b53dcfb2f66d1f6515896baf624bdfccc
tarefa_contrato_sha256: 824aa062ced7e571b74a719d8e8dc2d4bb6f6fc38e18925b7a88bf4fa5809e11
outbox: [resultado.md, evidencia-emenda.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-325

## Instrucoes

ORIGEM: OP-1076 (origem T-324 concluida, RC-T-324 achado 1 maior, e pedido do Guilherme em chat 2026-12-07). Delta servido: research/labs/clique-maximo-espacos/fronteira.md secao 4, marco 2 (omega(C1000.9) <= 114 certificado, prazo 2027-01-31); a tarefa nao move numero, so troca a condicao H1 por condicoes conferiveis. ENTRADAS (referencie no bundle): research/evidencias/brain/C-114/evidencia.md; research/labs/clique-maximo-espacos/cholesky-ieee-sem-higham-2026-12-07.md; research/tarefas/T-324/outbox/resultado.md e outbox/codigo/; research/revisoes/RC-T-324-a-prova-resiste-e-a-cota-folga-1e4-mas-a-ponte-entre-os-nos-.md; research/labs/clique-maximo-espacos/experimentos/arvore-c1000-reexecutar.js, theta-escala.js, arvore-c1000/rodada-alvo115.tsv e seu .meta.md; research/tarefas/T-322/outbox/ (molde de rascunho); research/schemas/evidencia.schema.md; FLUXO.md secao 12. PASSOS: (1) ANTES de rodar, declarar no outbox a semente e o script que sorteia a amostra; amostra de no minimo 40 nos theta reais, estratificada: pelo menos 15 do nivel a=113, pelo menos 5 das 96 primeiras linhas do TSV (epoca do codigo denso, ambiente DENSO=1 REORT=2 JACOBI=1 ITMAX=1500 conforme o cabecalho de arvore-c1000-reexecutar.js), os 2 nos de maior m de cada nivel, e o restante sorteado; declarar quantos coincidem com os 72 nos ja reexecutados em C-114 (nao exigir disjuncao, so declarar). (2) Para cada no: node arvore-c1000-reexecutar.js <chave> no ambiente da epoca; registrar certificado, Cholesky refeita, lambda e iteracoes contra o TSV, versao do Node, CPU e sha256 do script e do TSV. Declarar o numero de nos cuja epoca de codigo nao esta no git (RC-T-324 achado 1(i)) e nao afirmar identidade de codigo para eles. (3) Refazer a conta de B sobre o m e o a reais do TSV (nao o sintetico) e citar o comando; folga/B ja foi medida por RC-T-324 e nao e gatilho de morte. (4) Redigir outbox/evidencia-emenda.md: dossie completo de C-114 com <N> = 114, H1 substituida por (E) e pela condicao de proveniencia do true, com a Proposicao escrita com a hipotese A-til finita explicita (RC-T-324 achado 2: choleskyOk([+Inf]) devolve true), H2/H3 inalteradas, e o campo tipo_mudanca proposto. Classificacao (tipo_enunciado, estado_epistemico, rigor) e proposta com justificativa, nao decidida; a emenda declara o que a amostra nao cobre (a amostra nao e taxa). (5) Registrar em outbox/resultado.md o que foi medido, o que nao foi e o limite do que se afirma. Todo numero cita o comando que o produziu (AGENTS.md 2.4). NAO FACA: nao escrever em research/evidencias/ nem editar C-114 (a emenda e do integrador pelo rito da FLUXO secao 12, apos parecer); nao criar C-NNN; nao editar o rascunho do lab; nao rodar a arvore inteira nem alterar numero, escopo ou o enunciado 114; nao afirmar que a Proposicao e teorema nem que a prova esta correta (merito e do revisor-critico); nao afirmar originalidade (AGENTS.md 2.12); nao escolher a amostra depois de ver resultado; nao concluir H1 lido nem ausente de fonte nao aberta (AGENTS.md 2.11); nao escrever em fontes-legadas/ nem legacy/. Criterio de aceitacao: outbox com a amostra declarada antes, uma linha por no reexecutado com comando e saida, a emenda redigida com H1 substituida e cada condicao restante nomeada e classificada como conferida por reexecucao, por leitura ou nao conferida.

### Dados transcritos 1 — as 72 chaves ja reexecutadas em C-114 (gerado na montagem)

Comando: `node` sobre `reexecutar-denso.saida.txt` + `reexecutar-novo.saida.txt` (41 chaves, linhas `REEXEC <chave> |`) e `research/tarefas/T-320/outbox/tabelas/amostra.tsv` (31 chaves, 1a coluna); uniao = 72 (41 + 31, sem repeticao). Chaves: ["360","227","489","705","839","259","328","619","294/894","185/323","334/948","121/805","2/784","557/499","30/684","322/361","404/516","18/800","124/25","230/770","366/545","588/175","180/222","446/696","217/522","322/670","521/479","47/922","154/858","519/984","564/896","334/752","835/828","964/112","340/535","910/329","898/281","782/898","846/54","563/62","421","82","732/641","588/839","564/164","789/65","564/922","366/234","230/564","916","131","876","620/616","371/41","807/397","334/960","217/435","823/361","472/967","185/901","636/407","620/696","912/278","371/871","970/399","782/809","47/527","137/105","782/806","153/691","2/14","185/692"].

### Dados transcritos 2 — sha256 conferidos na montagem (sha256sum, bytes do disco)

- rodada-alvo115.tsv: d3437aac5d34eb03d3f394c9634fe94efd3a54f37fc3bedef7f2c8ae7141fc29 (igual ao alvo_sha256 do sidecar)
- theta-escala.js: 44d70087d4dada1c6758dbaa28cdcf26e2399800b14fddba0f3c62625e781cac
- arvore-c1000-reexecutar.js: a0386979c652aff9d0d66e20ef331c5dfbace67b97c9b6f35386247563b66de7
- C1000.9.clq: 3c63c9b0f172788a96f0940cf165a6b4ff9464e9cd261ea24c1c5724d0402129

### Dados transcritos 3 — fatos de montagem, com o comando

- Node v26.7.0 (`node --version`), 12 processadores logicos (`echo $NUMBER_OF_PROCESSORS`).
- TSV: 75314 linhas de dados, 48438 theta (619 com a=113, 47819 com a=112); so 8 theta entre as 96 primeiras linhas, todas a=113, tempos originais 943 s a 1272 s (script de leitura sobre o TSV; colunas m, a, status, ms). Nos a=112 com ms original > 4 h: 37 (cauda longa; tempo original pode incluir pausa da maquina).
- Execucao: o script de reexecucao e o instrumento; o executor o roda por processo-filho apontando a pasta do lab (como T-320, `LAB=<lab>`), sem escrever nela e sem lê-la por outro meio.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | bb1c8ad7fd7e8113ca5ac3acd455d5bb1935b18fb97647185274e76574077ea4 | perfil normativo e papel |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | b5e6f051f51aa35439dee32ddb29d3fd6cd14098077ca80f2befc0f8e9321bd6 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | be4d79e2bec5b386b87d75c206fc728d45d93d673f120df13755ef63da0529e3 | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1da2ab0ffdea2b869f79c6713cccb603daba688606bd0e7149047d645bdd0d19 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.decisoes | research/governanca/DECISOES.md | b1714fc58f5ffed94b143d5bee383b65b755bc6204b9cf28f1a7441c1403bd9c | Wikilink normativo de research/governanca/FLUXO.md |  |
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
| EVD-A-BRAIN-C-114 | research/evidencias/brain/C-114/evidencia.md | 136a79d17f3e5eb34f8c90fdc604df03d5cabf916239d9c04321bf26ff468fb6 | dossie C-114 a emendar (H1, H2, H3, classificacao); nao editar |  |
| research.labs.clique-maximo-espacos.cholesky-ieee-sem-higham-2026-12-07 | research/labs/clique-maximo-espacos/cholesky-ieee-sem-higham-2026-12-07.md | 6691a2acac6b03303945caa8bd9b606b752cd7a727b00837d25540bfa57306f9 | rascunho da Proposicao e da prova; nao editar |  |
| research.labs.clique-maximo-espacos.experimentos.arvore-c1000-reexecutar | research/labs/clique-maximo-espacos/experimentos/arvore-c1000-reexecutar.js | a0386979c652aff9d0d66e20ef331c5dfbace67b97c9b6f35386247563b66de7 | script que reexecuta cada no (passo 2); ambiente da epoca no cabecalho |  |
| research.labs.clique-maximo-espacos.experimentos.theta-escala | research/labs/clique-maximo-espacos/experimentos/theta-escala.js | 44d70087d4dada1c6758dbaa28cdcf26e2399800b14fddba0f3c62625e781cac | choleskyOk e tetoTheta, executados pelo script acima |  |
| research.labs.clique-maximo-espacos.experimentos.arvore-c1000 | research/labs/clique-maximo-espacos/experimentos/arvore-c1000.js | 2e0af4163593ce26aa098fcf905b9c0a9178c1ccecbcb65fc8d52945d116f61a | gerador da rodada: parametros e t usados nos nos |  |
| research.labs.clique-maximo-espacos.experimentos.arvore-c1000.rodada-alvo115-tsv | research/labs/clique-maximo-espacos/experimentos/arvore-c1000/rodada-alvo115.tsv.meta.md | 31d4653fe3cf1c40ee519b53e9392b381409738cf1bbf9cde3a83d8964d05e21 | sidecar do TSV (2811774 B, acima do teto): sha256 declarado |  |
| research.labs.clique-maximo-espacos.fronteira | research/labs/clique-maximo-espacos/fronteira.md | dc61a9fbe5c96aa061829f11ae31848a4163f1346b141cc6f2c4110964272be2 | delta servido (secao 4, marco 2) |  |
| research.tarefas.T-324.outbox.resultado | research/tarefas/T-324/outbox/resultado.md | fa8ce32b7447de6a7d5c370c55d7db0af8f359fd218672270756d75ee5681451 | resultado da conferencia da prova (origem; T-324 concluida) |  |
| RC-T-324 | research/revisoes/RC-T-324-a-prova-resiste-e-a-cota-folga-1e4-mas-a-ponte-entre-os-nos-.md | 333e3448f0ecdaeb51e02d208483eef8bde44c393cca86984003f31661dd4f05 | parecer que pede esta reexecucao (achado 1 maior, achado 2) |  |
| RES-T-322 | research/tarefas/T-322/outbox/resultado.md | 2e11612b8e899076d43603c6112cd4e677487e69ebde16305e57e0e5bab96d70 | molde de resultado (T-322 concluida) |  |
| PROP-T-322 | research/tarefas/T-322/outbox/propostas.md | 97ff5f482e5e884b929fda26e92904f252c163e4da15b42e5947ef919b09594d | propostas de T-322 (molde) |  |
| EVD-A-BRAIN-C-<N>-T-322 | research/tarefas/T-322/outbox/tabelas/evidencia-rascunho.txt | b2edd57e2dff67d2994b11cc098b9ea98df55615dd10b040a506daf25c190e30 | molde de rascunho de dossie com <N> (T-322 concluida) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/labs/clique-maximo-espacos/experimentos/arvore-c1000/rodada-alvo115.tsv | 2811774 B, acima do teto de 1000000 B. O script de reexecucao le o TSV direto da pasta do lab (sha256 d3437aac5d34eb03d3f394c9634fe94efd3a54f37fc3bedef7f2c8ae7141fc29, conferido na montagem por sha256sum); o sorteio da amostra o le por LAB. O sidecar entra em Arquivos |
| research/labs/clique-maximo-espacos/dados/C1000.9.clq | dado de entrada do script de reexecucao, lido da pasta do lab por LAB; sha256 3c63c9b0f172788a96f0940cf165a6b4ff9464e9cd261ea24c1c5724d0402129 (sha256sum na montagem). Nao copiado: dado, nao fonte |
| research/labs/clique-maximo-espacos/experimentos/arvore-c1000/ (reexecutar-denso, reexecutar-novo, conferir, medir, tamanhos, velocidade, rodada-alvo115-log/.log, cholesky-ieee-cota) | sem id sob research/. As chaves dos 41 nos reexecutados pelo lab estao em Dados transcritos; o restante nao governa a conta |
| research/tarefas/T-320/outbox/ (amostra.tsv, declaracao-amostra.txt, codigo/*.js, demais tabelas) | sem id (tsv/txt). As 31 chaves da amostra de T-320 estao em Dados transcritos; os scripts de T-320 nao sao entrada desta tarefa |
| research/tarefas/T-324/outbox/codigo/*.js e tabelas/* | scripts de T-324 (recalcular-B.js etc.) nao listados em ENTRADAS por nome de arquivo alem de outbox/codigo; a conta de B e refeita nesta tarefa por script proprio sobre o TSV real (passo 3). resultado.md de T-324 entra em Arquivos |
| research/tarefas/T-322/outbox/ (codigo/*, tabelas/*.txt exceto evidencia-rascunho.txt) | nao necessarios; molde de rascunho entra |
| research/labs/clique-maximo-espacos/lab.md, fronteira.log.md, demais notas e experimentos do lab | nao listados em ENTRADAS |
| Higham, Accuracy and Stability (10.3/10.7); Rump-Jeannerod 2014 | nao abertos nesta montagem; vao de literatura (OP-1066). A tarefa nao conclui nada sobre eles |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
