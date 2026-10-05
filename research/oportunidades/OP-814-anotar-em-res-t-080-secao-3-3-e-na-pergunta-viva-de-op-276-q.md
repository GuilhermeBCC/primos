---
id: OP-814
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aceita
origem: T-082 (proposta 3 do executor agente-3, confirmada por agente-4 em propor.js confirmar)
criado_em: 2026-10-02
atualizado_em: 2026-10-04
---

# OP-814 — anotar em RES-T-080 secao 3.3 e na pergunta viva de OP-276 que a quase-uniformidade do excesso entre os quatro pares de T-080 e da faixa de m/n amostrada (0,3 a 0,5): T-082 secao 8 e blocos RAMO 2 e EXTRAS de outbox/tabelas/contagem_saida.txt medem excesso varias vezes maior para m/n pequeno no mesmo nk; so cabe depois do parecer de merito de T-082, nada promovido

## Oportunidade

Quem ler `RES-T-080` secao 3.3 ou a pergunta viva de `OP-276` sem nota le a quase-uniformidade do excesso entre os quatro pares como propriedade de `omega(C(nk,mk))`; a medicao de `T-082` indica que ela e da faixa de `m/n` amostrada (os quatro pares tem `m/n` entre 0,3 e 0,5). Registro: acrescentar nota datada apontando para `T-082` secao 8, sem reescrever o texto historico.

## Por que vale

Na reexecucao do revisor (`rival.js` no scratchpad de `agente-4`, bloco A, coluna `uniforme T-080`), o rival "excesso = constante/log(nk), constante ajustada nos quatro pares de T-080" erra mais de um terco do erro do nulo em 3 dos 4 pares novos do contrato. Sem a nota, a leitura uniforme continua disponivel em duas fontes. Nada e promovido; `C-093` segue amarelo.

## Custo estimado

Minutos: duas notas datadas e duas entradas de historico. So cabe depois de o parecer de merito e a conformidade de `T-082` fecharem.

## Critério de morte

Morre se o parecer de merito de `T-082` for bloqueante contra a secao 8, ou se `T-082` nao for integrada: nota que aponta para entrega nao integrada nao se escreve.

## Busca de duplicata

`ls research/oportunidades | grep -i "uniform"` nesta rodada nao devolveu oportunidade com este objeto; a proposta veio de `research/tarefas/T-082/outbox/propostas.md`, bloco 3.

## Decisão

**Aceita pelo planejador em 2026-10-04 por `planejador-g1`.** Registro, sem tarefa: nota datada em research/tarefas/T-080/outbox/resultado.md secao 3.3 e na pergunta viva de OP-276. Criterio de morte conferido: `grep -m1 '^estado_operacional:' research/tarefas/T-082/tarefa.md` -> `concluida` (integrada); `grep -m2 -E '^(severidade|estado):' research/revisoes/RC-T-082-*.md` -> `severidade: menor`, nao bloqueante. Nada disparou. Quem anota cita T-082 secao 8 e os blocos RAMO 2 e EXTRAS de outbox/tabelas/contagem_saida.txt, sem reescrever texto historico. A nota em OP-276 deve ser feita antes do encerramento dela (OP-817).

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
