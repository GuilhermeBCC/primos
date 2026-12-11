---
id: montagem:T-297:2d889977-b4b4-4f98-a87b-fe4935d3ae83
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-12-10
atualizado_em: 2026-12-10
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-297
papel: agente-cientifico
tarefa_sha256: ccfaf40be277d855c1a96b5866e74e1e73fc58c3d750bf38bf2ad881875d0db1
tarefa_contrato_sha256: 03fef67d063a0f8351fd15e7958e1d4f3fa6f69e9a95795b3f37c72e5dd5572d
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-297

## Instrucoes

Proposta pelo executor de T-291, confirmada por critico-t291. Motivo declarado: `RES-T-291` §5 só mediu θ = 1/2; a decomposição é barata e separa a parcela de ζ(1/2) da parte de paridade (H1). CRITERIO DE MORTE: abandona se, em `N ≥ 1e13`, `S_sq/√N` ficar a mais de 3 % de `−ζ(1/2)(Σ√θ_j − 1)` em algum caso com o erro não decrescente em log-log, ou se `S_sf/√N` não convergir. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

DETALHAMENTO DA MONTAGEM (etapa 0, sub-orq1210-i, 2026-12-10).

Definicoes herdadas de RES-T-291 secao 5 e do cabecalho de sarkozy-conferencia.js: para um multinomial N!/prod(x_j!), x_j = theta_j N, v_p o expoente de p, S_smooth = soma_{p<=sqrt N} v_p ln p; S_sq = soma_{p<=sqrt N} 2*floor(v_p/2) ln p (log do maior quadrado que divide o multinomial); S_sf = soma_{p<=sqrt N} (v_p mod 2) ln p. Identidade exata S_smooth = S_sq + S_sf. Limite de C-113 (condicional a Sander, Crelle 430, Teorema 3): S_smooth/sqrt N -> (k-1)/2 - zeta(1/2)(soma_j sqrt(theta_j) - 1). Hipoteses da tarefa, a testar sem escolher leitura depois: H_sq: S_sq/sqrt N -> -zeta(1/2)(soma_j sqrt(theta_j) - 1); H_sf: S_sf/sqrt N converge, e a tarefa pergunta se o limite e o analogo de (k-1)/2 (para k=2, theta=1/2 RES-T-291 mediu 0,49992 em N ~ 1,6e14). Se S_sq e S_sf somam o limite de C-113 a tarefa deve reportar o resto, sem forcar. Para theta=1/2 a correta e S_sq -> eta(1/2) = 0,60490; atencao ao fato de que a fonte secundaria escreve s(n) como o proprio quadrado.

Entrega (outbox/resultado.md = RES-T-297, mais codigo/ e tabelas/ opcionais): (1) ground truth no proprio output (pi(1e6)=78498, pi(1e7)=664579) antes de qualquer medida; (2) pre-registro escrito antes de rodar: hipotese, predicao, criterio de sucesso, criterio de morte (o da tarefa, a letra: N >= 1e13, 3 %, erro nao decrescente em log-log, ou S_sf/sqrt N nao convergir), rigor; (3) casos: binomiais theta=1/2, 2/5, 3/7, 1/3, 1/10 e multinomiais 1:2:4, k=3 central, k=4 e k=6 central, em >= 5 escalas de N (incluindo >= 1e13 e 1e14 se o crivo de sarkozy-conferencia.js, LIM = 1,5e7, permitir sqrt N ate ~1,2e7) e >= 20 amostras por escala (N sorteado com seed fixa e N em M*Z, M = mmc dos denominadores), declarando media, desvio, min e max e o erro relativo contra o limite; (4) tendencia em log-log do erro (declarar inclinacao e como foi ajustada) e comparacao com a correcao heuristica das parcelas i>=3 de forma-fechada-ruido-correcao (so descritiva); (5) controle nulo: a mesma decomposicao em um modelo de mesma densidade onde a paridade de floor(N/p) e sorteada (por exemplo v_p substituido por variavel com a mesma media por primo, ou N/p embaralhado), para ver se S_sf/sqrt N = (k-1)/2 sai do modelo de paridade e nao da estrutura; (6) conferir S_smooth contra a coluna C(N) de RES-T-288 / C-113 nos mesmos N (fechamento da identidade, erro maximo); (7) anomalias reportadas antes de interpretadas; (8) pergunta final da transferencia (sim/nao). NAO promover claim nem tocar C-113, lab.md, nota ou dossie: so propostas.md.

