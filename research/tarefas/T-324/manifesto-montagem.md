---
id: montagem:T-324:638b0e59-48ad-45a9-ae39-fbd075af582b
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-12-08
atualizado_em: 2026-12-08
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-324
papel: agente-cientifico
tarefa_sha256: cd2540674f67fa881a0a4cd25b3286dd8a794befe8b833c69c8120d2cf2c0b44
tarefa_contrato_sha256: 108594b58ad09e55c6b57f95697de4f6fafd9af6efe397f23a70d6de35617f12
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-324

## Instrucoes

ORIGEM: OP-1066 (aceita pelo planejador sub-plan-p em 2026-12-08). Delta servido: research/labs/clique-maximo-espacos/fronteira.md secao 4, marco 2 (omega(C1000.9) <= 114 certificado, prazo 2027-01-31); a tarefa so tira a condicao H1 do dossie C-114, nao move numero novo. ENTRADAS (referencie no bundle): research/labs/clique-maximo-espacos/cholesky-ieee-sem-higham-2026-12-07.md; research/labs/clique-maximo-espacos/experimentos/cholesky-ieee-cota.js; research/labs/clique-maximo-espacos/experimentos/theta-escala.js (choleskyOk, l. 135-142; tetoTheta); research/labs/clique-maximo-espacos/experimentos/arvore-c1000/ (cholesky-ieee-cota.saida.txt, rodada-alvo115.tsv); OP-1066 e OP-1065. PASSOS: (1) reexecutar cholesky-ieee-cota.js e citar comando, versao do Node, saida e sha256; (2) refazer a prova da secao 3 passo a passo, cada passo escrito, e apontar o primeiro passo que nao fecha, se houver; (3) teste independente de refutacao: em matrizes simetricas pequenas e adversariais (inclusive quase singulares e com escalas extremas) gerar casos em que choleskyOk devolve true e conferir em racional exato (BigInt) que lambda_min(A~) >= -B; declarar quantos casos e a semente; (4) conferir os controles de (E) (Math.sqrt e ausencia de contracao FMA) e declarar o que a amostra nao cobre; (5) tentar abrir por rota extraivel Demmel LAWN 14, Rump-Jeannerod 2014 (SIMAX) e Rump 2006; cada fonte com marcador de leitura (AGENTS.md 2.11); fonte nao aberta e vao de literatura, registre e nao conclua nada que dependa dela; (6) escrever outbox/resultado.md separando definicao, proposicao, prova, evidencia e o que segue condicional (hipotese E: o Node cumpre a ECMA-262). NAO FACA: nao emendar C-114 nem criar C-NNN, nao escrever em research/evidencias/ (isso e do integrador pelo rito da FLUXO secao 12); nao editar o rascunho do lab (so ler; achados vao no outbox); nao afirmar originalidade (AGENTS.md 2.12); nao chamar a proposicao de teorema nem declarar a prova correta (o merito e do revisor-critico); nao afirmar ausencia em fonte sem ter lido o corpo. Todo numero cita o comando que o produziu (AGENTS.md 2.4). Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu e o limite do que afirma, com a conta rederivada e os casos exatos regeneraveis.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Dados transcritos 1 — niveis do TSV, gerado na montagem

Fonte: `research/labs/clique-maximo-espacos/experimentos/arvore-c1000/rodada-alvo115.tsv`, sha256 `d3437aac5d34eb03d3f394c9634fe94efd3a54f37fc3bedef7f2c8ae7141fc29` (bytes do disco; confere com o alvo_sha256 do sidecar). Comando: `node <scratchpad>/tsv.js rodada-alvo115.tsv` (agrupa por `a` e `status`: contagem, minimo e maximo de `m`; script de 6 linhas, sha256 `4e517a0d38d4098a0f3b2825e8b616343233e7689cbed150ddba4a10bd91979d`). Saida integral (coluna 1 = a, coluna 2 = status):

```
linhas de dados 75314 cabecalho chave,m,a,status,dsatur,lambda,iteracoes,ms
112	dsatur nos 15964 m_min 113 m_max 296
112	livre nos 10531 m_min 0 m_max 112
112	theta nos 47819 m_min 253 m_max 771
113	dsatur nos 173 m_min 114 m_max 284
113	falhou nos 11 m_min 829 m_max 836
113	grande nos 77 m_min 810 m_max 874
113	livre nos 120 m_min 0 m_max 113
113	theta nos 619 m_min 269 m_max 809
```

Observacao de montagem, sem interpretar: a=113 tem 11 nos `falhou` (m 829 a 836) e 77 `grande`; a tarefa nao os cobre.

### Dados transcritos 2 — cholesky-ieee-cota.saida.txt, integral

Fonte: `research/labs/clique-maximo-espacos/experimentos/arvore-c1000/cholesky-ieee-cota.saida.txt`, sha256 `1637e306c8870474314138bc447a30a6c5d4481225e45e43189b81517a7bdf62` (bytes do disco, 762 B; confere com o sidecar).

