---
id: montagem:T-323:a8d8b83c-6a2c-4c01-b38e-341be3995099
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-12-08
atualizado_em: 2026-12-08
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-323
papel: agente-cientifico
tarefa_sha256: 8ae81a281f578189cd1c3f09595b0b21584fc5417d340a35d2d4a5f722a07b54
tarefa_contrato_sha256: 4b804c869d0514e356ec539e20300eea38127fd0d66fd65f063b511cf0476b7f
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-323

## Instrucoes

ORIGEM: exploracao em chat pedida pelo Guilherme (2026-12-03 e 2026-12-07); o integrador de 2026-12-07 nao achou ponto de decisao por falta de tarefa e de RC formal (OP-1072). ENTRADAS (referencie no bundle): research/labs/curvas-elipticas-schoof/xp-volta-b-prova-2026-12-07.md; research/labs/curvas-elipticas-schoof/xp-ida-e-volta-2026-12-07.md; research/labs/curvas-elipticas-schoof/fronteira.md (secoes 6 e 7); research/labs/curvas-elipticas-schoof/experimentos/xp-ida-e-volta.js, xp-volta-b-decodificador.js, xp-colisoes-n-t1.js; research/labs/curvas-elipticas-schoof/experimentos/saidas/xp-ida-e-volta-p5000.txt, xp-volta-b-p3000.txt, xp-colisoes-n-t1-p5000.txt e seus .meta.md. PASSOS: (1) copiar o codigo para outbox/codigo/ e reexecutar xp-volta-b-decodificador.js 3000 1000000, citando comando, saida e sha256; (2) escrever e rodar um script proprio que enumere os 32 vetores (c3,c4,c7,c8,c15) e confira que (u,t1) e injetivo, e que conte quantos dos 32 padroes ocorrem entre os primos 11<=p<=3000 (os dois achados que o critico de 2026-12-07 deixou so no scratchpad); (3) refazer a derivacao de n, t1 e t2 a partir de F3 com cada passo escrito, e conferir F1-F3 na fonte com marcador de leitura (AGENTS.md 2.11): Goren-Love sec. 3.2.2 (math.mcgill.ca/goren/PAPERSpublic/RISAT.pdf), Ghantous arXiv:2101.08761 Teorema 2.4, e Gross 1987 Prop. 1.9 se acessivel; fonte nao aberta e vao de literatura, registre e mantenha a forma condicional; (4) escrever outbox/resultado.md separando definicao, proposicao, prova, evidencia e o que segue condicional. Todo numero cita o comando que o produziu (AGENTS.md 2.4). NAO FACA: nao criar C-NNN nem escrever em research/evidencias/; nao editar os arquivos do lab (so ler); nao afirmar originalidade (e do dono, AGENTS.md 2.12); nao chamar a proposicao de teorema enquanto F1-F3 nao forem lidos na fonte primaria.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.


### Dados transcritos 1 — `xp-volta-b-p3000.txt`, integral

Fonte: `research/labs/curvas-elipticas-schoof/experimentos/saidas/xp-volta-b-p3000.txt`, `sha256 9f194d79ab612713cbca63fcaa9cb4431763c1585f78c83ff4c3eafc43cc7e93` (bytes do disco), 383 B, lido nesta montagem; confere com o `alvo_sha256` do sidecar `.meta.md` congelado. Transcricao verbatim abaixo (a ferramenta nao congela `.txt` sem id sob research/).

```
p=5 (fora do domínio p>=11): n=1 t1=3 t2=9 -> decodifica 13
p=7 (fora do domínio p>=11): n=1 t1=3 t2=9 -> decodifica 13
grafos medidos, 11<=p<=3000: 426 (52.8 s)
  fórmula de n: falhas 0; fórmula de t_1: falhas 0; fórmula de t_2: falhas 0
  decodificador nos valores MEDIDOS devolve p: falhas 0 []
decodificador nos valores das FÓRMULAS, 11<=p<=1000000: 78494 primos, falhas 0
```

### Dados transcritos 2 — `xp-ida-e-volta-p5000.txt`, integral

Fonte: `research/labs/curvas-elipticas-schoof/experimentos/saidas/xp-ida-e-volta-p5000.txt`, `sha256 136262d3fc638473a0787a938b7ca135920877a1a6728c0a29ef01ec0d574580` (bytes do disco), 1023 B, lido nesta montagem; confere com o `alvo_sha256` do sidecar `.meta.md` congelado. Transcricao verbatim abaixo (a ferramenta nao congela `.txt` sem id sob research/).

