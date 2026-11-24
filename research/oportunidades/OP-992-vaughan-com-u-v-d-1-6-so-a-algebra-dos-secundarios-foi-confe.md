---
id: OP-992
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: T-295
destino: lab
papel_alvo: agente-cientifico
criado_em: 2026-11-23
atualizado_em: 2026-11-23
---

# OP-992 — Vaughan com U = V = D^(1/6): so a algebra dos secundarios foi conferida em T-295; K* e Lambda_0 de RES-T-292 4.3 (b)-(f) nao foram refeitos com M pequeno

## Oportunidade

Refazer, em frações exatas, os balanços de RES-T-292 §4.3 (b)–(f) (`K*`, `Λ₀`, condições `K* ∈ [1, H'M]`) para a divisão `U = V = D^(1/6)`, em que `A₂` fica todo em tipo I (`r ≤ D^(1/3)`) e o tipo II passa a ter `M ≥ D^(1/6)/2`, e dizer se ela fecha `11/24` e `3/7` sem o deslocamento de §4.1.

## Por que vale

`RES-T-295` (`expoentes-cadeia.js`, último bloco) conferiu só a álgebra dos secundários (`11d/12 ≤ (2+7d)/12` e `≤ 11/24`, igualdade em `d = 1/2`) e declara que `K*` e `Λ₀` não foram refeitos. Se fechar, a prova própria de `H1*` fica sem o passo "desloca `r ∈ (D^(1/3), D^(2/3)]` de `A₂` para o tipo II"; se não fechar, §4.1 passa a ser a única divisão conhecida que fecha. Origem: `RC-T-295`, proposta 2 de `PROP-T-295`.

## Custo estimado

Baixo: tarefa de álgebra de expoentes em frações exatas (BigInt), do porte de `expoentes-cadeia.js`; sem enumeração.

## Critério de morte

Morre se, para algum `(d, M)` com `d ∈ [3/7, 1/2]` e `D^(1/6)/2 ≤ M ≤ D^(1/2)`, o `K*` de §4.3 (f) cair fora de `[1, H'M]` sem que a cota trivial o cubra, ou se o máximo sobre `d` dos termos passar de `11/24`.

## Busca de duplicata

`grep -n -E "1/6" research/oportunidades/OP-98*.md` (GNU grep 3.0, sem `-i`/`-F`): um único acerto, em `OP-985` linha 81, que cita os pares de expoentes `(1/6, 4/6)` e `(1/2, 1/2)` (do par `(κ, λ)` das somas, não a escolha `U = V = D^(1/6)`), logo não duplica. `T-289` e `T-291` tratam da média quadratica e da precedência da forma `C_inf`, não desta divisão. Controle positivo: o mesmo comando reencontra `OP-985`. Denominador: 9 arquivos `OP-981..OP-989` com `.md` sem `.log`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