```
TSV rodada-alvo115.tsv: 75314 linhas; nós theta por nível a: a=113: 619 nós, maior |S| 809; a=112: 47819 nós, maior |S| 771
NIVEL a=112 L=113 n=771: t̂=112.999887 d̂=111.999887 folga L−(d̂+1)=1.130000e-4 B(s=2^-53)=7.410742e-9 razão folga/B=1.5248e+4 OK | maior s=2^-k que ainda cobre: k=31
NIVEL a=113 L=114 n=809: t̂=113.999886 d̂=112.999886 folga L−(d̂+1)=1.140000e-4 B(s=2^-53)=8.231095e-9 razão folga/B=1.3850e+4 OK | maior s=2^-k que ainda cobre: k=31
SQRT 200008 valores (expoente de -70 a 19, mais 8 bordas; semente 20261208): 0 fora do arredondamento correto
FMA 5e6 chamadas quentes de a·b − c: 0 resultados fundidos (esperado 0); primeira chamada 0
Node v26.7.0
RESULTADO OK: a folga cobre B em todo nível, e os controles passaram
```

### Dados transcritos 3 — leitura de fontes externas na montagem (2026-12-08), notas em parafrase

A instrucao 5 da tarefa manda abrir as fontes; isso exige rede, que a etapa 1 nao tem. Por isso a leitura foi feita aqui, na etapa 0, e so a parafrase e os hashes entram. PDF baixado por WebFetch (bytes brutos) e texto extraido por `pdftotext -layout`.

- **Rump 2006**, BIT 46:433-452, https://www.tuhh.de/ti3/paper/rump/Ru06c.pdf, sha256 do PDF `68cc0e5fc9ed984f28d6ec8ead8c39dfbe4041f7afae5a80bb8bddcd26764b8e`. Marcador: [LIDO — §1 e §2 ate o Corolario 2.4, incluindo o Teorema 2.3 e sua prova; o restante (secoes 3 em diante) nao foi lido]. Modelo (1.1): fl(a op b) com |delta| <= eps e |eta| <= eta (unidade de underflow 2^-1074) para × e /; sqrt com erro relativo eps; soma e subtracao sem correcao de underflow. Texto declara que todas as operacoes sao calculadas e guardadas em uma so precisao de trabalho, citando o risco de precisao estendida. Teorema 2.3: A simetrica real ou complexa qualquer (nao se supoe semidefinida; underflow permitido); se a Cholesky em ponto flutuante "roda ate o fim" (todas as raizes reais), entao lambda_min(A) > -||Delta(A)||_2, com Delta(A)_ij = gamma_{s(i,j)+2} d_i d_j + M·eta, d_j = ((1 - gamma_jj)^-1 a_jj)^(1/2), M = 3(2n + max a_jj), gamma_k = k·eps/(1 - k·eps), exigindo gamma_jj < 1. Corolario 2.4: subtraindo c >= ||Delta||_2 da diagonal (arredondando para baixo), se a Cholesky roda ate o fim, a matriz e definida positiva.
- **Demmel, LAWN 14 (1989)**, https://wwwuser.gwdguser.de/~parallel/parallelrechner/scalapack/lawns/lawn14.pdf, sha256 `0bfccb05b45a51288aa5a565d48d3adeaf61766ad60022423d97b689ce27f47f`. Marcador: [LIDO — resumo, §2 Algoritmo 2.1, Lema 2.1 e Teorema 2.1, com a extracao de texto ruidosa nas formulas; §3 nao lido]. O Algoritmo 2.1 e declarado para H simetrica definida positiva; o Lema 2.1 limita LL^T = H + E com |E_ij| de ordem (n+1)·eps/(1 - (n+1)·eps)·sqrt(H_ii H_jj), sob essa hipotese; sem tratamento de underflow no trecho lido. A formula exata do Lema 2.1 nao foi confirmada pela extracao.
- **Rump-Jeannerod 2014**, SIMAX 35(2):684-698, doi 10.1137/130927231: [NAO ABERTO — SIAM paywall; sem PDF aberto em tore.tuhh.de nem no site do autor (tentativas: epubs.siam.org via busca, RuJe14.pdf e RuJe13.pdf devolveram HTML, tore.tuhh.de so metadados)]. **VAO DE LITERATURA.** O que existe e uma citacao de segunda mao: Rump, NOLTA 6(1):1-4 (2015), https://www.tuhh.de/ti3/paper/rump/Ru14c.pdf, sha256 `54086dc9b77ca4fae24c2d5cf09bf2d449cf63237d551784223f864bda5c30ad`, [LIDO — resumo e §1, trechos legiveis], cita o resultado como |A - G G^T| <= (n+1)·u·|G||G^T| para a Cholesky calculada, e afirma, **sob a hipotese declarada de que nao ha overflow nem underflow**, que ele vale em qualquer ordem e sem restricao de dimensao. Isso e a citacao de outro artigo, nao a leitura do teorema original.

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

