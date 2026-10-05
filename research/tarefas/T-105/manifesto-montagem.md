---
id: montagem:T-105:677b1dd1-e68d-41c2-946a-2826e9eaf4a0
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-05
atualizado_em: 2026-10-05
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-105
papel: agente-cientifico
tarefa_sha256: c1db6ed06a8b227bffec4e2d98680ae84503581c44acde0935b07a4ddc02a9da
tarefa_contrato_sha256: 8652f3a3310003d760755419aaf6413362122fe6dcd386d791f4ed142673fb6d
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-105

## Instrucoes

**Natureza desta volta: REENTREGA.** A primeira entrega (`RES-T-105` v1, agente-2, 2026-09-07) foi
bloqueada pelo parecer `RC-T-105` (agente-3, `bloqueante`, hoje `resolvida` por transporte e nao
por conserto) e reaberta pelo `diretor` no evento `000017` de `T-105`. A v1 esta congelada neste
bundle, intacta, em `bundle/arquivos/research/tarefas/T-105/outbox/` (`resultado.md` sha256
`5d23ec90...`, `tabelas/medicao.txt` sha256 `621c8570...`, `codigo/varredura-estados.js` sha256
`88994fcb...`). A pergunta, o contrato, os oito pontos, o limiar e o criterio de morte **sao os
mesmos** da v1 e estao repetidos abaixo sem mudanca. O que muda e o que a reentrega tem de
consertar, nos itens R1 a R6, e cada um deles manda **medir**, nunca concordar com o numero do
parecer.

**Escopo.** Uma pergunta so: o achado `gargalo-espera-recente` de
`research/ferramentas/retrospectiva.js` e chaveado em `m.vazao.gargalo`, que e
`espera_por_estado[0]`, o TOP-1 por soma vitalicia. Medir, nos oito pontos pre-registrados,
**quais estados cruzariam o limiar se a varredura corresse sobre a lista inteira** — e nao
apenas sobre o top-1. Nada alem disso.

**Fonte viva mudou desde a v1, e a mudanca e declarada.** O `retrospectiva.js` congelado agora
(sha256 `58f89ff4...`) difere do congelado na v1 (`840ed268...`) em oito blocos, conferidos por
`diff` contra a copia antiga na montagem: `gargalo-espera-recente` desceu a `severidade: "baixa"`
(fora de `EMITEM`, reescopo de `T-072`/`OP-371`), mais comentarios e o balde `sem_desfecho` do
pulso (`T-170`). `LIMIARES` (`janelaRecenteDias: 2`, `razaoEsperaRecente: 1.5`,
`passagensRecentesMin: 5`), a condicao do achado e `medirVazao` **nao mudaram**. A varredura
mede o limiar, nao a severidade; a entrega deve dizer isso em uma frase e nao tratar a mudanca de
severidade como objeto.

**O limiar e o de producao, e nao se recalibra nesta tarefa.** `W = 2` dias, `r >= 1,5`,
`n >= 5`, com `r = media_recente_horas / media_horas` do MESMO estado. `OP-371` e `OP-373`
dizem por que `W` e a forma da grandeza sao uma decisao so. Se a varredura sugerir outro `W` ou
outra forma, isso e **proposta** (`outbox/propostas.md`), nunca conserto desta entrega.

**Os oito pontos.** Os de `RES-T-047` secao 4: 2026-08-12, 08-13, 08-14, 08-15, 08-16, 08-18,
08-19 e "08-19 (vivo)". Os sete primeiros tem fonte primaria congelada em
`research/projecoes/retrospectiva-2026-08-{12,13,14,15,16,18,19}.md`; o oitavo so existe como
comando em `RES-T-047` secao 3 e **nao tem projecao contra a qual conferir**. Os oito instantes
`T` vieram de `RES-T-072` secao 2.

**Entrada.** `research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv`, sha256
`af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919`, unica entrada de cadeia. Nao
leia `research/tarefas/*/eventos/`. O programa aborta se o sha256 divergir. O programa da v1 le
entrada, `replay.js` e o extrator por caminho em `bundle/arquivos/`; os tres estao congelados de
novo neste bundle nos mesmos caminhos e com os mesmos sha256 (`af09e376...`, `dd7b0433...`,
`27e435d6...`), entao ele roda sem alteracao.

**Instrumento.** O programa da v1 (`outbox/codigo/varredura-estados.js`, copia congelada no
bundle). Pode ser alterado ou acompanhado de um segundo programa em `outbox/codigo/`, desde que a
saida da v1 continue regeneravel: se alterar, publique o sha256 novo do programa e da tabela, e
mostre que, com os parametros da v1, a tabela da v1 (`621c8570...`) reaparece byte a byte ou diga
qual linha muda e por que. `retrospectiva.js` entra como LEITURA e nao deve ser executado.

