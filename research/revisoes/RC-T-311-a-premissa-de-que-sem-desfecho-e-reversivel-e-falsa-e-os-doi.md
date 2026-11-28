---
id: RC-T-311
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-311
ator: critico-T311-s1
severidade: maior
estado: resolvida
origem: research/tarefas/T-311/outbox/resultado.md
criado_em: 2026-11-28T15:07:53-03:00
atualizado_em: 2026-11-28T17:54:37-03:00
---

# RC-T-311 — a premissa de que sem_desfecho e reversivel e falsa e os dois arquivos que DEC-013 removeu seguem vivos

## Contrato e execução

T-311 promete decidir a faixa `falhou`/`cancelada` de `DEC-006` §6b por regra escrita, implementar em `oportunidades.js`, provar por teste que reprova a versão de `9527a087` e aplicar às quatro OPs presas. Conferido rodando: `OPORTUNIDADES_JS_SOB_TESTE=<cópia temporária de git show 9527a087:research/ferramentas/oportunidades.js> node --test research/testes/oportunidades-faixa-falhou-cancelada.test.js` dá 2 pass e 4 fail (as quatro que exercitam a faixa); contra a versão nova, 6 de 6 passam. `npm test` hoje, nesta sessão: tests 566, pass 558, fail 0, skipped 8. `node --test research/testes/nucleo.test.js` hoje: pass 24, fail 0 — a falha de `nucleo.test.js:236` que o executor atribuiu a outro ator era de fato externa (o commit `18608c60`, posterior à entrega, tocou `AGENTS.md` e esse teste) e não existe mais. `node research/ferramentas/catraca-normativa.js`: PASSOU, 22 âncoras em 4 arquivos. Critério de morte: (a) não disparou (nenhum caminho leva a `encerrada` sem `encerrar` + artefato); (b) não disparou; (c) não disparou (catraca passa); (d) dispara em 1 de 4: `grep '^estado:'` nas OPs mostra OP-598, OP-681 e OP-694 em `sem_desfecho` e OP-1020 em `em_tarefa`.

## Achados

1. **maior — a premissa de segurança de "em dúvida, `difere`" é falsa pelo próprio código.** `resultado.md` §2 e `oportunidades.md` linha 218 justificam `difere` por ser *reversível por ato explícito*. `grep -n ORIGENS_QUE_ENCERRAM research/ferramentas/oportunidades.js` mostra `{aberta, aceita, em_tarefa}`, ou seja, `encerrar` recusa `sem_desfecho`; `FLUXO.md` §7 diz que `sem_desfecho` não volta à fila nem vai a `encerrada`; e o próprio `resultado.md` §7 e `propostas.md` admitem que `sem_desfecho` não tem comando de saída. Combinado com `--criterio-da-op`, que é rótulo declarado e não comparado pela ferramenta, a regra tem um beco: declarar `difere` é o caminho de menor atrito e não há como desfazê-lo. Efeito já aplicado: OP-598 foi a `sem_desfecho` e o próprio log dela e `resultado.md` §7 admitem que os critérios 1 a 3 não foram reconferidos contra as filhas (`busca-literal.js`, `AGENTS.md` §2.10), que podem tê-la resolvido. Menor conserto: um comando de saída com rastro (`sem_desfecho` → `encerrada` com artefato, ato do integrador), ou a justificativa deixa de dizer "reversível" e a regra declara o custo.
2. **maior (rito de DEC-013) — dois arquivos que DEC-013 conta como removidos estão vivos e foram editados por T-311.** `git diff --name-status 348f3182 HEAD -- research/governanca | grep '^D'` sem os `.log.md` dá 23 remoções, e `DECISOES.md` DEC-013 diz 25. Faltam exatamente `research/governanca/DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md` e `research/governanca/protocolos/oportunidades.md`, os dois que T-311 editava em voo. Não houve recriação: `git log --name-status -- <arquivo>` não mostra deleção nem re-adição, só modificações em `5849118b` e `f1b7d64c`. A regra nova está nos três lugares da norma (`FLUXO.md` §7, `papeis/revisor-integrador.md` linhas 78-110, `DECISOES.md` DEC-006), então "norma atualizada" se sustenta. Mas o fundamento por caso e os casos reais vivem só em `protocolos/oportunidades.md` §5, que `FLUXO.md:282`, `planejador.md:196`, `revisor-integrador.md:95`, `oportunidades.js`, `tarefas.js:526` e três benchmarks ainda citam, e o teste novo (linhas 223-228) falha se esses dois arquivos forem apagados. O arquiteto viu (log de `oportunidades.md`, entrada 12: "texto de T-311 intocado"). Não é arquivo novo de norma, mas é norma fora dos três lugares, e a contagem 25 de DEC-013 está errada. Decisão do arquiteto: fundir o §5 em `FLUXO.md`, ajustar o teste e apagar, ou registrar a exceção em DEC-013. Não apaguei nada.
3. **menor — ato do integrador aplicado com `--papel agente-cientifico`.** O rótulo é verdadeiro e a ferramenta aceita qualquer `--papel` em `sem-desfecho`; não é contradição de código. Mas a regra atribui o ato ao integrador, e o integrador de T-311 herda três movimentos que não praticou: deve reconferir, não carimbar.
4. **menor — `falhou` sem critério e sem `--oportunidade` cai no rótulo "com a oportunidade (nao lida no evento)"** (`oportunidades.js`, ramo `else if (estadoTarefa === "falhou")`). `medir-faixa.js` dá 0 casos hoje (31 + 2 + 0 = 33), então é só texto de histórico.

## Explicação rival

A mais barata: OP-1020 e OP-681 seriam o mesmo caso, ambas `sem_desfecho`. Conferi os textos: `T-310/tarefa.md` copia literalmente o `## Critério de morte` de OP-1020 e o gatilho disparado é esse; T-176 morreu pelo gatilho 3 do critério dela (a catraca reprova deleção e não afrouxamento), que não é resposta, refutação nem duplicata de OP-681, e a medição de T-176 reforça que a guarda segue ausente. A separação coincide/difere sobrevive.

## O que não caiu

A regra por caso; a distinção origem × causa do bloqueio (os eventos de cancelamento de T-150 e T-179 não trazem `oportunidade`, o de bloqueio traz); o teste (reprova a versão antiga em 4 de 6); a ausência de caminho a `encerrada` sem artefato; e a ressalva honesta sobre OP-1020 (executor classificou `passou`, o crítico de T-310 `falhou`): o `coincide` repousa nessa leitura e o integrador decide.

## Oportunidades

As duas do executor (saída de `sem_desfecho`; nota na Decisão de OP-670) ficam de pé, e o achado 1 reforça a primeira. O achado 2 vai ao arquiteto.
