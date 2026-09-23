---
id: OP-679
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-123
papel_alvo: revisor-integrador
criado_em: 2026-09-08
atualizado_em: 2026-09-23
---

# OP-679 — nenhuma guarda confere que entrega REMONTADA continue coerente com o bundle que ela declara aceitar: RES-T-123 secao 0 aceita bundle:52831421/dcc680e2/42 arquivos e a pasta tem bundle:48d5466a/a1829399/44, com o id novo ausente do documento inteiro

## Oportunidade

Quando uma tarefa e **remontada** depois de ja ter `resultado.md` escrito, o bundle na pasta e
substituido e **nada confere** que a secao de aceite do resultado ainda descreva o bundle que
esta ali. Uma guarda em `validateDeliveryReady` que compare o `bundle_id` de
`bundle/manifesto.md` com o que `outbox/resultado.md` declara aceitar — barrando, ou ao menos
exigindo errata datada, quando divergem — fecharia o buraco.

**Medido em `T-123`, na reentrega de 2026-09-08:**

| | o que `resultado.md` secao 0 declara | o que esta na pasta |
|---|---|---|
| `bundle_id` | `bundle:52831421-7d20-4345-9441-0ec62e536b88` | `bundle:48d5466a-0110-4d85-8b59-fe0a223dcdf5` |
| `contexto_sha256` | `dcc680e223eba8db...` | `a1829399301a005b...` (LF) / `098b2bd2fd6d15bd...` (bruto) |
| arquivos | 42 | 44 (`find bundle/arquivos -type f`) |
| quem montou | *"eu, `agente-3`, montei este bundle e o executei"* | `agente-1`, evento `000016` |

`grep '48d5466a' outbox/resultado.md` devolve **zero linhas**: o id do bundle que a entrega
realmente carrega nao esta escrito em lugar nenhum dela.

**A entrega passou o portao assim mesmo** e chegou a `em_revisao`.

## Por que vale

**Ganho concreto:** a pergunta 10 do `revisor-critico` (*"a selecao de fontes exclui algo que
mudaria a conclusao?"*) parte da secao de aceite. Se ela nomeia um `contexto_sha256` que nao
existe mais na pasta, o auditor perde o ponto de partida e tem de descobrir sozinho, por evento,
qual bundle vale. Nesta rodada eu consegui fazer a pergunta 10 lendo o `prova-contexto.md` novo —
mas por sorte de as exclusoes nao terem mudado, nao por a entrega ter dito.

**O que se perde ao nao fazer:** remontagem e um caminho normal (montar virou etapa 0 do
executor, `PAPEIS.md` §8) e toda tarefa devolvida depois de entregue passa por ele. O defeito
nao e de `T-123`: e da forma. Cada remontagem futura produz uma entrega cuja proveniencia
declarada aponta para um bundle que ja nao esta la, e nenhum ator e avisado.

**Contraste que mostra que a exigencia e razoavel:** nesta mesma rodada o `diretor` fez da errata
datada uma **condicao** da autorizacao para tocar o `.js`, e o executor a cumpriu com rigor —
dois digests, linhas, bytes, reexecucao conferida. O bundle tem exatamente a mesma forma (um
aceito, um em disco) e nao recebeu nada. O cuidado existe; falta o gancho que o dispara.

## Custo estimado

**Baixo.** A comparacao e de duas strings: o `bundle_id` do `manifesto.md` da pasta contra o
primeiro `bundle:...` que aparece em `outbox/resultado.md`. Cabe em `validateDeliveryReady`
(`research/ferramentas/tarefas.js`), junto dos portoes que ja rodam ali.

**O que a torna cara, se ficar cara:** decidir o **efeito**. Barrar a transicao pune entrega cuja
secao 0 e registro historico legitimo da aceitacao original — que nao se reescreve. O desenho
provavelmente certo e exigir que o `bundle_id` **em disco** apareca em algum lugar do
`resultado.md` (a errata basta), e nao que a secao 0 seja reescrita. Essa escolha e a unica parte
que exige discussao.

## Critério de morte

Se, varrendo todas as tarefas que passaram por **remontagem depois de ter `resultado.md`**
escrito, `T-123` for o **unico** caso em que o `bundle_id` em disco nao aparece no `resultado.md`,
entao nao ha classe: e um lapso de uma rodada, o conserto e a errata daquela entrega, e a guarda
nao se paga. A oportunidade **morre**.

## Busca de duplicata

Busquei `remont` no corpo de `research/oportunidades/*.md` (10 arquivos com ocorrencia) e li os
titulos dos candidatos proximos. O mais perto e **`OP-592`** — *"fonte congelada em bundle nao
sabe que a origem recebeu errata depois da montagem"* —, e ela e o **espelho**, nao a mesma
coisa: la a copia congelada **envelhece** em relacao a origem viva; aqui a origem congelada foi
**refrescada** e a **entrega** nao acompanhou. `OP-113` (*fonte legada viva muda entre plan e
build*) e sobre a janela dentro da montagem, nao sobre o descasamento entre bundle e resultado ja
escrito. `OP-101` e `OP-175` sao de montagem/manifesto e nao tocam a secao de aceite do
resultado. **Nenhuma duplicata.**

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: duplicata de `OP-601`.** As duas medem que o `bundle_id` declarado em `outbox/resultado.md` nunca é comparado com o `bundle/manifesto.md` no disco. `OP-601` mede a família (4 de 14 entregas, 3 de 16 congelamentos) e está `aceita` nesta rodada com a guarda na mesma porta (`validateDeliveryReady`). `RES-T-123` é mais um caso da contagem dela, o da remontagem.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
