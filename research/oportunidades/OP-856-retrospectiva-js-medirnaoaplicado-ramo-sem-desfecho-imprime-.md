---
id: OP-856
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: RC-T-221 (revisao de merito de T-221, agente-4)
papel_alvo: agente-cientifico
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# OP-856 — retrospectiva.js medirNaoAplicado, ramo sem_desfecho: imprime 'T-NNN terminou em <status>' sem conferir se o status e terminal; no contrafactual de T-221 a versao viva o faz em 3 itens (OP-581 T-189, OP-693 T-220, OP-701 T-200, todos bloqueada), e o candidato de T-221 mantem o defeito quando o carimbo aponta tarefa viva (sonda: T-901 terminou em executando)

## Oportunidade

No ramo `sem_desfecho` de `medirNaoAplicado` (`research/ferramentas/retrospectiva.js`, versao viva, e o candidato de T-221 em `research/tarefas/T-221/outbox/codigo/retrospectiva.js`), a situacao diz "`T-NNN` terminou em `<status>`" para qualquer status nao nulo, inclusive nao terminal (`bloqueada`, `executando`). Medido: (a) `node research/tarefas/T-221/outbox/codigo/explorar-t221.js --base=. --cand=<copia com candidato> --viva=.` em 2026-10-06T20:42:59Z, campo `detalhe[].situacao_antes`: 3 itens com "terminou em `bloqueada`" na versao viva (OP-581 -> T-189, OP-693 -> T-220, OP-701 -> T-200; `grep -m1 estado_operacional` nas tres `tarefa.md` devolve `bloqueada`); (b) sonda no scratchpad chamando o `medirNaoAplicado` do candidato com uma OP `sem_desfecho` cuja `## Decisão` diz "Encaminhada para `T-901`" e `tarefas=[{id:'T-901',status:'executando'}]`: situacao impressa "`T-901` terminou em `executando`". O contrafactual e exploratorio (origem reescrita); no acervo vivo do dia o relatorio tem 0 itens, entao o defeito hoje nao aparece na projecao.

## Por que vale

A frase "terminou" manda o leitor refazer, encerrar ou recusar a OP; quando a tarefa esta viva ou bloqueada, a acao certa e outra (esperar ou destravar). RES-T-221 secao 3 atribui a anomalia ao sentido TAREFA -> OP e diz que o candidato a remove onde ha carimbo; a sonda mostra que a causa e a falta de conferencia de terminalidade, independente do sentido do vinculo.

## Custo estimado

Baixo: uma condicao (`TERMINAIS_T.has(t.status)`) no ramo e um texto para o caso nao terminal, mais um teste com fixture de tarefa `bloqueada`. O caro e decidir o texto do caso nao terminal.

## Critério de morte

Falha se, depois do conserto, uma OP `sem_desfecho` vinculada a tarefa em estado nao terminal (fixtures `bloqueada` e `executando`) ainda produzir situacao contendo "terminou em", ou se `npm test` ganhar falha nova em relacao a linha de base.

## Busca de duplicata

`grep -rlE "terminou em .?bloqueada|terminou.{0,20}nao e terminal|sem_desfecho.{0,80}nao terminal" research/oportunidades` (GNU grep 3.0, raiz `research/oportunidades`, 855 `.md` sem `.log.md` por `ls research/oportunidades/*.md | grep -v .log.md | wc -l`): zero arquivos. Controle positivo pelo mesmo caminho: `grep -rlE "terminou em" research/oportunidades | grep -v log.md` acha 5 arquivos, e `grep -rlE OP-018` acha OP-018; o instrumento estava lendo. A anomalia so esta registrada em RES-T-221 secao 3, que nao e oportunidade.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
