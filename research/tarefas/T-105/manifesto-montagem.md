---
id: montagem:T-105:4240db3a-4c33-413d-ae84-b2bf643ef826
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-06
atualizado_em: 2026-09-06
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-105
papel: agente-cientifico
tarefa_sha256: fd63a156499f991dfade4bbde6cfe94287b536df681d3e094a782f202d89d23d
tarefa_contrato_sha256: 8652f3a3310003d760755419aaf6413362122fe6dcd386d791f4ed142673fb6d
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-105

## Instrucoes

**Escopo.** Uma pergunta so: o achado `gargalo-espera-recente` de
`research/ferramentas/retrospectiva.js` e chaveado em `m.vazao.gargalo`, que e
`espera_por_estado[0]`, o TOP-1 por soma vitalicia. Medir, nos oito pontos pre-registrados,
**quais estados cruzariam o limiar se a varredura corresse sobre a lista inteira** — e nao
apenas sobre o top-1. Nada alem disso.

**O limiar e o de producao, e nao se recalibra nesta tarefa.** `W = LIMIARES.janelaRecenteDias
= 2` dias, `r >= LIMIARES.razaoEsperaRecente = 1,5`, `n >= LIMIARES.passagensRecentesMin = 5`,
com `r = media_recente_horas / media_horas` do MESMO estado. OP-371 e OP-373, ambas
incorporadas e abertas, dizem por que `W` e a forma da grandeza (media contra mediana) sao uma
decisao so: mexer em qualquer das duas mediria a escolha de forma, e nao o fluxo. Se a
varredura sugerir que outro `W` ou outra forma mudaria a resposta, isso e **proposta**
(`outbox/propostas.md`), nunca conserto desta entrega.

**Os oito pontos.** Sao os de `RES-T-047` secao 4, congelada neste bundle: 2026-08-12,
08-13, 08-14, 08-15, 08-16, 08-18, 08-19 e "08-19 (vivo)". Os sete primeiros tem fonte
primaria congelada em `research/projecoes/retrospectiva-2026-08-{12,13,14,15,16,18,19}.md`;
o oitavo so existe como comando em `RES-T-047` secao 3. Os oito instantes `T` calibrados por
minuto estao publicados em `RES-T-072` secao 2 e sao **pre-registrados**, nao escolhidos aqui.

