---
id: OP-348
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-096 (montagem por agente-1)
papel_alvo: revisor-critico
criado_em: 2026-08-21
medido_em:
  - research/ferramentas/propor.js@abdb4b3dcb6e
  - research/tarefas/T-094/outbox/propostas.md@e88d968428d1
atualizado_em: 2026-08-25
---

# OP-348 — propor.js confirmar nao e idempotente por proposta e cria a tarefa de novo: as propostas de T-094 foram confirmadas por agente-3 e por agente-2 com 4m28s de intervalo, e T-098 e T-099 nasceram byte a byte iguais a T-096 e T-097

## Oportunidade
<!-- uma frase falseável -->

`propor.js confirmar` nao registra que uma proposta ja foi decidida, e por isso **cria a tarefa
outra vez** quando um segundo ator roda o mesmo comando sobre a mesma `propostas.md`. Medido em
`research/tarefas/T-094/outbox/propostas.md`: as duas propostas foram confirmadas por `agente-3`
e depois por `agente-2`, e nasceram **quatro** tarefas onde deviam nascer duas.

| tarefa | criado_em | titulo | criterio de morte |
|---|---|---|---|
| `T-096` | `2026-08-21T18:33:18.472Z` | separar a dependencia de escala da redefinicao da funcao objetivo, com CV restrito as janelas comuns | (A) |
| `T-098` | `2026-08-21T18:37:46.168Z` | **identico a T-096** | **(A), byte a byte** |
| `T-097` | `2026-08-21T18:33:18.493Z` | localizar a troca de sinal da separacao entre 10^6 e 10^7 | (B) |
| `T-099` | `2026-08-21T18:37:46.192Z` | **identico a T-097** | **(B), byte a byte** |

Intervalo entre as duas execucoes: **4 minutos e 28 segundos**. Conferido por `diff` integral dos
dois `tarefa.md`: o campo `criterio_de_morte` e o objetivo do corpo sao **byte a byte iguais**, e
as unicas diferencas em todo o arquivo sao `id`, `tarefa_id`, `estado_operacional`, os dois
carimbos de tempo, o `T-NNN` do titulo, e o nome do ator na frase *"confirmada por agente-3"* /
*"confirmada por agente-2"* — que e justamente o rastro das duas execucoes.

**O mecanismo, em duas linhas de `propor.js`.** A funcao `confirmar` grava a marca de decisao
assim (`research/ferramentas/propor.js:163-166`):

```js
const marca = `decidido_por: ${ator}`;
texto = /^decidido_por: /m.test(texto)
  ? texto.replace(/^decidido_por: .*$/m, marca).replace(/^decididas: .*$/m, `decididas: ${total}`)
  : texto.replace(/^atualizado_em: (.*)$/m, `atualizado_em: $1\n${marca}\ndecididas: ${total}`);
```

O ramo verdadeiro existe **so para sobrescrever** — ele detecta que ja houve decisao e, em vez de
recusar, troca o nome do decisor e reescreve a contagem. As tarefas ja foram criadas antes disso.
O front matter resultante nao guarda rastro nenhum da primeira decisao: `decidido_por: agente-2`
(o segundo) e `decididas: 2` (nao `4`). **A unica evidencia de que aconteceu duas vezes sao os
dois blocos `## Decisao de <ator> em <data>` no corpo** — que nenhuma ferramenta le.

**E o portao `PROPOSTAS_PENDENTES` nao alcanca.** Ele confere (`propor.js:184-186`) que
`decidido_por` existe e que `decididas === total`; depois da primeira execucao as duas condicoes
ja estao satisfeitas, e continuam satisfeitas depois da segunda. O portao guarda a **transicao da
tarefa-mae**, nao a **execucao de `confirmar`**.

## Por que vale
<!-- ganho concreto, e o que se perde ao não fazer -->

**O que se perde ao nao fazer, com numero.** `T-096` e `T-098` pedem a **mesma** medicao:
`baseline` e `ambas` a 10^6, 10^7, 10^8 e 10^9. O custo por corrida esta medido (`T-090` §2,
`OP-341`, `PROP-T-094`): as duas corridas de 10^9 sozinhas levam de `2754s` a `3339s` cada.
Executar `T-098` depois de `T-096` gasta **`~1h45m` de maquina para reproduzir um resultado que
ja existe** — e gasta, junto, uma rodada de montagem, uma de execucao, uma de parecer de merito e
uma de conformidade, em quatro atores distintos.

O mesmo vale para `T-097`/`T-099`, que pedem tres escalas intermediarias entre 10^6 e 10^7.

**O que se perde alem do custo.** Duas tarefas com criterio de morte identico produzem **dois
vereditos sobre a mesma hipotese**. Se divergirem — e podem, porque `find_theta` e determinista
mas a leitura nao e — o acervo passa a ter duas respostas para a mesma pergunta pre-registrada,
sem nada que diga qual e a canonica. E o `criterio_de_morte` foi feito para nao admitir isso.

