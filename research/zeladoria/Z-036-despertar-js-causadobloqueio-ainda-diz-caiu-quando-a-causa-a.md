---
id: Z-036
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/despertar.js
origem: manual
ator_fechamento: auditoria-externa
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Z-036 — despertar.js causaDoBloqueio ainda diz 'caiu' quando a causa anterior esta aceita ou em_tarefa: 4 das 21 bloqueadas reais receberiam ordem de reabrir

## O que esta errado

`research/ferramentas/despertar.js` (`causaDoBloqueio`, entregue por Z-035): `anteriores_abertas` vem de `bloqueiosAbertos`, que conta so oportunidade `aberta`; uma causa anterior em `aceita` ou `em_tarefa` (o planejador ja aceitou, a tarefa do conserto esta a caminho ou em curso) e ignorada, e a ordem diz `bloqueio_caiu: true` e manda reabrir — enquanto `porqueDaBloqueada`, para causa unica nesses estados, diz "a causa ainda nao caiu". Medido na fila real em 2026-09-01 (revisao adversarial de `bee0468d`): 6 das 21 bloqueadas tem causa anterior `aceita`; 4 delas tem ultima OP `encerrada` e sairiam com `caiu = true`: T-066 (OP-313 aceita, OP-405 encerrada), T-076 (OP-257), T-082 (OP-276), T-104 (OP-376). O portao `BLOQUEIO_AINDA_ABERTO` deixa passar (so barra `aberta`), entao nao ha contradicao ordem/portao — e promessa errada: reabrir reencontra o obstaculo.

## O menor conserto

Em `causaDoBloqueio`, apurar o estado de TODAS as causas de bloqueio da tarefa (eventos `estado_destino: bloqueada`, sem repetir OP) e considerar `caiu` so quando a ultima esta em `ESTADOS_DE_BLOQUEIO_CAIDO` E nenhuma anterior esta fora desse conjunto; a ordem passa a listar `causas_anteriores_vivas` com estado, e o `porque` distingue: anterior `aberta` (portao barra; `--superar-bloqueio`) de anterior `aceita`/`em_tarefa` (portao nao barra, mas a causa nao caiu — decompor ou esperar). Teste em `operacao.test.js` com fixture: OP-A `aceita` superada, OP-B `encerrada`; espera `bloqueio_caiu: false` e OP-A citada. O teste Z-035 e os dois OP-564 seguem passando.
