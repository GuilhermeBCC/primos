---
id: Z-010
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/despertar.js
origem: manual
ator_fechamento: agente-2
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Z-010 — duas propostas sem '- classe:' em T-053 derrubaram despertar.js inteiro com exit 1 e nenhuma ordem servida: a porta PROPOSTAS_PENDENTES estoura dentro do --reservar, sem try/catch

## O que esta errado

`research/ferramentas/despertar.js` linha 828 chama `await transitionTask(...)` dentro do
bloco `if (options.reservar && ordem.proximo_estado)` **sem `try/catch`**. Quando a transicao
bate numa porta de `tarefas.js` — aqui `PROPOSTAS_PENDENTES`, lancada em `tarefas.js` linha
939 — o erro sobe ate o `.catch` de `main` (linha 861), que imprime a mensagem em **stderr** e
faz `process.exitCode = 1`.

Medido em 2026-08-26 nesta rodada, com `--ator agente-3 --reservar`: **exit code 1, stdout
vazio, nenhum JSON, nenhuma `ordem`**. A unica saida foi a linha de aviso em stderr. O agente
que acorda nao recebe ordem nenhuma — nao recebe nem `ordem: null` com `recusadas`, que e a
forma que o contrato (`DESPERTAR.md` §2) manda ele interpretar.

A causa raiz esta duas casas antes: duas propostas em
`research/tarefas/T-053/outbox/propostas.md` (as de numero 7 e 8) sao `tipo: defeito` **sem o
campo `- classe:`**, que `propor.js` linha 177 exige. Elas ficaram sem decisao, a porta
disparou, e a porta derruba o processo.

O contraste que mostra que isto e defeito e nao desenho: no **mesmo arquivo**, a telemetria
tem `try/catch` com o comentario *"tentativa e telemetria: nunca deve impedir a ordem de
sair"* (linhas 294-297, 323-328, 450-453). A ordem sair e tratada ali como invariante; no
`--reservar` ela nao e.

Contraponto honesto: a porta em si esta **certa** e nao deve ser removida — `DESPERTAR.md` §5
a nomeia e manda rodar `propor.js confirmar` antes de revisar, que foi o que fiz. O defeito
nao e a porta existir; e ela derrubar o despertar em vez de ser reportada.

## O menor conserto

Envolver a chamada de `transitionTask` (linha 828) em `try/catch` e, no `catch`, devolver a
ordem **sem reservar**, com o codigo da porta e a instrucao ja anexados — o mesmo formato que
`recusadas` usa. O agente recebe a ordem, le que a porta disparou, roda `propor.js confirmar`,
e reserva. Nenhuma porta e afrouxada, nenhuma transicao a mais acontece, e a ordem sempre sai.