| research.labs.clique-maximo-espacos.cholesky-ieee-sem-higham-2026-12-07 | research/labs/clique-maximo-espacos/cholesky-ieee-sem-higham-2026-12-07.md | f0c3224cede50871b22818bd4b59bcde9f4d82c8414bac8f65f20b3c5fb54cea | rascunho cuja prova (secoes 2 e 3) e conferida; nao editar |  |
| research.labs.clique-maximo-espacos.experimentos.cholesky-ieee-cota | research/labs/clique-maximo-espacos/experimentos/cholesky-ieee-cota.js | 5f3a9455aae934f8957df103379601bd06f4988391126a2af0ee91be7a6314d2 | script do passo 1 (reexecucao) e base do passo 4 |  |
| research.labs.clique-maximo-espacos.experimentos.theta-escala | research/labs/clique-maximo-espacos/experimentos/theta-escala.js | 44d70087d4dada1c6758dbaa28cdcf26e2399800b14fddba0f3c62625e781cac | choleskyOk (l. 135-142) e tetoTheta (l. 172-186), objeto da prova |  |
| research.labs.clique-maximo-espacos.experimentos.arvore-c1000 | research/labs/clique-maximo-espacos/experimentos/arvore-c1000.js | 2e0af4163593ce26aa098fcf905b9c0a9178c1ccecbcb65fc8d52945d116f61a | chamada com limiar a+1 (l. 47): fonte de t usado nos nos theta; lido pelo rascunho sec. 0 |  |
| research.labs.clique-maximo-espacos.fronteira | research/labs/clique-maximo-espacos/fronteira.md | dc61a9fbe5c96aa061829f11ae31848a4163f1346b141cc6f2c4110964272be2 | delta servido (secao 4, marco 2) |  |
| research.labs.clique-maximo-espacos.experimentos.arvore-c1000.cholesky-ieee-cota-saida | research/labs/clique-maximo-espacos/experimentos/arvore-c1000/cholesky-ieee-cota.saida.txt.meta.md | 21eaa21630b49ebec5c961f75028669e75a7dc80d5738f9505d05b7a97cf163d | sidecar com sha256 declarado da saida a reexecutar |  |
| research.labs.clique-maximo-espacos.experimentos.arvore-c1000.rodada-alvo115-tsv | research/labs/clique-maximo-espacos/experimentos/arvore-c1000/rodada-alvo115.tsv.meta.md | 31d4653fe3cf1c40ee519b53e9392b381409738cf1bbf9cde3a83d8964d05e21 | sidecar do TSV (2811774 B, acima do teto): sha256 declarado |  |
| OP-1066 | research/oportunidades/OP-1066-vao-de-literatura-fonte-primaria-do-teorema-de-erro-retroati.md | b4575329844556d55bce1e5114589c66c42cb1d513651d2cd72accfca2a9d801 | origem da tarefa |  |
| OP-1065 | research/oportunidades/OP-1065-claim-nativo-para-omega-c1000-9-114-rascunho-de-dossie-com-r.md | 1398097874239ad37889dc5ed0a8093360d628c8eee29b6fe0c0025340c05aad | dossie C-114 em rascunho: contexto de H1 |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/labs/clique-maximo-espacos/experimentos/arvore-c1000/rodada-alvo115.tsv | 2811774 B, acima do teto de 1000000 B, e a porta de fonte nao aceita .tsv sem id; o sidecar entra em Arquivos e o que a prova usa (maior |S| e contagem por nivel e status) esta em Dados transcritos 1, gerado na montagem por script com sha256 |
| research/labs/clique-maximo-espacos/experimentos/arvore-c1000/cholesky-ieee-cota.saida.txt | sem id sob research/; transcrito integral em Dados transcritos 2; o sidecar entra em Arquivos |
| research/labs/clique-maximo-espacos/experimentos/arvore-c1000/ (conferir, medir, reexecutar-*, tamanhos, velocidade, rodada-alvo115-log/.log e .meta.*) | nao listados em ENTRADAS; so cholesky-ieee-cota.saida.txt e rodada-alvo115.tsv governam a conta |
| research/labs/clique-maximo-espacos/lab.md, fronteira.log.md, demais notas e experimentos do lab | nao listados em ENTRADAS |
| Higham, Accuracy and Stability (10.3/10.7) | livro, nao aberto nesta montagem; leitura de Higham e o criterio de OP-1066, nao desta tarefa; vao de literatura declarado |
| Rump-Jeannerod 2014 (SIMAX 35(2), 10.1137/130927231) | nao aberto: SIAM paywall, sem PDF aberto achado (tore.tuhh.de so metadados); ver Dados transcritos 3; vao de literatura |
| Arquivos baixados e nao usados: Ru14b.pdf (Rump, SIMAX 36(2) 385-392, outro artigo), webfetch pbhivo/8u4spw/7l4glz/i8g9zo/jy0rye/il8brj (restos de outras sessoes) | nao pertencem a esta tarefa |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-1065-claim-nativo-para-omega-c1000-9-114-rascunho-de-dossie-com-r.md | OP-1065 | titulo | OP-1065 — Claim nativo para omega(C1000.9) <= 114: rascunho de dossie com rigor justificad |
| research/oportunidades/OP-1066-vao-de-literatura-fonte-primaria-do-teorema-de-erro-retroati.md | OP-1066 | titulo | OP-1066 — Vao de literatura: fonte primaria do teorema de erro retroativo da Cholesky (Hig |
