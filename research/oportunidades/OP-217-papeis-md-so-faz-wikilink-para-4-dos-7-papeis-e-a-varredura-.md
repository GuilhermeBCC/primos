---
id: OP-217
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-070 (agente-2, montador-contexto)
papel_alvo: montador-contexto
criado_em: 2026-08-19
medido_em:
  - AGENTS.md@8981c1de132b
  - research/MANIFESTO.md@bd653976788a
  - research/governanca/PAPEIS.md@e2d66730edf5
  - research/tarefas/T-070/bundle/arquivos/research/governanca/PAPEIS.md@e2d66730edf5
  - research/tarefas/T-070/bundle/arquivos/research/governanca/papeis/agente-cientifico.md@9307acc851c8
  - research/tarefas/T-070/bundle/arquivos/research/governanca/papeis/curador.md@8300a069361c
  - research/tarefas/T-070/bundle/arquivos/research/governanca/papeis/diretor.md@590023eadeed
  - research/tarefas/T-070/bundle/arquivos/research/governanca/papeis/planejador.md@bda68d6995a3
  - research/tarefas/T-070/bundle/arquivos/research/governanca/papeis/revisor-critico.md@d4ce2958c6c5
  - research/tarefas/T-070/bundle/arquivos/research/governanca/papeis/revisor-integrador.md@6d1db5e8a034
  - research/tarefas/T-070/bundle/papel.md@c73665c8b2c3
atualizado_em: 2026-08-25
---

# OP-217 — PAPEIS.md so faz wikilink para 4 dos 7 papeis, e a varredura do montador nunca alcanca revisor-integrador, montador-contexto nem agente-cientifico: em 70 bundles montados o papel do integrador aparece em 1

## Oportunidade

`planContext` alcanca documento de papel por duas portas so: o papel **da tarefa**
(`rolePath = research/governanca/papeis/${role}.md`, montar-contexto.js) e a varredura de
wikilink a partir das fontes ja enfileiradas. `research/governanca/PAPEIS.md` — o unico
documento normativo que enumera os papeis, e que entra em todo bundle por wikilink de
`research/MANIFESTO.md` — faz wikilink para **4 dos 7** (o comando abaixo evita de proposito a grafia literal de wikilink: escrita aqui, validar.js a resolveria como link real — OP-120):

```
grep -o "papeis/[a-z-]*\.md" research/governanca/PAPEIS.md | sort -u
papeis/curador.md
papeis/diretor.md
papeis/planejador.md
papeis/revisor-critico.md
```

Faltam `agente-cientifico.md`, `montador-contexto.md` e `revisor-integrador.md`. Os tres so
chegam a um bundle quando sao o papel **daquela** tarefa. Nao ha excecao registrada nem
referencia nao resolvida: a varredura devolve OK, porque o link nunca existiu.

## Por que vale

Contado sobre os 70 bundles montados no repositorio:

```
for p in agente-cientifico montador-contexto revisor-integrador planejador curador diretor revisor-critico; do
  n=$(ls -d research/tarefas/T-*/bundle/arquivos/research/governanca/papeis/$p.md 2>/dev/null | wc -l); echo "$p: $n"; done
```

| papel | bundles que o congelam | por que |
|---|--:|---|
| revisor-critico | 40 | wikilink de PAPEIS.md + papel da tarefa |
| planejador | 31 | wikilink de PAPEIS.md |
| curador | 31 | wikilink de PAPEIS.md |
| diretor | 31 | wikilink de PAPEIS.md |
| agente-cientifico | 29 | **so** papel da tarefa |
| montador-contexto | 12 | **so** papel da tarefa |
| revisor-integrador | **1** | **so** papel da tarefa (T-069) |

O buraco nao e uniforme: ele cai exatamente sobre o papel que **decide** as arestas de saida
do julgamento. `T-070` — cuja unica materia e a aresta de devolucao do `revisor-integrador` —
receberia, pela montagem automatica, `revisor-critico.md`, `diretor.md`, `planejador.md` e
`curador.md`, e **nao** o documento do integrador. Esta montagem o acrescentou a mao; as
outras 69 nao tiveram quem o fizesse.

O custo e o mesmo que `OP-027` mediu por outro caminho: o executor conclui a partir do que o
bundle contem, e o que o bundle nao contem nao aparece como lacuna — aparece como ausencia
de assunto.

## Custo estimado

Baixo. Uma linha por papel faltante em `PAPEIS.md` (os tres arquivos existem, tem `id` valido
e parseiam), e a varredura de wikilink passa a alcanca-los sem tocar em
`montar-contexto.js`. Custo em bytes: `agente-cientifico.md` 7.484 B, `revisor-integrador.md`
7.583 B, `montador-contexto.md` 4.623 B — 19.690 B, 2,0% do teto de 1.000.000 B, e so onde
ainda nao entram por serem o papel da tarefa.

O que a torna cara e a alternativa: enumerar os sete no codigo criaria a lista paralela que o
proprio `montar-contexto.js` recusa em `saidasDoPapel` (*"uma lista paralela no codigo
divergiria dele na primeira edicao"*).

## Critério de morte

Falha se, depois do conserto, um `montar-contexto.js plan` de tarefa cujo papel **nao** seja
nenhum dos tres nao produzir os tres caminhos na tabela `## Arquivos`. Falha tambem se o
plano passar a exceder o teto de 1.000.000 B em qualquer tarefa que hoje monta abaixo dele.

## Busca de duplicata

Buscado `grep -ril "revisor-integrador" research/oportunidades/*.md` (21 achados) e
`grep -ril "PAPEIS.md" research/oportunidades/*.md` (3 achados). Nenhum mede a cobertura de
wikilink de `PAPEIS.md`. Os tres mais proximos, e por que sao outra coisa:

- **OP-143** — `bundle/papel.md` e ponteiro de 312 B, e o papel integral so chega por
  `arquivos/`. Trata do papel que **esta** no bundle; esta trata dos tres que nunca estao;
- **OP-096** — `revisor-integrador.md` lista `return_for_formal_fix` sem aresta na maquina.
  Divergencia norma x codigo, nao alcance de montagem;
- **OP-176** — `AGENTS.md` nao passa pelas tres portas do resolvedor. Mesma classe (norma que
  nao chega ao bundle), causa diferente: la o resolvedor recusa o caminho, aqui o link nunca
  foi escrito.

## Decisão

**Encerrada em 2026-08-25, junto da aposentadoria de `montador-contexto`.** A migração já
ligara `agente-cientifico` e o papel aposentado; faltava somente o contrato do
`revisor-integrador`, agora referenciado na seção 6 de `PAPEIS.md`.

Um `planContext` descartável de tarefa `agente-cientifico` mediu sete documentos de papel
alcançados: os seis papéis vivos e o registro aposentado do montador; o resultado contém
`research.papel.revisor-integrador.v1`. O maior bundle histórico medido pelo comando de
varredura tem 936.164 bytes (`T-041`); somar conservadoramente os 8.993 bytes do contrato do
integrador resulta em 945.157, ainda abaixo do teto de 1.000.000. Essa soma é uma margem
conservadora, não uma remontagem retroativa.
