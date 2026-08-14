---
id: montagem:T-033:1d337604-bf16-4b24-8ae8-009448b6a350
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-13
atualizado_em: 2026-08-13
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-033
papel: agente-cientifico
tarefa_sha256: 1c2c05925b80aab59e390d5965f0f971bc323409b42440f8bf5e2b528ff587c4
outbox: [resultado.md]
---

# Plano automático de contexto — T-033

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-020-residuo-das-13-retratacoes-2-contradicoes-vigentes-no-regist.md (OP-020). Por que vale: Enquanto (c) durar, qualquer trabalho que use C-012 ou C-013 como premissa se apoia num claim que o proprio registro declara retratado — e a projecao, que e a superficie mais lida, mostrava confirmed limpo. As quatro de (g) sao conhecimento que o projeto pagou para produzir e nao consegue mais explicar: quem quiser saber por que aquilo caiu nao tem onde ler. Custo estimado pela oportunidade: (c) e baixo em execucao e alto em autoridade: a correcao e uma linha do REGISTRY, mas REGISTRY vive em obsidian/, que e intocavel por qualquer papel do fluxo — precisa de decisao do dono sobre QUAL das duas afirmacoes vale, e isso e revisao cientifica, nao conserto de registro. (g) e arqueologia: buscar no historico do Git a origem de quatro retratacoes sem ligacao. NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Duas medicoes independentes. (1) Se a origem legada de R-01, R-02, R-05 e R-06 nao permitir reconstruir o que cada uma retratou, elas ficam declaradas residuo irrecuperavel e a tarefa falha por criterio proprio nessa metade — nao se inventa ligacao. (2) A contradicao C-012/C-013 NAO e resolvida por esta tarefa em nenhuma hipotese: REGISTRY.md vive em obsidian/, intocavel, e escolher entre as duas afirmacoes e revisao cientifica. A tarefa entrega a escolha instruida ao dono; se nao conseguir instruir a escolha (isto e, se nao conseguir dizer que evidencia sustenta cada lado), falha. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

**Montagem — o que foi acrescentado ao plano automatico, e por que.** O plano automatico
desta ferramenta traz o nucleo legado (REGISTRY, STATE, RETRACTIONS), as normas e o papel:
32 arquivos, e nenhum deles e um documento que ja tenha MEDIDO este terreno. Quinze arquivos
foram acrescentados a mao pelo montador, e a razao esta registrada em OP-027: o bundle de
T-032 omitiu os pareceres e as entregas que ja localizavam os artefatos em disco, e o
executor concluiu que os artefatos nao existiam. Aqui isso morderia duas vezes, e os dois
pontos estao nomeados abaixo.

**Precedencia, conferida por termo exato antes de montar (papel secao 2).** Buscados C-012,
C-013, R-01, R-02, R-05 e R-06, literalmente, em research/ e obsidian/. Tres achados que
mudam o ponto de partida da execucao:

1. **R-05 e R-06 NAO sao residuo irrecuperavel sem exame.** A proposta P-018 (higiene
   retroativa de R-05 e R-06) recuperou fontes e mede que a acusacao de fabricacao contra
   R-06 nao se sustenta - a aritmetica favorece bug de logaritmo sobre fabricacao, e o valor
   3.62M e contagem em janela, nao contagem cumulativa. pendencias.md registra P-018 como
   pendente. A metade (g) do criterio de morte so pode ser declarada depois de confrontar
   P-018;
2. **o lado retratado de C-012 e C-013 tem sucessor CONFIRMADO.** A linha 22 do REGISTRY diz
   Claims retratados: C-012, C-013 (R-09, R-10) - mecanismo agora explicado por C-108, e
   C-108 esta CONFIRMADO na tabela, com evidencia em verify_r09_wall_resultado.md, incluido
   aqui. Isso e assimetria de evidencia entre os dois lados da contradicao, e e exatamente o
   que a metade (2) do criterio de morte pede que seja dito ao dono;
3. **R-01 e R-02 nao aparecem em lugar nenhum alem de RETRACTIONS.md e da tabela do
   REGISTRY** - sem proposta, sem auditoria, sem claim que os cite. pendencias.md os agrupa
   com R-05 sob auditoria pendente. Ausencia de precedente nao prova que nada exista; prova
   que a busca por termo exato nesta arvore de trabalho nao achou.

**O que o bundle NAO autoriza concluir.** Nada aqui e novidade cientifica e a tarefa nao
promove claim. A metade (c) e explicitamente irresoluvel por esta tarefa: REGISTRY.md vive
em obsidian/, que nenhum papel do fluxo escreve. A entrega instrui a escolha do dono; nao a
faz.

**Modelo nulo (papel secao 4).** T-033 nao propoe estatistica candidata - o objeto e
arqueologia documental e leitura de registro. A exigencia de medir a estatistica tambem em
pelo menos um modelo nulo nao se aplica, e isto fica declarado aqui para que a ausencia nao
seja lida como omissao de montagem.

