---
id: PROP-T-295
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-23
atualizado_em: 2026-11-23
decidido_por: critico-t295
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

Nenhum arquivo de lab, dossiê, `fontes-externas/` ou `fontes-legadas/` foi tocado. Blocos: (A) notas datadas prontas com lugar exato; (B) tarefa (nenhuma); (C) oportunidades. Os textos vêm de `RES-T-295` §§1–6. Os números de linha foram lidos nas **cópias congeladas** do bundle (`research/tarefas/T-295/bundle/arquivos/research/…`, por `grep -n "^##"` e `sed -n`), sob `sha256` conferido no manifesto: o integrador deve reconferir nos arquivos **vivos** antes de aplicar. **Estado a declarar em todas as notas: a tarefa `T-295` terminou com o critério de morte disparado (`falhou`, por leitura literal), por redação da tarefa e não por cadeia quebrada; a classificação de `RES-T-292` §4.1 foi confirmada por comando.**

## A. Notas datadas prontas

### A1. Lab `p007-lei-parabolica-r3` — `research/labs/p007-lei-parabolica-r3/lab.md`

**Lugar exato.** Subseção nova `### Atualização T-295 (2026-11-23): classificação de Vaughan em tipos I e II conferida por enumeração; critério literal disparou por redação; H1 segue hipótese`, **depois** da subseção `### Atualização T-294 (…)` (linha 93; termina no marcador `- **Estado.** H1\* continua **hipótese**…`, linha 103; a linha 104 é vazia) e **antes** de `## Técnicas descartadas` (linha 105). Atualizar `atualizado_em` e acrescentar entrada em `lab.log.md` com o motivo "T-295 enumerou os pares de A1, A2, A3 da identidade de Vaughan e classificou-os nas faixas I e II; o critério de morte literal disparou por constante 2 contra 2,001 na transcrição da tarefa; cadeia fecha com 11/24 e 3/7".

**Texto.**

> Nota datada, aplicada pelo `revisor-integrador` como entregue em `RES-T-295`. Não altera o critério de encerramento nem as notas anteriores; **o grau de certeza de H1 não sobe a claim**.
>
> - **O que `RES-T-292` §4.1 afirma** `[LIDO — §4.1 inteira]`: `A₁` tipo I (`b ≤ D^(1/3)`); `A₂` com `r = bc ≤ D^(2/3)` **dividido**: tipo I para `r ≤ D^(1/3)`, tipo II para `D^(1/3) < r ≤ D^(2/3)`; `A₃` tipo II com `b`, `e` em `(D^(1/3), 2,001·D^(2/3)]`. Não afirma `m ≤ D^(1/3)` para todo termo de tipo I.
> - **O que `T-295` mediu.** `node research/tarefas/T-295/outbox/codigo/vaughan-faixas.js completo` (Node v26.7.0): `1315` valores de `D` (até `238329`), `8561421` valores de `n ∈ (D, ⌊2,001D⌋]`. A identidade de Vaughan é reproduzida **exatamente** (vetores inteiros em `log p`, `0` falhas) e em ponto flutuante com erro `3,553e−14 ≤ 1e−12`; `vaughan-identidade.js` de `T-292` é reproduzido com `|dif| ≤ 2,79e−18`. **Com a faixa de §4.1 (`2,001`): `0` pares ativos fora.** Com a faixa **escrita na tarefa** (`2D^(2/3)`): `83` pares ativos fora (`55` em `A₂`, `28` em `A₃`; `106` contando pares sem exigir coeficiente), todos em `D = c³ − 1`, `n ∈ (2D, 2,001D]`; com `n ≤ 2D` há zero. `r > D^(2/3)` em `A₂`: zero.
> - **Estado do critério.** `T-295` encerrou como **`falhou`** pela letra do critério de morte (a tarefa copiou de §4.3 a faixa de rótulos diádicos, `2D^(2/3)`, para elementos que §4.1 delimita em `2,001D^(2/3)`). É defeito de redação da tarefa, **não** cadeia quebrada: a classificação de §4.1 foi confirmada por comando nas `1315` grades; as duas coisas ficam registradas.
> - **Cadeia.** `node research/tarefas/T-295/outbox/codigo/expoentes-cadeia.js` (frações exatas): com a faixa de §4.1, `max_{d∈[3/7,1/2]} = 11/24` e o cruzamento tipo I × trivial em `d = 3/7` (**`11/24` e `3/7` continuam valendo**). **Controle:** tratar `A₂` com `r` até `D^(2/3)` como tipo I (sem o deslocamento para o tipo II feito em §4.1) deixa o topo `d = 1/2` em `1/2 > 11/24`: o deslocamento é necessário.
> - **O que continua faltando.** A comparação da identidade com a forma clássica `Λ·1_{≤U} + μ_{≤V}*log − μ_{≤V}*Λ_{≤U}*1 + μ_{>V}*Λ_{>U}*1` por comando (só reportada a coincidência dos limites de `A₂`); a divisão alternativa `U = V = D^(1/6)` (só a álgebra dos secundários); o Teorema A.6 de Graham–Kolesnik, Ma–Wu e o LWY publicado (`OP-985`). Enumeração em grade de `D`, não em todo `D`.
> - **Estado.** H1\* continua **hipótese**. O passo "classificação em tipos I e II, leitura" de `RES-T-292` §4.6 passa a ter **comando** (enumeração) e **argumento** para a fronteira. O critério (a) deste lab continua sem desfecho `resolvida` (a barra de `AGENTS.md` §2.5 não é substituída por esta nota).

