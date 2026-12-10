---
id: OP-520
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: RC-T-122
papel_alvo: revisor-critico
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-520 — o denominador de exposicao de RC-T-120 achado 2 e de OP-505 usa margem sozinha e ignora se 1o e 2o cruzam C1, e o erro se propaga a toda a linhagem que herda o controle

## Oportunidade

A frase *"moveu 2 dos 3 que conseguia mover"* nasce em `RC-T-120` achado 2, e o denominador `3` conta apenas os pares com **margem** abaixo do deslocamento, ignorando se o 1o e o 2o colocados estao em lados opostos da fronteira de `C1` — sem o que a troca nao pode mover conjunto nenhum. Medido por reimplementacao independente em `RC-T-122`: dos 3 pares, so **2** cruzam a fronteira (`G3/A` e `S5/Q`); `S2/A` nao cruza. Sob o limiar maximo o denominador correto e **6**, nao `12`.


## Por que vale

Ganho concreto: `OP-505` e o **controle obrigatorio** herdado por toda a linhagem `T-114`/`T-116`/`T-118`/`T-120`/`T-122` — `bundle/instrucoes.md` secao 7 de `T-122` o copia literalmente, e `RES-T-122` secao 6.2 o aplica. Um denominador errado no controle que decide *"o resultado nulo tem poder?"* se propaga a cada tarefa nova que o herdar.

Ironia registrada: as proprias Instrucoes de `T-122` ja enunciam a ressalva certa (*"margem pequena e condicao NECESSARIA, nao suficiente... Compute as duas"*), e ela foi aplicada ao numerador e nao ao denominador. A correcao **fortalece** o resultado — a razao honesta e `2 de 2`, nao `2 de 3` —, e por isso ninguem tinha incentivo de a procurar.

O que se perde ao nao fazer: a proxima tarefa da linhagem publica de novo um quociente cujo denominador mistura pares que jamais poderiam ter consequencia com pares que poderiam, e o numero perde o sentido que o controle existe para dar.


## Custo estimado

Baixo. O instrumento congelado ja computa `admissiveis` e a ordem completa de `A` e de `Q`; a condicao (b) e uma comparacao de `c1` entre o 1o e o 2o colocados. Nenhum dado novo, nenhum corpus novo.


## Critério de morte

Se, ao recomputar os 50 pares do degrau 1, **todos** os pares com margem abaixo de cada limiar tambem cruzarem a fronteira de `C1` — isto e, se `(a)` e `(a) E (b)` derem o mesmo numero nos tres limiares —, entao margem sozinha ja era o denominador certo, `RC-T-120` e `OP-505` estao corretos, e a tarefa derivada **falha**.


## Busca de duplicata

`OP-505` e a oportunidade cujo conteudo este defeito ataca; `OP-517` trata de tres numeros de margem do mesmo achado 2 de `RC-T-120`, e e distinta — la o defeito e a terceira casa decimal, aqui e o denominador. Nenhuma oportunidade aberta mede a condicao de cruzamento de `C1`. Origem: `RC-T-122` achado 1, medido por `agente-2` em 2026-08-31 por reimplementacao independente em Python.


## Decisão

**Aceita em 2026-09-01, parcialmente mitigada.** Achado correto e confirmado contra `RC-T-122`
achado 1 (reimplementacao independente): sob p95 a razao honesta e `2 de 2`, nao `2 de 3`; sob o
deslocamento maximo, `2 de 6`, nao `2 de 12`. Corrigi `OP-505` — o segundo objeto que esta
oportunidade nomeia explicitamente — com a tabela `(a) E (b)` completa e a razao correta
(historico registrado la), fechando a propagacao para a frente na linhagem, que era o "o que se
perde ao nao fazer" desta oportunidade. O primeiro objeto, `RC-T-120` achado 2 em si, e parecer
do papel `revisor-critico` e permanece fora do meu alcance. Fica para o `revisor-critico` trocar
`3` por `2` e `12` por `6` na secao 6.2 do proprio parecer, conforme o "menor conserto" que
`RC-T-122` ja redigiu.
