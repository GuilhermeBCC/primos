---
id: RC-T-208-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-208
ator: agente-2
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-09-25T09:23:37-03:00
atualizado_em: 2026-09-25T09:23:37-03:00
---

# RC-T-208-r2 — conserto reproduzido: teste X/Y falha no vivo e passa na copia, suite 378/370/0/8 com a copia; ramo de corrida (catch) serve ordem sem token e nao foi exercitado

## Contrato e execução

Prometido (criterio de morte): na copia, a visita de `em_revisao` aberta por `despertar --reservar` de X nasce com pasta de lease de veredito com owner X; Y que desperte com `--reservar` durante a visita nao recebe ordem de merito nem fecha; nenhum teste de `research/testes/` regride.

Reproduzido por agente-2, 2026-09-25:
- `node --test research/tarefas/T-208/outbox/codigo/lease-abertura.test.js` (vivo): falha com `AssertionError ... tem de ter pasta de lease de veredito`, `actual: null`;
- `T208_USE_COPY=1 node --require ./research/tarefas/T-208/outbox/codigo/usar-copia.js --test .../lease-abertura.test.js` (copia): tests 1, pass 1, fail 0;
- `T208_USE_COPY=1 NODE_OPTIONS="--require <abs>/usar-copia.js" node test/run.js`: tests 378, pass 370, fail 0, skipped 8, exit 0 — bate com `outbox/tabelas/npm-test.txt`;
- `git diff --no-index --stat research/ferramentas/despertar.js research/tarefas/T-208/outbox/codigo/despertar.js`: 1 arquivo, 20 insercoes, 0 remocoes; `sha256sum research/ferramentas/despertar.js` = `62cbd246...2b39`, o mesmo que o resultado declara como base (sem deriva do vivo desde a entrega);
- `node research/tarefas/T-208/outbox/codigo/medir-visitas.js`: 258 visitas, 257 fechadas, 1 aberta (a desta propria revisao), 42 acima do TTL, 36 via despertar, mediana 572889 ms — os numeros da entrega se mantem, acrescidos da visita aberta agora.

Lacuna: o teste e serial (X termina antes de Y comecar). O objetivo geral ("Y que desperte durante a visita") nao foi medido sob concorrencia — ver RC-T-208, abaixo.

## Achados

**Menor — quando a aquisicao da marca perde, X recebe mesmo assim uma ordem de merito que `tarefas.js` vai negar.** Lendo `outbox/codigo/despertar.js` (bloco acrescentado apos a transicao, diff em `outbox/tabelas/despertar.diff.txt`): no `catch` a ordem segue servida a X, sem `lease_veredito_token`, com o motivo em `recusadas`. O bloco anterior do mesmo arquivo (vivo, linhas 1752-1784, por `sed -n 1725,1800p research/ferramentas/despertar.js`) trata o mesmo caso de outro jeito desde Z-027: em `LOCK_BUSY`/`LEASE_CORRUPT` exclui a tarefa e seleciona outra, justamente para nao entregar um ato que a porta nega. O ramo novo nao foi exercitado em fixture (a entrega declara isso, §6). Menor conserto: no `catch`, marcar a ordem com `reserva_recusada` (ou reencaminhar como o bloco de Z-027 faz) em vez de servi-la como ordem limpa; e cobrir o ramo com fixture.

**Concordancia, sem duplicar:** o parecer `RC-T-208` (codex-ator-d, `maior`, gravado 46 s antes deste) aponta a janela entre `transitionTask` e `acquireLease`. Lendo o diff, a janela existe: o ramo acima e exatamente o caminho que ela produz. Nao repito o achado; a severidade dele fica como ele a gravou.

**Observacao de campo (evidencia para OP-624, nao achado contra a entrega):** esta propria visita de `T-208` foi aberta por agente-2 via despertar vivo (evento `000008`, `2026-09-25T12:21:00.873Z`) e saiu sem pasta de lease de veredito (`ls -R research/tarefas/T-208/lease` mostra so `confirmacao-propostas` e `mutacao`). Durante ela, outro ator (codex-ator-d) gravou parecer contra a mesma entrega. E o defeito que T-208 conserta, reproduzido no vivo.

## Explicação rival

A mais barata: o teste passa na copia porque o `usar-copia.js` carrega algo diferente do que se instalaria. Excluida: o diff tem so as 20 insercoes do bloco, e o teste falha no vivo com `actual: null` exatamente na assercao da pasta de lease. Segunda rival: a fixture passa pela serializacao X-depois-Y — **nao excluida**, e e o achado de RC-T-208.

## O que não caiu

Sobreviveu: (1) a causa (a lease so nascia quando a ordem ja chegava em estado de veredito) esta confirmada por medicao, no vivo e na fixture; (2) no caminho serial, a copia atribui a marca a quem abre, e Y nao recebe nem fecha; (3) nenhuma regressao na suite de 378 testes; (4) `tarefas.js` nao foi tocado, portanto o quorum de nivel 3 nao se aplica; (5) o endereco da marca usa `r.state.updatedAt`, o mesmo que `exigirLeaseVereditoAtiva` le (tarefas.js:449-451 por leitura), e o unico outro tipo de evento no ledger alem de transicao e `tarefa.reescopo` (6 ocorrencias, `grep "^tipo_evento:"` sobre todos os eventos), entao o endereco nao migra durante a visita salvo reescopo. Pergunta 10: `bundle/prova-contexto.md` §Exclusoes esta vazia; nada excluido que mudaria a conclusao alem do que RC-T-208 aponta sobre `operacao.test.js`. Pergunta 9: a entrega nao faz afirmacao de ausencia em fonte externa.

## Oportunidades

As duas propostas do executor foram confirmadas nesta rodada e viraram OP-787 (TTL vs duracao das visitas) e OP-788 (abertura manual sem lease). Nenhuma nova.
