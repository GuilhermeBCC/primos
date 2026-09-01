---
id: Z-035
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

# Z-035 — despertar.js causaDoBloqueio declara bloqueio_caiu pela ultima OP so, enquanto o portao BLOQUEIO_AINDA_ABERTO de tarefas.js le todas as causas: a ordem promete reabrir e a transicao recusa

## O que esta errado

`research/ferramentas/despertar.js:581-586` (`causaDoBloqueio`, entregue por T-146) calcula `caiu` olhando so a oportunidade do ULTIMO bloqueio; o portao `BLOQUEIO_AINDA_ABERTO` (`tarefas.js`, `bloqueiosAbertos`) olha TODAS as causas de bloqueio da tarefa. Quando uma causa anterior segue `aberta` e a ultima ja fechou, a ordem servida diz `bloqueio_caiu: true` e manda reabrir, e `transitionTask` recusa. Reproduzido por RC-T-146 (caso F, raiz temporaria: OP-9001 aberta, superada; depois OP-9002 encerrada). Na fila real de 2026-09-01: 9 das 21 bloqueadas tem mais de uma OP no historico e 0 tem causa anterior aberta — latente, nao ativo.

## O menor conserto

Em `causaDoBloqueio`, `caiu` so quando o estado da ultima OP esta em `ESTADOS_DE_BLOQUEIO_CAIDO` E `bloqueiosAbertos(raizAbsoluta, eventos).length === 0` (funcao ja exportada por `tarefas.js`); quando houver causa anterior aberta, o `porque` deve nomea-la e dizer que sair exige `--superar-bloqueio true`. Verificacao: teste em `research/testes/operacao.test.js` com o fixture do caso F, esperando `bloqueio_caiu: false` e a OP anterior citada no `porque`; os dois testes OP-564 continuam passando; `npm test` verde.
