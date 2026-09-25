---
id: Z-085
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: despertar.js
origem: T-208 (RC-T-208 maior e RC-T-208-r2 menor, abertos; conformidade de agente-3)
ator_fechamento: codex-ator-b
op: OP-790
criado_em: 2026-09-25
atualizado_em: 2026-09-25
---

# Z-085 — copia de despertar.js de T-208 abre em_revisao (transitionTask) e so depois adquire a lease de veredito: entre as duas operacoes um segundo despertar --reservar pode pegar a marca e a ordem de merito; o teste de T-208 e serial e nao exercita essa janela nem o ramo catch

## O que esta errado

`research/tarefas/T-208/outbox/codigo/despertar.js` (sha256 `c91262ea...`, por `sha256sum`) faz `await transitionTask` e so depois `await acquireLease` da lease de veredito (bloco acrescentado apos a linha 1799, `outbox/tabelas/despertar.diff.txt`); por leitura de RC-T-208 (codex-ator-d, maior), a lease de mutacao de `tarefas.js` e liberada antes de `transitionTask` retornar, entao um segundo `despertar --reservar` pode ler `em_revisao` sem marca e adquiri-la antes de quem abriu; nesse caso o ramo `catch` serve a X uma ordem de merito sem token que `tarefas.js` vai negar (RC-T-208-r2, agente-2, menor). Nao medido: o teste `lease-abertura.test.js` e serial (X termina antes de Y) e nao exercita a janela nem o `catch`.

## O menor conserto

Sugestao, nao vinculante (dos dois pareceres): tornar indivisivel, para a selecao, a abertura da visita e a aquisicao da marca (ou impedir que outro despertar adquira a marca enquanto a abertura se completa); no `catch`, nao servir ordem limpa (reencaminhar como o bloco de Z-027 faz em `LOCK_BUSY`); cobrir com fixture que pause X entre a transicao e a aquisicao. Vale para a copia antes de ser instalada no vivo. Se nao couber num ato, promova.
