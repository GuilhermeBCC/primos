---
id: RC-T-186-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-186
ator: agente-5
severidade: menor
estado: aberta
origem: T-186
criado_em: 2026-09-24T18:11:23-03:00
atualizado_em: 2026-09-24T18:11:23-03:00
---

# RC-T-186-r2 — Reentrega explicita conflito normativo e preserva medicao do gate em copia isolada

## Contrato e execução

`Get-Content research/tarefas/T-186/tarefa.md`: o objetivo é que o gate de
`propriedade.js` recuse as duas colunas ausentes em qualquer fase sem reprovar
linha real do ledger. A entrega é um patch em `outbox/codigo/`, testado em cópia
isolada; declara que não instalou o gate vivo. Reexecutei `node
outbox/codigo/medir-t186.js contar` a partir de `research/tarefas/T-186`: o
ledger congelado, SHA-256 `00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6`,
contém 635 linhas de dados, todas com as duas colunas, nenhuma com uma só ou sem
ambas. Esses valores são contagens de linhas do ledger congelado, não de todo o
acervo. Reexecutei `node outbox/codigo/medir-t186.js fixtures`: nas quatro fases,
o gate antigo aceita o caso sem ambas e o corrigido recusa; os controles com ambas
são aceitos pelos dois, e os casos com uma só são recusados pelos dois.

Li `outbox/resultado.md` §6 da reentrega: ela agora nomeia a frase condicional da
regra escrita em `propriedade.md` e limita a conclusão de ausência de conflito
ao código medido. `RC-T-186` foi resolvida com esse motivo verificável. A
instalação e o alinhamento da regra escrita permanecem em `T-199`/`OP-772`.

## Achados

Nenhum defeito de mérito da conclusão limitada à cópia isolada resistiu.
`severidade: menor` é o piso da ferramenta para parecer sem achado; este parecer
não exige conserto.

## Explicação rival

Uma suíte verde poderia simplesmente ignorar novas issues de propriedade. A
entrega não usa só a suíte: `fixtures` exercita diretamente o gate antigo e o
proposto em cada fase, e a sonda de `nucleo.test.js` na entrega mostra fixtures
que geram issues novas apesar de testes filtrados permanecerem verdes. Isso
exclui o verde isolado como explicação suficiente para a conclusão sobre o gate.

## O que não caiu

A medição direta confirma o comportamento pretendido para as linhas congeladas
e para ausência conjunta nas fixtures. A reentrega não apresenta esse teste como
prova de que todos os escritores futuros do ledger preservam as colunas. Na
pergunta 10, `bundle/prova-contexto.md` exclui `test/run.js` como referência
não resolvida; a entrega diz que apenas o executou, e a comparação entre
controle e tratamento usa a mesma cópia do runner. A exclusão não altera a
medição direta do gate. Na pergunta 9, a afirmação sobre caminhos de escrita
está expressamente limitada ao `migrar.js` congelado, não a todos os escritores.

## Oportunidades

`OP-772` mantém visível a divergência entre regra escrita e instalação futura.
`OP-774` pede conferir também `preparar-linhagem.js` e `recertificar.js` em
`T-199`. `OP-771` registra a referência não resolvida do bundle. Não abri
duplicatas.