```
primos 5..5000: 667 grafos X_p construídos em 235.8 s
n(p) = floor(p/12)+{0,1,1,2}: falhas 0
t_1 = tr M contra fórmula de laços: falhas 0 []
VOLTA A (massa no grafo): reversibilidade inconsistente em 0 grafos; p decodificado errado em 0 [] ; grafos onde a massa não decide (escalas válidas > 1): [ [ 5, [ 13, 7, 5 ] ], [ 7, [ 13, 7, 5 ] ], [ 13, [ 13, 7, 5 ] ] ]
VOLTA B com (n, t_1..t_0): 224 classes com >1 primo; envolvendo p>=17: 223 [
  [ 11, 17, 19 ],
  [ 23, 29, 31, 37 ],
  [ 41, 43 ],
  [ 47, 53, 61 ],
  [ 59, 67, 73 ],
  [ 71, 79 ]
] [ [ 5, 7, 13 ] ]
VOLTA B com (n, t_1..t_1): 47 classes com >1 primo; envolvendo p>=17: 46 [
  [ 29, 37 ],
  [ 71, 79 ],
  [ 89, 97 ],
  [ 131, 139 ],
  [ 173, 181 ],
  [ 449, 457 ]
] [ [ 5, 7, 13 ] ]
VOLTA B com (n, t_1..t_2): 1 classes com >1 primo; envolvendo p>=17: 0 [] [ [ 5, 7, 13 ] ]
VOLTA B com (n, t_1..t_3): 1 classes com >1 primo; envolvendo p>=17: 0 [] [ [ 5, 7, 13 ] ]
VOLTA B com (n, t_1..t_4): 1 classes com >1 primo; envolvendo p>=17: 0 [] [ [ 5, 7, 13 ] ]
```

### Dados transcritos 3 — `xp-colisoes-n-t1-p5000.txt`, integral

Fonte: `research/labs/curvas-elipticas-schoof/experimentos/saidas/xp-colisoes-n-t1-p5000.txt`, `sha256 756e585e752b75f3a705175b3e9450e230545079a4886987b0edf0434acd0a66` (bytes do disco), 707 B, lido nesta montagem; confere com o `alvo_sha256` do sidecar `.meta.md` congelado. Transcricao verbatim abaixo (a ferramenta nao congela `.txt` sem id sob research/).

