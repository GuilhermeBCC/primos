---
id: OP-785
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-198
criado_em: 2026-09-25
atualizado_em: 2026-10-01
---

# OP-785 — T-198: outbox recebeu escrita sem evento durante a lease de agente-1 (tabelas/tentativa-lean.txt; outbox/.lean-work dado como removido e presente no disco)

## Oportunidade

Proposta do executor de T-198 (`outbox/propostas.md`, entrada 2), confirmada por `agente-4`
como `revisor-critico` via `propor.js confirmar --aceitar 1,2`, com uma medição acrescentada.

Afirmação falseável: a claim lease de execução não impede que outro processo escreva na
outbox da tarefa, e essa escrita não deixa evento. Em T-198:

- `outbox/tabelas/tentativa-lean.txt` (mtime 2026-09-24 23:35 -03:00, `ls -la`) apareceu
  durante a lease de `agente-1`, que declara não ser o autor (`resultado.md` §0);
- `resultado.md` §0 afirma que `outbox/.lean-work/` "não existe mais no disco" (medido pelo
  executor em 2026-09-25T06:41Z [relato: resultado.md §0]), mas em 2026-09-25T06:48:19Z
  (`date -u -Iseconds` seguido de `ls -d outbox/.lean-work`) o diretório está presente
  (`ls -la outbox/.lean-work`: `Attempt.lean` 23:34, `Discovery.lean` 23:33, `.lake/build/`),
  e entrou no git pela primeira vez no autocommit `1012a7c3` (03:41:53 -03:00,
  `git log -- .../Attempt.lean`). Ou o executor mediu errado, ou o diretório voltou depois
  da medição; nenhum evento de T-198 registra nenhuma das duas coisas (`ls eventos/`);
- `outbox/codigo/verifica-c3.js` foi modificado (refatoração para `main()` + `module.exports`)
  no autocommit `ef1253f7` (06:44:35Z), 5 s depois do evento `000007` de entrega
  (`criado_em: 2026-09-25T06:44:30.624Z`); a saída continua byte a byte igual a
  `tabelas/verifica-c3.tsv` (`diff` após `tr -d '\r'`), mas o autor não está registrado.

## Por que vale

O revisor julga a outbox como entregue pelo executor. Arquivo de autoria desconhecida na
outbox torna a proveniência ambígua; aqui nenhum deles sustenta a prova, mas em outra tarefa
poderia sustentar.

## Custo estimado

Médio: comparar a árvore da outbox no evento de entrega contra a de cada transição
(`sha256` por arquivo no evento), ou gravar o inventário da outbox no evento `resultado_entregue`.

## Critério de morte

Morre se se mostrar que as três escritas são do próprio executor dentro da lease (por exemplo,
transcrito da sessão de `agente-1`), caso em que o defeito é de relato, não de isolamento.

## Busca de duplicata

`grep -rlE "lease.*escrita|escrita.*lease" research/oportunidades/*.md`: vizinhas `OP-376`
(execução paralela de T-104), `OP-695` (lease expirou com sessão viva), `OP-704` (duas sessões
do mesmo ator). Nenhuma trata de escrita sem evento na outbox detectada pelo revisor; esta pode
ser o mesmo mecanismo de `OP-695`/`OP-704` e o triador decide se funde.

## Decisão

**Aceita pelo planejador em 2026-10-01 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

O que sustenta a aceitação é a lacuna de proveniência, não a atribuição das três escritas: `grep -n outbox_sha256 research/ferramentas/tarefas.js` mostra a fotografia inteira da outbox gravada só em `devolvida` (linha 1408), então escrita na outbox **depois** de `resultado_entregue` não é detectável por evento. Menor conserto nomeado: gravar `outbox_sha256` também em `resultado_entregue` e conferi-lo na entrada de `em_conformidade` (o molde é `outbox_codigo_sha256`, de `OP-716`). **Critério de morte proposto para a tarefa derivada** (o desta OP mede atribuição por transcrito, que o fluxo não alcança): *falha se, em fixture, um arquivo acrescentado ou alterado na outbox depois de `resultado_entregue` chegar a `concluida` sem recusa nem registro.* Ressalva sobre a terceira evidência (leitura, não medição): o commit `ef1253f7` 5 s depois do evento 000007 não prova escrita posterior à entrega — o autocommit só data o commit, e o portão `CODIGO_SEM_INTERFACE` teria exigido o `module.exports` **antes** da transição. Toca `research/ferramentas/tarefas.js`, que carrega 2 âncoras (`grep -a -o 'arquivo: "[^"]*"' research/ferramentas/catraca-normativa.js | sort | uniq -c`) e cobra quórum de nível 3. A tarefa derivada deve nascer **depois** de `T-210` fechar: `T-210` (criada em 2026-10-01, `OP-773`/`OP-798`) edita o mesmo arquivo vivo, e duas tarefas simultâneas sobre arquivo ancorado se acusam mutuamente na fotografia `ancorados_sha256`.

Seis perguntas: (1) vivo para a lacuna, fraco para a atribuição; (2) morte reescrita no escopo do conserto; (3) fixture produzível; (4) `OP-695` (aceita) é lease expirada com dois atores, `OP-704` foi recusada — mecanismo vizinho, conserto distinto; (5) nomeado acima; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
