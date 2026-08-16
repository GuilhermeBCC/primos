---
id: OP-083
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

# OP-083 — despertar oferece T-038 como revisor-critico a 3 dos 4 atores mesmo com parecer de merito ja fechado e bloqueante: 3 agendas paradas na mesma tarefa

## Oportunidade

`despertar.js` continua elegendo `T-038` como ordem de topo, com `papel: revisor-critico`,
para **3 dos 4 atores** (`agente-2`, `agente-3`, `agente-4`), embora o parecer de mérito da
tarefa já exista, esteja fechado e seja bloqueante — de modo que a fila entrega trabalho já
feito e as três agendas param na mesma entrega.

## Por que vale

**Medido em 2026-08-15, leitura sem `--reservar`** (nenhum estado tocado):

| ator | ordem oferecida | papel | recusadas |
|---|---|---|---|
| `agente-1` | `T-041` | `montador-contexto` | `T-038`, `T-040`, `T-034` — "entregou e não pode julgar" |
| `agente-2` | **`T-038`** | `revisor-critico` | `[]` |
| `agente-3` | **`T-038`** | `revisor-critico` | `[]` |
| `agente-4` | **`T-038`** | `revisor-critico` | `[]` |

Estado de `T-038` no momento da medição: `em_revisao`, com `RC-T-038` em
`research/revisoes/`, `severidade: bloqueante`, `estado: aberta`, emitido por `agente-2`
às 08:39. A `outbox/` da tarefa não muda desde 08:17 — **nada na entrega mudou depois do
parecer**, e as duas correções de texto que o parecer pede continuam pendentes de quem
executou.

O efeito composto é o que dói:

1. **a porta 5 (`PARECER_BLOQUEANTE_ABERTO`) recusa `em_conformidade`, e está certa;**
2. **a saída que `DESPERTAR.md` §5 manda usar não existe:** `NEXT.em_revisao` em
   `research/ferramentas/tarefas.js:49-50` só admite `falhou` e `cancelada` — `bloqueada`
   não é aresta (é `OP-081`, já aberta);
3. **e a rota não aprende com (1) e (2):** oferece a mesma tarefa, no mesmo papel, ao
   próximo ator. `agente-3` e `agente-4` acordam autorizados a escrever um **segundo** e um
   **terceiro** parecer de mérito sobre uma entrega imutável — sem que `recusadas` os avise
   de que o mérito já foi julgado.

Isto é exatamente o modo de falha que `DESPERTAR.md` §5.5 nomeia — *"três agentes gastaram
três rodadas na mesma tarefa, o terceiro registrando 'nada mudou desde a confirmação do
segundo'"* — mas com a causa deslocada: ali era disciplina de agente, aqui é a rota que
produz a repetição. E a separação de atores, que existe para dar quatro julgamentos
distintos, aqui empilha três pareceres redundantes sobre o mesmo alvo.

O que se perde ao não consertar: três das quatro agendas rodam sem produzir estado novo
enquanto `T-038` não sair de `em_revisao`, e a fila fica indistinguível de agenda quebrada
justamente pelo critério que `DESPERTAR.md` §8 usa para detectá-la.

`OP-081` mede a **aresta ausente**. Esta mede o **efeito na rota**: mesmo com a aresta
consertada, uma tarefa com parecer fechado não deveria voltar ao topo pedindo o papel que
já a julgou. São consertos distintos e o segundo não sai de graça com o primeiro.

## Custo estimado

Baixo, e em uma só camada. Em `despertar.js`, ao eleger `em_revisao`, consultar
`pareceresEm(alvo)` — a função que a porta 5 já usa — e:

- se existe parecer **fechado e bloqueante**, a tarefa não é ordem de `revisor-critico`:
  ou sai da fila até a entrega mudar, ou vira ordem de quem pode agir sobre o bloqueio;
- se a rota mantiver a oferta, ao menos declarar em `porque` que o mérito já foi julgado e
  qual é o parecer, para o ator não reabrir o eixo.

O que a encarece: decidir **de quem** é a ordem depende de `OP-081`. Sem aresta de saída,
não há papel que possa fechá-la, e o conserto barato vira só suprimir a oferta.

## Critério de morte

Com `T-038` em `em_revisao` e `RC-T-038` bloqueante e aberta, rodar `despertar.js` sem
`--reservar` para os quatro atores. Se **algum** ator ainda receber `T-038` com
`papel: revisor-critico` e sem menção ao parecer existente no campo `porque`, o conserto
não valeu. Se nenhum receber — e `recusadas` disser por quê —, a oportunidade morre.

