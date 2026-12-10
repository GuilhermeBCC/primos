---
id: OP-726
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: RC-T-125 (revisor-critico agente-1)
papel_alvo: agente-cientifico
criado_em: 2026-09-10
atualizado_em: 2026-12-10
---

# OP-726 — T-185 precisa contar o aninhamento de janelas: um evento que entra em n(0,5d, t) entra em todo n(W', t) com W' >= 0,5d, e em G3 o instante 25 que vira S22 (W=0,5d) e tambem um dos tres 9 centrais de G3:1

## Oportunidade

`RES-T-125` secao 4.1 mede o acoplamento **entre grades** no mesmo `W` (as janelas `S` sao
fatias de `G3`), mas nao o acoplamento **entre janelas** no mesmo instante: em `vazaoAsOf`
(instrumento de `T-123`, linha 99) a condicao `fim > T - W*DIA && fim <= T` e monotona em `W`,
entao uma passagem que entra em `n(0,5d, t)` entra tambem em `n(W', t)` para todo `W' >= 0,5d`
(o gargalo e escolhido por instante, nao por `W`).

Caso concreto, medido por `agente-1` com o instrumento de `T-123` (copia em
`research/tarefas/T-125/outbox/codigo/`): `S22:0,5d = 30/26/0/4/9` = `G3:0,5d` instantes 21 a
25, mediana = o `9` do instante **25**; e `G3:1d` no instante 25 tambem vale `9`, um dos tres `9`
centrais (instantes 1, 8, 25) de que `kappa(G3:1) = 2` depende. A passagem que vira `S22` move
`G3:1` de `9` para `9,5` no mesmo ato.

## Por que vale

`T-185` conta remocoes de um evento com replay completo, e o replay ja propaga o aninhamento.
O que pode se perder e a **leitura**: `RES-T-125` 4.2 raciocina so em `W = 1d` ao dizer que `G3`
precisaria de dois eventos, e a secao 4.1 conta "no maximo 4 instantes distintos" por `(W, t)`.
Se `T-185` reportar as inversoes por celula sem nomear o aninhamento, a comparacao com
`RES-T-125` vai atribuir a coincidencia `S22`/`G3` ao acaso.

## Custo estimado

Nulo em computacao (o replay ja faz); uma coluna a mais na tabela de `T-185`: para cada remocao
que inverte veredito, quais `(grade, W)` mudaram de `n`.

## Critério de morte

Se, no replay de `T-185`, nenhuma remocao de um evento mudar `n` em mais de um `W` da mesma
grade no mesmo instante, o aninhamento nao se realiza nesta cadeia e esta oportunidade morre.

## Busca de duplicata

Buscado em `research/oportunidades/` por `aninhament` e `aninhad`: dois acertos alheios
(`OP-006`, caminhos absolutos; `OP-414`, exclusao de `legacy`), nenhum sobre `vazaoAsOf` ou
janelas. `RC-T-107` achado 1 (fora do bundle de `T-125`) trata grades que compartilham
instantes, que e o acoplamento entre grades, nao entre janelas.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova: `T-185` está `resultado_entregue` (`grep estado_operacional`), e a pergunta desta OP (o aninhamento de janelas se realiza no replay de `T-185`?) é assunto do julgamento de mérito dessa entrega. O `revisor-critico` de `T-185` deve lê-la. Se `T-185` concluir sem responder, esta OP volta à fila. **Não criar tarefa derivada enquanto `T-185` estiver viva.**

Seis perguntas: (1) vivo pela leitura: condição monótona em `W` em `vazaoAsOf`, linha 99; (2) morte observável no replay; (3) —; (4) sem duplicata; (5) medição nomeada; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
