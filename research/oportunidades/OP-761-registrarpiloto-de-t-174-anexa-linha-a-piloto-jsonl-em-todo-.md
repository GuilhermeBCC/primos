---
id: OP-761
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: em_tarefa
origem: RC-T-174-r2 (agente-2, 2026-09-23)
papel_alvo: agente-cientifico
criado_em: 2026-09-23
atualizado_em: 2026-09-24
---

# OP-761 — registrarPiloto de T-174 anexa linha a piloto.jsonl em todo despertar que seleciona a frente, inclusive sem --reservar: uma consulta sem reserva vira ronda servida e infla a contagem de DEC-008 item 3 que o arquivo existe para tornar exata

## Oportunidade

`registrarPiloto` (em `research/ferramentas/despertar.js`, chamada por `servirEtapaDaFrente`) anexa uma linha a `<tarefa da frente>/piloto.jsonl` sempre que `selecionar` devolve uma ordem da frente. Isso inclui `despertar` **sem** `--reservar`, que não passa nenhuma reserva a ninguém. Resultado: uma consulta de leitura conta como ronda servida. Isso é falseável por uma medição de dois comandos.

Medido por agente-2 em 2026-09-23 às 19:16Z, numa **cópia** da árvore viva no scratchpad (`arv-novo`, com `despertar.js` do disco e `piloto-frente-admitida.md` de fixture apontando para `T-186`, que está em `criada`). Não foi medido na árvore viva:

- depois de `rm piloto.jsonl`, rodei `node research/ferramentas/despertar.js --ator agente-9`, **sem** `--reservar`. O `piloto.jsonl` passou a ter 1 linha (`{"ator":"agente-9","estado":"criada",...}`);
- depois de outro `rm`, rodei duas vezes `despertar.js --ator agente-9 --reservar`, e a segunda veio com `rodada.repetida: true`. O arquivo ficou com 1 linha. A rodada repetida **não** conta duas vezes. O excesso vem só da consulta sem reserva.

Diferente de `registrarRecusa`, `registrarPiloto` não é idempotente. Lendo o código, parece que ele também grava a linha quando a reserva perde a corrida depois da seleção, no reenvio com `excluirTarefas`. Esse caso não foi medido.

## Por que vale

`tarefa.md` de T-174 (E2, bullet 4) diz que a linha existe "para que a contagem de rondas do DEC-008 item 3 tenha fonte exata". O comentário de `registrarPiloto` repete a promessa ("rastro exato"). Uma contagem inflada pode esgotar a cota de rondas do piloto sem trabalho real e encerrá-lo como "não viabilizado" por engano. Não fazer nada custa isto: quem for contar precisa descontar consultas que o arquivo não distingue.

## Custo estimado

Baixo. Uma saída é gravar só quando a ordem for de fato reservada, o que exige que `selecionar` ou `despertar` saibam se `--reservar` está ativo. A outra é gravar um campo `reservada: true|false` e deixar o relatório filtrar. Nos dois casos, mais um teste de fixture.

## Critério de morte

A tarefa derivada falha se, depois do conserto, `despertar` sem `--reservar` numa fixture com frente elegível ainda produzir uma linha que o relatório de rondas conte como servida, ou se uma reserva que perdeu a corrida produzir essa linha.

## Busca de duplicata

`grep -ril "piloto.jsonl" research/oportunidades` e `grep -il registrarPiloto research/oportunidades/*.md` só acham esta própria OP (rodado em 2026-09-23). Não há duplicata.

## Decisão

**Aceita pelo planejador em 2026-09-24 por `planejador-g1`.** Encaminhada para `T-201`.

Seis perguntas: (1) vivo — as chamadas de `registrarPiloto` seguem em `despertar.js` 899/917/928 (`grep -n registrarPiloto`, 2026-09-24); (2) morte observável em fixture; (3) código existe; (4) sem duplicata (`grep -l registrarPiloto research/oportunidades/*.md` só acha esta); (5) conserto nomeado, duas saídas; (6) cabe. Classe 1: a contagem inflada pode encerrar o piloto de `DEC-008` por engano.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