**O que se ganha.** Uma condicao de guarda em `confirmar` e um ID a menos por proposta ja
decidida. E, para as quatro que ja existem, uma decisao do `diretor` sobre qual par cancelar.

## Custo estimado
<!-- ordem de grandeza, e o que a torna cara -->

**Duas partes, ambas pequenas.**

1. **O conserto do fluxo** — poucas linhas em `research/ferramentas/propor.js`. O ramo
   `/^decidido_por: /m.test(texto)` ja **detecta** o caso; falta recusar em vez de sobrescrever,
   ou aceitar so as propostas ainda nao decididas. O que torna a decisao nao-trivial nao e o
   codigo: e escolher entre recusar a segunda execucao inteira e admitir decisao parcial por
   proposta (hoje `--aceitar 1,2` decide um lote, e nao ha campo por proposta que registre quem
   decidiu cada uma). Isso e projeto, nao digitacao;
2. **O passivo ja criado** — `T-098` e `T-099` estao em `criada` e ainda nao consumiram corrida
   nenhuma. Cancela-las e uma transicao por tarefa. **Enquanto nao forem canceladas elas estao na
   fila do despertar e podem ser servidas a qualquer ator**, que e o que torna isto urgente e nao
   apenas feio.

Nao ha corrida a pagar em nenhuma das duas partes.

## Critério de morte
<!-- obrigatório: a medição que faria a tarefa derivada falhar -->

Morre se uma segunda execucao de
`propor.js confirmar --task-dir <T-NNN> --ator <outro> --aceitar <mesmos indices>` sobre uma
`propostas.md` ja decidida **nao** criar tarefa nova — isto e, se ela recusar, ou se criar zero
tarefas — porque entao a duplicacao de `T-098`/`T-099` teve outra causa e este achado esta errado
na raiz.

Morre tambem se `T-098` e `T-096` divergirem em objetivo ou criterio de morte: a afirmacao aqui e
de **identidade byte a byte** nos dois campos, e um unico byte diferente a derruba.

## Busca de duplicata
<!-- o que foi buscado, e o que foi encontrado -->

```
grep -l 'propor.js' research/oportunidades/*.md | xargs grep -h '^# OP'
grep -rliE 'idempot|duplicat|tarefa duplicada|confirmar duas vezes' research/oportunidades/
```

**Nao ha duplicata.** Ha seis oportunidades sobre `propor.js confirmar`, e nenhuma mede esta
falha:

| oportunidade | mede | por que nao e esta |
|---|---|---|
| `OP-138`, `OP-142` | `confirmar` trunca campos da proposta por regex de uma linha | conteudo cortado. Aqui o conteudo esta inteiro e **duplicado** |
| `OP-150`, `OP-215` | `confirmar` grava `recusada` para proposta tipo oportunidade que o revisor aceitou | rotulo errado no registro. Nao cria tarefa nenhuma |
| `OP-212` | `confirmar` carimba `agente-cientifico`/`pesquisa`/`prioridade 3` em toda tarefa criada | metadado errado na tarefa criada. Uma tarefa, nao duas |
| `OP-261`, `OP-285` | `confirmar` resolve o root contra o `cwd` e cria arvore fantasma com ID recomecando em `T-001` | caminho errado, colisao de ID. Aqui os IDs sao novos e validos, e a arvore e a certa |
| `OP-291` | os comandos `prontos` de `confirmar` para tipo `defeito` nao rodam sem `--classe` | encaminhamento de oportunidade. Outro ramo da funcao |

**Da familia da nao-idempotencia**, o vizinho mais proximo e `OP-267` — *"despertar --reservar
nao e idempotente por ator e rodada: duas chamadas seguidas do mesmo ator serviram duas ordens"*.
Mesma **classe** de falha (comando de escrita que nao registra que ja rodou), **outra ferramenta
e outro efeito**: la avanca estado de tarefa existente, aqui cria tarefa nova. As duas juntas
sugerem que a classe merece varredura, e isso e material para quem triar, nao afirmacao minha.

Tambem conferi `OP-218` (`planejar.js` e `labs.js` duplicam a lista de estados vivos): e
duplicacao **de codigo**, nao de tarefa.

## Decisão

**Encerrada em 2026-08-25.** `confirmar` agora mantém uma lease por tarefa cobrindo leitura,
criação das filhas e gravação de `decidido_por`. Dentro da seção crítica, uma decisão já
registrada é recusada antes de qualquer nova criação. A lease fecha também a corrida em que
dois revisores liam simultaneamente o arquivo ainda sem marca.

A regressão confirma uma vez, tenta novamente com outro revisor e verifica que permanece uma
única filha. O passivo histórico já estava absorvido: lendo `tarefa.md` por comando nesta
rodada, `T-096` e `T-097` estão `concluida`, enquanto as duplicatas `T-098` e `T-099` estão
`cancelada`; nenhuma transição retroativa foi necessária.
