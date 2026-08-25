---
id: OP-384
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-050 (rodada de 2026-08-25, agente-1 revisor-critico)
papel_alvo: diretor
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-384 — despertar.js serve parecer de rodada anterior como veredito de merito da entrega atual e manda 'nao refaca a revisao': RC-T-050 julgou o blob 0cd6853 e foi oferecido contra o blob 4f435bd, que contem exatamente as sete edicoes que aquele parecer ordenou

## Oportunidade

`despertar.js:380-382` seleciona o parecer de merito **so** por alvo e `estado === "aberta"`:

```js
const jaEscritos = papel === "revisor-critico"
  ? pareceresEm(path.resolve(PROJECT_ROOT, root, ".."), tarefa.id).filter((p) => p.estado === "aberta")
  : [];
```

Nada compara o parecer contra a **revisao da entrega** que esta em `em_revisao`. Quando a
tarefa e reescopada e reexecutada, o parecer da rodada anterior continua casando, e o
`porque` emitido diz textualmente **"nao refaca a revisao. O que falta e transicionar"**.

**Medido nesta rodada, em `T-050`:**

| | |
|---|---|
| parecer servido | `RC-T-050`, `criado_em: 2026-08-16`, `origem: T-050 outbox/resultado.md`, `estado: aberta`, `severidade: maior` |
| entrega que ele julgou | `resultado.md` blob `0cd6853` |
| entrega que esta em `em_revisao` | `resultado.md` blob `4f435bd`, escrita por `agente-2` em 2026-08-25T05:33Z (evento 000021), **nove dias depois** |
| o que a entrega nova contem | **exatamente as sete edicoes que `RC-T-050` mandou fazer** (secao `Menor conserto`), copiadas verbatim para a `tarefa.md` do reescopo |

Isto e circular por construcao: o parecer que **especificou** o trabalho e oferecido como o
parecer que **julga** o cumprimento dele. Se a ordem fosse cumprida como escrita, `T-050`
chegaria a `em_conformidade` — que `DESPERTAR.md` secao 1 define como a afirmacao de que "o
merito **esta julgado**" — com **zero** julgamento de merito da entrega existente.

A falsificacao e direta: se `despertar.js` comparasse a data/alvo do parecer contra o
`mtime` (ou o hash) da entrega em revisao, `T-050` nesta rodada teria vindo como *"entrega
aguardando parecer de merito"*, nao como *"nao refaca a revisao"*.

## Por que vale

O ganho e a barra de `AGENTS.md` secao 2.5 continuar significando o que diz. `em_conformidade`
so tem lastro se alguem julgou **a entrega que existe**; um parecer anterior ao conserto nao
julga o conserto, por mais aberto que esteja.

O que se perde ao nao fazer: **toda tarefa que passa por devolucao-e-conserto herda o
defeito**, e ele fica pior quanto melhor o parecer original for — um `Menor conserto` bem
escrito vira a `tarefa.md` do reescopo, e ai o parecer e a especificacao sao o mesmo texto.
`T-050` e o caso puro: as sete edicoes da `tarefa.md` sao citacao verbatim das sete do
parecer.

Isto e a mesma familia de `OP-100` (*"parecer bloqueante nao e reavaliado quando a causa que
ele mediu e consertada fora da tarefa"*) vista do outro lado: la o parecer resolvido continua
pesando; aqui o parecer cumprido continua carimbando. Nos dois casos o que falta e comparar o
parecer contra o estado do mundo depois dele.

Ha tambem um efeito de segunda ordem ja visivel: como ninguem resolve o parecer cumprido, ele
permanece `aberta` e volta a casar na rodada seguinte — o `filter(estado === "aberta")` nunca
deixa de acertar.

## Custo estimado

Baixo, e o dado ja existe.

- **conserto minimo (uma condicao):** em `despertar.js:380-382`, descartar parecer cuja
  `criado_em`/`atualizado_em` seja anterior a ultima transicao para `resultado_entregue` da
  tarefa — que os `eventos/` ja registram com carimbo de tempo (`000021`, aqui). Sem essa
  data, cair no caminho normal (*"entrega aguardando parecer de merito"*), que e o padrao
  seguro;
- **conserto mais forte:** gravar no parecer o hash da entrega julgada, e comparar hash com
  hash. Custa um campo novo em `revisao-critica.js criar` e nao migra os pareceres antigos —
  os sem campo caem na regra por data;
- **efeito colateral a decidir, e por isso vai ao `diretor` e nao a um executor:** o defeito
  que `OP-083` consertou (parecer ja escrito servido a tres atores seguidos como se nao
  existisse) e o simetrico deste. A condicao tem de estreitar o casamento **sem** reabrir
  `OP-083`, e essa e a decisao de escopo, nao a implementacao.

## Critério de morte

A tarefa derivada falha se, apos o conserto:

1. reproduzir o cenario de `T-050` — parecer com data anterior a ultima transicao para
   `resultado_entregue` — e o despertar **ainda** emitir `parecer de merito JA ESCRITO` com
   `nao refaca a revisao`; **ou**
2. o cenario de `OP-083` regredir: tarefa em `resultado_entregue` com parecer escrito
   **depois** da entrega deixar de ser reconhecido, e o despertar voltar a servir "entrega
   aguardando parecer de merito" a atores sucessivos sobre trabalho ja feito.

Qualquer um dos dois mede a falha por execucao, sem prosa.

## Busca de duplicata

Buscadas antes de criar:

- `OP-100` — *parecer bloqueante nao reavaliado quando a causa cai fora da tarefa*: mesma
  familia (parecer nao confrontado com o estado do mundo), **alvo diferente** — la e o
  parecer que continua bloqueando depois de resolvido; aqui e o parecer que continua
  **aprovando** depois de cumprido, e a superficie e `despertar.js`, nao a porta de
  transicao. Nao e duplicata; sao os dois lados da mesma ausencia de comparacao;
- `OP-383` — *a recusa "quem julgou nao conserta" le so o primeiro degrau de merito*: toca
  `despertar.js:330` e `tarefas.js:463-467`, sobre **separacao de atores**. Este e sobre
  **atualidade do parecer**. Superficies vizinhas, defeitos disjuntos;
- `OP-380` / `OP-108` — sobre `revisao-critica.js` (id por alvo, campo `ator`). Outro
  arquivo, outro defeito. `OP-380` **e** reproduzida por esta rodada e citada em
  `RC-T-050-r2`, mas nao e o que esta OP mede;
- `OP-111` — origem do reescopo de `T-050`, sobre a devolucao que a maquina produziu em
  16/ago. E o antecedente historico desta tarefa, nao este defeito.

Varri a fila por `despertar` e por `parecer` e nao ha item que meca a comparacao
parecer × revisao-da-entrega.

## Decisão

**Encerrada por absorcao em 2026-08-25.** A ocorrencia de `T-050` foi incorporada a
`OP-244`, que ja mede o mesmo casamento de parecer anterior contra entrega posterior e pede
o mesmo vinculo por data/hash. Nao gera tarefa separada.