```
classes com colisão (n,t1), 17<=p<=5000, pelas fórmulas: 46 ; todas são pares com diferença 8: true
candidatos de n: p em {12n-13,12n-7,12n-5,12n+1}: confere true
todas as colisões: [[29,37],[71,79],[89,97],[131,139],[173,181],[449,457],[491,499],[593,601],[701,709],[719,727],[743,751],[761,769],[911,919],[929,937],[1013,1021],[1163,1171],[1223,1231],[1289,1297],[1373,1381],[1559,1567],[1601,1609],[1979,1987],[2003,2011],[2129,2137],[2213,2221],[2273,2281],[2339,2347],[2381,2389],[2549,2557],[2609,2617],[2843,2851],[3011,3019],[3221,3229],[3323,3331],[3449,3457],[3491,3499],[3533,3541],[3701,3709],[3911,3919],[4019,4027],[4289,4297],[4583,4591],[4649,4657],[4751,4759],[4793,4801],[4943,4951]]
```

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
| research.labs.curvas-elipticas-schoof.xp-volta-b-prova-2026-12-07 | research/labs/curvas-elipticas-schoof/xp-volta-b-prova-2026-12-07.md | 843ce4cfcf49a2feb51277f4daae86f8fb2e0490155b6e025ae70f753c2842a5 | nota da proposicao e da prova condicional (par. 1 a 4), a ser refeita e conferida |  |
| research.labs.curvas-elipticas-schoof.xp-ida-e-volta-2026-12-07 | research/labs/curvas-elipticas-schoof/xp-ida-e-volta-2026-12-07.md | 38f68ee87f2b5b982b06eccee2bfab2818aba83597587ad9b2dd6b6197197ba8 | nota da ida e volta (par. 3 e contexto da volta B) |  |
| research.labs.curvas-elipticas-schoof.fronteira | research/labs/curvas-elipticas-schoof/fronteira.md | a2f6c5afc3da9eb3026bbecb8ead2beb32ea14988d1d34e0bf906881ab9e98e2 | fronteira do lab (par. 6 e 7): delta alvo e precedencia de 2026-12-07 |  |
| research.labs.curvas-elipticas-schoof.experimentos.xp-ida-e-volta | research/labs/curvas-elipticas-schoof/experimentos/xp-ida-e-volta.js | 0bb1ac4c6a5a19864e6a8fa655cc87027a354becd728dfb69cda5e844f1b40e1 | construirXp, tracos, legendre, ehPrimo: dependencia de require do decodificador |  |
| research.labs.curvas-elipticas-schoof.experimentos.xp-volta-b-decodificador | research/labs/curvas-elipticas-schoof/experimentos/xp-volta-b-decodificador.js | 5e0ebed959099bac5a579e44ebee341851492df6bdd526ccfc7c9f525e0467f5 | decodificador e conferencia das formulas de n, t1, t2 (passo 1 da tarefa) |  |
| research.labs.curvas-elipticas-schoof.experimentos.xp-colisoes-n-t1 | research/labs/curvas-elipticas-schoof/experimentos/xp-colisoes-n-t1.js | fef57cddc190658796bc833103abe3b9b927e4bbae53f13ca645380ac8799fe8 | colisoes (n,t1) nos grafos medidos |  |
| research.labs.curvas-elipticas-schoof.experimentos.saidas.xp-ida-e-volta-p5000 | research/labs/curvas-elipticas-schoof/experimentos/saidas/xp-ida-e-volta-p5000.txt.meta.md | 111ff7fa98be436e1b9b1cc0f30f6a3bad9eeaba56f58c4e9434357d602afc77 | sidecar com sha256 declarado da saida |  |
| research.labs.curvas-elipticas-schoof.experimentos.saidas.xp-volta-b-p3000 | research/labs/curvas-elipticas-schoof/experimentos/saidas/xp-volta-b-p3000.txt.meta.md | 7c0c8da02819b200d63345d298c1cfd43a9ef888be456e7c85fe31a6f5d3b6a0 | sidecar com sha256 declarado da saida |  |
| research.labs.curvas-elipticas-schoof.experimentos.saidas.xp-colisoes-n-t1-p5000 | research/labs/curvas-elipticas-schoof/experimentos/saidas/xp-colisoes-n-t1-p5000.txt.meta.md | 43055b63f4da454e9535f553701cd4668a869c3e8c5e2735e58f4a4cb14789aa | sidecar com sha256 declarado da saida |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/labs/curvas-elipticas-schoof/experimentos/saidas/xp-volta-b-p3000.txt, xp-ida-e-volta-p5000.txt, xp-colisoes-n-t1-p5000.txt | congelados por transcricao integral em Dados transcritos 1 a 3 de Instrucoes (sem id sob research/, a porta de fonte nao os aceita); os sidecars .meta.md com alvo_sha256 entram em Arquivos |
| research/labs/curvas-elipticas-schoof/lab.md, fronteira.log.md, lab.log.md, xp-*.log.md | lab.md e historicos nao listados em ENTRADAS; os .log.md so guardam o porque das edicoes e nao entram no argumento |
| research/labs/curvas-elipticas-schoof/ponte-inversivel-2026-12-03.md e ponte-isogenias-2026-12-03.md (+ .log.md) | notas de ponte anteriores; nao listadas em ENTRADAS |
| research/labs/curvas-elipticas-schoof/experimentos/grafo-supersingular-inverso.js, ponte-isogenias.js, ressonancia-prevista-por-anel.js e saidas/ (grafo-supersingular-p200, ponte-isogenias-p600, ressonancia-prevista-p3000, e os .meta.log.md) | experimentos de outras linhas do lab, nao listados em ENTRADAS |
| research/oportunidades/OP-1072* | citada em ORIGEM, nao em ENTRADAS; o fato relevante (falta de tarefa e de RC formal) esta na nota par. 3c |
| research/revisoes/ (RC sobre esta linha) | leitura: `ls research/revisoes | grep -i -E "schoof|isogen"` deu zero RC sobre esta linha (811 arquivos listados; sem controle positivo, so lista); a nota par. 3b/3c so relata os pareceres |
| fontes externas: Goren-Love (math.mcgill.ca/goren/PAPERSpublic/RISAT.pdf), Ghantous arXiv:2101.08761, Gross 1987 | nao congeladas: a leitura e o passo 3 da tarefa |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| acesso a rede na etapa 1 | o passo 3 exige abrir Goren-Love sec. 3.2.2, Ghantous Teorema 2.4 e, se acessivel, Gross 1987 Prop. 1.9 (WebFetch, fato do ambiente declarado pelo orquestrador); o bundle nao as congela; cada afirmacao declara a profundidade de leitura (AGENTS.md par. 2.11) e fonte nao aberta e vao de literatura |
| portao de precedencia (papel par. 0.2) | a tarefa nao afirma novidade (NAO FACA: nao afirmar originalidade); precedencia ja registrada em fronteira.md par. 7 (congelada); nenhuma busca nova de zero foi feita nesta montagem |
