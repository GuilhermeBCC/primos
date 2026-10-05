---
id: bundle:a426ef21-6c0f-4e56-bd53-9e23ef7b8fde:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:a426ef21-6c0f-4e56-bd53-9e23ef7b8fde
---

# Instrucoes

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



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
