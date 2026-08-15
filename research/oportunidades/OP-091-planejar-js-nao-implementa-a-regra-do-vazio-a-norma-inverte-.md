---
id: OP-091
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: colocar ciencia na esteira expos o furo, 2026-08-15
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-091 — planejar.js nao implementa a regra do vazio: a norma inverte a ordem com dois pulsos zero e o codigo ordena so por tipo

## Oportunidade

`planejador.md` §4 (regra do vazio) manda inverter a ordem — pesquisa com artefato pronto
à frente de defeito de rastreabilidade — quando dois pulsos consecutivos medem zero
hipótese testada; mas `planejar.js:142` ordena candidatas só por
`PRIORIDADE_TIPO = { defeito: 0, pesquisa: 1, registro: 2 }`, sem ler o pulso e sem
distinguir defeito-que-bloqueia (classe 1) de defeito-de-rastreabilidade (classe 2). Norma
e código divergem e nada os compara.

## Por que vale

O caso já aconteceu: em 2026-08-15, com o pulso medindo zero, a triagem encheu as 8 vagas
com defeitos e as 5 OPs de pesquisa elegíveis ficaram atrás de ~19 defeitos na fila. Se o
pulso de amanhã medir zero de novo, a regra do vazio estará formalmente em vigor
(`retrospectiva.js` emitirá o achado `regra-do-vazio`) — e o `planejar.js` continuará
ordenando como se nada, porque ninguém o ensinou. A norma sem o código é promessa.

## Custo estimado

Médio, e o desenho é parte da tarefa: (a) ler a marca `<!-- pulso hipoteses_testadas=N -->`
das duas retrospectivas mais recentes (mesma técnica de `retrospectiva.js pulsoAnterior`);
(b) decidir como distinguir mecanicamente classe 1 de classe 2 — candidato natural:
defeito cuja entidade-alvo tem parecer bloqueante aberto (`revisao-critica.js bloqueios`)
é classe 1, o resto é classe 2; (c) inverter só classe 2 × pesquisa. A decisão (b) deve
ficar declarada em comentário, como os LIMIARES da retrospectiva.

## Critério de morte

Com duas retrospectivas consecutivas marcando `hipoteses_testadas=0` e ≥1 OP de pesquisa
elegível na fila, rodar `planejar.js --criar` com 1 vaga: se a vaga for para defeito de
rastreabilidade em vez da pesquisa, a tarefa derivada falhou.

## Busca de duplicata

Buscado "regra do vazio", "inverte", "PRIORIDADE" em `research/oportunidades/`: OP-054/055
(em tarefa) tratam do gatilho da retrospectiva e do relógio de parada — plumbing do
medidor, não da ordem do planejador. Nenhuma OP viva sobre a inversão.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
