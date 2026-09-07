---
id: bundle:db851713-99f8-4dd8-9179-5e87a44d7b03:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:db851713-99f8-4dd8-9179-5e87a44d7b03
---

# Instrucoes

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



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