### A2. Nota da pesquisa — `research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md`

**Lugar exato.** **Ao fim do arquivo**, depois da linha 156 (o arquivo tem 156 linhas, `wc -l` na cópia congelada; a "Atualização T-294" começa na linha 154). **Defeito conhecido, `OP-986`:** não consertar aqui; acrescentar ao fim. Entrada em `forma-fechada-ruido-2026-11-23.log.md`.

**Texto.**

> **Atualização T-295 (2026-11-23).** Nota datada aplicada pelo `revisor-integrador`; o corpo acima e as notas de `T-288`, `T-290`, `T-293` e `T-294` não foram reescritos. Base: `RES-T-295`. **Nenhum grau de certeza sobe a claim.**
>
> A classificação em tipos I e II da decomposição de Vaughan com `U = V = D^(1/3)` (`RES-T-292` §4.1, até então "leitura, sem comando") foi **conferida por enumeração exata**: `A₁` tipo I; `A₂` tipo I para `r ≤ D^(1/3)` e tipo II para `D^(1/3) < r ≤ D^(2/3)`; `A₃` tipo II em `(D^(1/3), 2,001·D^(2/3)]`; `0` pares ativos fora, em `1315` valores de `D` e `8561421` valores de `n` (`vaughan-faixas.js`, Node v26.7.0). A faixa de **elementos** do tipo II é a de `2,001`; a faixa de `2D^(2/3)` que a tarefa escreveu é a de **rótulos de blocos diádicos** de §4.3 e deixa `83` pares fora (todos em `D = c³ − 1`, `n ∈ (2D, 2,001D]`). Por isso `T-295` encerrou como `falhou` pela letra do critério, sem cadeia quebrada: com a faixa de `2,001` os expoentes não mudam e `11/24` e `3/7` seguem (`expoentes-cadeia.js`, frações exatas); tratar `r ∈ (D^(1/3), D^(2/3)]` como tipo I deixaria o topo em `1/2 > 11/24`. **H1\* segue hipótese**: a enumeração é em grade de `D`, não prova para todo `D`; sobram a comparação com a forma clássica por comando, o A.6 de Graham–Kolesnik, Ma–Wu, o LWY publicado e um terceiro leitor.

### A3. Dossiê `C-091` — `research/evidencias/brain/C-091/evidencia.md`

**Lugar exato.** Na seção `## Nota datada 2026-11-23 — fonte analítica da constante (T-288)` (linha 47), **depois** do parágrafo `Atualização T-294` (linha 69; o bullet vem logo depois, linha 71 na cópia congelada; a linha 72 é vazia) e **antes** de `## Proveniência e reprodução` (linha 73). **O arquivo é CRLF** (75 CR em 75 linhas na cópia congelada; `tr -cd '\r' < evidencia.md | wc -c`) e deve continuar CRLF (inserir com `\r\n`; conferir o contador depois). Não tocar enunciado, `estado_epistemico`, `rigor`, `origem` nem `legado_*`.

**Texto.**

> Atualização `T-295` (2026-11-23), base `RES-T-295`. Mesmas restrições: não toca o enunciado, `estado_epistemico`, `rigor` nem `legado_*`.
>
> - A condição "condicional à Proposição 4.1 de LWY" segue **sem promoção**. `RES-T-295` conferiu **por enumeração exata** a classificação em tipos I e II da decomposição de Vaughan usada na prova própria de `RES-T-292` §4.1 (`1315` valores de `D`, `8561421` valores de `n`; `0` pares ativos fora da faixa de §4.1; identidade reproduzida com erro `≤ 3,553e−14` e exatamente em vetores inteiros). O critério de morte da tarefa, lido literalmente, **disparou** (`83` pares fora da faixa escrita na tarefa, `2D^(2/3)` em vez de `2,001D^(2/3)`), por redação da tarefa; `11/24` e `3/7` continuam valendo.
> - Em `PASSOU`/`FALHOU` leia-se estado de **execução**: nada aqui é teorema, e a enumeração é em grade de `D`. H1\* segue **hipótese**.

### A4. Oportunidade `OP-981` — `research/oportunidades/OP-981-levar-pela-barra-a-forma-fechada-candidata-do-ruido-de-kumme.md`