**Criterio de morte, pre-registrado antes da execucao.** Duas medicoes independentes, nos
termos ja congelados no cabecalho de tarefa.md. Metade (g): se a origem legada de R-01,
R-02, R-05 e R-06 - confrontada com P-018 e com pendencias.md, ambos no bundle - nao
permitir reconstruir o que cada uma retratou, elas ficam declaradas residuo irrecuperavel e
a tarefa falha por criterio proprio nessa metade; nao se inventa ligacao. Metade (c): se a
entrega nao conseguir dizer que evidencia sustenta cada lado da contradicao, falha. Uma
tentativa; sem pivo.

**Se faltar contexto.** Devolva a tarefa nomeando o arquivo que falta - isso e falha de
montagem, nao sua. Toda exclusao desta montagem esta na tabela Exclusoes com o caminho em
disco: um documento listado ali existe e foi lido, e nao deve ser tratado como inexistente.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | obsidian/brain/REGISTRY.md | 036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | obsidian/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | obsidian/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | b274433a52faf0287502589110bd62195d53d41f9213a58994ff5616600b31e6 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 7b65d1ae253bdc1ee54668a449803348b59abf94989da2c81bf2e2c61542ed20 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | e4a3bcc33b141fed052591eee9fa92c9c51e83b395a6568c05db92837581d9f4 | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 59aa5bdce2113ad5f95a2af15890a40f86154dfcfd85cc37a1e603f16899ca24 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 9ea543c015c21288fbfc54fc610c12343a16b45f59a0a08d9ac131a02db8cba6 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 1cb9e5006d7e3ddb015685ef6d8bbe28eb0cf53b48729a0ad25e9c889ae7a3d9 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 8c0187eb8183591db225e0ffd176e4635e4fe6dc73e083b2843ab6ed82e4d6a1 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | d2a3867f414024b778087a26b45193b72c6b0161c74dbc9d07245000bce12259 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| F-02 | obsidian/brain/fronteiras/F-02_curvas_elipticas.md | 9dc44baf573f0e3f93f9629ced987ba9234aee10eedcf5d12e99744df9d67ae7 | contradicao C-012/C-013 - lado RETRATADO: a prosa da fronteira lista retracted C-012 e C-013 e risca os dois no corpo |
| PSQ-RESULTADOS-M2-EC-2026-05-16 | obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_2026-05-16.md | 26ed0e49ac92aa1729288bbd3170e08abdc93c188f5ec87a511ca18715a4d2ae | contradicao C-012 - lado CONFIRMED: resultado de 16/mai que a tabela do REGISTRY cita como evidencia (3 somas comparadas em C++ 10^8) |
| PSQ-RESULTADOS-M2-EC-LOGDETREND-2026-05-17 | obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_2026-05-17.md | d0eaecbc0d3ef217b76c504c9edc4b7449298f9b0f2440013981a95a9eb2e3d3 | contradicao C-013 - lado PARTIAL: origem do theta_EC = 0.894 com detrend |
| SRC-LAB-EC-VERIFY-R09-WALL | obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md | 62a1e2b203458f32eda4da9353ba8fad22d19d2571914f088ab53e36cef34549 | contradicao - lado RETRATADO: evidencia citada por C-108, que o REGISTRY declara CONFIRMADO e diz explicar R-09 e R-10 |
| SRC-LAB-EC-AUDITORIA-M2-2026-05-19 | obsidian/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md | 9d129774652b196561bc01164374e3aab8cd1ec7229d35adba1e156379819dfe | auditoria de 19/mai sobre M2 EC, posterior aos dois resultados que sustentam C-012 e C-013 |
| SRC-CODIGO-M2-GENERIC-RUN | obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_generic_run.cpp | fa48294e73e699f0bce0da6edc6fd9f0acad837631d379946d37912dc5c1ce7c | artefato nomeado na coluna de evidencia de R-09 e R-10 no REGISTRY - congelado para que a existencia dele nao precise ser inferida |
| PRP-PROPOSTAS-P-018-HIGIENE-RETROATIVA-R05-R06-PROPOSTA | obsidian/brain/propostas/P-018_higiene_retroativa_R05_R06/PROPOSTA.md | a81b626ebeddec471fad0bc812d9f08b089f384d56affee66544e304906dcae7 | residuo (g): proposta que RECUPERA fontes de R-05 e R-06 e mede que a acusacao de fabricacao de R-06 nao se sustenta |
| ENT-T-014 | research/entregas/T-014-retratacoes.md | 9f9120ced893a557ed6554b05adb397f6f065febc1bbcbf729c1e23081c80e7f | a medicao anterior deste mesmo terreno: classificacao das 13 retratacoes em (a) ate (g) e a leitura das 4 linhas do REGISTRY que compoem a contradicao |
| REV-T008-T015 | research/entregas/REVISAO-T008-T015.md | bab6c7c661ca8eed53cf0f284e3a01ce78016a80d6f888923335a9e8fa1ff289 | a revisao critica que atacou T-014 e a aprovou sem ressalva - delimita o que ja foi conferido e o que a revisao explicitamente nao confere |
| AUD-REGISTRY-79 | research/evidencias/externas/AUD-REGISTRY-79-artefatos.md | 50ffa8bf35dfab72758022ca1eb7b72ee28e322877a02da5f24d166b9890a9c3 | varredura dos 79 claims: registra que C-012 e C-013 sao os dois declarados retratados na prosa e confirmados na tabela, e que nenhum dos dois tem dossie |
| research.migracao.pendencias.v1 | research/migracao/pendencias.md | 3d3b0396c61ae26e41dc2cec1e885beac4bf158b6018944a25c0e753952e382a | estado declarado das pendencias: C-012/C-013 bloqueada por revisao cientifica; R-06 com P-018 pendente; R-01, R-02 e R-05 com auditoria pendente |
| AUD-MIG-2026-08-11-006 | research/migracao/auditorias/claims-lotes2e3-2026-08-11.md | d4e306c1b728ea42958cdd3b2b1680997cfe5308864a8b0eb7371311a5c042fd | auditoria que nomeia a fonte do bloqueio de C-012 e C-013 (alinhar as retratacoes R-09 e R-10, por pendencias.md) |
| AUD-FASE-3 | research/migracao/ACHADOS-FASE-3.md | 5c58c0efecea1d0e3d3c36cbeb89119cef79c32cce22c754f1f077edbd361362 | explica por que C-012 e C-013 nao aparecem na projecao nem em propriedade.md: ficaram fora da migracao por decisao registrada, nao por defeito de navegacao |
| PROJ-INDEX-PESQUISA | research/projecoes/index.md | b0d65cf4746bb725032562ad45c30ee83fc631f365adb37b1bb0bfa280f5e748 | superficie derivada mais lida, ja com o selo REGISTRY SE CONTRADIZ em C-012 e C-013 - o estado vigente do que a oportunidade chama de marcar sem resolver |
| OP-011 | research/oportunidades/OP-011-10-das-13-retratacoes-nao-tem-claim-que-se-declare-retratado.md | 5ad63898052b2f0d5c30df463c34298a17c5ac5149db20c188eab78649591f40 | origem da linhagem, refinada por T-014: registra os CINCO sem explicacao antes de R-07 ser reclassificado, e serve de marco do que mudou |

