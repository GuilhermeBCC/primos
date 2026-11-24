---
id: OP-981
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md
papel_alvo: agente-cientifico
criado_em: 2026-11-23
atualizado_em: 2026-11-24
---

# OP-981 — Levar pela barra a forma fechada candidata do ruido de Kummer: C_inf = (k-1)/2 - zeta(1/2)(soma sqrt(theta_j) - 1)

## Oportunidade

**Hipótese falseável:** para proporções racionais fixas θ_j, (1/√N)·Σ_{p≤√N} v_p(N!/∏(θ_j N)!) ln p → (k−1)/2 − ζ(1/2)(Σ_j √θ_j − 1).

Derivação, testes e revisão exploratória em [[research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md]]. Se passar: critério (a) de `p007-lei-parabolica-r3`, fonte analítica de `C-091` e o C_k de `generalizacao-ruido-central`.

## Por que vale

É a pergunta aberta do lab P-007 e a pendência que encerrou generalizacao-ruido-central. A âncora C-091 está confirmada sem fonte analítica achada.

## Custo estimado

Médio: escrever o passo 2 com constantes, decidir o passo 1 (equidistribuição de N/p módulo m sobre primos perto de √N) por literatura ou prova, buscar precedência a fundo e passar por crítico e integrador.

## Critério de morte

Morre se a medição em escala maior se afastar da previsão corrigida (limite mais parcelas i ≥ 3) de forma sistemática, se o passo 1 for falso, ou se a constante já estiver publicada; neste caso vira citação.

## Busca de duplicata

`git grep -l -I -E "C_inf|forma fechada" -- research/oportunidades` em 2026-11-23: 22 arquivos, quase todos com "forma fechada" em outro sentido. Lidas as próximas: `OP-058` (encerrada; C_k é combinação de C(θ)), `OP-160`, `OP-161` e `OP-166` (scripts e rotas de Kummer legadas), `OP-815` (outra forma fechada, recusada). Nenhuma propõe esta forma.

## Andamento 2026-11-23 — T-296: cotas de coeficiente e rearranjo da decomposição de Vaughan conferidos

`T-296` conferiu, por enumeração exata e prova curta, as cotas `|c(r)| ≤ log r` e `|β(e)| ≤ log e`, o rearranjo `A₁ + A₂ + A₃ = Λ(n)` coeficiente a coeficiente e as faixas dos pares ativos da decomposição de Vaughan de `RES-T-292` §4.1 (`6739839` valores de `n`; `0` violações; cinco controles por mutação falham; critério de morte não disparou; parecer `RC-T-296` menor, sem bloqueante). Fecha o que `RC-T-295` achado 2 dizia sem comando. Seguem abertos: Vaughan 1980 (fórmula (3)) não lido, as cotas de soma de §§4.2–4.3 (dadas as cotas), A.6, Ma–Wu e o LWY publicado (`OP-985`). Estado de `OP-981`: **inalterado**; H1 segue hipótese; a `## Decisão` abaixo não foi preenchida (é do planejador).

## Andamento 2026-11-24 — T-291: precedência da constante

`T-291` rodou o Portão de Precedência (duas rodadas, `26 949` arquivos UTF-8, `93` não-UTF-8 não lidos, 20 controles positivos) e leu no corpo, com profundidade declarada, Du–Lagarias e Du–Lagarias–Yangjit; parecer `RC-T-291` (maior, sem bloqueante) incorporado. **Para a parcela `η(1/2)` de θ = 1/2, o critério de morte "já publicada, vira citação" está cumprido, sem condicional:** é o teorema de Sárközy (1985), enunciado por Sander, Mathematika 39 (1992), §1 e Teorema 1 `[LIDO pelo crítico]`; Sárközy no original não foi lido. **Não achados (não é "inédito"):** o `1/2`, a soma `C_inf(1/2) = 1/2 + η(1/2)` inteira, a forma geral `C_inf(θ)` e os multinomiais; para esses o critério de morte não disparou, e também não fica excluído (Granville–Ramaré, Ma–Wu, Broughan 2002 e Sander J. Number Theory 46 não lidos). A frase "a âncora C-091 está confirmada sem fonte analítica achada" vale só fora da parcela `η(1/2)`. Seguem abertas: `OP-993` (Sander, Teorema 3 de J. reine angew. Math. 430, como possível fonte de H1), `OP-985` (Ma–Wu, LWY publicado) e `OP-994` (defeito do Portão); `T-297` mede a decomposição em `C(n,k)` e multinomiais. Estado desta oportunidade inalterado; a `## Decisão` é do planejador.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
