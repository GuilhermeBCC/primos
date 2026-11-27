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

## Andamento 2026-11-24 — T-298: Sander (Crelle 430, Teorema 3) lido no corpo

`T-298` leu Sander, J. reine angew. Math. 430, Teorema 3 `[LIDO — pp. 1–16 pela imagem; Lemas 1–8 e Teorema 2 tomados como publicados, Karatsuba [8] não lido; sha256 d50c8b71…]` e Mathematika 39, Teorema 1 `[LIDO — pp. 1–4]`. O teorema não restringe `x`; `A(P,x) = (log P/log x)²`; com `J = 1`, `P = ⌊√N⌋`, `x ≥ θ₀N` o erro é `o(π(P))`. **H1\* agora tem fonte publicada (Sander 1992) mais uma dedução curta (`RES-T-298` §5), revista pelo crítico** (`RC-T-298`, sem bloqueante): a uniformidade em `σ` foi lida da prova e sobreviveu; a borda `σ > 1 − 4Δ` fecha por monotonia; a cota é qualitativa, `c = c(ε)` não explícito. O passo 1 deixa de ser condicional só à Proposição 4.1 de LWY, que fica como rota independente, e `T-289` deixa de ser o único caminho (`OP-984`). **O que ainda separa a forma fechada de um claim:** (1) a promoção pela barra de `AGENTS.md` §2.5 (H1\* segue hipótese até lá); (2) os Lemas 1–8 e o Teorema 2 de Sander, que dependem de Karatsuba [8], tomados como caixa-preta publicada; (3) o `1/2` de `C_inf(1/2)`, sem precedente achado (não consta nos Teoremas 1 e 2 de Sander, `[LIDO — pp. 1–4]`, nem em busca no texto extraído das pp. 5–12, não lidas linha a linha), e a forma geral `C_inf(θ)`. Nada promovido; estado de `OP-981` **inalterado**; a `## Decisão` abaixo não foi preenchida (é do planejador).

## Andamento 2026-11-24 — T-299: a cadeia compõe numa prova única; rascunho de claim aceito, claim não criado

`T-299` (executor `cientista-t299`, parecer `RC-T-299` de `critico-t299`, severidade menor, sem bloqueante, seis menores; conformidade `integrador-t299`) montou em `prova.md` a cadeia Teorema A + redução + H1\* por Sander (Crelle 430, Teorema 3) em sete passos. **A cadeia compõe e o enunciado é exato:** `θ_j` racionais em `(0,1)` de soma 1, `k ≥ 2`, `N ∈ Mℤ`, `C(N) → (k−1)/2 − ζ(1/2)(Σ√θ_j − 1)`, limite sem taxa, `δ > 0` **não efetivo**. Correções do parecer que prevalecem sobre `prova.md`: o expoente é `N^(1/2 − c/64)` e não `c/32` (a conclusão é só "`δ > 0` não efetivo"); a uniformidade em `σ` foi lida por `RC-T-298`, pelo executor de `T-299` e por `RC-T-299`, **não** por "três atores independentes", e segue leitura da prova; a coluna P1 de `verificar-cadeia.js` é tautológica, e só P2 e P3 medem. Script reexecutado pelo integrador (Node v26.7.0): saída idêntica à da outbox, 0 falhas em 12 casos. **Rótulo proposto:** `afirmacao_condicional`, `apoiado`, `R2`, `originalidade: nao_avaliada`. **Barra de `AGENTS.md` §2.5:** condições 1, 2, 3 e 4 conferidas na entrega, mas **o claim não foi criado**: não existe rito nem ferramenta para criar claim nativo em `research/evidencias/brain/` (varredura em `lab.md`, "Atualização T-299"; `OP-1001`, `papel_alvo: planejador`). O rascunho de dossiê fica na `outbox/` de `T-299` à espera dele. **O que falta:** `OP-1001`; corrigir os três pontos acima ao criar o dossiê; decisão humana de originalidade; `OP-1000` para a identidade com `C-091`. Nada promovido; a `## Decisão` abaixo não foi preenchida (é do planejador).

## Andamento 2026-11-26 — T-301: reprodução em 4 escalas e 7 configurações; candidato a claim nativo aceito (R3 como afirmação condicional)

`T-301` (executor `cientista-t301`, parecer `RC-T-301` de `critico-t301`, severidade menor, sem bloqueante, A1 a A7; conformidade `integrador-t301`) reproduziu a forma `C_inf = (k−1)/2 − ζ(1/2)(Σ√θ_j − 1)` em 4 escalas (`N ≈ 1e10` a `1e15`) e 7 configurações, 84 pontos, `max |C/pred − 1| = 0,115 %` em `N ≥ 1e13` contra o limiar pré-registrado de 0,3 % (`estado_execucao: passou`; saída reexecutada pelo integrador: `grep -v '^tempo' | sha256sum` = `95bcd315…7f22`, igual ao da entrega). **R3 pela letra do §5 de `revisor-integrador.md`, entendido como dedução condicional revista mais reprodução da consequência**, e não como limite verificado numericamente; `afirmacao_condicional`. **L1 não está fechada:** nenhuma errata achada, mas 10 de 11 citantes do Teorema 3 de Sander não lidos no corpo (5 fechados, 5 abertos não obtidos em forma extraível: `OP-1009`); a rota LWY não conta como método alternativo. Bloqueantes: `revisao-critica.js bloqueios` = `25 entidade(s) bloqueada(s)`, nenhuma contra `T-288`, `T-291`, `T-298`, `T-299`, `T-301`, `OP-981` ou `C-091` (`grep -c` = 0; controle positivo `T-155`, `T-160`). A criação do dossiê, se conferir no instante, é ato posterior do integrador pelo rito de `claim-nativo.md` e fica registrada no histórico do dossiê. Estado de `OP-981`: **inalterado** (`aberta`, não `em_tarefa`); a `## Decisão` abaixo não foi preenchida (é do planejador). Forma e H1\* seguem hipótese do Guilherme Farias Lima; `originalidade: nao_avaliada`.
## Andamento 2026-11-26 — C-113 criado (`research/evidencias/brain/C-113/evidencia.md`)

O claim nativo `C-113` existe, criado por `integrador-t301` pelo rito de `claim-nativo.md` a partir de `T-301` (`afirmacao_condicional`, `apoiado`, `R3`, `originalidade: nao_avaliada`). A primeira criação foi desfeita por `OP-1011` (teste 81 contra 80) e refeita depois de `T-302`; as conferências do §6 foram repetidas no instante. Estado de `OP-981`: **inalterado** (`aberta`); a `## Decisão` abaixo é do planejador. Forma e H1\* seguem hipótese do Guilherme Farias Lima; L1 aberta (`OP-1009`).
## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
