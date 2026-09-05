---
id: OP-620
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: relato de sessao 2026-09-05 sobre T-151/T-152; instancias OP-599, OP-517, OP-553; adjacente a OP-577
papel_alvo: diretor
criado_em: 2026-09-05
atualizado_em: 2026-09-05
---

# OP-620 — numero em prosa de resultado.md nao e conferido contra a saida bruta da outbox: portao de entrega que devolve automaticamente numero sem saida que o contenha

## Oportunidade

Nenhum portao do fluxo compara o **numero escrito na prosa** de `outbox/resultado.md` com a
**saida bruta** que a mesma entrega publica em `outbox/tabelas/` (ou equivalente); por isso uma
entrega pode afirmar *"13 hits"* ao lado de um comando cuja saida gravada tem 10, e atravessar
a entrega, o merito e a conformidade ate um revisor humano-de-turno reler a saida. A frase
falseavel: **um portao de presenca — todo numero da prosa tem de aparecer, como token, em
alguma saida bruta da outbox — teria recusado na entrega as instancias ja registradas
(`OP-517`, `OP-553`, e o §2.5 de `T-152` segundo o relato de origem) sem recusar mais de
metade dos numeros legitimos de entregas concluidas.**

## Por que vale

**O que o relato de origem mediu.** Num autoexame de 16 erros de uma sessao de dois dias
(2026-09-04/05), o agente encontrou que **nenhuma medicao rodada saiu errada sem ser pega, e
todos os erros estavam na prosa**: o numero na frase nao veio do comando na frase. Seis dos
16 eram o mesmo erro — afirmar um fato medivel em menos de um minuto sem medir. O mesmo
padrao aparece nas entregas que o fluxo devolveu: `T-120` publicou 22 zeros de um comando
que abortou (`OP-599`); `T-151` publicou *"chars/s estavel"* desmentido pela propria saida
bruta; `T-152` §2.5 publicou 13 hits onde o comando impresso da 10 (os dois ultimos sao
**relato, nao reconferidos** nesta OP — o criterio de morte 1 manda reconferir).

**Por que instrucao nao resolve.** O repositorio ja tem a norma, duas vezes: `AGENTS.md` §2.4
(*todo numero cita sua fonte*) e §2.10 (*afirmacao nomeia o comando*). As instancias acima
sao **posteriores** as duas normas e as entregas **nomeiam o comando** — o defeito nao e
ignorar a regra, e escrever o numero por expectativa em vez de copia-lo da saida, acreditando
estar cumprindo a regra. Norma dirigida a intencao nao alcanca erro que o autor nao percebe
cometer. O unico caso em que o fluxo fechou este buraco de verdade foi `T-150`/`T-152`: a
`busca-literal.js` nao **pede** que o zero tenha prova, ela **recusa emitir** zero sem
controle positivo. Esta OP generaliza esse desenho do zero-de-busca para numero-em-prosa.

**Quanto custa nao fazer.** O relato mediu 6 devolucoes por defeito formal em dois dias
contra 33 em toda a historia do projeto, e uma razao *achados por conclusao* de 17,0 contra
8,6 no historico — o custo de pegar o numero errado esta sendo pago em voltas de revisor
(`T-151` levou quatro voltas), que e o recurso mais caro do fluxo (3 agentes/hora). Um
portao de entrega paga esse custo em milissegundos e antes de gastar revisor.

**O que ja existe para compor.** (a) `outbox/tabelas/` ja e o lugar da saida bruta — em
`T-150` ha 4 arquivos (`ls research/tarefas/T-150/outbox/tabelas`). (b) O portao de entrega em
`research/ferramentas/tarefas.js` (bloco `DELIVERY_NOT_READY` / `CODIGO_SEM_INTERFACE`, linhas
~196-232 em 2026-09-05) ja le a outbox na transicao para `resultado_entregue`; hoje confere
**existencia** das entregas obrigatorias e **forma** dos `.js`, e nada do **conteudo** de
`resultado.md` (`grep -n "resultado.md" research/ferramentas/validar.js` e `tarefas.js`: nenhum
portao le a prosa). (c) `OP-577` (aceita) faz o portao **executar** o codigo publicado; ela
garante que a saida existe e regenera, esta garante que a prosa bate com a saida. Compoem, e
esta nao executa nada — so le — entao a questao de sandbox que trava `OP-577` nao pesa aqui.