**Lugar exato.** Seção nova `## Andamento 2026-11-23 — T-295: classificação de Vaughan em tipos I e II conferida por enumeração`, **depois** de `## Busca de duplicata` (linha 34; o parágrafo termina na linha 36; a linha 37 é vazia) e **antes** de `## Decisão` (linha 38). Entrada em `OP-981….log.md`. **Não** preencher `## Decisão` (é do planejador).

**Texto.**

> `T-295` enumerou os termos `A₁`, `A₂`, `A₃` da identidade de Vaughan (`U = V = D^(1/3)`) em `1315` valores de `D` e `8561421` valores de `n`, em aritmética exata. **Reproduz** a identidade (erro `≤ 3,553e−14`) e **confirma por comando** a classificação de `RES-T-292` §4.1 com a faixa de `2,001·D^(2/3)` (`0` fora); com a faixa escrita na tarefa (`2D^(2/3)`), `83` pares ativos ficam fora, todos em `D = c³ − 1` com `n ∈ (2D, 2,001D]`. O critério de morte literal **disparou** (`falhou`), por redação da tarefa. A cadeia de expoentes segue em `11/24` e `3/7`. A leitura "classificação em tipos I e II" deixa de ser "sem comando"; a identidade de Vaughan em forma clássica, o A.6 e os corpos de Ma–Wu e LWY seguem em aberto. Estado de `OP-981`: **inalterado**.

## B. Proposta de tarefa

Nenhuma. A única continuação natural (comparar a identidade de `A₂` com a forma clássica `μ_{≤V}*Λ_{≤U}*1` por convolução direta) cabe como oportunidade (C1), sem tarefa própria, porque o resultado dela não mudaria o estado de `H1*`: o que a enumeração já mede é a igualdade exata `A₁ + A₂ + A₃ = Λ`.

## C. Oportunidades

### oportunidade: Tarefa T-295 copiou a faixa de blocos diádicos de RES-T-292 4.3 (2D^(2/3)) para elementos que 4.1 delimita em 2,001D^(2/3); criterio de morte literal disparou por isso
- decidido_por: critico-t295
- tipo: registro
- porque: `RES-T-295` §4. `tarefa.md` de `T-295` escreve o tipo II como `m, n ∈ [D^(1/3)/2, 2D^(2/3)]`, que é a faixa de rótulos de blocos (`RES-T-292` §4.3: `D^(1/3)/2 ≤ M ≤ N ≤ 2D^(2/3)`), enquanto §4.1 delimita os elementos em `(D^(1/3), 2,001·D^(2/3)]`. A enumeração acha `83` pares ativos fora da primeira, todos em `D = c³ − 1` e `n ∈ (2D, 2,001D]`, e `0` fora da segunda (`vaughan-faixas.js`). Sem registro, outro leitor pode tomar o `falhou` de `T-295` como cadeia quebrada. Custo: uma errata datada ao lado de `tarefa.md` de `T-295` e uma frase em quem citar a tarefa.

### oportunidade: Divisao de Vaughan com U = V = D^(1/6) so teve a algebra dos termos secundarios conferida; K* e Lambda_0 de RES-T-292 4.3 (b)-(f) nao foram refeitos com M pequeno
- decidido_por: critico-t295
- tipo: pesquisa
- porque: `expoentes-cadeia.js` mostra o secundário `M^(1/2)N ≤ D^(11/12)` com expoente `11d/12 ≤ (2+7d)/12` e `≤ 11/24` (igualdade em `d = 1/2`), o que tornaria o tipo I mais barato (`A₂` em `r ≤ D^(1/3)`), mas as condições `K* ∈ [1, H'M]` de §4.3 (f) e o `Λ₀` de (d) dependem de `M`, e não foram refeitos. Pode simplificar a prova própria de `H1*` ou revelar que a divisão de §4.1 é a única que fecha; o custo é uma tarefa de álgebra de expoentes em frações exatas, com critério de morte natural: `K*` fora do intervalo em algum `(d, M)`.

[relato: os números vêm de `research/tarefas/T-295/outbox/tabelas/vaughan-faixas.saida.txt` (contagens `A1:`, `A2:`, `A3:` e `fora das faixas da tarefa`), de `vaughan-faixas-fora.csv` (`106` linhas) e de `expoentes-cadeia.saida.txt`; os decimais com vírgula são as saídas, que usam ponto decimal, com separador brasileiro: `3.553e-14` impresso como `3,553e−14`.]

## Decisão de critico-t295 em 2026-11-23

- **encaminhada** 2 (Divisao de Vaughan com U = V = D^(1/6) so teve a algebra dos termos secundarios conferida; K* e Lambda_0 de RES-T-292 4.3 (b)-(f) nao foram refeitos com M pequeno): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
- **recusada** 1 (Tarefa T-295 copiou a faixa de blocos diádicos de RES-T-292 4.3 (2D^(2/3)) para elementos que 4.1 delimita em 2,001D^(2/3); criterio de morte literal disparou por isso): nao selecionada pelo revisor
