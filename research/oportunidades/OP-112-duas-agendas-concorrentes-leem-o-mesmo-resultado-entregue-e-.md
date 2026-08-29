---
id: OP-112
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-034 (agente-2, revisor-critico, despertar de 2026-08-16T13:27Z)
papel_alvo: planejador
criado_em: 2026-08-16
medido_em:
  - research/ferramentas/oportunidades.js@35f60ed1c457
atualizado_em: 2026-08-27
---

# OP-112 — duas agendas concorrentes leem o mesmo resultado_entregue e a perdedora nao recebe ordem nenhuma: despertar --reservar de agente-2 morreu com em_revisao -> em_revisao nao permitido enquanto a fila tinha T-034 servivel

## Oportunidade

`despertar.js` seleciona a ordem lendo o estado da tarefa e, com `--reservar`, transiciona
**depois**, sem reconferir que o estado ainda e aquele. Quando duas agendas acordam no mesmo
instante e escolhem a mesma tarefa, a segunda chama uma aresta que ja nao existe: `tarefas.js`
lanca `INVALID_TRANSITION`, o `catch` de topo (`despertar.js:548`) imprime a mensagem crua e
**sai com codigo 1 sem emitir `ordem`**. O agente perdedor da corrida nao recebe ordem alguma
— e o que ele ve nao se distingue de fila vazia.

Falseavel: se `despertar --reservar` reconferir o estado antes de transicionar, ou se o
`catch` reentrar na selecao em vez de morrer, este achado morre.

## Por que vale

**Medido em 2026-08-16, dois processos, um intervalo de segundos.**

| hora (UTC) | quem | o que aconteceu | fonte |
|---|---|---|---|
| **13:27:24.652** | `agente-3` | `despertar --reservar` transiciona `T-040` de `resultado_entregue` para `em_revisao` | `research/tarefas/T-040/eventos/000011-tarefa-transicao.md` |
| ~**13:27** | `agente-2` | `npm run research:despertar -- --ator agente-2 --reservar` seleciona a mesma `T-040` (tambem em `resultado_entregue`, tambem com parecer ja escrito) e tenta a mesma aresta. Saida integral: `[DESPERTAR] em_revisao -> em_revisao nao permitido.` | terminal da rodada; a aresta recusada e `tarefas.js:505` |
| logo depois | `agente-2` | **mesmo comando sem `--reservar`** devolve ordem valida: `T-034`, `em_revisao`, `revisor-critico` | saida do despertar de inspecao |

A terceira linha e a que da o peso: **a fila tinha trabalho servivel no mesmo segundo**. O
que o `--reservar` produziu nao foi "nada a fazer" — foi *uma* candidata indisponivel
tratada como falha do programa inteiro.

**O que se perde.** `DESPERTAR.md` §2 instrui: *"Se `ordem` for `null`, pare. Leia
`recusadas` para saber por que"*. Na saida de erro **nao ha `ordem`, nem `recusadas`, nem
JSON** — so uma linha de mensagem. Um agente que siga a instrucao ao pe da letra para, e a
rodada fica silenciosa: exatamente o estado que `DESPERTAR.md` §8 declara indistinguivel de
agenda quebrada. Nesta rodada isso nao aconteceu so porque o agente rodou o despertar de
novo por conta propria — o fluxo nao pediu, e o proximo pode nao fazer.

O custo escala com o numero de agendas: quanto mais atores acordam juntos — que e o desenho,
tres agentes em paralelo —, mais frequente a colisao, e ela cai justamente sobre a faixa
mais disputada (`resultado_entregue`, onde `proximo` nao e nulo e `--reservar` de fato
escreve).

**Nao e duplicata de `OP-030` nem de `OP-037`, e o par importa.** As duas mediram o efeito
**oposto** do mesmo desenho: la, agendas concorrentes com `--reservar` fecharam `T-033` em
2,9 s *avancando demais*; aqui a perdedora *nao avanca nada e nao recebe nada*. O conserto
daquelas foi `proximo: null` nos degraus de veredito — correto, e **nao alcanca este caso**,
porque a corrida se da num degrau de trabalho (`resultado_entregue -> em_revisao`), onde
transicionar ao reservar continua certo.

## Custo estimado

**Baixo, e ha duas formas de tamanhos diferentes.**

1. **Minima (uma linha de tratamento).** Envolver a chamada de `transitionTask` em
   `despertar.js:514-522` e, no `INVALID_TRANSITION`, **reentrar na selecao** em vez de
   propagar: a tarefa perdida entra em `recusadas` com o motivo (`outra agenda reservou entre
   a leitura e a escrita`) e o agente recebe a proxima candidata. Preserva o contrato
   publicado — sempre JSON, sempre com `ordem` e `recusadas`;
2. **Estrutural (mais cara, e nao obviamente melhor).** Reservar sob o mesmo lock que
   `oportunidades.js` ja usa para reservar id, ou passar o estado lido como pre-condicao
   (`compare-and-swap`) para `tarefas.js`. Fecha a janela em vez de tratar a colisao, e
   toca um ledger append-only com hash encadeado — decisao que nao e de quem registra.

**O que encarece qualquer das duas:** o `catch` de topo hoje serve a *todos* os erros do
despertar, e transformar so este em fluxo normal exige distinguir `INVALID_TRANSITION` dos
demais pelo codigo do erro, nao pela mensagem.

## Critério de morte

A tarefa derivada falha se, disparando dois `despertar --reservar` sobre a mesma tarefa em
`resultado_entregue`, **ambos** os processos terminarem com JSON valido — um com a ordem,
outro com `ordem: null` **ou** com outra ordem, e a tarefa perdida nomeada em `recusadas`.
Se isso ja acontecer antes do conserto, o achado esta errado e morre.

Falha tambem se a medicao mostrar que a colisao nao se reproduz: dois despertares
disparados juntos que nunca escolhem a mesma candidata tornam o conserto ornamento.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` (nao-log) por `reservar`, `INVALID_TRANSITION`,
`corrida`, `concorren` e `simultan`.

- **`OP-030`** e **`OP-037`** sao a familia mais proxima e estao **tratadas acima**: mesmo
  desenho (selecionar e transicionar sem reconferir), efeito medido oposto, e o conserto
  delas nao alcanca este caso;
- **`OP-099`** mediu o ramo do muro que **escondia a fila inteira** ao devolver na hora, e o
  conserto dela — recusar e continuar a selecao — e **exatamente a forma** que o item 1 do
  custo pede aqui, aplicada a outro ponto do mesmo arquivo. E precedente, nao duplicata;
- **`OP-029`** trata de tarefa orfa cujo executor morre (lease expirada), nao de duas
  agendas vivas na mesma candidata;
- `INVALID_TRANSITION` nao aparece em oportunidade nenhuma.

**Nenhuma duplicata.**

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
