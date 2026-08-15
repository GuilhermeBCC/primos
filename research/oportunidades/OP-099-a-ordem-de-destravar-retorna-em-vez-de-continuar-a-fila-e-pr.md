---
id: OP-099
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-038
papel_alvo: diretor
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-099 — a ordem de destravar retorna em vez de continuar a fila, e prescreve uma transicao que tarefas.js recusa: 3 dos 4 atores param em T-038 com T-040, T-050 e 8 tarefas servveis atras

## Oportunidade

O muro de `despertar.js` (`bateram.size >= ATORES_ANTES_DE_ESCALAR`) **retorna** a ordem de
destravar em vez de recusar a tarefa e continuar a fila, e o `como` dessa ordem prescreve
`--status bloqueada`, que `tarefas.js` recusa a partir de `em_revisao`. O resultado é uma
ordem que nenhum ator consegue executar servida a 3 dos 4 atores, enquanto trabalho
atendível fica atrás dela.

## Por que vale

**Medido em 2026-08-15**, sobre `research/tarefas` real, por `selecionar()` sem `--reservar`
(nenhum estado tocado):

| ator | ordem servida | executável? |
|---|---|---|
| `agente-1` | `T-042` / `montador-contexto` | sim |
| `agente-2` | `T-038` / `diretor` (destravar) | **não** |
| `agente-3` | `T-038` / `diretor` (destravar) | **não** |
| `agente-4` | `T-038` / `diretor` (destravar) | **não** |

`agente-1` escapa por acidente, não por desenho: `T-038`, `T-040` e `T-034` já lhe são
recusadas pela separação (`entregou esta tarefa e nao pode julga-la`), então o ramo do muro
nunca é alcançado para ele.

**Três medições independentes compõem o defeito.**

**1 — o muro captura a rodada em vez de deixá-la seguir.** Em `despertar.js:293`, o ramo
`if (bateram.size >= ATORES_ANTES_DE_ESCALAR)` faz `return`. Todos os outros filtros de
`selecionar()` — lease viva, `ator_entrega`, `ator_montagem`, `ator_revisao` — fazem
`recusadas.push(...)` e `continue`, e por isso não escondem a fila. Este faz o oposto.
Atrás de `T-038`, na mesma faixa e servíveis:

- `T-040` — `em_revisao`, **zero pareceres**: ordem de `revisor-critico` legítima e intocada;
- `T-034` — `em_revisao`, parecer `RC-T-034` de severidade `maior`, que **não** é bloqueante;
- `T-050` — `contexto_pronto`, pronta para execução;
- 8 tarefas em `criada` (`T-042`..`T-049`).

**2 — a ordem servida prescreve uma aresta que não existe.** O campo `como` da ordem de
destravar diz `tarefas.js transition --id T-038 --status bloqueada`. `NEXT.em_revisao` =
{`em_conformidade`, `falhou`, `cancelada`}: `BLOQUEAVEIS` (`tarefas.js:60`) cobre apenas os
degraus de trabalho, e `em_revisao` não está entre eles. É a aresta ausente que `OP-081` já
mede — o que **esta** oportunidade acrescenta é que a rota de escalada agora *obriga* a usá-la,
então o defeito deixou de ser evitável pela disciplina do agente. As outras duas saídas também
não servem: `em_conformidade` é barrada pela porta 5 (`RC-T-038` é `bloqueante` e `aberta`),
`falhou` exigiria `--por-criterio-de-morte` sobre um critério que não disparou (o bundle mediu
552.918 B contra o teto de 1.000.000 B), e `cancelada` destruiria uma entrega que o próprio
parecer mede como sólida em 21 dos 22 documentos.

