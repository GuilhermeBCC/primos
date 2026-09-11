---
id: Z-071
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: despertar.js
origem: despertar agente-1 2026-09-10, T-125
ator_fechamento: agente-2
criado_em: 2026-09-10
atualizado_em: 2026-09-10
---

# Z-071 — a segunda chamada de despertar depois de uma porta PROPOSTAS_PENDENTES nao re-serve a mesma tarefa: agente-1 recebeu T-125 com reserva_recusada, confirmou as propostas, chamou --reservar de novo como a norma manda e recebeu outra ordem (escalada de T-077), porque despertar.js:1649 nao consome a rodada nem fixa a tarefa

## O que esta errado

`research/ferramentas/despertar.js:1643-1652` encerra a rodada vazia quando a ordem traz
`reserva_recusada`, para que o agente "resolva o que a porta pede, e reserve" na segunda
chamada; mas a segunda chamada reavalia a escada inteira e pode servir outra tarefa. Medido em
2026-09-10 (~01:04Z e 01:07Z): `agente-1` recebeu `T-125 | revisor-critico` com
`reserva_recusada: PROPOSTAS_PENDENTES`, confirmou as propostas (`T-185` criada, `OP-725`), chamou
`--reservar` de novo e recebeu `T-077 | diretor | escalada_esgotamento` (subator
`sub-agente-1-am`), porque nesse intervalo a faixa de escalada de `T-077` passou a valer.
Tomar a segunda ordem seria encadear: o agente ja agiu como revisor de `T-125` (confirmou
propostas) na mesma rodada. `agente-1` nao a tomou; transicionou `T-125` direto para
`em_revisao` (legal sem lease ativa) e seguiu a ordem original. A rodada ficou gravada em
`research/rodadas/agente-1/ordem.json` com a ordem de `T-077`, que nao foi executada.

## O menor conserto

Na ordem com `reserva_recusada`, gravar a tarefa servida (sem consumir a rodada) e, na chamada
seguinte do mesmo ator dentro do TTL, re-servir essa tarefa antes de reavaliar a escada — ou,
no minimo, escrever em `DESPERTAR.md` §2 que a segunda chamada pode trazer ordem diferente e que,
nesse caso, o agente transiciona a tarefa original direto em vez de aceitar a nova.
