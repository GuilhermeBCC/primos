---
id: bundle:de6d4c3e-3ddc-4e45-bc8f-dcc0efad04cc:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:de6d4c3e-3ddc-4e45-bc8f-dcc0efad04cc
---

# Instrucoes

Proposta pelo executor de T-124, confirmada por agente-2. Motivo declarado: `RES-T-124` sec. 11.2, declarada **POST-HOC** ali e aqui. Em `S19` a deriva de `m25` e afim em `A` com `R2 >= 0,999958` nos sete `W`, e as inclinacoes cercam duas constantes que a maquinaria de quantil preve sozinha: `-0,3000` para `m = 4` e `-1/3` para `m = 5`. Os tres `W` com `m = 4` caem em `[-0,3048; -0,2841]` e os quatro com `m = 5` em `[-0,3402; -0,3224]` — **os dois intervalos nao se tocam**. Isso e forte porque a previsao nao e um numero so: ela preve valores diferentes para os dois grupos e diz quais. **Mas e uma grade so**, e uma coincidencia numerica em sete casos nao e forma derivada. **O ganho concreto:** se a forma fechada valer, a deriva de `m25` deixa de precisar de simulacao para ser atribuida — e uma constante contra uma regressao, mais barata e mais forte que o modelo nulo N1 que esta entrega usou para a mesma direcao. **O que se perde ao nao fazer:** a atribuicao de `RES-T-124` sec. 10 fica apoiada em N1 sozinho, que e simulacao e custa 20 realizacoes; e a coincidencia de 11.2 fica registrada e nao conferida, que e como um numero sem fonte comeca a circular. CRITERIO DE MORTE: se, sobre as 25 grades, os intervalos das inclinacoes medidas dos `W` com `m = 4` e dos com `m = 5` **se sobrepuserem**, ou se a mediana do desvio absoluto contra a constante prevista passar de `0,02` (o dobro do maior desvio medido em `S19`, que foi `0,0159` em `W = 1`), entao a coincidencia de `S19` nao generaliza, a forma fechada nao esta estabelecida, e a tarefa **falha** — e o registro dessa falha e o argumento de que a linearidade e propriedade da grade e nao da maquinaria. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### O QUE MEDIR

Sobre cada uma das 25 grades definidas em `medir-p25.js` (`G1`, `G2`, `G3`, `S1..S22`, herdadas
verbatim de `medir-c2-selecao.js` de T-114 — a mesma definicao que gerou a tabela de S19 em
`RES-T-124` sec. 11.2) e sobre os sete `W` de `GRADE_W`:

1. rode `medirGrade(cadeias, grade.instantes)` para obter `porW[w].s` (a serie nao perturbada) e
   `porW[w].m` (quantas observacoes nao-nulas aquele `W` tem naquela grade — e o `m` que decide
   se o `W` cai no grupo previsto `-0,3000` ou `-1/3`);
2. sobre a escada `A_k = 40 * 2 ** (k/2)`, `k = 0..4` (`40`, `56,569`, `80`, `113,137`, `160 h`),
   modelo de ruido `M1`, `desloc = 0`, `4.000` seeds por degrau (`20` blocos de `200`, os mesmos
   parametros que T-124 usou em S19): compute `m25(W)` em cada degrau — a media de
   `P25(W, seed) = calcularQ(serie perturbada).p25` sobre as seeds em que ela nao e `null`.
   `amostraP25` + `quatro` (ambas em `medir-p25.js`, copiadas verbatim) ja fazem exatamente isso;
   nao reimplemente `quantil7`, `calcularQ`, `perturbar`, `mulberry32` nem `medirGrade`;
3. ajuste regressao linear de `m25(W)` contra `A` sobre os cinco pontos da escada, publicando
   inclinacao, intercepto e `R2`, para cada `(grade, W)`;
4. classifique cada `(grade, W)` pelo `m` medido no passo 1. **Somente `m = 4` e `m = 5` entram no
   teste de separacao** — o `objetivo` nomeia esses dois grupos e a previsao fechada so existe
   para eles (`E[U_(j)]` de `n` uniformes em `(-1,1)`, `h = (m-1)/4`: `-0,3000` para `m = 4`,
   `-1/3` para `m = 5`). `(grade, W)` com outro `m` (`G1` tem 6 instantes e pode produzir `m = 6`;
   grades no inicio/fim de `G3` podem produzir `m < 4`) sao publicados na tabela bruta mas **fora**
   do teste de separacao e fora do denominador do desvio mediano, porque a previsao fechada nao
   cobre esses `m` e incluir um valor sem previsao inflaria ou desinflaria a mediana por um numero
   que nao tem constante contra a qual desviar.

### CRITERIO DE MORTE — literal, ja fechado

`tarefa.md`: falha se os intervalos `[min,max]` das inclinacoes medidas dos `(grade,W)` com
`m = 4` e dos com `m = 5` **se sobrepuserem**, OU se a mediana de `|inclinacao_medida -
inclinacao_prevista|` sobre **todos** os `(grade,W)` com `m` em `{4,5}` passar de `0,02`. Os dois
testes sao avaliados e publicados; qualquer um dos dois disparando falha a tarefa. Publique
tambem: quantos `(grade,W)` entram em cada grupo (esperado: ate `3 * 25 = 75` com `m=4` e
`4 * 25 = 100` com `m=5`, menos os que degeneram para outro `m`), e a lista de `(grade,W)`
excluidos do teste com o `m` medido de cada um.

### GROUND TRUTH — antes de qualquer numero novo

