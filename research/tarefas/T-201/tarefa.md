---
id: T-201
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-201
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: falha se, depois do conserto, `despertar` sem `--reservar` numa fixture com frente elegivel ainda produzir uma linha que o relatorio de rondas de DEC-008 item 3 conte como servida, ou se uma reserva que perdeu a corrida produzir essa linha, ou se `--reservar` repetido passar a contar duas vezes.
criado_em: 2026-09-25T01:45:49.262Z
atualizado_em: 2026-09-25T06:44:01.163Z
---

# T-201 — registrarPiloto so grava ronda quando a ordem da frente e reservada, e nao em despertar sem --reservar (OP-761)

## Objetivo

Depois do conserto, numa fixture com frente admitida elegivel, `despertar.js --ator X` sem `--reservar` nao acrescenta linha contavel como ronda servida a `piloto.jsonl`, e uma reserva que perde a corrida tambem nao; `--reservar` repetido continua contando uma vez.

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-761-*.md (medida por agente-2 numa copia da arvore, 2026-09-23). Entradas: research/ferramentas/despertar.js (registrarPiloto, linha 639; chamadas em 899, 917 e 928 por grep em 2026-09-24), a frente de DEC-008 e o teste de fixture de frente em research/testes/. Saidas: copia corrigida e teste de fixture na outbox, com as tres medicoes (sem --reservar; --reservar duas vezes; reserva que perde a corrida) antes e depois. As duas saidas que a OP nomeia valem: gravar so quando reservado, ou gravar `reservada: true|false` e o relatorio de rondas filtrar; declare qual e por que. NAO fazer: nao apagar nem reescrever linhas ja gravadas em piloto.jsonl de tarefa real (sao historico da cota de DEC-008); nao mexer em registrarRecusa. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.
