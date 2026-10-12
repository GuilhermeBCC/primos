---
id: OP-106
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: relatorio externo Discovery Harness 2026-08-15; medicao MED-C081 do arquiteto
destino: lab
papel_alvo: planejador
criado_em: 2026-08-15
medido_em:
  - research/labs/ramsey-paley-clique/lab.md@2ed0c39a8483
atualizado_em: 2026-08-31
---

# OP-106 — omega(P_p)=O(log p) e falso por citacao (Graham-Ringrose) e a medicao exata da faixa fresca p>1201 toca o criterio de encerramento de LAB-RAMSEY-PALEY-CLIQUE

## Oportunidade

Uma das duas hipóteses que sustentam o `O(p^1,88)` do `LAB-RAMSEY-PALEY-CLIQUE` — `ω(P_p) =
O(log p)` — é **falsa**, e a faixa fresca que o critério de encerramento do lab pedia já foi
medida exata.

## Por que vale

O `lab.md` declara: *"Encerra por `refutada` ao primeiro primo em faixa **fresca** (fora dos
`p ≤ 1201` já usados) em que `sigma*/omega > 0,7` ou `omega` exceda a faixa `O(log p)`
assumida."* A faixa fresca agora existe, exata
([[research/evidencias/externas/MED-C081-omega-exato-ate-1493.md]]):

| p | ω | ω/ln p |
|---:|:--:|:--:|
| 1289 | **15** | **2,0945** |
| 1373 | 14 | 1,9380 |
| 1481 | **15** | **2,0547** |

Contra a constante 1,17 que o lab herdou, e contra 1,5512 (média exata sobre `p ≤ 1201`). A
razão **não é constante**: sobe de 1,4123 na 1ª metade da amostra para 1,6872 na 2ª, e passa
de 2 duas vezes na primeira centena de primos frescos.

**E o assintótico não depende de medir mais primo nenhum.** `{0,…,n(p)-1}` é clique de `P_p`
(`n(p)` = menor não-resíduo), logo `ω(P_p) ≥ n(p)`; Graham–Ringrose (1990) dá `n(p) =
Ω(log p · log log log p)` para infinitos `p`; portanto `ω/log p` é ilimitado e `ω = O(log p)`
é **falso por citação**. A cota `ω ≥ n(p)` foi verificada em 116 primos, zero violações.

**O que sobra de pé:** a conjectura `ω(P_p) = O(polylog p)` está **intocada** — o vão entre
`polylog` e `log` é exatamente onde a extrapolação quebrou. O lab já declara não pretender
prová-la (estado da arte: `√(p/2)(1+o(1))`, Hanson–Petridis 2021). A pergunta viva que resta
é o que acontece com o `O(p^1,88)` do `C-076` quando a hipótese que ele assume cai: o
expoente era **condicional** às duas, e uma delas não é mais assumível.

**O que se perde ao não fazer:** o lab está `suspensa` com um critério de encerramento cuja
medição já está pronta; e a `F-03` carrega *"provar bound formal ω(P_p) = O(log p)"* como
próximo passo — sessão a ser gasta provando algo falso.

## Custo estimado

Nulo para a parte medida. O trabalho é de decisão do diretor do lab: se `2,09` conta como
*"exceder a faixa `O(log p)` assumida"*, o lab encerra por `refutada`; se não, o critério
precisa de número, porque hoje é qualitativo. Reabrir o `O(p^1,88)` sob a hipótese
sobrevivente (`polylog`) é tarefa nova, de ordem de 1 sessão para reenunciar o condicional.

## Critério de morte

- se `σ*/ω` na faixa fresca continuar `≤ 0,7` **e** o diretor decidir que a razão medida não
  excede a faixa assumida, a linha de encerramento morre e o lab segue `suspensa` com o
  critério reescrito em número;
- se alguma implementação exata independente contradisser `ω(P_1289) = 15` ou
  `ω(P_1481) = 15`, a medição cai inteira.

## Busca de duplicata

Buscado em `research/` por `omega.*log p`, `ω(P_p)`, `polylog`, `Graham`, `Hanson`. Achados:
`research/labs/ramsey-paley-clique/lab.md` enuncia a hipótese e o critério, mas **não** os
mede na faixa fresca nem registra a refutação por citação. `OP-105` trata da célula do
`REGISTRY` (rito de registro); esta trata do **estado do lab e da hipótese**. Não são a
mesma: uma se resolve editando documento, a outra decidindo o lab.

## Decisão

**Encerrada em 2026-08-31.** resolvida de verdade: omega(P_p)=O(log p) e falsa por citacao (Graham-Ringrose 1990, nao so por medicao), confirmada pela faixa fresca; LAB-RAMSEY-PALEY-CLIQUE encerrado por refutada -- O(p^1,88) perde a garantia condicional. omega=O(polylog p) segue intocada, nao e este lab que a persegue.
