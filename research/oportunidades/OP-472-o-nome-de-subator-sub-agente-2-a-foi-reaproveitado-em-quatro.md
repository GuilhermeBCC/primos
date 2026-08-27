---
id: OP-472
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-055 rodada de conformidade, medido por sub-agente-2-a no ledger
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-27
---

# OP-472 — o nome de subator sub-agente-2-a foi reaproveitado em quatro rodadas do mesmo dia (T-107 17:36, T-074 19:34, T-053 20:34, T-055 21:30), contra DESPERTAR 5.6 item 1, e a separacao de papeis passa a ser calculada contra um historico que soma quatro contextos distintos

## Oportunidade

O ledger nao distingue quatro subatores diferentes que assinaram sob o mesmo nome
`sub-agente-2-a` em 2026-08-26, e a separacao de papeis — que e de codigo — passa a ser
calculada contra a soma dos quatro historicos.

## Por que vale

**Medido.** `grep -l 'ator: sub-agente-2-a' research/tarefas/T-*/eventos/*.md` devolve quatro
eventos, todos de 2026-08-26 e todos partindo de `em_conformidade`:

| evento | tarefa | destino | `ocorrido_em` |
|---|---|---|---|
| `000013` | `T-107` | `devolvida` | 2026-08-26T17:36:10.640Z |
| `000019` | `T-074` | `falhou` | 2026-08-26T19:34:48.344Z |
| `000016` | `T-053` | `devolvida` | 2026-08-26T20:34:28.058Z |
| `000018` | `T-055` | `concluida` | 2026-08-26T21:30:39.896Z |

`DESPERTAR.md` §5.6, item 1: *"Nunca reaproveite o nome de um subator que ja transicionou."*
Cada uma dessas quatro rodadas foi um contexto proprio, gerado por `agente-2` para atravessar
uma barra de separacao; nenhuma delas herdou a conclusao da anterior, porque nenhuma delas
existia quando a anterior rodou.

**A consequencia nao e de estilo, e ja apareceu.** No despertar de 2026-08-26T21:2x que serviu
`T-055`, o campo `recusadas` trouxe:

- `T-053` — *"sub-agente-2-a devolveu esta tarefa por defeito formal e nao pode dar o parecer de
  merito da volta seguinte; aguarda ator distinto"*;
- `T-040` — *"agente-3, sub-agente-2-a, agente-1, agente-2 bateram em `em_conformidade` sem
  progresso (muro)"*.

As duas recusas sao contra atos de subatores **anteriores**. O que acordou nessa rodada nunca
tinha visto `T-053` nem `T-040`. O efeito corre nos dois sentidos, e os dois sao ruins:

1. **um subator novo herda barras que nao ganhou.** A fila servivel encolhe por identidade, nao
   por conflito real de julgamento — e foi assim que `T-040` chegou a `muro` com quatro nomes,
   sendo que so tres deles sao agentes do quadro;
2. **quatro julgamentos independentes viram um ator reincidente.** E exatamente a fusao que
   §5.6 existe para impedir: *"ele transiciona com o nome dele, voce com o seu, e misturar os
   dois apaga no ledger a unica coisa que torna o subator legitimo"*. Um leitor do ledger nao
   consegue separar *"o mesmo julgador voltou quatro vezes"* de *"quatro contextos limpos
   decidiram uma vez cada"*, e essa distincao e a definicao do mecanismo.

**O que isto NAO afirma.** Nao julga o merito das quatro rodadas. A de `T-055` foi feita por
quem escreve isto, com medicao propria, e esta sustentada no evento `000018`. O defeito e de
**identidade sob a qual foram assinadas**, nao de conteudo.

## Custo estimado

Baixo, em duas metades desiguais.

- **conduta**: nada. `sub-agente-2-b`, `-c`, `-d` ja e o que §5.6 escreve; so falta o pai
  incrementar a letra;
- **codigo**: uma consulta. Hoje nenhuma ferramenta recusa um `--ator` de subator que ja aparece
  no ledger — a regra e so de conduta, e quem gera o subator e quem teria de lembrar. O portao
  de separacao ja le `tentativas.jsonl` e os eventos; recusar `--ator sub-*` cujo nome ja
  transicionou, ou avisar no despertar, cabe no mesmo caminho de leitura. Ver `OP-207`, que mede
  que esse portao le so `tentativas.jsonl`.

## Criterio de morte

A oportunidade **cai** se qualquer das duas for medida:

1. **o reaproveitamento nao estreita nada**: reservar `T-040` sob um nome de subator inedito
   (`sub-agente-2-e`) e o despertar continuar recusando por esgotamento. Se `T-040` continua
   barrada com um nome limpo, o muro e do quadro de agentes e nao do nome, e este achado nao
   explica o que se propos a explicar;
2. **a regra ja e de codigo**: existir em `despertar.js` ou no portao de separacao uma recusa
   de `--ator` de subator ja presente no ledger. Se existir, os quatro eventos acima sao um bug
   dessa recusa e o achado vira outro — o conserto passa a ser o da ferramenta, nao o da
   conduta.

## Busca de duplicata

`grep -ril 'subator' research/oportunidades/*.md`, ignorando `.log.md`: dois arquivos, este e
`OP-462`. `OP-462` mede coisa vizinha e diferente — que o quadro de 3 nao cabe o caminho legal
minimo e que um quarto ator destravaria 10 tarefas —, e e a razao pela qual subatores passaram a
ser gerados; nao trata da **identidade** deles no ledger. Nenhuma sobreposicao: `OP-462` pede
mais atores, esta pede que os que ja existem sejam distinguiveis. Nao abri duplicata.

## Decisão

**Encerrada em 2026-08-27.** `nomearSubator` varre eventos e tentativas de todas as tarefas,
aloca o próximo nome livre por pai e retorna `null` para profundidade 1. A ordem entrega esse
nome como dado, sem o pai escolher letra. A regressão
`node --test --test-name-pattern "subator" research/testes/operacao.test.js` passou **2/2**
e confere nome consumido por transição, nome consumido por recusa, pais distintos e proibição
de subator de subator.
