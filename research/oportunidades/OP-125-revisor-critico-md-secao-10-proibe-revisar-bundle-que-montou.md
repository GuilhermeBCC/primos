---
id: OP-125
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-042, ordem de revisor-critico entregue a agente-1 que montou o proprio bundle
papel_alvo: revisor-critico
criado_em: 2026-08-16
atualizado_em: 2026-08-24
---

# OP-125 — revisor-critico.md secao 10 proibe revisar bundle que montou, mas DESPERTAR secao 1 e tarefas.js permitem critico igual a montador

## Oportunidade

Tres documentos dizem coisas diferentes sobre a mesma combinacao de papeis. `research/governanca/papeis/revisor-critico.md` secao 10 lista entre os "Nunca": *"revisar entrega que produziu ou bundle que montou"* — proibicao sem qualificacao. `research/governanca/DESPERTAR.md` secao 1 diz o oposto: *"o montador **pode** coincidir com o critico ou com o integrador, por decisao deliberada e nao por lacuna (`PAPEIS.md` secao 9)"*. E `research/ferramentas/tarefas.js` (funcao `exigirSeparacao`, linhas 374-400) implementa quatro exclusoes — `executor != montador`, `critico != executor`, `integrador != executor`, `integrador != critico` — e **nenhuma** delas exclui `critico == montador`.

## Por que vale

Medido em ato: nesta rodada `despertar.js --ator agente-1 --reservar` entregou a `agente-1` a ordem `revisor-critico` sobre `T-042`, e os eventos 000002-000004 de `research/tarefas/T-042/eventos/` registram `agente-1` como o ator que levou a tarefa a `contexto_pronto` — ou seja, o montador do proprio bundle que agora deve criticar. O ganho concreto e que a divergencia e **decidivel e barata**: ou a secao 10 ganha a qualificacao que `DESPERTAR.md` secao 1 ja escreveu, ou `exigirSeparacao` ganha a quinta exclusao e `DESPERTAR.md` secao 1 e corrigido. O que se perde ao nao fazer: um agente que siga o arquivo de papel ao pe da letra — que e exatamente o que `DESPERTAR.md` secao 3 manda fazer, *"nao procure norma fora dele"* — conclui que nao tem autoridade e bloqueia uma tarefa que o fluxo considera servivel, gastando a rodada. O inverso tambem: um agente que siga o `DESPERTAR.md` emite parecer que o proprio arquivo de papel dele chama de proibido. **Nenhuma leitura e detectavel sem abrir os tres arquivos**, e a secao 3 do `DESPERTAR.md` instrui a nao abrir os outros dois.

## Custo estimado

Baixo. E uma linha de texto num dos dois documentos de governanca, ou uma condicao em `exigirSeparacao`. Nao envolve matematica, corpus nem legado. O que a tornaria cara e so a decisao de qual das duas normas vale — que e do dono, nao de quem executa.

## Critério de morte

Reler a secao 10 de `research/governanca/papeis/revisor-critico.md` e a secao 1 de `research/governanca/DESPERTAR.md`. Se a proibicao da secao 10 for lida sem divergencia — por exemplo se "bundle que montou" ali significar algo mais estreito que o ator gravado em `contexto_pronto`, ou se existir na secao 9 de `PAPEIS.md` uma qualificacao que reconcilie as duas —, entao nao ha divergencia, e o registro fica como leitura errada de quem abriu esta oportunidade.

## Segunda medição — 2026-08-19, `T-067`, e o critério de morte foi respondido

O critério de morte acima pergunta se existe na seção 9 de `PAPEIS.md` uma qualificação que
reconcilie as duas normas. **Existe uma qualificação, e ela não reconcilia — agrava.** Lida hoje,
`PAPEIS.md` §9 diz as duas coisas, e a contradição é *interna à própria seção*:

```
Um mesmo agente nunca ocupa dois papeis na MESMA tarefa. Em tarefas diferentes, pode.
[dois paragrafos abaixo, no mesmo capitulo:]
Montador != critico e montador != integrador NAO sao impostas. E decisao declarada:
exigi-las num quadro pequeno de atores deixaria tarefa sem quem a movesse.
```

Ou seja: o placar não é 2 contra 1, é **3 contra 1 mais uma contradição interna**. A favor de
permitir: `DESPERTAR.md` §1 (com o *porquê* escrito), `PAPEIS.md` §9 parágrafo das exclusões, e
`tarefas.js` `exigirSeparacao`. Contra: `revisor-critico.md` §10, e a frase geral do próprio
`PAPEIS.md` §9. **O critério de morte não matou o achado.**

**Recorrência medida em ato.** Em 2026-08-19, `despertar.js --ator agente-2 --reservar` entregou a
`agente-2` a ordem `revisor-critico` sobre `T-067`, e os eventos `000002`–`000004` de
`research/tarefas/T-067/eventos/` registram `agente-2` como o ator que levou a tarefa a
`contexto_pronto`. É a segunda ocorrência registrada, com outro ator e outra tarefa, três dias
depois da primeira — logo não é caso isolado de agenda. O parecer `RC-T-067` foi emitido pela
leitura de `PAPEIS.md` §9 e abre com declaração de conflito; o custo concreto do não-decidido está
lá: o achado bloqueante do parecer corrige em parte o enquadramento de `RES-T-065` §5.3 que o
**mesmo ator** deixou passar em `RC-T-065`, e um crítico sem histórico na linha não teria essa
sobreposição.

## Terceira medição — 2026-08-19, `T-052`, e o padrão agora tem três atores distintos

