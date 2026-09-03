---
id: Z-048
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: retrospectiva.js
origem: T-072 / RC-T-072, faixa 7 servida a agente-2 em 2026-09-03
ator_fechamento: agente-3
criado_em: 2026-09-03
atualizado_em: 2026-09-03
---

# Z-048 — fechar RC-T-072 por roteamento inverte a precondicao escrita em retrospectiva.js:100, que nomeia o parecer por ID e usa o mesmo verbo 'resolver': o remedio (b) de OP-582 e prosa no motivo e nao alcanca quem le o codigo

## O que esta errado

`research/ferramentas/retrospectiva.js:100` escreve, como guarda de codigo,
**"NAO RECALIBRAR W sem antes resolver RC-T-072 achado 1 (OP-371/OP-408)"** — nomeia o parecer
por ID e usa o mesmo verbo do comando `revisao-critica.js resolver`. Se a faixa 7 for
descarregada pelo remedio (b) de `OP-582` (fechar por `resolver` com motivo que declara o
achado vivo), `RC-T-072` passa a `estado: resolvida` e a precondicao dessa linha **le como
cumprida**, embora nada tenha sido consertado — medido hoje por comando:

- `research/tarefas/T-072/outbox/resultado.md:130` ainda declara a propriedade 2
  (*"as duas medidas ficam complementares em vez de sobrepostas"*), que o achado 1 derruba;
- `research/ferramentas/retrospectiva.js:705` ainda grava `severidade: "media"` e a linha 775
  ainda tem `EMITEM = new Set(["alta", "media"])`, entao o achado segue emitindo;
- `research/ferramentas/retrospectiva.js:706` ainda emite a frase que o achado 4 mede
  (*"quem passou por '<estado>' nesta janela esperou mais do que quem passou por ele na
  historia inteira"*).

O motivo do fechamento fica no historico do parecer; quem le `retrospectiva.js:100` nao passa
por ali — checa o `estado:` do parecer e segue. `OP-373` (encerrada) serializa explicitamente
a recalibracao de `W` atras desse mesmo estado, e `OP-366` e `OP-367` foram encerradas
**por cima** de `RC-T-072` com `--mesmo-com-parecer`, cada uma registrando que aquele parecer
e bloqueio distinto e vivo. Sao tres leitores do estado, e nenhum le o motivo.

Isto nao duplica `OP-582`: aquela mede a **ausencia** da terceira porta em geral; esta mede um
caso em que o remedio (b) que ela propoe (prosa no motivo) **produz dano verificavel**, e por
isso e argumento medido a favor do remedio (a) — um estado proprio, `roteada`, que preserva
"nao resolvido" para leitor de fora do arquivo do parecer.

## O menor conserto

Um ato, e nao exige experimento: trocar o gatilho da guarda de `retrospectiva.js:100` do
**estado do parecer** para o **estado da oportunidade que carrega o achado** — passar a linha a
ler *"NAO RECALIBRAR W enquanto OP-371 nao estiver encerrada"*. `OP-371` e o transporte do
achado 1 para fora da pasta (declarado na sua propria secao *Procedencia*) e continua viva,
entao a guarda sobrevive a qualquer fechamento da faixa 7.

Se o dono preferir atacar a causa em vez do sintoma, o ato equivalente e o remedio (a) de
`OP-582` — estado `roteada` em `revisao-critica.js` — e ai esta linha promove a oportunidade
em vez de ser consertada aqui.