**Entrada.** `research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, `sha256`
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, 1.296 linhas, 114 tarefas,
formato `tarefa,ocorrido_em,estado_destino` (terceiro campo vazio no evento de criacao).
**Ela e a UNICA entrada de cadeia.** Nao leia `research/tarefas/*/eventos/` — a arvore viva
esta declarada em Exclusoes e ler dela seria reabrir o repositorio depois do congelamento.
O programa deve **abortar** se o `sha256` da entrada divergir do valor acima.

**Instrumento.** `research/tarefas/T-106/outbox/codigo/replay.js` ja implementa `vazaoAsOf`,
que devolve `espera_por_estado` para TODOS os estados com `janela[W].n` e
`media_recente_horas` — exatamente a varredura pedida. Reuse a funcao; **nao** reuse
`carregarCadeias`, `grade` nem `main`, que varrem a arvore viva. `retrospectiva.js` entra como
LEITURA (e de la que vem o significado de cada grandeza e o texto do achado) e **nao deve ser
executado**.

**Ground truth obrigatorio, antes de qualquer numero novo (papel, secao 3).** O programa
publica no proprio output, e a entrega transcreve:

1. para o estado `criada`, nos oito `T`, o trio `(horas, passagens, media_horas)` contra os
   valores publicados em `RES-T-047` secao 4 — 193,5/34/5,7 · 543,9/34/16 · 785/41/19,1 ·
   808/41/19,7 · 975/52/18,7 · 1339,6/64/20,9 · 1353,2/68/19,9 · 1359,2/71/19,1 — e contra as
   sete projecoes primarias congeladas;
2. para o mesmo estado, nos oito `T`, o quarteto `(media_horas, media_recente_horas(2d), n, r)`
   contra a tabela de `RES-T-072` secao 6 — 5,7/9,6/20/1,68 · 16/10,1/22/0,63 ·
   19,1/41,8/14/2,19 · 19,7/32/19/1,62 · 18,7/26,9/22/1,44 · 20,9/27,4/16/1,31 ·
   19,9/20,7/18/1,04 · 19,1/14,8/18/0,77 — e a contagem de quantos dos oito `criada` e de fato
   o top-1 por soma vitalicia.

**Se qualquer celula do ground truth divergir, nenhum numero da varredura vale** (papel, secao
3): reporte a divergencia, nao a interprete, e nao publique a varredura como se conferida.
Divergencia de arredondamento na ultima casa e esperada e deve ser dita como tal, com o valor
dos dois lados.

**Ancoramento: declare o que ele exercita (papel, secao 3, OP-447).** O ground truth acima
confere `horas`, `passagens` e `media_horas`, que sao funcoes da soma vitalicia, e — no item 2
— `media_recente_horas` e `n` **de um unico estado**. A varredura le esses mesmos campos em
TODOS os estados. Pergunte por escrito: existe perturbacao da cadeia que mova a varredura e
deixe o ancoramento fixo? Se existir, diga isso ao lado da contagem de celulas conferidas.

**A medicao.** Para cada um dos oito `T` e para **cada estado** de `espera_por_estado`,
publique `estado`, `horas`, `passagens`, `media_horas`, `n` (fechamentos em `W = 2d`),
`media_recente_horas` e `r`, marcando quais cruzam o limiar (`n >= 5` **e** `r >= 1,5`) e qual
e o top-1 por soma vitalicia. A tabela inteira vai para `outbox/tabelas/`; o resultado
transcreve ao menos os estados que cruzam e o top-1.

**Criterio de morte, ja pre-registrado no contrato da tarefa (nao o reescreva).** Se o
conjunto de estados que cruza o limiar for **identico ao top-1 nos oito pontos** — isto e, se
em cada um dos oito o conjunto tiver exatamente um elemento e esse elemento for o top-1 —, a
varredura nao acrescenta informacao e a tarefa **falhou**. A entrega responde na forma:
oito pontos, conjunto medido em cada um, e o veredito. Nao concorde com a conclusao de
`RES-T-072` secao 9.2: aquela medicao foi **viva, em 2026-08-24**, e nao nos oito pontos; ela
e hipotese a testar, e nao resposta a confirmar.

**Controle obrigatorio (papel, secao 4).** A varredura mede uma DEPENDENCIA — entre quando a
passagem fechou e quanto ela esperou —, e a entrega anterior ja usou shuffle para isso.
Reproduza o mesmo controle na varredura: embaralhe, com **>= 20 seeds**, qual `dt` pertence a
cada instante de fechamento, preservando a marginal dos `dt` e o conjunto de instantes, e
reporte a distribuicao do numero de estados que cruzam por ponto (`<k> +/- sigma`, min e max).
Se o valor real cair dentro da nuvem embaralhada, o achado e estrutura da marginal e nao
dependencia — registre isso como **artefato** e nao promova. Declare o percentil resolvivel
(`1 - 1/M`) e nao afirme alem dele.

**Anomalia (papel, secao 7).** `OP-366` mede que o top-1 troca de identidade em
2026-08-22T16:00Z, ou seja, DEPOIS dos oito pontos. Se dentro dos oito pontos o top-1 trocar,
ou se um estado com `n` alto tiver `media_horas` proxima de zero (razao explosiva por
denominador pequeno), reporte antes de interpretar, com o teste que distingue bug de fenomeno.

**Saidas autorizadas.** `outbox/resultado.md` (obrigatoria); opcionais `outbox/codigo/*.js`,
`outbox/tabelas/*.txt`, `outbox/tabelas/*.csv`, `outbox/tabelas/*.json` e
`outbox/propostas.md`. Nada fora de `research/tarefas/T-105/outbox/`.

**Proibicoes.** Nao promover claim (a barra e `AGENTS.md` secao 2.5 e quem a atravessa e o
`revisor-integrador`). Nao escrever em `fontes-legadas/` nem em `research/ferramentas/`: esta
tarefa MEDE `retrospectiva.js`, nao o conserta. Nao alterar `LIMIARES`. Nao criar tarefa nem
oportunidade diretamente — propor em `outbox/propostas.md`. Sem rede.

**Criterio de aceitacao.** A entrega declara: o que mediu, contra que ground truth, o que NAO
mediu, e o limite do que afirma — em particular que a cadeia congelada termina em
2026-08-26T14:05:36.457Z e que nada aqui alcanca o fluxo depois disso.

SENTINELA-T-105-INSTRUCOES-COMPLETAS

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
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | a porta de propriedade do papel secao 0.1, consultada na etapa 0 e MANTIDA no bundle porque ha folga de orcamento. O que a consulta devolveu: nenhuma fonte desta tarefa e entidade cientifica migrada (todas vem de research/ferramentas, research/projecoes, research/oportunidades, research/revisoes e research/tarefas/*/outbox) e as tres fontes legadas do plano automatico estao na raiz legada fontes-legadas/. Nao ha dual-write possivel |  |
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

| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | 840ed268f04cb904604c2b344fa43a98344c4927a74ec5d4ea9c18b697e57bf2 | o objeto da tarefa: LIMIARES (janelaRecenteDias, razaoEsperaRecente, passagensRecentesMin), medirVazao e o achado 'gargalo-espera-recente', chaveado em `m.vazao.gargalo` (top-1 por soma vitalicia) e nao na lista `espera_por_estado` |  |
| RES-T-047 | research/tarefas/T-047/outbox/resultado.md | 80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155 | secao 4: os OITO PONTOS pre-registrados no criterio de morte desta tarefa, com horas/passagens/media_horas e a fonte de cada linha | |
| RC-T-047 | research/revisoes/RC-T-047-a-medicao-de-res-t-047-reproduz-integralmente-e-a-leitura-de.md | a718d0f9984abed1bddd1f670ef6842a30d442533b885c47ab883cfbd12b6e5f | o parecer que reproduziu RES-T-047 secao 4 de forma independente; sem ele os oito pontos entrariam como transcricao de ator unico |  |
| RES-T-072 | research/tarefas/T-072/outbox/resultado.md | 3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f | secao 2 (os oito `T` calibrados por minuto contra os oito pontos, e o ground truth do replay), secao 6 (a tabela do alarme nos oito pontos, so para o top-1) e secao 9.2 (a medicao viva de 24/ago que propos esta tarefa) | bloqueada |
| PROP-T-072 | research/tarefas/T-072/outbox/propostas.md | b9c9c7c5458b5a0b3ffac1abc4fda694d7ba37e9e176cca799173a1fe112188b | o texto integral da proposta que virou T-105, com objetivo, criterio de morte e classe pretendida — e a linha da qual OP-452 restaurou o contrato truncado | bloqueada |
| replay.js (T-106) | research/tarefas/T-106/outbox/codigo/replay.js | dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a | o instrumento as-of ja entregue: `vazaoAsOf` devolve `espera_por_estado` para TODOS os estados com `janela[W].n` e `media_recente_horas`, que e exatamente a varredura que o criterio de morte pede. Existe porque RC-T-072 achado 3 mediu que o replay de RES-T-072 nao estava no repositorio | bloqueada |
| cadeia_congelada.csv (T-114) | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | a ENTRADA congelada do replay: 1.296 linhas, 114 tarefas, de 2026-08-11T20:57:50.063Z a 2026-08-26T14:05:36.457Z, formato `tarefa,ocorrido_em,estado_destino`. Cobre inteiramente os oito pontos (12 a 19/ago). Tarefa produtora concluida, logo artefato imutavel |  |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | e856368c350869857027a8fe4a9444a7efc3a503627b3134ff50173a172d71ec | o parecer de merito contra T-072: achado 1 (media x mediana como forma da grandeza recente), achado 2 (denominador simetrico) e achado 3 (o replay ausente). Os tres alcancam qualquer varredura que reuse `media_recente_horas` |  |
| OP-223 | research/oportunidades/OP-223-op-055-atribui-o-defeito-a-recriacao-zerar-o-relogio-e-o-mec.md | df68dd96c46413c1f44aaa60d5f004a5c635698218ade1996c391a52b555796f | as populacoes DISJUNTAS: `paradas` (tarefa viva, estado atual, intervalo aberto) contra `espera_por_estado` (toda tarefa, intervalos fechados). A varredura corre sobre a segunda |  |
| OP-224 | research/oportunidades/OP-224-limiares-horasparadaviva-72h-nunca-foi-cruzado-de-12-a-19-ag.md | 0f7be5543e6f935caaa8a7fb21fc15f73c304289f03fa39cd3ed2897ed20fa9a | mede que o portao encadeado deixava o gargalo INERTE de 12 a 19/ago — exatamente a janela dos oito pontos |  |
| OP-225 | research/oportunidades/OP-225-media-horas-de-retrospectiva-js-115-e-media-cumulativa-vital.md | 77e7e32779f257ab406dfb702262227e7f7e389146dc79be6d961b432c96ee7f | por que `horas` e `media_horas` nao servem de gatilho, e por que o denominador da grandeza recente nao pode herdar a historia |  |
| OP-366 | research/oportunidades/OP-366-vazao-gargalo-trocou-de-criada-para-contexto-pendente-em-22-.md | 2d5ccd451e8219dc6da2b0b80ea8cf40bfcc7ba04ddb0d21de6f26c97ffe04b6 | a troca de identidade do top-1 em 2026-08-22T16:00Z: e a razao pela qual "quem e o gargalo" e uma variavel, e nao um alvo fixo, dentro da propria janela de validacao |  |
| OP-371 | research/oportunidades/OP-371-o-disparo-vivo-de-gargalo-espera-recente-e-um-lote-de-destra.md | 0f5bebb46db81bbb8c05cc9ad86a6e82b0d9e38735af5be9c90b31e7331de772 | o achado 1 de RC-T-072 transportado para fora da pasta de T-072; enquanto estiver aberta, `W` e a FORMA da grandeza recente nao se recalibram |  |
| OP-373 | research/oportunidades/OP-373-a-escolha-de-janelarecentedias-inverte-sob-a-forma-mediana-d.md | ebf3be758b6c3e44e9b25dca54be6077f088ef02dc814c2631361cac25b4ddc0 | mede que media e mediana ORDENAM os sete `W` candidatos de jeito oposto; e o limite que impede esta tarefa de tocar em `W` |  |
| RETRO-2026-08-12 | research/projecoes/retrospectiva-2026-08-12.md | b4e6bec0c6724711716bf525ddcc3a76656db6d9117fbe121bdf06f2e497a8be | ponto 1 dos oito, na FONTE PRIMARIA e nao na transcricao de RES-T-047 |  |
| RETRO-2026-08-13 | research/projecoes/retrospectiva-2026-08-13.md | 51efbaf3a9bcf8e38b0e29d411da6218f34ed2bec5ff44db4ee7bf2037d22ad4 | ponto 2 dos oito, na fonte primaria |  |
| RETRO-2026-08-14 | research/projecoes/retrospectiva-2026-08-14.md | df9ccbf5a0921e08d22adb6a0f764718bc1da14093a0c8624ee104835ae5c2b2 | ponto 3 dos oito, na fonte primaria |  |
| RETRO-2026-08-15 | research/projecoes/retrospectiva-2026-08-15.md | 9ac13587c28374e2e010ff2e743ff62650f1749e374155d1fb5c166a301f5060 | ponto 4 dos oito, na fonte primaria |  |
| RETRO-2026-08-16 | research/projecoes/retrospectiva-2026-08-16.md | 3f31ee732028e9a9c4a2dfad386a8167d961c6e5547124e90b12fed4de1acec0 | ponto 5 dos oito, na fonte primaria |  |
| RETRO-2026-08-18 | research/projecoes/retrospectiva-2026-08-18.md | 2ccf173d33c256359894e81cfbdd54879fe91c338c140dadeb0b28e25a9a009f | ponto 6 dos oito, na fonte primaria |  |
| RETRO-2026-08-19 | research/projecoes/retrospectiva-2026-08-19.md | 06dca6eb90b255d3f5002e24163c303d858178836fe33cf1a645a5f418f2597f | ponto 7 dos oito, na fonte primaria. O ponto 8 ("19/ago vivo") nao tem projecao: ele e comando, e so RES-T-047 secao 3 o publica |  |
| OP-055 | research/oportunidades/OP-055-recriacao-de-tarefa-zera-o-relogio-de-parada-e-o-gargalo-cri.md | afdc23e217f8539fb1b2d9bad0c51c21182b9436c95b942474eea51bf51a6a1f | a raiz da linhagem: e ela que enuncia que o alarme nao ve `criada`, e e contra ela que RES-T-047 mediu os oito pontos |  |
| OP-367 | research/oportunidades/OP-367-bundle-de-t-072-montado-em-24-ago-congela-projecoes-de-12-a-.md | 8fd7b50496699cedeca343702f72961f87836197d4addd6f1be6b5031b2e0b34 | o defeito de montagem medido no bundle de T-072: incorporar um intervalo da serie de projecoes e nao declarar o resto. Esta montagem incorpora exatamente a mesma serie e por isso declara as 17 restantes em Exclusoes |  |
| RC-T-073 | research/revisoes/RC-T-073-a-mudanca-reproduz-integralmente-na-raiz-viva-e-nos-seis-con.md | 0755b30e35c93add6ec82727209cd63d95618e0c5a95fffe1358224cf4bedf64 | o parecer da mudanca que SEPAROU `gargalo-por-estado` de `fila-parada` e deixou o limiar em aberto; e o degrau imediatamente anterior ao gatilho que esta varredura amplia |  |
| RC-T-114 | research/revisoes/RC-T-114-as-25-grades-reproduzem-byte-a-byte-sob-implementacao-indepe.md | fd56207dbf29cda20d685182a07d7f084dc3025d4dcd4e3dae4e61275c84599e | a reproducao INDEPENDENTE que valida a cadeia congelada e o laco de `vazaoAsOf`: sem ela, a entrada deste bundle seria artefato de ator unico |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/projecoes/retrospectiva-*.md (as outras 17 de 24) | SERIE PARCIALMENTE INCORPORADA, exclusao em bloco com motivo unico (OP-367, incorporada). Incorporei os SETE arquivos de 12 a 19/ago porque sao a fonte primaria dos sete primeiros dos oito pontos que o criterio de morte nomeia. As outras 17 (20, 21, 25, 26, 27 com seis sufixos, 31 com dois sufixos, 09-01, 09-03) sao POSTERIORES a janela dos oito pontos e nenhuma participa do criterio. A serie NAO termina em 19/ago: ela continua ate 2026-09-03, e este bundle declara que parou de olhar ali de proposito, e nao que a serie acaba ali |
| research/projecoes/ (execucoes.md, execucoes-por-lab.md, fila-oportunidades.md, fila-zeladoria.md, fronteiras.md, index.md, index.html, graph.json, objetivos.md) | as outras nove projecoes do diretorio, conferidas por `ls`. Nenhuma publica `espera_por_estado`, `media_recente_horas` nem `vazao.gargalo` — as tres grandezas da varredura. Sao projecoes de fila, de lab e de grafo |
| research/tarefas/*/eventos/ (a arvore VIVA de eventos, 161 tarefas) | a entrada do replay e a CADEIA CONGELADA de T-114 (`sha256 af09e376...`), e nao a arvore viva. Esta e a diferenca deliberada em relacao a RES-T-072 secao 2, que leu a arvore viva e teve de declarar isso como decisao de escopo a ser julgada: aqui a entrada e artefato imutavel de outbox concluida, congelado por digest dentro do bundle. LIMITE DECLARADO: por isso a medicao nao alcanca evento algum posterior a 2026-08-26T14:05:36.457Z nem tarefa criada depois de T-114, e a entrega tem de dizer isso |
| research/ferramentas/ (as outras 34 ferramentas .js) | so `retrospectiva.js` define `LIMIARES`, `medirVazao` e o achado `gargalo-espera-recente`. `tarefas.js` seria a dependencia de `replay.js` (`readEvents`, usada por `carregarCadeias`), mas a entrada aqui e a cadeia congelada em CSV, entao `carregarCadeias` nao e usada — e a mesma decisao que T-114 tomou e publicou na secao 2.1 dela. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o interior dessas 34 |
| research/tarefas/T-106/outbox/resultado.md, propostas.md e tabelas/varredura_w.txt | RES-T-106 e a tentativa de recalibrar `W` FORA da amostra, e ela falhou pelo criterio pre-registrado. Esta tarefa NAO toca em `W`: usa `W = 2d` como esta em producao, porque OP-371 e OP-373 (ambas incorporadas) dizem que `W` e a forma da grandeza sao uma decisao so e nao se recalibram enquanto OP-371 estiver aberta. De T-106 entra somente `codigo/replay.js`, como instrumento |
| research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | 3 hits do portao. Parecer sobre a tarefa de calibracao de `W`, cujo objeto esta fora desta varredura pela razao acima. O que dele alcanca esta tarefa — que `W` nao se recalibra agora — chega por OP-371 e OP-373, incorporadas |
| research/tarefas/T-114/outbox/resultado.md, propostas.md, codigo/medir-c2-selecao.js e tabelas/medicao.txt | de T-114 entra somente a CADEIA CONGELADA, que e dado de entrada. O objeto cientifico de T-114 e outro (selecao de argmax de `A` e `Q` sobre 25 grades de instantes), e importa-lo traria conclusao alheia para dentro de uma varredura que tem de medir por conta propria. O parecer RC-T-114, que valida a cadeia por implementacao independente, ESTA incorporado |
| research/tarefas/T-047/outbox/propostas.md | as propostas de T-047 nao sao a fonte dos oito pontos; a fonte e a secao 4 do resultado, incorporada. Conferido por `ls`: a outbox de T-047 tem exatamente dois arquivos |
| research/tarefas/T-072/outbox/ | conferido por `ls`: a outbox de T-072 tem exatamente `resultado.md` e `propostas.md`, e os dois entraram. Nao ha terceiro arquivo omitido |
| research/oportunidades/OP-408-a-guarda-de-sha256-do-bundle-congela-o-fonte-compartilhado-i.md | 2 hits do portao. Objeto e a guarda de `sha256` do montador sobre fonte compartilhada, nao a varredura de estados. Alcanca a MONTAGEM (este bundle congela `retrospectiva.js`, que e fonte viva compartilhada) e nao a MEDICAO; o efeito pratico ja esta coberto pelo digest publicado em `prova-contexto.md` |
| research/oportunidades/OP-461-a-agenda-do-fluxo-parou-64-04-h-entre-22-e-24-ago-3x-a-segun.md | 2 hits do portao. Mede uma parada de agenda entre 22 e 24/ago, FORA da janela dos oito pontos (12 a 19/ago). Nenhum dos oito instantes cai nesse intervalo |
| research/oportunidades/OP-494-a-primeira-versao-do-programa-de-t-118-falhou-o-ground-truth.md | 2 hits do portao. Licao de metodo sobre um programa de outra tarefa, nao fonte desta medicao. A obrigacao que ela documenta — conferir ground truth antes de produzir numero novo — ja e norma do papel secao 3 e esta nas Instrucoes |
| research/oportunidades/OP-570-papel-alvo-e-endereco-sem-carteiro-em-8-dos-11-achados-emiti.md | 2 hits do portao. Objeto e o roteamento de `papel_alvo` dos achados, e nao a grandeza que dispara um deles |
| research/revisoes/RC-T-107, RC-T-113, RC-T-120 (tres versoes) | 1 hit cada no portao, todos da linhagem das 25 grades de instantes (T-107 a T-122), cujo objeto e a selecao de argmax de `A` e `Q` sob resolucao de `horas()`. Compartilham o instrumento `vazaoAsOf` com esta tarefa e nada mais; a validacao do instrumento entra por RC-T-114, incorporada |
| research/oportunidades/*.log.md e research/revisoes/*.log.md dos incorporados | historicos de arquivo append-only. Nenhuma decisao desta varredura depende de quando cada documento mudou de estado; o que importa e o corpo, congelado |
| research/oportunidades/ (as outras 633 de 641) | excluidas em bloco. As OITO incorporadas (OP-055, OP-223, OP-224, OP-225, OP-366, OP-367, OP-371, OP-373) sao as que nomeiam `retrospectiva.js`, `espera_por_estado`, `media_recente_horas` ou `vazao.gargalo`. LIMITE DECLARADO: OP-224 NAO veio do portao; entrou por leitura dos comentarios de `retrospectiva.js:659-668`, que a citam nominalmente. A afirmacao sustentada e "zero hits alem dos listados, para estas sete consultas, nestas quatro raizes" — e nao "nenhuma outra oportunidade e relevante" |
| research/revisoes/ (os outros 141 de 145) | excluidos em bloco pela mesma consulta do portao, com os hits nao incorporados nomeados um a um acima |
| research/tarefas/ (as outras 156 pastas, fora T-105 e as quatro tocadas) | a fila nao e fonte desta tarefa: o que dela importa e a cadeia de eventos, e ela entra congelada em CSV. As quatro pastas tocadas (T-047, T-072, T-106, T-114) entram por arquivo nomeado, nunca por diretorio. LIMITE DECLARADO: o portao NAO varreu `research/tarefas/`, entao nao ha afirmacao de ausencia sobre essa raiz |
| research/testes/ | a suite nao e instrumento desta medicao: o criterio de morte pede uma varredura sobre a cadeia congelada, e nao uma asercao sobre o codigo. `retrospectiva.js` entra como LEITURA e nao sera executado |
| research/ferramentas/harness/ (arquivos .pyc nao UTF-8) | 4 arquivos de bytecode Python compilado impedem afirmacao de ausencia se varridos, e o portao de precedencia falha sobre eles por construcao. Excluidos da varredura do portao e do bundle; nao ha texto neles |
| research/ferramentas/metadata.js | dependencia estatica de research/ferramentas/retrospectiva.js, que entra no bundle como LEITURA e NAO sera executado (Instrucoes). O que esta tarefa le em retrospectiva.js e LIMIARES, medirVazao e o texto do achado gargalo-espera-recente, e nenhum desses tres toca esta dependencia. A entrada da medicao e a cadeia congelada em CSV, nao a arvore viva que este modulo leria. LIMITE DECLARADO: por nao le-lo, a entrega nao afirma nada sobre o interior dele |
| research/ferramentas/tarefas.js | dependencia estatica de research/ferramentas/retrospectiva.js, que entra no bundle como LEITURA e NAO sera executado (Instrucoes). O que esta tarefa le em retrospectiva.js e LIMIARES, medirVazao e o texto do achado gargalo-espera-recente, e nenhum desses tres toca esta dependencia. A entrada da medicao e a cadeia congelada em CSV, nao a arvore viva que este modulo leria. LIMITE DECLARADO: por nao le-lo, a entrega nao afirma nada sobre o interior dele |
| research/ferramentas/revisao-critica.js | dependencia estatica de research/ferramentas/retrospectiva.js, que entra no bundle como LEITURA e NAO sera executado (Instrucoes). O que esta tarefa le em retrospectiva.js e LIMIARES, medirVazao e o texto do achado gargalo-espera-recente, e nenhum desses tres toca esta dependencia. A entrada da medicao e a cadeia congelada em CSV, nao a arvore viva que este modulo leria. LIMITE DECLARADO: por nao le-lo, a entrega nao afirma nada sobre o interior dele |
| research/ferramentas/labs.js | dependencia estatica de research/ferramentas/retrospectiva.js, que entra no bundle como LEITURA e NAO sera executado (Instrucoes). O que esta tarefa le em retrospectiva.js e LIMIARES, medirVazao e o texto do achado gargalo-espera-recente, e nenhum desses tres toca esta dependencia. A entrada da medicao e a cadeia congelada em CSV, nao a arvore viva que este modulo leria. LIMITE DECLARADO: por nao le-lo, a entrega nao afirma nada sobre o interior dele |
| research/ferramentas/oportunidades.js | dependencia estatica de research/ferramentas/retrospectiva.js, que entra no bundle como LEITURA e NAO sera executado (Instrucoes). O que esta tarefa le em retrospectiva.js e LIMIARES, medirVazao e o texto do achado gargalo-espera-recente, e nenhum desses tres toca esta dependencia. A entrada da medicao e a cadeia congelada em CSV, nao a arvore viva que este modulo leria. LIMITE DECLARADO: por nao le-lo, a entrega nao afirma nada sobre o interior dele |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
