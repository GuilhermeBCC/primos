---
id: Z-019
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: despertar.js
origem: T-119
ator_fechamento: agente-3
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# Z-019 — despertar.js prescreve gerar subator para tarefa em contexto_pronto e tarefas.js so aceita o montador: em T-119 o subator gerado foi recusado por SEPARACAO_VIOLADA e a escalada nao pode funcionar por construcao

## O que esta errado

Em `contexto_pronto` o conjunto elegivel e um SINGLETON — `{ator_montagem}` — decidido por
codigo nos dois lados: `research/ferramentas/despertar.js` linha 661 recusa a ordem a quem nao
montou, e `research/ferramentas/tarefas.js` linha 655 recusa a transicao
`contexto_pronto -> reivindicada` com *"<montou> montou e assinou este bundle; <ator> nao pode
reivindicar a execucao"*. Mas o teste de esgotamento de `despertar.js` linhas 608-615 roda
ANTES desse filtro e conta QUALQUER ator barrado:

```js
const barrados = atoresBarrados(dirTarefa, tarefa.status);
const esgotada = barrados.size >= ATORES_ANTES_DE_ESCALAR && barrados.has(ator);
```

Como nenhum dos barrados jamais poderia ter sido elegivel — so o montador pode —, `esgotada`
vira verdadeiro sem que o unico ator elegivel tenha sido sequer consultado, e a ordem servida
prescreve o unico remedio que NAO pode funcionar: um subator recem-cunhado nunca e o montador.

**Medido em T-119, 2026-08-27.** `research/tarefas/T-119/tentativas.jsonl` tem duas recusas em
`contexto_pronto` (`sub-agente-1-j`, `agente-2`). Com isso
`npm run research:despertar -- --ator agente-2` serviu:

> `"titulo": "gerar subator para T-119, sem ator elegivel em 'contexto_pronto'"`,
> `"papel": "diretor"`, `"subator": "sub-agente-2-e"`

(na rodada anterior, `sub-agente-2-d`). O subator `sub-agente-2-d` foi cunhado e rodou; o
comando

```
node research/ferramentas/tarefas.js transition --root research/tarefas --id T-119 \
  --status reivindicada --ator sub-agente-2-d --reason "..."
```

devolveu, integral:

> `[SEPARACAO_VIOLADA] agente-1 montou e assinou este bundle; sub-agente-2-d nao pode`
> `reivindicar a execucao. Desde a aposentadoria de montador-contexto, montar e a etapa 0 do`
> `mesmo agente-cientifico que executa.`

`agente-1` — o montador de T-119, evento `000004` de
`research/tarefas/T-119/eventos/`, `2026-08-27T06:21:42.203Z` — nao esta barrado e nao aparece
em `tentativas.jsonl`: ele simplesmente ainda nao acordou nesta tarefa. O mesmo `agente-1`
transicionou T-117 as `11:07:53Z` do mesmo dia, entao esta vivo.

**O custo por ocorrencia, medido:** uma rodada de pai gasta com a unica ordem que ele tinha
(`DESPERTAR.md` secao 7, uma ordem por despertar), uma rodada de subator gasta inteira, um
nome de subator queimado no ledger (o alocador andou de `sub-agente-2-d` para `sub-agente-2-e`,
e `DESPERTAR.md` 5.6 item 1 proibe reusar), e T-119 parada no mesmo estado. E recorrente: como
`registrarRecusa` grava DEPOIS do teste de esgotamento, todo ator novo cai na armadilha na
segunda vez que perguntar.

Isto e `divergencia-nao-comparada` classica: duas representacoes da mesma regra — "quem pode
executar em `contexto_pronto`" — vivendo em dois arquivos que nada comparava, ate o primeiro
exercicio real.

## Busca de duplicata

Varri `research/zeladoria/` (todos os 20 itens) e os vizinhos que eles promovem. Tres chegam
perto e **nenhum e este**:

- **`Z-011` / `OP-475`** mede que o subator cunhado pela escalada cai no ramo do MURO e nao
  recebe a tarefa. Mecanismo diferente: aqui a tarefa nao esta murada — `atoresQueBateram` em
  `contexto_pronto` e vazio para T-119 — e o subator nao e barrado pelo despertar, e sim pela
  **transicao** de `tarefas.js`. O de `Z-011` e roteamento; este e impossibilidade;
- **`Z-014` / `OP-485`** mede que o PAPEL entregue ao subator nao e comparado com o estado da
  tarefa (`revisor-integrador` para tarefa `bloqueada`). Aqui o papel esta certo —
  `agente-cientifico` para `contexto_pronto` e exatamente o papel da faixa —; o que nao existe
  e ator que possa exerce-lo;
- **`Z-015`** mede outra contradicao norma-x-codigo em torno de `DESPERTAR.md` 5.5, sobre
  `oportunidades.js` e o portao `BLOQUEIO_SEM_ACHADO`. Objeto diferente.

O que este item mede e novo: **existe uma faixa cujo conjunto elegivel e um singleton, e o teste
de esgotamento nao sabe disso.** Nenhum dos tres acima nomeia `contexto_pronto`.

## O menor conserto

Em `despertar.js`, mover o teste de esgotamento para DEPOIS do filtro de `contexto_pronto`
(linha 661), ou condicionar `esgotada` a que o ator elegivel tambem esteja barrado. Uma
faixa cujo conjunto elegivel e um singleton so esgota quando esse unico ator esta barrado:

```js
const singleton = faixa.estado === "contexto_pronto" ? tarefa.ator_montagem : null;
const esgotada = barrados.size >= ATORES_ANTES_DE_ESCALAR && barrados.has(ator)
  && (!singleton || barrados.has(singleton));
```

Com isso T-119 volta a ser oferecida a `agente-1` e a nenhum outro, que e o que as duas linhas
de codigo ja dizem. O bundle congelado (849.276 B, 51 fontes) fica intacto.

**Nao bloqueei T-119** e a razao e medicao, nao conveniencia: `bloqueada` e para tarefa que
NINGUEM pode executar, e aqui exatamente um ator pode. As duas saidas do bloqueio sao
`contexto_pendente` — que joga fora o bundle congelado — ou `cancelada`. Bloquear seria
afirmar sobre T-119 uma condicao que a medicao nega.