## Exclusoes

| caminho | motivo |
|---|---|
| research/evidencias/brain/R-01, R-02, R-05, R-06, R-09 e R-10/retratacao.md | EXISTEM em disco e foram lidos na montagem. Excluidos por PROPRIEDADE, nao por ausencia: R-01 ate R-13 estao em fase preparada em propriedade.md, onde obsidian/ e autoritativo (papel montador-contexto secao 1), e o caminho autoritativo de todos e obsidian/brain/REGISTRY.md. Incluir o lado research/ junto do legado seria dual-write. O enunciado retratado e o motivo declarado entram integralmente por obsidian/brain/.research/RETRACTIONS.md e pela tabela de retratacoes do REGISTRY. O que o lado preparado acrescenta e hash de proveniencia mais a frase nenhum claim do registro aponta para esta retratacao - que e o proprio achado, ja registrado em T-014 |
| C-012 e C-013 | Sem linha em propriedade.md. Por OP-025 a entidade permanece legada e o enunciado autoritativo entra por obsidian/brain/REGISTRY.md, que e entidade-nucleo desta montagem. Nao ha arquivo proprio a incluir |
| C-108 | Fase preparada em propriedade.md, caminho autoritativo obsidian/brain/REGISTRY.md, ja incluido como nucleo. A linha de C-108 no REGISTRY e load-bearing para esta tarefa: declara CONFIRMADO o mecanismo que explica R-09 e R-10 |
| obsidian/labs/curvas_elipticas_schoof/codigo/m2_generic_run.cpp | Copia byte-a-byte identica (mesmo sha256 fa48294e...) da que entrou por obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/. Nenhuma das duas esta em propriedade.md; incluir as duas nao acrescenta informacao |
| research/oportunidades/OP-020-residuo-das-13-retratacoes-2-contradicoes-vigentes-no-regist.md | Texto integral ja reproduzido na secao Instrucoes de tarefa.md, que entra congelada no bundle. Incluir o arquivo duplicaria a mesma prosa |
| research/evidencias/externas/AUD-ZETA23-impacto-nos-claims.md | AUD-REGISTRY-79 se refere a contradicao de AUD-ZETA23, mas a leitura direta do arquivo mostra que ele nao trata de C-012 nem de C-013. Excluido por irrelevancia MEDIDA, nao por esquecimento - e a referencia cruzada de AUD-REGISTRY-79 e imprecisa |
| obsidian/brain/ROADMAP.md | 119 KB e nenhuma ocorrencia de C-012, C-013, R-01, R-02, R-05 ou R-06 fora de listas genericas do tipo R-01..R-13. Fora de escopo |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