## Custo estimado

**Medio, e o caro e desenho, nao codigo.**

1. **Norma** (papel `agente-cientifico`): toda medicao citada em `resultado.md` grava a saida
   bruta em `outbox/tabelas/` ou `outbox/saidas/` — arquivo, nao bloco colado. Isso ja e
   pratica em `T-150`; vira obrigacao.
2. **Portao** (`tarefas.js`, ao lado de `CODIGO_SEM_INTERFACE`): extrai os tokens numericos da
   prosa de `resultado.md` **fora** de blocos cercados, descarta o que nao e medicao por
   padrao (IDs `T-`/`OP-`/`C-`/`RC-`, `§n.n`, datas ISO, `:linha`, anos), e para cada numero
   restante exige que apareca como token em algum arquivo de saida da outbox. Falha
   `NUMERO_SEM_SAIDA` recusa a **entrada** em `resultado_entregue` — nao e devolucao, e
   preflight: o revisor nunca ve.
3. **Valvula**: numero que e juizo, citacao literal ou hipotese leva marcador inline
   (`[juizo]`, `[relato: OP-NNN]`, `[hipotese]`). O portao ignora o marcado; o revisor ve o
   marcador. E a mesma separacao que §2.10 ja faz entre *rodar* e *ler*, agora legivel por
   maquina.

O que torna cara: a tokenizacao (`1,17` vs `1.17`, `6 942 735 016`, notacao cientifica,
CRLF — `OP-437` ja mordeu pino de sha256 por CRLF) e o ruido de falso positivo, que e o
criterio de morte 2. Nao e caro: nao ha execucao de codigo de agente, nao ha migracao de
entrega historica (o portao vale so na entrega nova, mesma regra de `OP-482`/`OP-571`).

## Critério de morte

A tarefa derivada **falha** se qualquer um destes disparar:

1. **Nao pega o que a motivou.** Rodar o portao sobre `resultado.md` de `T-152` e de `T-120`
   como estavam na primeira entrega e ele **nao** acusar os numeros que `OP-599`, `OP-517`,
   `OP-553` e o relato acusam (o *13 vs 10* de `T-152` §2.5 e reconferido aqui, antes: se o
   relato estiver errado, cai a instancia, nao a OP).
2. **Ruido acima da utilidade.** Rodar sobre as 10 entregas concluidas mais recentes que
   **nao** tiveram devolucao por numero e o portao acusar **mais de metade** dos numeros que
   um leitor julga legitimos (medicao regeneravel: lista de numeros acusados × juizo, em
   tabela). Nesse caso presenca-por-token e o desenho errado e o remendo e marcador
   obrigatorio em toda medicao, nao deteccao.
3. **O defeito nao e de presenca.** Se, varrendo as devolucoes por numero no acervo (comando
   registrado na tarefa), a maioria for numero que **esta** na saida bruta e foi **lido errado**
   dela (casa decimal, coluna trocada — familia de `OP-517`), presenca nao discrimina; o
   portao precisaria comparar **valor** contra **comando reexecutado**, que e `OP-577`, e esta
   OP se encerra apontando para la.

## Busca de duplicata

Comandos rodados em 2026-09-05, raiz do projeto:

- `ls research/oportunidades | grep -v "\.log\.md" | grep -i "numero\|saida\|desment\|publicou\|publica"`
  → 20 titulos. `OP-173`, `OP-331`, `OP-517`, `OP-553` sao **instancias** de numero publicado
  errado; nenhuma propoe portao geral.
- `grep -l "portao.*numero\|numero.*portao\|gate.*numero" research/oportunidades/OP-*.md`
  → `OP-124`, `OP-199`, `OP-277`, `OP-295`: nenhuma sobre prosa vs saida bruta.
- Lidas inteiras as duas mais proximas: `OP-577` (aceita, `diretor`) — portao que **executa**
  o codigo publicado; adjacente e composivel, nao duplicata (ver *Por que vale*). `OP-397`
  (aceita, bloqueada) — comando de verificacao publicado na mesma secao nao reproduz;
  instancia de forma em `T-080`, sem portao.
- `T-150`/`T-152` — atestado de **zero** em busca literal; caso especial que esta OP
  generaliza, nao repete.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