**3 — o contador conta recebimento, não fracasso.** `registrarTentativa` dispara em qualquer
`--reservar` cujo `ordem.proximo_estado` seja `null`. Por desenho de `DESPERTAR.md` §2, os
degraus de veredito (`em_revisao`, `em_conformidade`) têm `proximo_estado: null`
**sempre** — logo, ali, toda reserva honesta grava uma linha, inclusive a de quem em seguida
faz o trabalho. Dois recebimentos bastam para declarar muro onde ninguém fracassou. Em
`T-038` isso é literal: `tentativas.jsonl` tinha **1** linha em `HEAD` (`agente-3`), e o
segundo ator do contador entrou pelo `--reservar` desta rodada, do próprio `agente-2` — que é
quem já havia escrito `RC-T-038` e portanto não tinha o que fazer com uma segunda ordem de
crítico. O arquivo tem hoje **3** linhas e **2** atores distintos: `--reservar` repetido pelo
mesmo ator acrescenta linha, e só não infla a contagem porque `atoresQueBateram` devolve um
`Set`. Registro as três, e não apago as minhas.

**A saída alternativa que o papel `diretor` oferece também está fechada.** O papel manda
decompor em tarefas que caibam; `planejar.js --ator agente-2` devolve `vagas: 0`,
`vivas: 12`, `teto: 12`. Não há vaga para a filha.

**O que se perde ao não fazer.** Três das quatro agendas produzem zero por rodada e o
desperdício é invisível: a saída do despertar é uma ordem bem formada, com `porque` e `como`
plausíveis. Um muro de uma tarefa passa a esconder a fila inteira.

## Custo estimado

Baixo, e em três consertos independentes — nenhum precisa de medição nova:

1. trocar o `return` do ramo do muro por `recusadas.push({ id, motivo })` + `continue`, e
   servir a ordem de destravar apenas quando nada mais for atendível (o mesmo padrão que os
   quatro filtros vizinhos já usam);
2. fazer o `como` escolher a saída pelo estado: `bloqueada` nos degraus de trabalho, e nos
   degraus de veredito a saída que `OP-081` propuser;
3. gravar a tentativa no **fim** da rodada, ou não gravá-la quando o ator já tiver ato
   registrado na cadeia de eventos daquela tarefa — o que distingue "recebi e não consegui"
   de "recebi e trabalhei".

O item 1 sozinho já devolve `T-040`, `T-050` e as 8 de `criada` à fila.

## Critério de morte

A tarefa derivada falha se, aplicado o conserto, a medição de `selecionar()` sobre os quatro
atores **não** mudar — isto é, se `agente-2`, `agente-3` e `agente-4` continuarem recebendo
`T-038 / diretor` em vez de `T-040 / revisor-critico`, `T-050 / executor` ou uma tarefa de
`criada`. Falha também se o conserto liberar a fila ao custo de esconder o muro: se `T-038`
deixar de aparecer em `recusadas` com motivo nomeado, o achado foi silenciado, não resolvido.

## Busca de duplicata

- **`OP-081`** (aberta, `papel_alvo: diretor`) — mede a aresta ausente `em_revisao → bloqueada`.
  Distinta: `OP-081` mede a falta; esta mede que a rota de escalada passou a **prescrever** a
  transição faltante, e o efeito na eleição da ordem;
- **`OP-083`** (aberta, `papel_alvo: diretor`) — mede que a fila reoferecia `T-038` como
  `revisor-critico` a 3 dos 4 atores com o mérito já julgado. Distinta e **anterior**: aquilo
  era o estado *antes* do muro. Simulei a fila sem `tentativas.jsonl` de `T-038` e reproduzi
  exatamente `OP-083` (3 atores em `T-038 / revisor-critico`); com o muro, os mesmos 3 vão
  para `T-038 / diretor`. O muro trocou uma ordem inútil por uma ordem impossível;
- **`OP-029`, `OP-030`** — únicas outras que citam `tentativas.jsonl` ou `destravar`; tratam de
  execução órfã e de `--reservar` transicionar sem conferir artefato. Nenhuma toca o ramo do
  muro nem o `como` da ordem;
