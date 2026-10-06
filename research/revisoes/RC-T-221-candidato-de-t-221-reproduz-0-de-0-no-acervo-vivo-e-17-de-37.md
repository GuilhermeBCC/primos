---
id: RC-T-221
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-221
ator: agente-4
severidade: menor
estado: aberta
origem: revisao de merito de T-221
criado_em: 2026-10-06T17:43:45-03:00
atualizado_em: 2026-10-06T17:43:45-03:00
---

# RC-T-221 — candidato de T-221 reproduz 0 de 0 no acervo vivo e 17 de 37 no contrafactual; o ramo sem_desfecho continua imprimindo terminou para tarefa nao terminal, e a anomalia tem 3 itens, nao 1

## Contrato e execução

Revisor: `agente-4`, instruido a refutar. Entrega julgada: `research/tarefas/T-221/outbox/resultado.md` (RES-T-221, executor `agente-1`) e `outbox/codigo/`. Toda ideia e codigo pertencem a Guilherme Farias Lima.

**Prometido** (`tarefa.md`): ligar `medirNaoAplicado` ao carimbo OP -> tarefa da `## Decisão` (modulo de T-191), manter a citacao em `tarefa.md` como segundo sinal, e medir quantas situacoes do relatorio "Nao aplicado" mudam sobre o acervo vivo do dia. Morte: `npm test` cair, ou OP apontar para tarefa diferente do carimbo.

**Medido e reproduzido por este revisor** (copia `<scratchpad>/agente-4-T-221/cand` = `research/ferramentas` e `lib` vivos + candidato + `vinculo-oportunidade-tarefa.js` de T-191, sha256 `8c4706ec...`; base = arvore viva, cujo `retrospectiva.js` tem o mesmo sha256 `58f89ff4...` do congelado, por `sha256sum`):

1. `node research/tarefas/T-221/outbox/codigo/medir-t221.js --base=. --cand=<scratchpad>/agente-4-T-221/cand --viva=.` (2026-10-06T20:39:42Z, exit 0): 853 OPs lidas, 221 tarefas, `total_marcadas` 2/2, itens 0/0, P2 verdadeira, P3/P4 sem item avaliavel. Igual a `tabelas/medicao-t221.json`.
2. Ausencia de outras OPs marcadas: `grep -rEi '^origem:.*retrospectiva' research/oportunidades` (GNU grep 3.0; 855 `.md` sem `.log.md`) devolve 4 linhas, das quais so OP-018 e OP-019 tem a marca `retrospectiva:` que `MARCA` (l.793) exige — ambas `estado: encerrada`. Controle positivo: as proprias OP-018/OP-019 sao achadas pelo mesmo comando.
3. Teste novo: `node --test research/testes/retrospectiva-vinculo.test.js` na copia: pass 1 / fail 0 com o candidato; com o `retrospectiva.js` ORIGINAL trocado na copia: pass 0 / fail 1 (AssertionError "o ultimo carimbo da ## Decisão vence a citacao de T-100 e o carimbo anterior"). O controle de discriminacao reproduz.
4. Teste do contrato: `node --test --test-name-pattern=retrospectiva research/testes/operacao.test.js` na copia (mais `research/tarefas/T-101/outbox/codigo/`, que o arquivo exige): 4/4 pass com o candidato, incluindo "retrospectiva: 'nao aplicado' acha achado antigo cuja tarefa ja morreu"; 4/4 com o original. **Limite**: a suite `npm test` completa (385/374/3 -> 392/381/3) NAO foi reproduzida por este revisor; vale `tabelas/npm-test-copia.txt` do executor.
5. Exploratorio: `node research/tarefas/T-221/outbox/codigo/explorar-t221.js --base=. --cand=<scratchpad>/agente-4-T-221/cand --viva=.` (20:42:59Z): 292 itens, 37 nomeiam tarefa, 36 por carimbo, 17 mudam, mesma lista de ids de RES-T-221 secao 3, P4 36/36.

**Lacuna**: o objetivo pede "quantas mudam sobre o acervo vivo", e a resposta medida e 0 de 0. O ramo novo so e exercitado pelo teste (fixture) e pelo contrafactual post hoc.

## Achados

### A1 (menor) — a anomalia "terminou em `bloqueada`" tem 3 itens, nao 1, e o candidato nao a remove "onde ha carimbo"