PORTAO E FRONTEIRA (AGENTS.md 2.13, 2.11). Fronteira antes do experimento: o arquivo de fronteira do lab p007-lei-parabolica-r3 nao existe no disco hoje (ls da pasta do lab, etapa 0, 2026-12-10). Estado publicado conhecido pelo bundle: (a) Sarkozy 1985 (J. Number Theory 20): ln(maior quadrado) ~ eta(1/2) sqrt N para C(2n,n), enunciado lido no Teorema 1 de Sander, Mathematika 39 (1992) [LIDO pelo critico em RC-T-291, pp. 25-26 do bundle de T-291]; Sarkozy no original nao lido; (b) Sander, Crelle 430 (1992), Teorema 3 [LIDO em T-298 pp. 1-16 pela imagem]; (c) busca externa da etapa 0 desta tarefa, WebSearch em 2026-12-10, consulta 'squarefree part of binomial coefficient asymptotic log largest square divisor multinomial sqrt(N) Sarkozy generalization' [LIDO — apenas titulos e resumos do buscador, nenhum corpo]: devolveu MathWorld (Sarkozy), Mathematika (a-th powers dividing binomial coefficients), INTEGERS c10 (Broughan, parte livre de quadrados de n!: log = n log 2 + O(sqrt n); central: 2n log 2 + O(sqrt n)), Granville-Ramare (Erdos), e, so como TITULO citado numa referencia de Broughan, Sander 'Prime power divisors of multinomial coefficients and Artin's conjecture' (nao aberto: vao de literatura, e o candidato mais proximo a precedente do caso multinomial). Nenhuma das fontes lidas traz S_sq nem S_sf para theta != 1/2 nem para multinomiais com k >= 3; isso NAO e prova de ausencia (corpo nao lido, uma consulta). O delta alvo honesto: esta tarefa e INSTRUMENTO (mede objeto que o lab define); so passaria a mover a fronteira se a constante de S_sq para theta != 1/2 ou multinomial se mostrar publicada ou refutada contra Sander/Sarkozy. O executor escreve em resultado.md uma secao 'Fronteira' com esses tres itens e o prazo de delta proposto, e uma proposta (propostas.md) para o arquivo de fronteira do lab e para uma oportunidade de leitura de Sander multinomial; nao grava no lab.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes/fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes/fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes/fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | bb1c8ad7fd7e8113ca5ac3acd455d5bb1935b18fb97647185274e76574077ea4 | perfil normativo e papel |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | 7290e881f7a806ca1ecc91e4aa48b8399717d302bf69666666df982be83b6542 | perfil normativo e papel |  |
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

| LAB-P007-LEI-PARABOLICA-R3 | research/labs/p007-lei-parabolica-r3/lab.md | 3a9d904d3f1a4485ef83a61df2e8360c85af6f14cd1c7c54310de0e688ff1b89 | lab alvo (leitura; nao editar) |  |
| research.labs.p007-lei-parabolica-r3.forma-fechada-ruido-2026-11-23 | research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md | 0893b6fc226fb166361367985e487af1cb09ecb0207d5a3e32a29dc77991cfe7 | nota com a forma, tabelas de erro e notas T-288 a T-298 |  |
| EVD-A-BRAIN-C-113 | research/evidencias/brain/C-113/evidencia.md | 9a780aaf58b33595bfd918e2639da0e395b887cc043b8aa65f975530a29482bd | claim nativo condicional que T-297 decompõe (leitura; nao editar) |  |
| RES-T-291 | research/tarefas/T-291/outbox/resultado.md | eeb01afbac7a9ab302ff9ea75162bbf79fc0808806f0e3a4a61fda8bd217e07c | origem da proposta; secao 5 define S_sq e S_sf | concluida |
| COD-T-291-SARKOZY | research/tarefas/T-291/outbox/codigo/sarkozy-conferencia.js | d9ef78cc083e5c601f16864a8c1372a4770492ec526f2c87df8e23850de3a435 | codigo de S_sq, S_sf, S_g1 a reutilizar/adaptar | concluida |
| SAI-T-291-SARKOZY | research/tarefas/T-291/outbox/tabelas/sarkozy-conferencia.saida.txt | 664470bb82f90e4ac565fc47da9e60a47f2b3f57e85089d6b4f451f6cd2ecbb7 | saida de referencia (theta=1/2) para ground truth | concluida |
| COD-T-288-COMPONENTES | research/tarefas/T-288/outbox/codigo/ruido-kummer-componentes.js | 8d0a75aeda7b059416e466c3a99c0298f2514e6b527745fee96fe3ad0a04c990 | floor com correcao de inteiro (fl) e componentes por i | concluida |
| research.labs.p007-lei-parabolica-r3.experimentos.forma-fechada-ruido | research/labs/p007-lei-parabolica-r3/experimentos/forma-fechada-ruido.js | 2bc89093c4d8b0be115ae371b67acaac05b4f32af287b9421c5b568ea6c04b0f | casos binomiais e multinomiais ja medidos para S_smooth |  |
| RC-T-291 | research/revisoes/RC-T-291-precedencia-sobrevive-sander-1992-aberto-nao-lido-muda-a-pro.md | 13d8ab62e38db39c457b48402ca7eb7e010ac4c6c0a0dedeaadb8a578523d153 | parecer que confirmou a proposta T-297 e fixou a notacao de s(n) | concluida |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-298/ e T-301/ (outbox e bundle) | prova de H1* por Sander e reproducao numerica de C-113: C-113 ja resume o que importa; T-297 mede a decomposicao, nao refaz a prova |
| research/tarefas/T-289/, T-290/, T-292/ a T-296/ | rotas alternativas de H1 (LWY, media quadratica, Vaughan): nao entram na medida de S_sq/S_sf |
| research/tarefas/T-299/ e T-300/ | rascunho de claim e rito de claim nativo: processo, nao medida |
| research/labs/p007-lei-parabolica-r3/fontes-externas/ | PDF e imagens de Vaaler e Graham-Kolesnik: ligados a H1, nao a decomposicao |
| research/labs/p007-lei-parabolica-r3/experimentos/forma-fechada-ruido-correcao.js | parcelas i>=3 heuristicas; o resumo esta na nota do lab (secao 'Por que converge devagar'), e o executor so as cita como descritivas |
| research/revisoes/RC-T-299*, RC-T-301*, RC-T-298* | pareceres de outras entregas; as ressalvas que importam estao em C-113 e na nota do lab |
| fonte externa: Sander, 'Prime power divisors of multinomial coefficients and Artin's conjecture' | nao aberta nesta montagem (so o titulo, via referencia de Broughan); vao de literatura declarado, ver Instrucoes |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
