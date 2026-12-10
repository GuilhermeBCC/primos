---
id: OP-827
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: sem_desfecho
origem: T-217 (agente-3, zelador, 2026-10-04), passo (3) das Instrucoes; Z-091 item OP-408
papel_alvo: planejador
criado_em: 2026-10-04
atualizado_em: 2026-12-10
---

# OP-827 — OP-408 esta aceita com o criterio de morte disparado pela letra (nota de planejador-g1 de 2026-10-02) e nao tem rotulo verdadeiro: o protocolo de oportunidades secao 5 nao tem aresta aceita -> recusada, e encerrada afirma que algo a resolveu; o texto de T-217 (aceita -> encerrada pelo revisor-integrador) nao resolve este caso e o veda

## Oportunidade

Decidir, como norma de nivel 2, qual rotulo recebe oportunidade `aceita` cujo criterio de morte disparou depois do aceite (caso concreto: `OP-408`), e por qual aresta. Hoje `research/governanca/protocolos/oportunidades.md` secao 5 so tem `aberta -> recusada`; `grep -m1 '^estado:'` em `OP-408` devolve `aceita` (2026-10-04), e a nota de `planejador-g1` na Decisao dela (linha 105-109 por `grep -n "Nota do planejador|encerramento formal"`) le o criterio pela letra como *abandonada* e diz que o protocolo nao tem `aceita -> recusada`.

## Por que vale

`T-217` escreveu `aceita -> encerrada` (revisor-integrador, tres provas) e vedou expressamente usar `encerrada` para oportunidade que nada resolveu. Sem esta decisao, `OP-408` fica `aceita` para sempre e a triagem seguinte a le como trabalho pendente; e `OP-810`, que depende dela, so encerra apontando uma nota, nao um desfecho de `OP-408`.

## Custo estimado

Uma ou duas linhas em `oportunidades.md` secao 5 e no papel que receber o ato; caro porque e norma de nivel 2 (`DEC-010`): tarefa com tres atores distintos. Possivelmente toca `research/ferramentas/oportunidades.js` se a aresta precisar de comando (nivel 1, tarefa propria).

## Critério de morte

Morre se `grep -n -i "aceita.*recusad|recusada.*aceita" research/governanca/protocolos/oportunidades.md research/governanca/papeis/*.md` achar texto vigente que ja de rotulo a oportunidade aceita cujo criterio de morte disparou (em 2026-10-04 o grep devolve 4 linhas: `oportunidades.md:98`, que e a decisao do planejador sobre oportunidade `aberta`, e `oportunidades.md:111` e `revisor-integrador.md:99,127`, escritas por T-217 e que declaram o vao; nenhuma das quatro da o rotulo); ou se, relido o criterio de `OP-408` por comando sobre a remontagem de `T-072`, o diff NAO tocar a definicao do achado (entao o criterio nao disparou e `OP-408` nao e caso desta).

## Busca de duplicata

`grep -l -E "aceita -> recusada|aceita → recusada" research/oportunidades/OP-*.md research/zeladoria/Z-*.md` (2026-10-04, sem `.log.md`) acha so `OP-408` e `Z-091`, que registram o vao sem pedir a decisao. Sem duplicata.

## Decisão

**Aceita pelo planejador em 2026-12-09 por `planejador-orq1209`.** Encaminhada para `T-327`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
