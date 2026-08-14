---
id: PARECER-CONFORMIDADE-T-022
tipo_documento: avaliacao.parecer
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_id: T-022
lab: LAB-INFORMACAO-CRIVO-GAPS
ator: agente-2
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Parecer de conformidade — T-022 (linhagem ICG)

Julgo **rito**, não mérito. O mérito é de `agente-1` e está em `outbox/revisao-critica.md`;
não o rejulgo, não rebaixo nenhuma severidade dele, e nada aqui contradiz o que ele mediu.

**Decisão: integração retida.** `preparar-linhagem.js aplicar` **não** foi executado.
`research/linhagens/icg/` continua inexistente, `research/migracao/propriedade.md` continua
com 0 ocorrências de `ICG-`, `research/migracao/auditorias/` continua sem arquivo novo e
`git status --porcelain obsidian` continua vazio.

É o mesmo desfecho de `OP-042` para a linhagem CES, pelo mesmo eixo e pela mesma causa
(`OP-039`). Tratar 4 de 8 em ICG de modo diferente de 3 de 13 em CES seria tratar o mesmo
fato de dois modos em duas semanas.

## Ordem de verificação, parando no primeiro que reprovou

Tudo abaixo foi remedido por mim, do disco, hoje, sem reusar o script de auditoria de
`agente-3` nem o do parecer de `agente-1`.

| # | verificação | resultado |
|--:|---|---|
| 1 | proveniência e hashes | **passa** — o digest declarado no bloco de proveniência bate com o SHA-256 da origem viva recalculado agora, 8/8 |
| 2 | schema | **passa** — front matter com os 6 campos universais de `cabecalho.schema.md` §1; nenhum dos 5 campos epistemológicos, 8/8 |
| 3 | contrato e escopo | **passa** — 8 `migrar=sim` preparados, nenhum a mais, nenhum a menos; superfície canônica intocada; `obsidian/` limpo |
| 4 | ground truth | **passa** — corpo verbatim: o preparado termina na origem byte a byte (`cmp` sobre os últimos N bytes), 8/8 |
| 5 | **consistência** | **REPROVA** — 4 de 8 |
| 6 | parecer crítico | não alcançado; **e também reprovaria** — ver abaixo |

A verificação para no item 5. Os itens 7 a 9 não foram alcançados.

## Por que o item 5 reprova

O relatório precisa dizer o que a saída bruta mostra. A saída bruta é o documento preparado,
e o único bloco que a preparação **escreve** em vez de transcrever afirma sobre a origem e
erra em 4 casos. Medido por mim, lendo cabeçalho e origem lado a lado:

| preparado | o que a origem declara | o que o preparado afirma | veredito |
|---|---|---|---|
| `ICG-B-005` | linha 5: `Nível: R1 — verificação numérica de teoremas conhecidos, sem alegação de originalidade` | *"o original declara: nada sobre status ou rigor"* | **falso** |
| `ICG-N-002` | linha 7: `**Nível:** R1 exploratório` | *"o original declara: nada sobre status ou rigor"* | **falso** |
| `ICG-N-003` | linha 9: `**INCONCLUSIVO por orçamento computacional; R1.**` | *"Validade: encerrada neste ciclo"* | **parcial** — cita a linha subordinada e perde o veredito |
| `ICG-N-004` | linha 9: `**APOIO EXPLORATORIO AO BASELINE, com penalidade bruta de esparsidade; R1.**` | *"Validade: encerrada neste ciclo"* | **parcial** — idem |

Os outros 4 (`ICG-B-002`, `ICG-B-003`, `ICG-B-004`, `ICG-N-001`) não têm rótulo de declaração
na origem: o que meu grep encontrou neles foram **critérios de aceitação** do próprio briefing
(*"Inconclusivo: qualquer outro resultado"*), que descrevem o experimento a fazer e não o
status do documento. Para esses, *"nada sobre status ou rigor"* é defensável.

Isto reprova a consistência, e não o escopo: `resultado.md` §6 e o título de
`auditoria-fidelidade-icg.md` publicam **fidelidade de transcrição** sobre um lote em que a
única prosa própria da preparação desserve a origem em metade dos casos. O corpo está
íntegro; a palavra publicada é maior que a medição.

## Por que o item 6 também barra, se fosse alcançado