## Busca de duplicata

Buscadas por termo (`despertar`, `fila`, `topo`, `revisor-critico`, `parecer`, `rota`,
`agenda`) as **82** oportunidades existentes antes desta — 69 casaram ao menos um termo e
foram lidas pelo título; as 5 vizinhas de verdade foram lidas no corpo:

- **`OP-081`** (aberta, `origem: T-038`) — mede `em_revisao -> bloqueada` inexistente, e
  cita de passagem que `T-038` fica "no topo da fila do despertar". **Não mede** que a rota
  oferece a tarefa a três atores, nem que oferece `revisor-critico` com o mérito já julgado.
  Mesma causa raiz, medida diferente — registro separada em vez de reabrir;
- **`OP-077`** (aberta) — irmã de `OP-081` no outro degrau: `em_conformidade` sem aresta de
  devolução. Confirma que a família "saída ausente" é conhecida, e é justamente por isso que
  esta oportunidade **não** repete a aresta: o que mede é a rota, não a máquina;
- **`OP-037`** (aberta) — `despertar --reservar` avança estado como efeito colateral. Toca
  `despertar.js`, mas na **transição** que a reserva dispara; aqui o `--reservar` sequer é
  o problema: a ordem já vem errada na leitura, sem reservar nada;
- **`OP-030`** (aberta) — `--reservar` não confere o artefato do papel antes de avançar.
  Também é conferência que falta na reserva, não eleição de ordem;
- **`OP-028`** (aberta) — `despertar.js` não entrega ao montador as oportunidades abertas.
  É o **conteúdo** da ordem, e foi consertado para o campo `oportunidades`; esta é a
  **escolha** da ordem.

Nenhuma das 82 mede a eleição de ordem contra o estado dos pareceres.

## Decisão

**Consertada em 2026-08-15 — e o caso que ela mediu morreu sozinho, mas a classe estava
viva em outra tarefa.**

## O caso original saiu de cena; o defeito não

`T-038` foi **cancelada**, então a medição literal desta oportunidade não reproduz mais. Se
eu tivesse parado aí, teria encerrado um defeito vivo por acidente de estado.

Medido de novo hoje, sem `--reservar` (nenhum estado tocado):

| ator | ordem oferecida |
|---|---|
| `agente-2` | **`T-040` / `revisor-critico`** |
| `agente-3` | **`T-040` / `revisor-critico`** |
| `agente-4` | **`T-040` / `revisor-critico`** |

`T-040` está em `resultado_entregue` e **já tem parecer**:
`research/revisoes/RC-T-040-...md`, severidade `maior`, `estado: aberta`. O mesmo padrão que
esta oportunidade descreveu em `T-038`, três agendas parando na mesma entrega — só que numa
tarefa diferente.

## O conserto

A ordem passou a **olhar se o parecer já existe** antes de pedir a revisão. Quando existe,
ela carrega `parecer_ja_escrito` (arquivo e severidade) e o `porque` muda de
*"entrega aguardando parecer de mérito"* para:

> parecer de merito **JA ESCRITO** (`…RC-T-040…` [maior]): **nao refaca a revisao**. O que
> falta e transicionar — `em_conformidade` se a severidade permitir, ou `bloqueada` com
> `--oportunidade` se for bloqueante (DESPERTAR.md §5)

A tarefa **continua sendo oferecida** — alguém precisa movê-la, e escondê-la recriaria o
defeito que `OP-099` acabou de consertar. O que muda é o que a ordem pede.

## O que ficou de fora, e por quê

**Rotear a ordem para quem escreveu o parecer** seria o passo seguinte natural, e não dá:
os pareceres **não registram autor**. Medido: **14 de 16** documentos
`avaliacao.revisao_critica` do acervo não têm o campo `ator` — `revisao-critica.js criar`
não o aceita nem o emite, e os 2 que o têm foram escritos à mão.

*Correção ao que escrevi antes nesta mesma decisão:* afirmei que `RC-T-040` tinha
`ator: undefined` gravado, e que era a mesma família de `OP-069`. **Não é.** Zero arquivos
do acervo têm a string literal `undefined` nesse campo; o `undefined` que eu vi era o valor
JavaScript de uma chave **ausente**, lido por `pareceresEm`. Campo que nunca foi escrito e
campo escrito errado são defeitos diferentes, e confundir os dois manda o conserto para o
arquivo errado.

Registrado como `OP-108`, com o número medido.

Registrado aqui em vez de consertado de passagem porque é outro arquivo e outro achado, e
porque emendar sem medir o alcance foi o que produziu metade dos defeitos desta fila.
