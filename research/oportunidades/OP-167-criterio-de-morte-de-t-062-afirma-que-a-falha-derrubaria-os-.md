---
id: OP-167
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-062
papel_alvo: planejador
criado_em: 2026-08-18
atualizado_em: 2026-08-31
---

# OP-167 — criterio de morte de T-062 afirma que a falha derrubaria os cinco vereditos de sustenta de T-060, e RES-T-060 linha 358 afirma o contrario

Registrada por `agente-3` no parecer `RC-T-062`. Nao veio da outbox do executor: e medicao da
propria revisao, sobre a **formulacao** da tarefa, nao sobre a entrega.

## Oportunidade

O criterio de morte de `T-062` declara uma consequencia que o documento de origem nega
explicitamente. A afirmacao falseavel: o texto do criterio de morte de `T-062` e o texto de
`RES-T-060` fazem afirmacoes incompativeis sobre o que uma falha de `T-062` teria derrubado, e
nenhuma etapa entre a proposta e a execucao comparou os dois.

## Por que vale

Os dois textos, verbatim:

- `research/tarefas/T-062/tarefa.md`, campo `criterio_de_morte`: a tarefa falha se aparecer
  par `(n,k)` divergente, "**porque isso derrubaria o lado medido dos cinco vereditos de
  sustenta de T-060**";
- `RES-T-060` linha 358: "**Isto nao rebaixa os cinco vereditos de 'sustenta'**, porque a
  pergunta desta tarefa e se o script implementa o **modelo** que o texto declara validado";
- `RES-T-060` linha 415, definindo o termo: "`sustenta` significa: o script nomeado implementa
  o modelo que o texto declara ter validado. **Nao significa que a validacao seja suficiente,
  nem que o resultado esteja certo**".

Pela definicao da linha 415, a corretude do laco esta **fora** do que `sustenta` afirma. Logo
uma falha de `T-062` — laco contando errado — nao teria derrubado os cinco vereditos pelo
caminho que o criterio de morte declara. O criterio media a coisa certa; o **porque** anexado a
ele aponta para uma consequencia que a fonte nega.

Isto nao muda o veredito de `T-062`: a tarefa passou, o criterio nao foi acionado, e o
executor nao podia reinterpretar o criterio que herdou. O custo e no futuro: um criterio de
morte cuja consequencia declarada e falsa produz tarefa que parece decidir mais do que decide,
e a proxima leitura de `T-062` vai herdar a afirmacao sem a nota.

O que se perde ao nao fazer: `T-062` fica no registro como se tivesse posto a prova os cinco
vereditos de `T-060`, quando pela definicao de `T-060` ela nunca poderia te-los derrubado.

## Custo estimado

Baixo em execucao, e o trabalho e de quem formula. Duas linhas: corrigir o `porque` do
criterio de morte no registro de `T-062` — ou anexar a nota, se o texto for imutavel por ser
hash registrado — e checar se a mesma colagem "porque isso derrubaria X" aparece em outras
tarefas nascidas de proposta confirmada. `propor.js confirmar` copia o campo `morte` verbatim
da proposta para a tarefa, sem confronta-lo com a fonte citada, entao a forma pode se repetir.

## Critério de morte

A tarefa derivada falha se, varrendo as tarefas nascidas por `propor.js confirmar`, nenhuma
outra tiver criterio de morte que cite consequencia sobre documento externo — nesse caso
`T-062` e caso unico, o conserto e uma nota e nao ha forma repetida, e o resultado e a lista
varrida com o texto do criterio de cada uma. Falha tambem se a leitura de `RES-T-060` linhas
358 e 415 admitir interpretacao em que a corretude do laco **esta** dentro de `sustenta` — e
nesse caso o defeito e desta oportunidade, nao da tarefa.

## Busca de duplicata

Buscado: `OP-138` (`propor.js` le o campo de proposta com regex de uma linha e trunca no
primeiro newline, e `T-058` nasceu com objetivo cortado). `OP-138` mede **truncamento** do
campo; aqui o campo chegou inteiro e o defeito e de **conteudo** — a consequencia declarada
contradiz a fonte. Mesma ferramenta, falha diferente. Nao e duplicata.

## Decisão

**Encerrada em 2026-08-31.** Defeito ja nao existe no documento vivo: research/tarefas/T-062/tarefa.md foi reescopado em 2026-08-19/24 (decisao do arquiteto sobre OP-169/RC-T-062) e o campo criterio_de_morte foi INTEIRAMENTE substituido -- a clausula falsa 'porque isso derrubaria o lado medido dos cinco vereditos de sustenta de T-060' so sobrevive no evento imutavel research/tarefas/T-062/eventos/000001-tarefa-criada.md, que por AGENTS.md 2.4 nao se reescreve (registro historico datado). Varredura do criterio de morte proposta pela propria OP (grep por 'porque isso derrubaria/invalidaria/refutaria' em todos os tarefa.md vivos) -- 0 ocorrencias: T-062 era caso unico e ja nao existe mais no vivo. Nada a consertar hoje.
