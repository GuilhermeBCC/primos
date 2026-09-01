---
id: OP-175
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-065 (agente-3, montador-contexto)
papel_alvo: montador-contexto
criado_em: 2026-08-18
medido_em:
  - AGENTS.md@8981c1de132b
  - research/migracao/propriedade.md@32448c02b7c2
  - research/tarefas/T-063/bundle/arquivos/research/migracao/propriedade.md@32448c02b7c2
  - research/tarefas/T-063/manifesto-montagem.md@e96dd7d3d321
  - research/tarefas/T-065/bundle/prova-contexto.md@ec69857bec4b
atualizado_em: 2026-08-31
---

# OP-175 — o manifesto de montagem de T-063 declara propriedade.md na tabela de Exclusoes e na de Arquivos ao mesmo tempo, e o arquivo foi congelado: 188.923 B, 44,5% do bundle, que o executor leu como ausente

## Oportunidade

O manifesto de montagem e o `prova-contexto.md` de `T-063` afirmam **duas coisas incompativeis
sobre o mesmo arquivo no mesmo documento**: `research/migracao/propriedade.md` aparece na tabela
de **Arquivos** (e portanto foi congelado) e na tabela de **Exclusoes**, com o motivo
*"Mantido fora por irrelevancia, NAO por teto"*. Nada compara as duas tabelas, nem no codigo nem
no rito, e a contradicao atravessou a montagem, a execucao, o parecer de merito e o atestado de
rito sem ser vista.

## Por que vale

**Medido nesta rodada, no repositorio:**

| medicao | valor |
|---|---|
| `research/tarefas/T-063/manifesto-montagem.md`, linha na tabela de Arquivos | `research.migracao.propriedade.v1` presente |
| mesmo arquivo, linha na tabela de Exclusoes | presente, motivo "mantido fora por irrelevancia" |
| `research/tarefas/T-063/bundle/arquivos/research/migracao/propriedade.md` | **existe, 188.923 B** |
| `prova-contexto.md`, secao "Fontes incorporadas" | listado, `origin: research`, `188923` bytes |
| total de `bundle/arquivos/` de `T-063` | 424.935 B |
| fracao do bundle que o documento diz nao estar la | **44,5%** |

**A consequencia nao e hipotetica.** A secao 10 das instrucoes de `T-063` repetiu a exclusao ao
executor em prosa (*"`research/migracao/propriedade.md` NAO entrou neste bundle"*), e o
executor, ao escrever `RES-T-063` secao 9 — nove itens do que **nao** mediu —, nao registrou que
o arquivo estava ali. O parecer `RC-T-063` conferiu 45 digests e nao comparou as duas tabelas; o
atestado de rito conferiu proveniencia, schema, escopo, ground truth e consistencia, e tambem
nao. **Quatro passagens de revisao, nenhuma delas com a pergunta "a tabela de Exclusoes
contradiz a de Arquivos?".**

**O que se perde ao nao fazer:** o bundle e a unica coisa que o executor tem — o papel manda
*"use somente o bundle"*. Um manifesto que declara ausente um arquivo presente inverte o efeito
do documento que existe justamente para dizer o que o executor tem em maos. E o erro e barato de
cometer: `propriedade.md` chega a tabela de Arquivos **automaticamente**, pelo fechamento de
wikilinks de `planContext`, entao um montador que gera o plano e depois escreve a exclusao a mao
produz exatamente esta contradicao sem perceber.

**Nao e duplicata de `OP-103`, e a distincao decide o conserto.** `OP-103` mede que um
**comentario de codigo** (`montar-contexto.js`, conserto de `OP-095`) afirma que `propriedade.md`
nunca vai para `arquivos/`, e mede em `T-040` que vai — o alvo la e a contabilidade de bytes
contra o teto, e o comentario ja foi reescrito e hoje diz o contrario. Aqui o alvo e o
**manifesto de montagem contra si mesmo**, e nenhuma reescrita de comentario o alcanca:
nada valida que as duas tabelas do mesmo documento sejam disjuntas.