**R1 — trocar a afirmacao de ausencia da secao 3.3 por conferencia (`RC-T-105` achado 1,
`OP-648`).** A v1 diz, na secao 3.3, que os numeros dos outros nove estados *"nunca foram
publicados por ninguem"*. As sete projecoes congeladas publicam, na secao *Vazao*, uma tabela
`horas | passagens | media` por estado. Confira **todas** as celulas dessas sete tabelas contra a
varredura, por programa (nao a olho), publicando: o denominador (quantas celulas existem em cada
projecao, contadas pelo programa), quantas batem e quais divergem, com os dois valores. O parecer
publica `204 celulas, 174 iguais, 30 divergentes` (21 em 15/ago, 8 em 19/ago, 1 em 12/ago):
**isso e hipotese a reproduzir, nao resposta**. Se o denominador do programa nao for 204, diga
qual e e por que. Celula que so a varredura tem e a projecao nao tem (ou o inverso) se declara,
nao se descarta. A tabela inteira vai para `outbox/tabelas/`.

**R2 — rodar o criterio de morte de `OP-648`, que e pre-registrado e nao se reescreve.** Rodar a
varredura com `T = 2026-08-15T16:16Z` e comparar, celula a celula, contra a secao *Vazao* de
`retrospectiva-2026-08-15.md`. Se as celulas do ponto **fecharem 30/30** nesse instante, a causa
nomeada (offset de 12h01 no `T` de 15/ago) se sustenta: recompute a coluna de 15/ago nesse
instante e propague. Se **nao** fecharem, `OP-648` falhou como escrita: o ponto de 15/ago fica
declarado **nao-auditavel**, nada se recomputa nele, e a entrega diz qual celula nao fecha. Em
qualquer dos dois casos publique tambem quantas celulas o `T` antigo (`2026-08-15T04:15Z`) fecha.
**Nao troque o `T` de nenhum outro ponto nesta volta.** Para 19/ago (8 divergencias segundo o
parecer, e nenhum instante que feche 30/30 relatado por ele), meca e publique as divergencias e
declare o ponto como parcialmente auditavel; se a medicao achar um instante que feche 30/30,
isso vai como **proposta**, nao como troca.

**Ground truth sob o `T` corrigido.** A secao 3 da v1 ancorou `criada` contra `RES-T-047` secao 4
(trio `808 | 41 | 19,7` em 15/ago) e contra `RES-T-072` secao 6 (quarteto `19,7 | 32 | 19 | 1,62`
em 15/ago). A linha de `RES-T-072` secao 6 para 15/ago foi computada no `T` antigo; se ela
divergir no `T` corrigido, isso e **esperado pela causa** e tem de ser publicado com os dois
valores e a razao, sem ser escondido nem tratado como falha do programa. As outras celulas de
ground truth continuam valendo como na v1 e tem de reaparecer.

**R3 — propagar a 4, 5, 7.1, 7.3 e onde mais o ponto de 15/ago entrar.** Toda tabela, contagem e
exemplo que use 15/ago (em particular a secao 7.3, *"`2,04` contra `1,62`"*, e a contagem da
7.1, *"8 das 14 travessias nao-top-1 com `media_horas <= 1h`"*) e recomputada pelo programa e
publicada com o valor novo e o antigo lado a lado. O parecer estima `1,61` contra `1,55` para a
7.3: e estimativa a conferir, nao numero a copiar.

**R4 — medir o denominador simetrico (`RC-T-105` achado 2, `OP-650`).** `varredura-estados.js`
calcula `media_horas_fechadas` e nunca o le. Publique essa coluna para todos os estados nos oito
pontos e o conjunto que cruza o limiar sob `r_sim = media_recente_horas / media_horas_fechadas`,
ao lado do conjunto publicado. Rode o criterio de morte de `OP-650`, pre-registrado: se o conjunto
simetrico for identico ao publicado nos oito pontos (em particular se `contexto_pendente` nao
entrar em 19/ago e 19/ago-vivo e se `criada` nao sair em 12/ago), a divergencia 4-em-8 do parecer
esta errada e a entrega diz isso. Qualquer que seja o resultado, corrija a afirmacao da secao 8.2
da v1 (*"o efeito pratico esta medido"*) para o que foi de fato medido, e a contagem da secao 5
(*"sete"* estados distintos) para o numero que o programa der sob cada denominador. Declare qual
dos dois denominadores responde ao criterio de morte da tarefa (o de producao e o assimetrico) e
nao troque a resposta por conveniencia.

**R5 — a secao 7.5 (`RC-T-105` achado 3, `menor`).** O parecer diz que o mecanismo nomeado
(janela que cobre a cadeia inteira) nao e o que opera em `criada` em 12/ago, e que a diferenca
`pass = 34` x `n = 20` vem de intervalos abertos de tarefa viva. Meca (quantas passagens de
`criada` em 12/ago sao intervalo aberto) e corrija a frase pelo que medir.