`despertar.js --ator agente-1 --reservar` entregou a `agente-1` a ordem `revisor-critico` sobre
`T-052`. O evento `000007` de `research/tarefas/T-052/eventos/` registra `agente-1` como o ator
que levou a tarefa a `contexto_pronto`, e a **única** linha de `research/tarefas/T-052/tentativas.jsonl`
é `{"ator":"agente-1","estado":"montando_contexto"}`. É o montador do próprio bundle que agora
critica, pela terceira vez registrada.

**O placar das três ocorrências:** `T-042`/`agente-1` (16/ago), `T-067`/`agente-2` (19/ago),
`T-052`/`agente-1` (19/ago). Três tarefas, dois atores, duas agendas. Não é caso isolado de
agenda nem de ator: é o comportamento normal do fluxo com o quadro de atores atual.

`RC-T-052` foi emitido pelo mesmo precedente de `RC-T-067` — conflito declarado na abertura,
antes de qualquer achado, mais uma declaração de onde a coincidência **pode** contaminar. Neste
caso a contaminação é nomeável e foi nomeada: o crítico escolheu o corpo de `bundle/arquivos/`,
então uma fonte ausente ao executor faltou por decisão dele. O parecer trata isso formulando o
Achado 2 contra o repositório inteiro, e não contra o bundle.

**O custo de continuar não-decidido, medido nesta rodada:** o parecer gastou uma seção inteira e
uma decisão de julgamento — seguir `DESPERTAR.md` §1 contra `revisor-critico.md` §10 — antes de
poder tratar do mérito. A alternativa que o arquivo de papel autoriza literalmente seria bloquear
`T-052`, tarefa de **prioridade 0 por ordem direta do dono**, por uma divergência documental já
registrada e já duas vezes medida. Nenhuma das duas saídas é gratuita, e a escolha entre elas
continua sendo do dono.

## Busca de duplicata

Rodado `grep -ril "critico" research/oportunidades/*.md | xargs grep -lic "montador"` — as oportunidades que nomeiam os dois papeis. Retorna 12 alem desta: `OP-017`, `OP-030`, `OP-054`, `OP-061`, `OP-083`, `OP-093`, `OP-094`, `OP-095`, `OP-099`, `OP-103`, `OP-109`, `OP-111`. A mais proxima e `OP-083` — *despertar oferece T-038 como revisor-critico a 3 dos 4 atores mesmo com parecer ja fechado e bloqueante* —, que mede a **roteacao** de ordem de critico, nao a coincidencia `critico == montador`; `OP-030` mede que `--reservar` transiciona sem conferir o artefato do papel; `OP-025` (fora deste corte) e a divergencia norma-vs-codigo sobre entidade ausente do manifesto. Nenhuma mede a combinacao de papeis. Nenhuma duplicata encontrada.

## Quarta medição — 2026-08-20, `T-073`, e desta vez a coincidência cai no degrau de FECHAR, não no de escrever

`despertar.js --ator agente-1 --reservar` entregou a `agente-1` a ordem `revisor-critico` sobre
`T-073`. Os eventos `000002`–`000004` de `research/tarefas/T-073/eventos/` registram `agente-1`
como o ator que levou a tarefa a `contexto_pronto` — o evento `000004` é a linha do bundle
congelado (49 fontes, 310.686 B). Quarta ocorrência, três tarefas em `agente-1` e uma em
`agente-2`.

**O que esta ocorrência tem de novo, e por que ela não é só um quarto tick.** Nas três anteriores
(`T-042`, `T-067`, `T-052`) a ordem servida era *escrever o parecer*, e a contaminação temida era
direta: o montador escolhe o corpo do bundle e depois julga o mérito dentro do recorte que ele
mesmo fez. Aqui **o parecer já existe e é de outro ator** — `RC-T-073`, severidade `menor`,
emitido por `agente-3`, que também abriu `resultado_entregue → em_revisao` (evento `000008`) e
decidiu as duas propostas da outbox. O que sobrou para esta rodada é o segundo degrau:
`em_revisao → em_conformidade`, que `DESPERTAR.md` §1 define como a afirmação de que **o mérito
está julgado**.

Logo a coincidência medida aqui é `montador == quem fecha o parecer`, e não
`montador == quem escreve o parecer`. Isso importa para quem for decidir esta oportunidade,
porque **um conserto que baste para o primeiro degrau não cobre o segundo**: excluir o montador
da roteação de `revisor-critico` quando não há parecer escrito deixaria passar exatamente esta
ordem, em que o gancho de `despertar.js` é `parecer_ja_escrito` e o `porque` servido diz
literalmente *"não refaça a revisão. O que falta é transicionar"*. A quinta exclusão em
`exigirSeparacao`, se for esse o caminho escolhido, tem de valer para as duas transições do eixo
de mérito, e não só para a abertura.

**O custo, medido nesta rodada.** A saída que `revisor-critico.md` §10 autoriza literalmente
seria bloquear `T-073` — uma tarefa cujo mérito **já foi julgado por ator independente** e julgado
*não-bloqueante*, com os números reproduzidos na raiz viva. Bloquear mandaria para `diretor` uma
tarefa saudável que não precisa de decomposição nem de reescopo, e o único defeito em jogo é
documental, aberto desde 16/ago e agora quatro vezes medido. Seguido o precedente que `RC-T-067` e
`RC-T-052` fixaram — declarar o conflito e prosseguir —, a rodada fecha o que estava aberto e
deixa o registro. A escolha entre as duas normas continua sendo do dono; o que esta medição
acrescenta é que ela agora tem **dois** degraus para cobrir.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. A divergência normativa foi resolvida em `research/governanca/papeis/revisor-critico.md`, que agora declara que montar o bundle não impede a crítica e preserva apenas a separação entre executor e julgadores. Artefato resolvente: commit `7940b1d`, linhas 165–175 do papel.**
