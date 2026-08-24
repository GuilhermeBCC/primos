---
id: OP-214
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-057 (parecer de merito RC-T-057, agente-2)
papel_alvo: diretor
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-214 — o integrador que devolveu JA e derivavel hoje por atorDe(eventos, resultado_entregue, em_conformidade) sem estado novo: medido em T-046 (agente-2) e T-040 (agente-3), e o conserto (2) de OP-111 (ator_revisao sobrescrito pela reserva) ficou sem dono no plano de T-057

## Oportunidade

O campo que `OP-111` item (1) e `OP-211` item (2) pedem como **campo novo caro** ja e uma
**derivacao de uma linha hoje**, sem estado novo e sem tocar a cadeia de estados:
`atorDe(eventos, "resultado_entregue", "em_conformidade")` devolve exatamente o integrador
que devolveu por defeito formal, usando o parametro `estadoOrigem` que `atorDe` ja aceita e
que `ator_entrega` ja usa com origem `executando` (`tarefas.js:310`).

E, separadamente: o **conserto (2) de `OP-111`** — `ator_revisao` sobrescrito pela propria
reserva, nomeando quem nunca escreveu parecer — **ficou sem dono** no plano que `T-057`
produziu (`T-069`, `T-070`, e as propostas 3-5), embora seja uma das tres medicoes do
proprio `criterio_de_morte` de `T-057`.

## Por que vale

**Medido nesta rodada, sobre o ledger hash-encadeado real, com `readTask` e a propria
`atorDe` do repositorio:**

| tarefa | `atorDe(ev,"resultado_entregue","em_conformidade")` (quem devolveu) | `ator_entrega` (origem `executando`) | `ator_revisao` projetado |
|---|---|---|---|
| `T-046` | **agente-2** | agente-3 | **agente-2** |
| `T-040` | **agente-3** | agente-1 | **agente-3** |
| `T-056` | agente-3 | agente-2 | agente-1 |
| `T-038` | `null` (nao houve devolucao formal) | agente-1 | agente-2 |

Duas consequencias, e as duas contrariam texto ja escrito:

1. **`OP-111` e `OP-211` afirmam que o campo nao existe.** `OP-111`: *"nao tem filtro porque
   nao existe campo"*. `OP-211`: *"continua sem filtro porque continua sem campo"*, e
   classifica o item como *"mais caro, porque toca a projecao que varias ferramentas leem"*.
   A tabela acima foi produzida **sem** acrescentar campo nenhum. O que falta nao e o dado:
   e a **linha de projecao** em `listTasks` e o **filtro** em `despertar.js`, do mesmo
   tamanho dos tres que ja existem (`:273`, `:280`, `:286`). O custo declarado esta
   superestimado, e a ordenacao da fila foi decidida com ele;
2. **nas duas instancias em que a fila reofereceu a tarefa ao integrador que a devolveu
   (`T-046` e `T-040`), o valor derivado bate com o ator que recebeu a ordem errada.** Isto e,
   o filtro ausente teria barrado as duas com o dado que ja esta no disco.

**O que se perde ao nao fazer.** `T-057` ordenou a fila por "informacao por ciclo" e nunca
pos este candidato na lista: ele empata com `T-070` (mudanca de estado) nas mesmas 2 de 4
instancias, a custo de duas linhas, **sem** estado lateral novo, **sem** faixa nova em
`PRIORIDADE`, **sem** excecao de separacao, e **sem** depender de bundle com `.js` congelado
(o acoplamento de `OP-141` que ja travou `T-057` uma vez). A ordenacao que `T-057` entregou
nao e a que o proprio criterio dela seleciona.

E o conserto (2) fica orfao: `T-046` mostra hoje `ator_revisao: agente-2`, e o unico autor de
parecer naquela tarefa e `agente-1` (`RC-T-046`). Nenhuma das duas tarefas criadas por
`T-057` o toca.

## Custo estimado

**Baixo, e em duas pecas independentes.**

1. projetar o campo (uma linha em `listTasks`, espelhando `ator_entrega`) e o filtro em
   `despertar.js` recusando a faixa `resultado_entregue`/`em_revisao` ao ator derivado;
2. conserto (2): parar de deixar `--reservar` sobrescrever `ator_revisao`. `OP-111` ja
   registrou que filtrar por origem nao resolve (as duas portas para `em_revisao` sao a
   mesma) e que o discriminante util e *existe parecer deste ator?*, que `revisao-critica.js`
   sabe responder.

O que **nao** e barato e o que `T-070` faz, e por isso as duas nao sao a mesma tarefa.

## Criterio de morte

Reproduzir o roundtrip de `OP-211` numa tarefa de teste: leva-la a `em_conformidade`,
devolver por defeito formal com `--ator A`, e rodar `despertar --ator A --reservar`.

- **falha** se `despertar` devolver ordem com `papel: revisor-critico` para `A`;
- **falha** se, depois de a reserva ocorrer, `ator_revisao` nomear um ator que nao tem
  parecer registrado em `research/revisoes/` para aquela tarefa;
- **falha tambem** se o filtro barrar um ator que **nao** devolveu — nesse caso o
  discriminante `estadoOrigem` esta errado e o resultado e qual evento ele leu.

Se as tres passarem e a tarefa ainda nao andar, esta oportunidade estava errada sobre a
causa, e o que resta e `T-070`.

## Busca de duplicata

Lidas na integra `OP-111`, `OP-155` e `OP-211` (as tres congeladas em
`research/tarefas/T-057/bundle/arquivos/research/oportunidades/`).

- **`OP-111`** (`em_tarefa`, consumida por `T-057`) — pede o campo `ator_conformidade` e o
  conserto do `ator_revisao`. **Nao cobre**: afirma que o campo nao existe, e a medicao acima
  mostra que o dado existe e e derivavel. A divergencia entre o texto e o disco e o objeto
  desta oportunidade;
- **`OP-211`** (`aberta`) — mede a 4a instancia e classifica o item como caro. **Nao cobre**:
  a classificacao de custo e o que esta refutado aqui;
- **`OP-155`** (`aberta`) — guarda de digest da `outbox`. **Nao cobre**: eixo de conteudo, nao
  de roteamento; ja encaminhada como `T-069`.

**Nao e duplicata de `T-070`**: `T-070` decide por qual **estado** a devolucao reentra, e esta
oportunidade mede que o **roteamento** nao precisa esperar por aquela decisao.

## Decisao

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. A derivação virou projeção `ator_devolucao` e passou a alimentar as guardas de separação em `tarefas.js` e `despertar.js`; artefato resolvente integrado por `T-070`, concluída.**