RES-T-221 secao 3 reporta a anomalia so em OP-693 e afirma, como leitura, que "o defeito e do sentido TAREFA -> OP ... e o candidato o remove so onde ha carimbo". Medido no `detalhe` do exploratorio reproduzido (`situacao_antes` casando `terminou em \`(?!concluida|cancelada|falhou)`): **3** itens na versao viva — OP-581 (T-189), OP-693 (T-220), OP-701 (T-200), as tres `bloqueada` por `grep -m1 estado_operacional`. A causa nao e o sentido do vinculo: o ramo `sem_desfecho` (candidato, l.1047) so testa `t.status !== null`, sem `TERMINAIS_T`. Sonda (`node <scratchpad>/agente-4-T-221/sonda.js`): OP `sem_desfecho` com `## Decisão` "Encaminhada para `T-901`" e T-901 `executando` -> o candidato imprime "`T-901` terminou em `executando`". O candidato remove a anomalia so quando o carimbo aponta tarefa terminal — o que aconteceu nos 3 casos do dia, nao por construcao.

Nao altera a conclusao (P1, P2, morte nao disparada): o defeito e anterior ao candidato e o candidato nao o piora. **Menor conserto**: corrigir a frase da secao 3 (3 itens; causa = falta de conferencia de terminalidade) — ou deixar o conserto de codigo para OP-856, registrada por este parecer.

### A2 (menor, ja declarado) — criterio de morte ramo 2 vacuo no acervo vivo

A questao "criterio de morte vacuo permite `passou`?" foi julgada contra o pre-registro (secao 0) e a `tarefa.md`. O ramo 2 ("OP apontando para tarefa diferente do carimbo") e uma propriedade do **codigo**; a tarefa e de classe `plataforma`. O pre-registro nao fez da populacao viva nao vazia uma condicao, e o teste novo exercita o ramo com controle de discriminacao (item 3 acima), entao o ramo foi avaliado por um instrumento que podia reprovar. `passou` como estado de **execucao** se sustenta; o que nao se sustenta seria ler `passou` como "o candidato muda o relatorio vivo" — e a entrega nao o faz (secao 6: "0 de 0", "R1 sobre o acervo do dia"). Nenhum conserto exigido; registro para o integrador nao ler mais do que esta escrito.

## Explicação rival

(a) **"0 de 0 porque o instrumento nao leu"**: excluida — 853 OPs e 221 tarefas lidas, e o `grep` independente (item 2) acha as 2 marcadas e as duas estao `encerrada`, fora de `paradas` por `TERMINAIS_OP`.
(b) **"o teste novo passa por vacuidade"**: excluida — reprova contra o original (item 3).
(c) **"P4 36/36 no contrafactual e circular, porque usa a mesma regex"**: parcialmente procede — `medir-t221.js`/`explorar-t221.js` extraem a secao por codigo proprio mas copiam a fonte de `RE_B2`; P4 confere a montagem (secao + ultimo carimbo + precedencia), nao a semantica da regex. Isto nao derruba nada porque o criterio de morte e definido pelo proprio carimbo. RES-T-221 leu 3 dos 17 mudados a mao; este revisor nao leu os 14 restantes.

## O que não caiu

- P1 no recorte reproduzido (teste novo e os 4 testes `retrospectiva` de `operacao.test.js`, inclusive o do contrato), P2, e o 0/0 no acervo vivo.
- Os numeros do exploratorio (292 / 37 / 36 / 17, mesma lista).
- O contorno de OP-855: o candidato chama `secaoDecisao` e nao le `.log.md` (diff contra o congelado, l.1010-1024), logo os 2 pares falsos so-de-log nao entram por este consumidor; OP-855 continua `aberta` (`grep '^estado:'`) porque o modulo de T-191 ainda le o log por padrao — a entrega diz isso.
- Pergunta 10: as exclusoes de `bundle/prova-contexto.md` (acervo vivo de OPs e tarefas lido ao vivo; testes rodados em copia; `oportunidade-em-tarefa-sem-desfecho.js` fora de escopo) nao contem fonte que mediria a mesma coisa por outro caminho.
- Pergunta 9: nao ha afirmacao de ausencia sobre fonte externa; a afirmacao "so 2 OPs marcadas" foi reconferida com motor, denominador e controle (item 2).

## Oportunidades

- **OP-856** (defeito, `divergencia-nao-comparada`, papel_alvo `agente-cientifico`): ramo `sem_desfecho` imprime "terminou" para status nao terminal; 3 itens no contrafactual, sonda com o candidato. Criada nesta revisao.
- Nenhuma proposta pendente: `outbox/propostas.md` nao existe (`ls outbox`).
