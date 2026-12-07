---
id: montagem:T-320:a3ca2a3b-e04a-4591-b1b7-84c22fd7442f
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-12-07
atualizado_em: 2026-12-07
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-320
papel: agente-cientifico
tarefa_sha256: ad164c81547f50cbfafd118a6e9b0213769c9c9a9593e8a4f110b932d5985dea
tarefa_contrato_sha256: aebc92deafc4f7cbf2cca5776ad96cc5cf874ea80824bdfdff03d4a88df4953d
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-320

## Instrucoes

ENTRADAS (o bundle so contem o que esta nomeada aqui; a tarefa exige montagem com --max-bytes de no minimo 12000000, porque dados/C1000.9.clq tem 4405136 bytes [relato: ls -la] e rodada-alvo115.tsv tem 2811774 bytes [relato: ls -la], acima do teto padrao de 1000000 do montar-contexto.js). Caminhos: research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md (relatorio, par. 2 a 4: argumento e resultado); research/labs/clique-maximo-espacos/fronteira.md (delta alvo, par. 3); research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md; research/labs/clique-maximo-espacos/dados/C1000.9.clq; research/labs/clique-maximo-espacos/experimentos/arvore-c1000/rodada-alvo115.tsv; research/labs/clique-maximo-espacos/experimentos/arvore-c1000/rodada-alvo115.log; research/labs/clique-maximo-espacos/experimentos/arvore-c1000/conferir.saida.txt; research/labs/clique-maximo-espacos/experimentos/arvore-c1000/reexecutar-denso.saida.txt; research/labs/clique-maximo-espacos/experimentos/arvore-c1000/reexecutar-novo.saida.txt; research/labs/clique-maximo-espacos/experimentos/theta-escala.js; research/labs/clique-maximo-espacos/experimentos/arvore-c1000.js; research/labs/clique-maximo-espacos/experimentos/arvore-c1000-reexecutar.js; research/labs/clique-maximo-espacos/experimentos/arvore-c1000-conferir.js; research/labs/clique-maximo-espacos/experimentos/arvore-c1000-tamanhos.js. O reexecutar.js resolve dados e TSV por caminho relativo (../dados e arvore-c1000/): rode-o a partir de research/labs/clique-maximo-espacos/experimentos/ no repositorio. ETAPAS. (1) Antes de qualquer execucao, declare por escrito, no artefato de saida, a semente e a regra de sorteio da amostra nova (minimo de 30 nos theta do TSV com saida theta, nenhum dos 41 ja reexecutados em reexecutar-denso e reexecutar-novo, cobrindo as faixas de tamanho de S e incluindo ao menos 5 nos com |S| acima de 700 e os 5 de menor folga ainda nao reexecutados); registre o horario da declaracao. (2) Escreva do zero uma conferencia estrutural propria (outro arquivo, sem require nem copia de arvore-c1000-conferir.js): recalcule a ordem de degenerescencia, enumere os nos exigidos pelo argumento do par. 2 do relatorio a partir de C1000.9.clq e confira que cada um tem saida coerente no TSV (a: 114-1 no nivel do vertice e 113-1 no filho, limiar da saida, nos ramificados com todos os filhos presentes). Rode e guarde a saida. Compare com conferir.saida.txt e diga se divergem. (3) Reexecute a amostra com arvore-c1000-reexecutar.js, com o ambiente que o proprio script documenta (nos anteriores a 2026-12-03 20:34: DENSO=1 REORT=2 JACOBI=1 ITMAX=1500; demais: REORT=1 ITMAX=3000), usando ate 11 nucleos e sem rodar a arvore inteira. Registre por no: certificado, Cholesky refeita, lambda e iteracoes contra o TSV. (4) Escreva a cota explicita do erro de arredondamento da Cholesky em ponto flutuante duplo (por exemplo, a de Higham para a fatoracao de Cholesky ou a de Rump para prova de definicao positiva por Cholesky), com todas as constantes e a norma usada, e mostre como a bound implica que a Cholesky bem-sucedida de (a+1)(1-1e-6)I - M certifica lambda_max(M) < a+1 para a matriz exata. Aplique a cota numericamente a cada no reexecutado (m, a, norma de M calculada, cota) e compare com a margem delta = 1e-6*(a+1). Se a cota depender de hipotese (por exemplo m*u pequeno), confira-a. Marque como [juizo] ou [hipotese] o que nao for medido. (5) Escreva o relatorio (Markdown com cabecalho, e historico .log.md) e salve scripts, comandos e saidas como artefatos regeneraveis; todo numero cita o comando que o produziu. NAO FACA: nao rode a arvore completa de 75314 nos nem outra rodada de cerca de 34 h; nao altere theta-escala.js, arvore-c1000*.js, o TSV nem os dados; nao escreva em fontes-legadas/; nao declare promocao, claim, nem 'omega(C1000.9) <= 114 provado': o resultado e computacional, R1, em_teste, ate a barra do par. 2.5; nao reivindique originalidade nem publicacao (so do dono, AGENTS.md 2.12); nao busque teto publicado menor so por resultado de busca: se pesquisar o criterio 5, declare a profundidade de leitura (par. 2.11). Se a conferencia (2) ou a reexecucao (3) falhar, entregue a falha, nao a conserte.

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
| research.labs.clique-maximo-espacos.arvore-c1000-2026-12-03 | research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md | cce8e5bade045ef4f95f4b91761d9652a75f46972c77f731ed92eef7d15541b0 | relatorio da arvore, par. 2 a 4: argumento e resultado |  |
| research.labs.clique-maximo-espacos.fronteira | research/labs/clique-maximo-espacos/fronteira.md | 400e17dccd085fd70fb24e7000f28b8a5ea331111b28bfdd850e00e95b7d6000 | delta alvo e melhor resultado publicado |  |
| research.labs.clique-maximo-espacos.literatura-krpan-povh-2026-11-24 | research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md | ee8734e0c077225324d48a6b85cadde11ffe22c77fb4901725447db9f2164cbb | literatura Krpan-Povh |  |
| fonte-externa.fontes-t320-c1000-9-clq | fontes-t320/C1000.9.clq | 3c63c9b0f172788a96f0940cf165a6b4ff9464e9cd261ea24c1c5724d0402129 | instancia C1000.9 (DIMACS) |  |
| fonte-externa.fontes-t320-rodada-alvo115-tsv | fontes-t320/rodada-alvo115.tsv | d3437aac5d34eb03d3f394c9634fe94efd3a54f37fc3bedef7f2c8ae7141fc29 | TSV da arvore (75314 nos) |  |
| fonte-externa.fontes-t320-rodada-alvo115-log | fontes-t320/rodada-alvo115.log | 2f4a596cd17843f33dcf57ad9b2118ffe459ea40ef3e1bcb1f375decd59766eb | log da rodada |  |
| fonte-externa.fontes-t320-conferir-saida-txt | fontes-t320/conferir.saida.txt | c698445d6e982e07bfacbcb4539e0e4d91104fc14254d6bca321c661a9e608af | saida da conferencia do lab |  |
| fonte-externa.fontes-t320-reexecutar-denso-saida-txt | fontes-t320/reexecutar-denso.saida.txt | cb9eb2b4a7d6f85324df177b99bbf341af74f96bca878ee63ad68685f400c901 | nos ja reexecutados (denso) |  |
| fonte-externa.fontes-t320-reexecutar-novo-saida-txt | fontes-t320/reexecutar-novo.saida.txt | cc28cd274ad4f69b505d140ff25f57c882762f1c9289ec9a7870760121e0488e | nos ja reexecutados (novo) |  |
| research.labs.clique-maximo-espacos.experimentos.theta-escala | research/labs/clique-maximo-espacos/experimentos/theta-escala.js | 44d70087d4dada1c6758dbaa28cdcf26e2399800b14fddba0f3c62625e781cac | theta com Cholesky |  |
| research.labs.clique-maximo-espacos.experimentos.arvore-c1000 | research/labs/clique-maximo-espacos/experimentos/arvore-c1000.js | 2e0af4163593ce26aa098fcf905b9c0a9178c1ccecbcb65fc8d52945d116f61a | arvore |  |
| research.labs.clique-maximo-espacos.experimentos.arvore-c1000-reexecutar | research/labs/clique-maximo-espacos/experimentos/arvore-c1000-reexecutar.js | a0386979c652aff9d0d66e20ef331c5dfbace67b97c9b6f35386247563b66de7 | reexecutador de nos |  |
| research.labs.clique-maximo-espacos.experimentos.arvore-c1000-conferir | research/labs/clique-maximo-espacos/experimentos/arvore-c1000-conferir.js | cc914b2df483a9c15412bf4aecd4f19a39869a39fd5fc2a86381cbc828b21c00 | conferencia do lab (a NAO usar na conferencia propria) |  |
| research.labs.clique-maximo-espacos.experimentos.arvore-c1000-tamanhos | research/labs/clique-maximo-espacos/experimentos/arvore-c1000-tamanhos.js | 8637c7e3adf1f1b01b1cbc6d78683437df2c6e3012875a175712f3e1d829ff32 | tamanhos |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/labs/clique-maximo-espacos/experimentos/arvore-c1000/medir.saida.txt | saida de medicao anterior (2026-12-03 19:49) nao exigida pelas etapas 1 a 5; fora para nao inflar o contexto; nenhuma conclusao do executor depende dela |
| research/labs/clique-maximo-espacos/experimentos/arvore-c1000/tamanhos.saida.txt | saida de tamanhos nao exigida; fora do bundle por nao constar da lista de ENTRADAS |
| research/labs/clique-maximo-espacos/experimentos/arvore-c1000/velocidade.saida.txt | saida de velocidade nao exigida; fora do bundle por nao constar da lista de ENTRADAS |
| sidecars .meta.md e .meta.log.md originais em research/labs/clique-maximo-espacos/ (dados e experimentos/arvore-c1000) | cabecalhos dos arquivos de dados; os bytes dos dados entram por fontes-t320/ com sidecar proprio |
| demais arquivos de research/labs/clique-maximo-espacos/ (lab.md, estado-do-lab, outros experimentos) | nao listados em ENTRADAS; a conferencia (2) e a cota (4) devem sair so do relatorio, do grafo, do TSV e dos scripts |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| criterio de morte 5: teto publicado <= 114 para C1000.9 anterior a 2026-12-05 | nao medido nesta tarefa: exige busca externa, e na etapa 1 o bundle e o mundo (sem rede); o bundle traz apenas fronteira.md e literatura-krpan-povh-2026-11-24.md; ausencia de teto publicado NAO fica estabelecida |
