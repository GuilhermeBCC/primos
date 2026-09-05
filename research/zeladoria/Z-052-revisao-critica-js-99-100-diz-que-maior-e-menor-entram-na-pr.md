---
id: Z-052
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: revisao-critica.js
origem: T-151 volta 4, medido por sub-agente-1-s sobre RC-T-151-r2
ator_fechamento: agente-1
op: OP-619
criado_em: 2026-09-05
atualizado_em: 2026-09-05
---

# Z-052 — revisao-critica.js:99-100 diz que maior e menor 'entram na projecao e na retrospectiva', e os dois consumidores filtram por bloqueante: parecer menor nao entra em lugar nenhum

## O que esta errado

`research/ferramentas/revisao-critica.js:99-100` declara, em comentario: *"Um parecer so bloqueia enquanto esta aberto E e bloqueante. `maior` e `menor` sao registro: entram na projecao e na retrospectiva, nao na porta."* A segunda metade e falsa. Os dois consumidores citados chamam `bloqueios()`, que filtra `estado === "aberta" && severidade === "bloqueante"` (`revisao-critica.js:104`): `projetar.js:105-106` (`contested_by`/`objections`) e `retrospectiva.js:538` (`bloqueiosLista`). `despertar.js` aplica o mesmo recorte (`:629`, e o comentario em `:726` diz textualmente *"serve so parecer que TRAVA TAREFA VIVA em bloqueada"*). Um parecer `menor` ou `maior` nao entra na projecao, nao entra na retrospectiva e nao gera ordem: sobrevive **so** como arquivo em `research/revisoes/`.

Medido em `RC-T-151-r2` (`menor`, `aberta`, alvo `T-151`) na volta 4 de `T-151`. Importa porque a linha *"registra e segue"* da tabela de severidades (`research/governanca/papeis/revisor-critico.md:160`) e o que autoriza fechar uma tarefa deixando um `menor` aberto — foi o argumento que usei para aceitar `T-151` —, e o carregador que o comentario promete para esse residuo nao existe.

## O menor conserto

Duas saidas, e a escolha e de quem tem autoridade sobre a norma:

(a) **corrigir o comentario** em `revisao-critica.js:99-100` para o que o codigo faz — `maior` e `menor` ficam registrados no proprio arquivo do parecer e em lugar nenhum mais; ou

(b) **fazer o comentario ficar verdadeiro**: `projetar.js` e `retrospectiva.js` passam a ler `pareceresEm`/`varrerPareceres` sem o filtro de severidade, marcando `bloqueante` como porta e `maior`/`menor` como anotacao.

(b) e maior que um ato de zeladoria e muda o que a retrospectiva emite; se for a escolhida, promover com `zeladoria.js promover --op`. (a) cabe num ato.