**R6 — efeito a jusante em `T-162` e `T-163`, como PROPOSTA de oportunidade, sem reescreve-las.**
`RES-T-162` (tarefa `falhou`) e `RES-T-163` (`concluida`) e os pareceres `RC-T-162` e `RC-T-163`
estao congelados aqui. As duas recontaram travessias a partir das tabelas por ponto da v1; leia
nelas em que `T` cada uma rodou 15/ago e se mediram o denominador simetrico, e proponha em
`outbox/propostas.md` uma oportunidade que diga o que a reentrega muda (ou nao muda) nelas, com a
linha de cada resultado afetado. Nao edite nada fora da outbox de `T-105`.

**Criterio de morte, ja pre-registrado no contrato da tarefa (nao o reescreva).** Se o conjunto
de estados que cruza o limiar for **identico ao top-1 nos oito pontos**, a varredura nao
acrescenta informacao e a tarefa **falhou**. Responda de novo na forma: oito pontos, conjunto
medido em cada um (com 15/ago no `T` que R2 decidir, ou declarado nao-auditavel), e o veredito.
Nao concorde com a v1 nem com o parecer: a resposta sai da medicao desta volta.

**Controle obrigatorio (papel, secao 4).** O shuffle de `>= 20 seeds` da v1 (30 seeds, nao
separou, registrado como artefato) continua sendo o controle. Se o programa ou o ponto de 15/ago
mudar, rode de novo e publique `<k> +/- sigma`, min e max por ponto; se nada que o controle le
mudou, diga por que o resultado da v1 vale e qual linha de codigo o garante. Declare o percentil
resolvivel (`1 - 1/M`).

**Reentrega, e nao reescrita (papel, secao 9.1).** A nova `outbox/resultado.md` abre com uma secao
de reentrega que lista, item a item (R1 a R6 e cada achado de `RC-T-105`), o que mudou em relacao
a v1, com o numero antigo, o novo e o comando. Numero da v1 que nao mudou continua citavel pela
copia congelada. Nenhuma afirmacao de ausencia sobre arquivo que esteja no bundle sai sem a busca
que a sustenta.

**Saidas autorizadas.** `outbox/resultado.md` (obrigatoria); opcionais `outbox/codigo/*.js`,
`outbox/tabelas/*.txt`, `outbox/tabelas/*.csv`, `outbox/tabelas/*.json` e `outbox/propostas.md`.
Nada fora de `research/tarefas/T-105/outbox/`. `outbox/propostas.md` da v1 continua no disco com
as quatro propostas ja decididas: acrescente as novas abaixo delas sem apagar as antigas.

**Proibicoes.** Nao promover claim. Nao escrever em `fontes-legadas/` nem em
`research/ferramentas/`: esta tarefa MEDE `retrospectiva.js`, nao o conserta. Nao alterar
`LIMIARES`. Nao criar tarefa nem oportunidade diretamente, nem mudar o estado de `OP-648` e
`OP-650`: quem encerra as duas e quem concluir a reentrega. Sem rede.

**Criterio de aceitacao.** A entrega declara: o que mediu, contra que ground truth, o resultado
dos criterios de morte de `OP-648` e `OP-650` com o comando, o que NAO mediu, e o limite do que
afirma — em particular que a cadeia congelada termina em 2026-08-26T14:05:36.457Z e que nada aqui
alcanca o fluxo depois disso.

SENTINELA-T-105-INSTRUCOES-REENTREGA-COMPLETAS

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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | 31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |

| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | 58f89ff4229962fae59431cae548193f4da52a3bf5f763bee4f553f38479b6b8 | o objeto da tarefa: LIMIARES (janelaRecenteDias, razaoEsperaRecente, passagensRecentesMin), medirVazao e o achado 'gargalo-espera-recente', chaveado em `m.vazao.gargalo` (top-1 por soma vitalicia) e nao na lista `espera_por_estado`. REMONTAGEM 2026-10-05: o fonte vivo mudou desde a v1 (840ed268 -> o digest desta linha) em oito blocos conferidos por diff contra a copia antiga: severidade do achado media -> baixa (reescopo de T-072, OP-371), comentarios e o balde sem_desfecho do pulso (T-170). LIMIARES, a condicao do achado e medirVazao nao mudaram |  |
| RES-T-047 | research/tarefas/T-047/outbox/resultado.md | 80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155 | secao 4: os OITO PONTOS pre-registrados no criterio de morte desta tarefa, com horas/passagens/media_horas e a fonte de cada linha | |
| RC-T-047 | research/revisoes/RC-T-047-a-medicao-de-res-t-047-reproduz-integralmente-e-a-leitura-de.md | a718d0f9984abed1bddd1f670ef6842a30d442533b885c47ab883cfbd12b6e5f | o parecer que reproduziu RES-T-047 secao 4 de forma independente; sem ele os oito pontos entrariam como transcricao de ator unico |  |
| RES-T-072 | research/tarefas/T-072/outbox/resultado.md | d01ff82ac69cb98fad1023c0879b1c013444b2251cd46aea4d37e46dc4c320be | secao 2 (os oito `T` calibrados por minuto contra os oito pontos, e o ground truth do replay), secao 6 (a tabela do alarme nos oito pontos, so para o top-1) e secao 9.2 (a medicao viva de 24/ago que propos esta tarefa)  T-072 esta `concluida` desde 2026-10-02: o arquivo mudou (reescopo, nota datada e secao 14 no resultado; propostas da volta de 2026-10-02 no propostas), conferido por diff contra a copia da v1, e agora e imutavel |  |
| PROP-T-072 | research/tarefas/T-072/outbox/propostas.md | 26ea62de39f08a59ed824cd6fdba3a73ecad27dd45068a34645743129b7898e9 | o texto integral da proposta que virou T-105, com objetivo, criterio de morte e classe pretendida — e a linha da qual OP-452 restaurou o contrato truncado  T-072 esta `concluida` desde 2026-10-02: o arquivo mudou (reescopo, nota datada e secao 14 no resultado; propostas da volta de 2026-10-02 no propostas), conferido por diff contra a copia da v1, e agora e imutavel |  |
| replay.js (T-106) | research/tarefas/T-106/outbox/codigo/replay.js | dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a | o instrumento as-of ja entregue: `vazaoAsOf` devolve `espera_por_estado` para TODOS os estados com `janela[W].n` e `media_recente_horas`, que e exatamente a varredura que o criterio de morte pede. Existe porque RC-T-072 achado 3 mediu que o replay de RES-T-072 nao estava no repositorio  T-106 esta `falhou` desde a v1, por isso origem_estado=falhou (OP-832); sha256 inalterado | falhou |
| cadeia_congelada.csv (T-114) | research/tarefas/T-114/outbox/tabelas/cadeia_congelada.csv | af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919 | a ENTRADA congelada do replay: 1.296 linhas, 114 tarefas, de 2026-08-11T20:57:50.063Z a 2026-08-26T14:05:36.457Z, formato `tarefa,ocorrido_em,estado_destino`. Cobre inteiramente os oito pontos (12 a 19/ago). Tarefa produtora concluida, logo artefato imutavel |  |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | e856368c350869857027a8fe4a9444a7efc3a503627b3134ff50173a172d71ec | o parecer de merito contra T-072: achado 1 (media x mediana como forma da grandeza recente), achado 2 (denominador simetrico) e achado 3 (o replay ausente). Os tres alcancam qualquer varredura que reuse `media_recente_horas` |  |
| OP-223 | research/oportunidades/OP-223-op-055-atribui-o-defeito-a-recriacao-zerar-o-relogio-e-o-mec.md | df68dd96c46413c1f44aaa60d5f004a5c635698218ade1996c391a52b555796f | as populacoes DISJUNTAS: `paradas` (tarefa viva, estado atual, intervalo aberto) contra `espera_por_estado` (toda tarefa, intervalos fechados). A varredura corre sobre a segunda |  |
| OP-224 | research/oportunidades/OP-224-limiares-horasparadaviva-72h-nunca-foi-cruzado-de-12-a-19-ag.md | 0f7be5543e6f935caaa8a7fb21fc15f73c304289f03fa39cd3ed2897ed20fa9a | mede que o portao encadeado deixava o gargalo INERTE de 12 a 19/ago — exatamente a janela dos oito pontos |  |
| OP-225 | research/oportunidades/OP-225-media-horas-de-retrospectiva-js-115-e-media-cumulativa-vital.md | 77e7e32779f257ab406dfb702262227e7f7e389146dc79be6d961b432c96ee7f | por que `horas` e `media_horas` nao servem de gatilho, e por que o denominador da grandeza recente nao pode herdar a historia |  |
| OP-366 | research/oportunidades/OP-366-vazao-gargalo-trocou-de-criada-para-contexto-pendente-em-22-.md | 2d5ccd451e8219dc6da2b0b80ea8cf40bfcc7ba04ddb0d21de6f26c97ffe04b6 | a troca de identidade do top-1 em 2026-08-22T16:00Z: e a razao pela qual "quem e o gargalo" e uma variavel, e nao um alvo fixo, dentro da propria janela de validacao |  |
| OP-371 | research/oportunidades/OP-371-o-disparo-vivo-de-gargalo-espera-recente-e-um-lote-de-destra.md | 4e417448f1aae5b3111bfd306ea8101ea077c80618c401d54e961e1070396b6d | o achado 1 de RC-T-072 transportado para fora da pasta de T-072; enquanto estiver aberta, `W` e a FORMA da grandeza recente nao se recalibram  Mudou desde a v1: nota do planejador de 2026-10-02 (resolvida pela saida 2, estado inalterado), conferida por diff |  |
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
| RES-T-105-v1 | research/tarefas/T-105/outbox/resultado.md | 5d23ec909c1900c5c41ecf9bb9b43f092209c810d7efff91aa19627b13bae000 | a PRIMEIRA ENTREGA, que esta reentrega conserta: secao 3.3 (afirmacao de ausencia), 5, 7.1, 7.3, 7.5, 8.2 e 9 sao os alvos de RC-T-105. Congelada para que a reentrega cite o numero antigo ao lado do novo | montando_contexto |
| varredura-estados.js (T-105 v1) | research/tarefas/T-105/outbox/codigo/varredura-estados.js | 88994fcb81ad7f7d8a9ba25960aacd87f99917d25f61cedf2c9b79e1edc1cf84 | o programa da v1: computa media_horas_fechadas (linha 124) e nunca o le; e o instrumento que R1, R2 e R4 rodam. Le cadeia, replay.js e extrator por caminho em bundle/arquivos/, todos congelados de novo aqui com o mesmo sha256 | montando_contexto |
| medicao.txt (T-105 v1) | research/tarefas/T-105/outbox/tabelas/medicao.txt | 621c8570ef60b9867930cf2353b0769192053c449a10470e0a1bc6a8a44c3827 | a saida da v1 (sha256 621c8570...): a referencia byte a byte que a reentrega tem de regenerar ou explicar | montando_contexto |
| RC-T-105 | research/revisoes/RC-T-105-a-3-3-afirma-que-os-numeros-dos-outros-nove-estados-nunca-fo.md | 7ec8b1d7227b47b0cdc10534512f437f953f527c61a55b50daaf43a90045e461 | o parecer bloqueante contra a v1: achado 1 (ausencia falsa na 3.3, 30 de 204 celulas, T de 15/ago 12h01 adiantado), achado 2 (denominador simetrico), achado 3 (secao 7.5). Os numeros dele sao hipotese a reproduzir, nao resposta |  |
| OP-648 | research/oportunidades/OP-648-res-t-105-secao-3-3-declara-que-os-numeros-dos-outros-nove-e.md | 066a52230bdfe07e79f1ba8f9aba9942e6ba8a09e2cc36ce2455cc11aa2d00ea | transporta o achado 1 de RC-T-105 e traz o CRITERIO DE MORTE pre-registrado (T = 2026-08-15T16:16Z deve fechar 30/30) que R2 roda |  |
| OP-650 | research/oportunidades/OP-650-res-t-105-secao-8-2-afirma-que-o-efeito-do-parecer-ancestral.md | 885e33baf12f56b6640bc86a8ccd2a9971316582f2964d56c1f235e086b0292a | transporta o achado 2 de RC-T-105 (media_horas_fechadas nunca lido; conjunto muda em 4 de 8 pontos) e traz o criterio de morte pre-registrado que R4 roda |  |
| RES-T-162 | research/tarefas/T-162/outbox/resultado.md | 6896fd4b6b29f77fb0d1afdd02c847e431cfc55e91ad900108289154bd011095 | a jusante (R6): replay de RES-T-105 com horas() a 3 casas; rodou 15/ago no T antigo e no calibrado e declara media_horas_fechadas nao medido. Tarefa `falhou`, por isso origem_estado=falhou (OP-832) | falhou |
| RES-T-163 | research/tarefas/T-163/outbox/resultado.md | 7f4c04e3b63f8c713035e73aafd99ac49b65828bd1f2c367c93f252c1b85ddfb | a jusante (R6): varredura sob mediana com o T de 15/ago corrigido; declara que nao recontou o denominador simetrico. Tarefa concluida, artefato imutavel |  |
| RC-T-162 | research/revisoes/RC-T-162-as-14-travessias-de-res-t-105-reproduzem-integralmente-sob-e.md | d24f5a6a840271b33eca3e297a189842693293a666a9e58070af5454cd1f6547 | parecer (menor, aberto) contra T-162; hit do portao em media_horas_fechadas e denominador simetrico. Entra para que R6 leia o estado de julgamento da tarefa a jusante |  |
| RC-T-163 | research/revisoes/RC-T-163-a-secao-4-afirma-que-criada-cruzava-em-4-dos-8-pontos-sob-me.md | f5425eb0ce6d342667e1735581d50e3a14053698c7fe741e57b2d157c3f68db2 | parecer (menor, aberto) contra T-163; hit do portao em denominador simetrico. Entra pelo mesmo motivo de RC-T-162 |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/projecoes/retrospectiva-*.md (as outras 25 de 32) | SERIE PARCIALMENTE INCORPORADA, exclusao em bloco com motivo unico (OP-367). Contadas na remontagem de 2026-10-05 por `ls research/projecoes/retrospectiva-*.md` sem os .log.md: 32 arquivos, de 2026-08-12 a 2026-09-07-8. Incorporei os SETE de 12 a 19/ago porque sao a fonte primaria dos sete primeiros dos oito pontos. As outras 25 (20, 21, 25, 26, 27 com oito sufixos, 31 com tres, 09-01, 09-03 e 09-07 com oito) sao POSTERIORES a janela dos oito pontos e nenhuma participa do criterio. A serie NAO termina em 19/ago |
| research/projecoes/ (fila-oportunidades.md, fila-zeladoria.md, fronteiras.md, graph.json, index.html, index.md, objetivos.md) | as outras sete projecoes do diretorio, conferidas por `ls` em 2026-10-05 (execucoes.md e execucoes-por-lab.md da v1 nao existem mais). Nenhuma publica a tabela de espera por estado; `fila-oportunidades.md` teve hit do portao em `gargalo-espera-recente` por listar oportunidades com esse nome, e nao por publicar a grandeza |
| research/tarefas/*/eventos/ (a arvore VIVA de eventos, 218 tarefas em 2026-10-05) | a entrada do replay e a CADEIA CONGELADA de T-114 (`sha256 af09e376...`), e nao a arvore viva. Esta e a diferenca deliberada em relacao a RES-T-072 secao 2, que leu a arvore viva e teve de declarar isso como decisao de escopo a ser julgada: aqui a entrada e artefato imutavel de outbox concluida, congelado por digest dentro do bundle. LIMITE DECLARADO: por isso a medicao nao alcanca evento algum posterior a 2026-08-26T14:05:36.457Z nem tarefa criada depois de T-114, e a entrega tem de dizer isso |
| research/ferramentas/ (as outras ferramentas .js: 39 no diretorio em 2026-10-05, fora retrospectiva.js, extrair-declaracao-js.js e busca-literal.js, que entram) | so `retrospectiva.js` define `LIMIARES`, `medirVazao` e o achado `gargalo-espera-recente`. `tarefas.js` seria a dependencia de `replay.js` (`readEvents`, usada por `carregarCadeias`), mas a entrada aqui e a cadeia congelada em CSV, entao `carregarCadeias` nao e usada — e a mesma decisao que T-114 tomou e publicou na secao 2.1 dela. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o interior dessas 34 |
| research/tarefas/T-106/outbox/resultado.md, propostas.md, tabelas/varredura_w.txt, tabelas/conferencia_volta2.txt e codigo/confere_varredura.js (os dois ultimos surgiram depois da v1) | RES-T-106 e a tentativa de recalibrar `W` FORA da amostra, e ela falhou pelo criterio pre-registrado. Esta tarefa NAO toca em `W`: usa `W = 2d` como esta em producao, porque OP-371 e OP-373 (ambas incorporadas) dizem que `W` e a forma da grandeza sao uma decisao so e nao se recalibram enquanto OP-371 estiver aberta. De T-106 entra somente `codigo/replay.js`, como instrumento |
| research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | 3 hits do portao. Parecer sobre a tarefa de calibracao de `W`, cujo objeto esta fora desta varredura pela razao acima. O que dele alcanca esta tarefa — que `W` nao se recalibra agora — chega por OP-371 e OP-373, incorporadas |
| research/tarefas/T-114/outbox/resultado.md, propostas.md, codigo/medir-c2-selecao.js e tabelas/medicao.txt | de T-114 entra somente a CADEIA CONGELADA, que e dado de entrada. O objeto cientifico de T-114 e outro (selecao de argmax de `A` e `Q` sobre 25 grades de instantes), e importa-lo traria conclusao alheia para dentro de uma varredura que tem de medir por conta propria. O parecer RC-T-114, que valida a cadeia por implementacao independente, ESTA incorporado |
| research/tarefas/T-047/outbox/propostas.md | as propostas de T-047 nao sao a fonte dos oito pontos; a fonte e a secao 4 do resultado, incorporada. Conferido por `ls`: a outbox de T-047 tem exatamente dois arquivos |
| research/tarefas/T-072/outbox/codigo/retrospectiva.js, tabelas/resultado-diff.txt e tabelas/retrospectiva-diff.txt | surgiram depois da v1 (reescopo de T-072, 2026-10-02), conferidos por `find`. A copia `codigo/retrospectiva.js` e o conserto de severidade que ja foi aplicado ao fonte vivo, e o vivo esta congelado aqui; os dois diffs sao o antes/depois de texto da reentrega de T-072, cujo resultado.md atualizado esta incorporado |
| research/oportunidades/OP-408-a-guarda-de-sha256-do-bundle-congela-o-fonte-compartilhado-i.md | 2 hits do portao. Objeto e a guarda de `sha256` do montador sobre fonte compartilhada, nao a varredura de estados. Alcanca a MONTAGEM (este bundle congela `retrospectiva.js`, que e fonte viva compartilhada) e nao a MEDICAO; o efeito pratico ja esta coberto pelo digest publicado em `prova-contexto.md` |
| research/oportunidades/OP-461-a-agenda-do-fluxo-parou-64-04-h-entre-22-e-24-ago-3x-a-segun.md | 2 hits do portao. Mede uma parada de agenda entre 22 e 24/ago, FORA da janela dos oito pontos (12 a 19/ago). Nenhum dos oito instantes cai nesse intervalo |
| research/oportunidades/OP-494-a-primeira-versao-do-programa-de-t-118-falhou-o-ground-truth.md | 2 hits do portao. Licao de metodo sobre um programa de outra tarefa, nao fonte desta medicao. A obrigacao que ela documenta — conferir ground truth antes de produzir numero novo — ja e norma do papel secao 3 e esta nas Instrucoes |
| research/oportunidades/OP-570-papel-alvo-e-endereco-sem-carteiro-em-8-dos-11-achados-emiti.md | 2 hits do portao. Objeto e o roteamento de `papel_alvo` dos achados, e nao a grandeza que dispara um deles |
| research/revisoes/RC-T-107, RC-T-112-r2, RC-T-113, RC-T-120 (tres versoes) | 1 hit cada no portao, todos da linhagem das 25 grades de instantes (T-107 a T-122), cujo objeto e a selecao de argmax de `A` e `Q` sob resolucao de `horas()`. Compartilham o instrumento `vazaoAsOf` com esta tarefa e nada mais; a validacao do instrumento entra por RC-T-114, incorporada |
| research/oportunidades/*.log.md e research/revisoes/*.log.md dos incorporados | historicos de arquivo append-only. Nenhuma decisao desta varredura depende de quando cada documento mudou de estado; o que importa e o corpo, congelado |
| research/oportunidades/ (as outras 823 de 833 arquivos OP-*.md sem log, contados por `ls` sem os .log.md em 2026-10-05) | excluidas em bloco. As DEZ incorporadas sao OP-648 e OP-650 (os carregadores de RC-T-105, nomeados pelo diretor no evento 000017) e as oito da v1 (OP-055, OP-223, OP-224, OP-225, OP-366, OP-367, OP-371, OP-373), que nomeiam `retrospectiva.js`, `espera_por_estado`, `media_recente_horas` ou `vazao.gargalo`. LIMITE DECLARADO: OP-224 NAO veio do portao; entrou por leitura dos comentarios de `retrospectiva.js:659-668`, que a citam nominalmente. A afirmacao sustentada e "zero hits alem dos listados, para as sete consultas registradas em prova-contexto (portao de 2026-10-05: media_horas_fechadas, denominador simetrico, media_recente_horas, gargalo-espera-recente, espera_por_estado, nunca foram publicados, 2026-08-15T16:16; raizes research/oportunidades, research/revisoes e research/projecoes; 2271 arquivos; 126 hits; tres controles positivos passaram)" — e nao "nenhuma outra oportunidade e relevante" |
| research/revisoes/ (os outros 268 de 275 pareceres sem log, contados em 2026-10-05; incorporados RC-T-047, RC-T-072, RC-T-073, RC-T-105, RC-T-114, RC-T-162, RC-T-163) | excluidos em bloco pela mesma consulta do portao, com os hits nao incorporados nomeados um a um acima |
| research/tarefas/ (as outras 211 de 218 pastas, fora T-105 e as seis tocadas: T-047, T-072, T-106, T-114, T-162, T-163) | a fila nao e fonte desta tarefa: o que dela importa e a cadeia de eventos, e ela entra congelada em CSV. As quatro pastas tocadas (T-047, T-072, T-106, T-114) entram por arquivo nomeado, nunca por diretorio. LIMITE DECLARADO: o portao NAO varreu `research/tarefas/`, entao nao ha afirmacao de ausencia sobre essa raiz |
| research/testes/ | a suite nao e instrumento desta medicao: o criterio de morte pede uma varredura sobre a cadeia congelada, e nao uma asercao sobre o codigo. `retrospectiva.js` entra como LEITURA e nao sera executado |
| research/ferramentas/harness/ (arquivos .pyc nao UTF-8) | 4 arquivos de bytecode Python compilado impedem afirmacao de ausencia se varridos, e o portao de precedencia falha sobre eles por construcao. Excluidos da varredura do portao e do bundle; nao ha texto neles |
| research/ferramentas/metadata.js | dependencia estatica de research/ferramentas/retrospectiva.js, que entra no bundle como LEITURA e NAO sera executado (Instrucoes). O que esta tarefa le em retrospectiva.js e LIMIARES, medirVazao e o texto do achado gargalo-espera-recente, e nenhum desses tres toca esta dependencia. A entrada da medicao e a cadeia congelada em CSV, nao a arvore viva que este modulo leria. LIMITE DECLARADO: por nao le-lo, a entrega nao afirma nada sobre o interior dele |
| research/ferramentas/tarefas.js | dependencia estatica de research/ferramentas/retrospectiva.js, que entra no bundle como LEITURA e NAO sera executado (Instrucoes). O que esta tarefa le em retrospectiva.js e LIMIARES, medirVazao e o texto do achado gargalo-espera-recente, e nenhum desses tres toca esta dependencia. A entrada da medicao e a cadeia congelada em CSV, nao a arvore viva que este modulo leria. LIMITE DECLARADO: por nao le-lo, a entrega nao afirma nada sobre o interior dele |
| research/ferramentas/revisao-critica.js | dependencia estatica de research/ferramentas/retrospectiva.js, que entra no bundle como LEITURA e NAO sera executado (Instrucoes). O que esta tarefa le em retrospectiva.js e LIMIARES, medirVazao e o texto do achado gargalo-espera-recente, e nenhum desses tres toca esta dependencia. A entrada da medicao e a cadeia congelada em CSV, nao a arvore viva que este modulo leria. LIMITE DECLARADO: por nao le-lo, a entrega nao afirma nada sobre o interior dele |
| research/ferramentas/labs.js | dependencia estatica de research/ferramentas/retrospectiva.js, que entra no bundle como LEITURA e NAO sera executado (Instrucoes). O que esta tarefa le em retrospectiva.js e LIMIARES, medirVazao e o texto do achado gargalo-espera-recente, e nenhum desses tres toca esta dependencia. A entrada da medicao e a cadeia congelada em CSV, nao a arvore viva que este modulo leria. LIMITE DECLARADO: por nao le-lo, a entrega nao afirma nada sobre o interior dele |
| research/ferramentas/oportunidades.js | dependencia estatica de research/ferramentas/retrospectiva.js, que entra no bundle como LEITURA e NAO sera executado (Instrucoes). O que esta tarefa le em retrospectiva.js e LIMIARES, medirVazao e o texto do achado gargalo-espera-recente, e nenhum desses tres toca esta dependencia. A entrada da medicao e a cadeia congelada em CSV, nao a arvore viva que este modulo leria. LIMITE DECLARADO: por nao le-lo, a entrega nao afirma nada sobre o interior dele |
| research/migracao/propriedade.md | CONSULTADO na etapa 0 (papel secao 0.1) e NAO congelado nesta volta, ao contrario da v1, por orcamento: 196.257 bytes (`wc -c`) que, somados as fontes novas da reentrega, passariam do teto de 1.000.000. O que a consulta devolveu: nenhuma fonte desta tarefa e entidade cientifica migrada; as tres fontes legadas do nucleo estao em fontes-legadas/. Nao ha dual-write. A tarefa nao precisa do arquivo para medir |
| research/tarefas/T-105/outbox/propostas.md | as quatro propostas da v1 ja foram decididas (T-162, T-163, Z-057, OP-642, evento 000015 e secao Oportunidades de RC-T-105, incorporado). O arquivo continua no disco e a reentrega acrescenta propostas novas abaixo das antigas |
| research/tarefas/T-162/outbox/ (propostas.md, codigo/*.js, tabelas/medicao-p{1,2,3}.txt) | R6 pede o que T-162 concluiu e em que T rodou, e isso esta no resultado.md incorporado. Os programas e tabelas sao o instrumento de outra tarefa; LIMITE DECLARADO: a reentrega nao reproduz numero de T-162, so cita o que o resultado publica |
| research/tarefas/T-163/outbox/ (codigo/varredura-estados.js, tabelas/medicao.txt) | mesmo motivo de T-162: entra o resultado.md, nao o instrumento |
| research/revisoes/RC-T-164-*.md, RC-T-165-*.md, RC-T-072-r2-*.md, RC-T-106-r2-*.md | hits do portao de 2026-10-05 (media_recente_horas, gargalo-espera-recente, espera_por_estado, media_horas_fechadas). `grep -c T-105` devolve 0 nos quatro. RC-T-164/165 julgam tarefas da linhagem de argmax de Q (T-164, T-165); RC-T-072-r2 julga o reescopo de T-072 (severidade, ja incorporado via retrospectiva.js e RES-T-072); RC-T-106-r2 julga a calibracao de W, que esta tarefa nao toca |
| research/oportunidades/OP-642, OP-810, OP-811 | hits do portao. OP-642 (recusada) e a proposta 4 da v1, sobre fila-parada, fora do objeto; OP-810 (aceita) mede o diff de remontagem do bundle de T-072 para OP-408; OP-811 (recusada) mede disparos de gargalo-espera-recente nas projecoes de 25/ago a 07/set, POSTERIORES a janela dos oito pontos |
| research/oportunidades/RESERVAS.jsonl e research/projecoes/fila-oportunidades.md | hits do portao por mencionarem os termos em registro de reserva e na fila gerada, nao por publicarem dado da varredura |
| research/oportunidades/OP-786, OP-826, OP-829, OP-830, OP-832, OP-833, OP-834, OP-835 | roteadas pela ordem de despertar de 2026-10-05 (papel_alvo ou ferramenta em comum), lidas pelo titulo na montagem. Nenhuma toca a varredura de estados. OP-832 foi APLICADA nesta montagem (origem_estado=falhou nas fontes de T-106 e T-162); OP-835 e o mesmo C-020 que a secao 11 da v1 declara no preflight |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