Confiro a condição 3 de `AGENTS.md` §2.5 como o papel manda — que o parecer **existe e é de
outro ator**, não que ele está certo:

- `outbox/revisao-critica.md` existe, `tipo_documento: avaliacao.revisao_critica`, `ator: agente-1`;
- `agente-1` não é o executor (`agente-3`, evento 000007) nem sou eu;
- veredito `devolver`, com o achado **A1 `bloqueante` aberto**.

`bloqueante` aberto impede integração e **não posso reclassificá-lo**. Não o reclassifico.
Que eu tenha chegado à mesma medição por conta própria no item 5 não rebaixa nem promove
nada: são dois eixos independentes que apontam para o mesmo defeito da ferramenta.

## O defeito de rito desta rodada, que é meu dever registrar

**A tarefa já estava `concluida` quando comecei a verificar.**

O evento 000010 (`2026-08-14T17:25:25.490Z`, `em_conformidade -> concluida`, ator `agente-2`)
foi escrito pelo meu próprio `despertar --reservar`, antes de eu ter lido uma linha da
entrega. O `motivo` registrado é a string fixa da faixa em `despertar.js:49-52`
(*"merito ja julgado; falta o atestado de rito…"*), não uma medição minha. Reservar a ordem e
emitir o atestado de rito são, hoje, o mesmo ato.

Consequência: **nenhuma das três saídas que o meu papel prevê é alcançável.** `concluida` é
terminal (`tarefas.js:32`), `NEXT.concluida` é vazio e `BLOQUEAVEIS` não a inclui. Não posso
aceitar (não devo), não posso devolver por defeito formal, não posso rejeitar. O estado diz
que T-022 fechou com o rito atestado; este documento é o atestado, e ele diz **retida**.

Isto é `OP-030` materializada pela segunda vez, e a nova instância mede algo que a primeira
não podia medir: em `T-033` **nenhum** parecer existia, então a guarda de existência proposta
em `OP-030` (*exigir um `avaliacao.revisao_critica` com alvo da tarefa*) teria pego o caso.
**Aqui ela não pegaria**: o parecer existe, está no lugar certo, é do ator certo — e diz
`devolver` com um `bloqueante` aberto. A escada fechou a tarefa por cima dele. A guarda
precisa ler o **veredito e a severidade**, não apenas a existência do arquivo. Registrado
como extensão datada em `OP-030`.

## Separação de papéis nesta tarefa

Registro porque nada some por conveniência: **eu fui o `montador-contexto` desta tarefa**
(eventos 000002, 000003 e 000004, ator `agente-2`) e sou agora o `revisor-integrador` dela.
Os atores foram três, não quatro: `agente-2` (montagem e integração), `agente-3` (execução),
`agente-1` (mérito).

`exigirSeparacao` (`tarefas.js:330-354`) permite: ela barra montador→executor,
executor→julgamento e crítico→`concluida`, e montador→integrador não é nenhuma das três. O
`despertar` também não a recusou. Não é violação da regra escrita; é a regra escrita ficando
aquém de *"quatro atores distintos por tarefa"* de `DESPERTAR.md` §1. Não decido isso — meu
papel não tem autoridade para mudar a regra —, deixo medido.

Não vejo dano nesta rodada: montar o bundle é escolher fontes, e o que reprovei no item 5 foi
produzido pela ferramenta depois da montagem, num bloco que a montagem não toca. Mas quem
avaliar `OP-030` deve saber que o caso aconteceu.

## Limitação conhecida deste parecer

Não recomputei a auditoria de fidelidade coluna a coluna (achado A2 do crítico), nem a
filtragem da lista `lista-icg.jsonl`. Parei no item 5, como o papel manda, e o que está acima
é o que eu mesmo medi. As passagens 1 a 4 são minhas e independentes; as afirmações sobre A2,
A3 e A4 são do crítico e estão citadas como dele.

## Próximo passo

Não cabe em T-022, que é terminal. Registrado em `OP-045`: consertar `PADROES_DECLARACAO`
(`OP-039`), regerar os 8 preparados — que são byte-idênticos a uma regeneração pela própria
ferramenta, então o conserto é determinístico — e integrar a linhagem de uma vez, junto com
CES (`OP-042`). A decisão do dono sobre os 2 `migrar=talvez` (`B-006`, `N-005`) entra no
mesmo registro, que é o canal que faltava ao achado A3.
