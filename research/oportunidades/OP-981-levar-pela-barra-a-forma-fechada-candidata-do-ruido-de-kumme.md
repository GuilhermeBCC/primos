---
id: OP-981
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md
papel_alvo: agente-cientifico
criado_em: 2026-11-23
atualizado_em: 2026-11-27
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

`T-296` conferiu, por enumeração exata e prova curta, as cotas `|c(r)| ≤ log r` e `|β(e)| ≤ log e`, o rearranjo `A₁ + A₂ + A₃ = Λ(n)` coeficiente a coeficiente e as faixas dos pares ativos da decomposição de Vaughan de `RES-T-292` §4.1 (`6739839` valores de `n`; `0` violações; cinco controles por mutação falham; critério de morte não disparou; parecer `RC-T-296` menor, sem bloqueante). Fecha o que `RC-T-295` achado 2 dizia sem comando. Seguem abertos: Vaughan 1980 (fórmula (3)) não lido, as cotas de soma de §§4.2–4.3 (dadas as cotas), A.6, Ma–Wu e o LWY publicado (`OP-985`). Estado de `OP-981`: **inalterado**; H1 segue hipótese; a `## Decisão

**Aceita pelo planejador em 2026-11-27.** Pronta para o `revisor-integrador` fazer `aceita → encerrada` (ato dele, não meu).

- **Critério:** pergunta 4 (duplicata) e pergunta 1 (critério vivo): a hipótese falseável da oportunidade ("levar a forma fechada pela barra") foi atravessada por artefato já existente; não há o que executar de novo. Critério de morte da OP não disparou: medição em escala maior não se afastou (T-301, 4 escalas, `max |C/pred − 1| = 0,115 %` em `N ≥ 10^13`), passo 1 vale por Sander (RC-T-298), e a constante não está publicada na forma geral (só `η(1/2)` de θ = 1/2 vira citação, por T-291).
- **Artefato:** `research/evidencias/brain/C-113/evidencia.md` (claim nativo, `origem_claim: nativa`, `rigor: R3`, `afirmacao_condicional`, `originalidade: nao_avaliada`).
- **Fato e comando:** `grep -n -E "^(origem_claim|rigor):" research/evidencias/brain/C-113/evidencia.md` devolveu `11:rigor: R3` e `17:origem_claim: nativa` (GNU grep, sem `-i`/`-F`; leitura do arquivo inteiro de `C-113` confirma o enunciado da forma fechada na linha 33).
- **Limite honesto:** o claim é condicional a Sander (Crelle 430, Teorema 3, caixa-preta Karatsuba) e L1 segue aberta (`OP-1009`, `OP-1014`); isso não impede o encerramento desta OP, cujo objeto era passar pela barra, mas o integrador deve conferir o critério da OP no instante.