**Nivel unico, mas ele carrega a tarefa inteira:** reproduza a tabela de `RES-T-124` sec. 11.2
(sete linhas, grade `S19`) byte a byte nos algarismos publicados — inclinacao medida, `R2`, e a
classificacao por `m`. `S19` e a 19a das `S1..S22` (`instantes = G3.slice(18, 23)`). Se qualquer
uma das sete inclinacoes ou dos sete `R2` divergir do publicado (`-0,3022/-0,2841/-0,3048/-0,3346/
-0,3224/-0,3402/-0,3262`, `R2 >= 0,999958` em todas), **nenhum resultado desta tarefa vale**:
pare, corrija o instrumento, e so entao meca as 25 grades. Publique a comparacao celula a celula,
nao um resumo.

### CONTROLES

Esta tarefa nao mede dependencia (nao ha shuffle/jitter/binning aplicavel — a mesma leitura que
`manifesto-montagem.md` de T-124 sec. 10 ja deu para as quatro estatisticas de `P25`, e
`m25` e uma delas). O controle aqui e estrutural: **C-zero por grade** — em `A = 0` o ruido e
nulo e `m25(W, A=0)` tem de ser exatamente `porW[w].s` nao perturbado quando `m(W) = 1`
observacao valida, ou o `quantil7` nao perturbado da serie quando `m(W) > 1`; publique isso para
pelo menos `S19` (ja tem numero publicado para comparar: `43,65/45,40/45,40/39,20/22,50/18,70/
13,70 h`) e para mais duas grades escolhidas antes de ver a inclinacao delas (a primeira e a
ultima da lista de 25, `G1` e `S22`, fixadas aqui para que a escolha nao seja post-hoc).

**Nao e "constante numerica" no sentido da secao 4 do papel** (variar faixa/posicao/resolucao/
escala de uma constante candidata): a constante `-0,3000`/`-1/3` ja foi **derivada** em
`RES-T-124` sec. 11.2 a partir de `E[U_(j)]`, nao ajustada por proximidade. O que esta tarefa faz
e testar se a derivacao **generaliza** para 24 grades novas — e o teste disso e o criterio de
morte acima, nao a bateria da secao 4.

### PARECERES ABERTOS/RESOLVIDOS CONTRA `RES-T-124` — declarar, nao resolver

`RC-T-124` (severidade `bloqueante`, **estado `resolvida`** — nao bloqueia) contra `RES-T-124`.
Nao ataca a sec. 11.2 diretamente: os dois achados que a fazem `bloqueante` sao sobre a atribuicao
do mergulho de `fneg2`/`Q1` (piso de deteccao do teste de extremo interior e a leitura de `f19`
sob a regra dos dois conjuntos), nao sobre a deriva de `m25`. A revisao **usa** a sec. 11.2 como
contexto ("N1 e a forma fechada de 11.2... atacam a deriva de `m25`, nao a ausencia de extremo em
`fneg2`... sao evidencia sobre outra quantidade") e roda o gate de tautologia do papel sec. 3
contra ela: confirma que a forma fechada **e** um polinomio de baixo grau na variavel de escala
com residuo quase nulo — o padrao que o gate reclama — mas nao vira achado porque a entrega ja
rotula a secao como POST-HOC e nao promove claim. **Esta tarefa foi criada pela mesma rodada que
escreveu `RC-T-124`** (a revisao nomeia `T-168` no fechamento, secao "Oportunidades"): e o proximo
passo que aquele parecer ja antecipava, nao um achado novo desta montagem.

### PORTAO DE PRECEDENCIA (papel, secao 0.2)

Rodado por `research/ferramentas/portao-precedencia.js buscar` nesta montagem, com os termos
`m25`, `quantil7`, `estatistica de ordem`, `forma fechada`, sobre quatro raizes:
`fontes-legadas/brain/REGISTRY.md`, `fontes-legadas/brain/.research/RETRACTIONS.md`,
`fontes-legadas/brain/.research/STATE.md`, `research/tarefas/T-124/outbox/resultado.md`.
**Controles positivos, os dois passaram:** `m25::RES-T-124`, `quantil7::RES-T-124`.

- **`RETRACTIONS.md`: zero hits** para estas consultas — nenhum claim retratado alcancado;
- **`STATE.md`: zero hits**;
- **`REGISTRY.md`: 2 hits, ambos falso positivo de tema.** As duas ocorrencias de "forma fechada"
  sao sobre `C-092`/`C-093`/`C-094` (auditoria P-012, densidade de binomiais squarefree e
  Kummer/Legendre) — frente de teoria dos numeros aditiva, sem relacao com a maquinaria de
  quantil desta linhagem de agenda. **Nenhum claim confirmado alcancado;**
- os `9` hits restantes caem todos em `RES-T-124`, a ancestralidade declarada.

**O denominador correto: "zero hits para estas consultas em `RETRACTIONS.md` e `STATE.md`"** —
nao "zero precedentes". Esta tarefa nao afirma novidade: ela testa se uma forma ja proposta como
POST-HOC (e explicitamente nao-promovida) generaliza, e o proprio criterio de morte autoriza que
ela nao generalize.

### NUNCA

- consultar fonte fora do bundle depois de congelado;
- promover claim mesmo que os 25/25 passem — quem julga merito e o `revisor-critico`;
- resolver, retirar ou contestar `RC-T-124`;
- escrever fora da `outbox/`;
- tratar `(grade,W)` com `m` fora de `{4,5}` como se tivesse previsao fechada.



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