## Custo estimado

**Muito baixo, e o conserto e um invariante de tres linhas:** as tabelas de Arquivos e de
Exclusoes de um `operacao.manifesto_contexto` tem de ser **disjuntas por caminho**.
`parseAssemblyManifest` (linhas 92 a 108) ja le as duas; comparar os conjuntos e uma operacao de
`Set`, e `INVALID_MANIFEST` ja existe como codigo de erro. `montar-contexto.js` ja recusa caminho
repetido **dentro** da tabela de Arquivos (`seen.has(requested)`, linha 153) — falta a mesma
recusa entre tabelas.

Caro, e e onde a tarefa derivada deve gastar o tempo: **decidir o que fazer com o bundle de
`T-063`, que esta concluido.** Ele nao se remonta — o digest esta no evento `000004` e a tarefa
fechou. A saida provavel e nota de clarificacao, pelo mesmo criterio de `AGENTS.md` 2.4 que
`OP-170` invoca para registro historico datado.

Ordem de grandeza: uma tarefa pequena para o invariante, mais a decisao sobre o registro ja
fechado.

## Critério de morte

A tarefa derivada **falha** se:

1. depois do invariante, montar um manifesto com o mesmo caminho nas duas tabelas **nao** for
   recusado — o que significaria que a validacao nao esta no caminho que os bundles percorrem;
2. o invariante recusar bundles legitimos ja montados: rodar a validacao contra os manifestos de
   montagem existentes tem de acusar **so** os casos reais de contradicao. Se acusar montagem
   sadia, o invariante esta errado e nao a montagem;
3. a medicao acima nao reproduzir — `bundle/arquivos/research/migracao/propriedade.md` de `T-063`
   ausente, ou a linha de Exclusoes ausente, caso em que alguem ja consertou.

## Busca de duplicata

| busca | achado |
|---|---|
| `OP-103` lida integralmente | mesmo arquivo, **alvo diferente**: comentario de codigo x contabilidade de teto, nao manifesto contra si mesmo. Nao e duplicata |
| `OP-095` | encerrada; tratou a contagem dupla de bytes, nao a coerencia das tabelas |
| `propriedade.md` em oportunidades abertas | `OP-103` e citacoes como fonte; nenhuma sobre coerencia interna do manifesto |
| `Exclusoes` em `research/oportunidades/` | `OP-117` (modulo ausente do bundle **e** das exclusoes) — o defeito **oposto e complementar**: la um arquivo nao esta em nenhuma das duas tabelas, aqui esta nas duas. Mesma familia de causa: nada compara as tabelas com o conteudo do bundle |
| `manifesto-montagem` em oportunidades | `OP-120` (validar.js resolve wikilink dentro de citacao verbatim) — sobre validacao do manifesto, mas outra regra |

## Decisão

**Encerrada em 2026-08-31.** Instrumentado o invariante em research/ferramentas/montar-contexto.js (parseAssemblyManifest): recusa (INVALID_MANIFEST) qualquer manifesto novo cujo caminho apareca em Arquivos E Exclusoes ao mesmo tempo. Testado: dispara sobre o manifesto real de T-063 (propriedade.md), NAO dispara sobre manifesto sadio recem-planejado (smoke test), suite completa 242/0 antes e depois. Levantamento no acervo: o mesmo padrao ocorre em 4 manifestos (T-049,T-063,T-086,T-091), todos concluidos (sem risco de quebrar tarefa em andamento -- 0 tarefas abertas hoje) e em TODOS os 4 o arquivo dito 'excluido' de fato estava no bundle, confirmando o defeito como sistemico. Nota de clarificacao anexada em research/tarefas/T-063/manifesto-montagem.md (AGENTS.md 2.4, registro historico nao reescrito) explicando a contradicao real: propriedade.md chegou por Wikilink automatico e entrou no bundle apesar da linha de Exclusoes dizer o contrario.