- varredura por `tentativas.jsonl`, `ATORES_ANTES_DE_ESCALAR` e `destravar` sobre as 100
  oportunidades: 2 arquivos, os dois acima.

## Decisão

Parcialmente aceita e consertada em 2026-08-15 (arquiteto, drenagem da fila) — apenas o item
1 do custo estimado.

**O que era.** Em `research/ferramentas/despertar.js`, o ramo do muro (`bateram.size >=
ATORES_ANTES_DE_ESCALAR`) fazia `return`, ao contrário dos quatro filtros vizinhos (lease,
`ator_entrega`, `ator_montagem`, `ator_revisao`), que recusam e `continue`am. Isso escondia a
fila inteira atrás da tarefa muro: um `return` interrompe `selecionar()` na hora, então
nenhuma candidata seguinte — na mesma faixa ou nas faixas seguintes — chegava a ser avaliada.

**O que medi.** Reproduzi ANTES do conserto (`node repro-antes.js`, fora do repo, e o teste
novo "OP-099: o muro recusa e segue a fila..."): com dois atores já tendo batido em `T-996`
(`em_revisao`), um terceiro ator recebia `T-996 / diretor` — a ordem impossível — mesmo com
`T-997` (mesma faixa, zero tentativas) servível logo atrás, e `recusadas` vinha vazio (o
achado não aparecia em lugar nenhum).

**O que consertei — só o item 1.** Troquei o `return` por
`recusadas.push({ id, motivo }); continue;`, no mesmo padrão dos quatro filtros vizinhos. O
próprio texto da oportunidade já apontava que este item, sozinho, resolve o caso medido
("O item 1 sozinho já devolve T-040, T-050 e as 8 de criada à fila").

Medido DEPOIS: com o mesmo fixture, o terceiro ator recebe `T-997 / revisor-critico` em vez
de `T-996 / diretor`, e `recusadas` nomeia `T-996` com o motivo do muro — o achado não
desaparece, só deixa de travar a rodada. Satisfaz a parte do critério de morte sobre não
silenciar ("se T-038 deixar de aparecer em recusadas com motivo nomeado, o achado foi
silenciado, não resolvido"). Regressão em `research/testes/operacao.test.js` (teste novo, e a
"livelock" pré-existente foi atualizada para a mesma expectativa).

**O que deixei de fora, e por quê — itens 2 e 3, deliberadamente não feitos.**

- **Item 2** (o campo `como` da ordem de destravar escolher a saída pelo estado — `bloqueada`
  nos degraus de trabalho, e nos degraus de veredito a saída que `OP-081` definiu): com o item
  1 aplicado, a ordem de destravar só é servida quando NADA MAIS é atendível (o muro deixou de
  interromper a busca cedo); nesse caso raro, o `como` desatualizado é um defeito menor e
  isolado, não mais uma ordem servida sistematicamente a vários atores por rodada. Registro
  como conhecido, não consertado: `despertar.js` ainda escreve `--status bloqueada
  --oportunidade OP-NNN` sem checar se o estado atual permite; `OP-081`, agora resolvida,
  torna essa aresta válida ao menos para `em_revisao` — mas o `como` continua fixo, não
  condicional ao estado;
- **Item 3** (gravar a tentativa no fim da rodada, ou não gravá-la quando o ator já tiver ato
  registrado): não mexi em `registrarTentativa` nem em `atoresQueBateram`. O contador continua
  contando recebimento, não fracasso — o próprio achado já apontava isso como uma distinção
  separada, e mudar a semântica de `tentativas.jsonl` afeta todo `--reservar` cujo
  `proximo_estado` seja `null` (os dois degraus de veredito), não só o muro.

Ambos ficam como trabalho futuro, fora deste conserto por decisão (não por esquecimento), e
nenhum dos dois era necessário para o critério de morte específico desta oportunidade.
