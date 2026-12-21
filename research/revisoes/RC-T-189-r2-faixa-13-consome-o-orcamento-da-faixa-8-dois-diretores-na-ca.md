---
id: RC-T-189-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-189
ator: sub-wf1221-5
severidade: maior
estado: aberta
origem: revisao critica de T-189 (sub-wf1221-5), reproduzido por teste temporario removido
criado_em: 2026-12-21T12:22:14-03:00
atualizado_em: 2026-12-21T12:22:14-03:00
---

# RC-T-189-r2 — faixa 13 consome o orcamento da faixa 8: dois diretores na causa viva e a causa cai, a tarefa fica orfa; FLUXO.md diz contadores independentes

## Contrato e execução

Revisor: `sub-wf1221-5` (revisor-critico). Executor: `sub-wf1221-4`. Alvo: `RES-T-189` e o `despertar.js` vivo (sha256 `0092bc44...`, `sha256sum`).
O contrato (`tarefa.md`) promete contadores que "nao se consumam nem se silenciem" e um critério de morte sobre o par parecer x faixa 13. Esse par foi medido
e passa: `node --test research/testes/operacao.test.js` -> `tests 211, pass 211, fail 0` (rodado por mim). `FLUXO.md` §3 (texto novo da entrega) vai além: afirma que
"o freio da faixa 8 lê as linhas sem chave e o da faixa 13 a assinatura do bloqueio", apresentando os três contadores como independentes. A lacuna está aí.

## Achados

1. **maior** — a faixa 13 grava linha `bloqueada` sem `chave_tentativa` (só com `bloqueio`), e `atoresQueBateram(dir, "bloqueada")` da faixa 8 (`despertar.js`, `servivel = caidas.find`, achado por `grep -n atoresQueBateram`) conta toda linha
   sem chave. Logo as ordens do diretor na faixa 13 (causa viva) consomem o orçamento da faixa 8 (causa caída). Reproduzi com teste temporário (cópia de `operacao.test.js`,
   removida depois): OP aberta, `bloquearParaTeste`, dois diretores recebem T-899 pela faixa 13, a OP passa a `encerrada`, um terceiro diretor pede ordem ->
   `ordem: null`, `recusadas: "dir-z1, dir-z2 receberam a faixa de bloqueio caido e a tarefa nao andou; sai da faixa ... continua servivel no degrau de bloqueio"`. A faixa 13 não serve
   causa caída, então a tarefa fica órfã: o mesmo defeito de OP-581 achado 2, só que no par 13 -> 8 em vez de 7 -> 8. O teste novo "(a) fechado o parecer, a faixa 8 serve" cobre só o par
   7 -> 8. O defeito já existia desde T-331; o que a entrega erra é o escopo declarado em `FLUXO.md` ("contadores independentes") e o conserto parcial do órfão.
   **Menor conserto:** dar à ordem da faixa 13 uma chave própria (ex. `bloqueada:diretor-vivo`) lida só pelo freio da 13, ou a faixa 8 contar apenas linhas sem `bloqueio`; mais um teste do par 13 -> 8.
   Se não se quiser consertar aqui, reescrever o parágrafo de `FLUXO.md` §3 para não prometer independência dos três e registrar o resíduo.
2. **menor** — `FLUXO.md` §3 fixa que o teto vale "por pasta e por degrau" (até 4 atores antes de ceder nos dois), o que contradiz a letra do critério de T-147 (OP-850); a entrega declara a escolha
   (resultado §4.2), mas ela é mudança de norma de nível 2 assinada só pelo executor; o rito de três rótulos (§14) é de quem concluir, e deve ser cumprido antes de `concluida`.

## Explicação rival

Os testes novos passam porque cada um monta o par que o conserto separa (7 x 13, 7 x 8) e nenhum monta 13 x 8. A explicação mais barata para "211/211" é cobertura do par pedido, não independência geral. Não excluída: é o achado 1.

## O que não caiu

Os três pares do conserto funcionam (parecer x 13, parecer x 8, `chave_tentativa` sem `bloqueio`); (c) e (d) têm teste com controle e mutante; tabela de `FLUXO.md` x `PRIORIDADE`:
`node research/tarefas/T-189/outbox/codigo/conferir-fluxo-prioridade.js` -> `ok: true`. O critério de morte pré-registrado não dispara. Nenhuma afirmação de ausência/ineditismo contra fonte externa (pergunta 9) nem exclusão de bundle relevante (10) foi achada.

## Oportunidades

Nenhuma nova: o achado 1 cabe em OP-581 (achado 2, par ainda aberto) e é registrado aqui como evidência; OP-850 já cobre o achado 2.
