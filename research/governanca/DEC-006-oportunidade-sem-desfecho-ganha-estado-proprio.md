---
id: DEC-006
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-09-07
atualizado_em: 2026-11-28
---

# DEC-006 — oportunidade cuja tarefa terminou sem resolvê-la ganha estado próprio

O dono decidiu, em 2026-09-07, ao ser apresentado com duas opções para a pergunta *"qual estado
uma oportunidade deve ter quando a tarefa dela termina sem resolvê-la?"*:

> **Estado novo, ex. `sem_desfecho`.**

**Esta é a fonte da decisão, e é a única.** Nada abaixo a deduz de medição. A seção 7.1 de
`research/tarefas/T-167/outbox/resultado.md` instruiu a escolha e, por construção, não a tomou —
decidir ali era o critério de morte 3 de `T-167`. O que a medição fez foi eliminar três opções
por fato e deixar duas sobre a mesa; entre as duas restantes não havia fato que ordenasse, e a
escolha é do dono porque a lista de estados é norma (`DEC-004` §5: *"mudar norma"* — *"continua
exclusivo"*).

## 1. A pergunta, e por que ela chegou ao dono

A máquina de estados da oportunidade — `aberta → aceita → em_tarefa → encerrada`, seção 5 de
`research/governanca/protocolos/oportunidades.md` — tem entrada automática em `em_tarefa` e
nenhuma saída. Quando a tarefa derivada chega a estado terminal, nada move a oportunidade de
origem, e o rótulo `em_tarefa` passa a mentir para a triagem seguinte.

O passivo já formado, como a §7.1 o publica (remedido em **2026-09-07T16:54:00Z**): **25 órfãs**,
sendo **24** com tarefa `concluida` e **1** com tarefa `falhou` (`OP-018 -> T-032`); por mês de
criação, **21 de agosto** (2026-08-10 a 2026-08-16) e **4 de setembro** (`OP-564`, `OP-591`,
`OP-602`, `OP-626`).

## 2. As três opções que não chegaram à mesa, e o fato que as tirou

Não foram descartadas por gosto. Cada uma esbarra numa medição da própria `T-167`:

| opção | o fato que a tira |
|---|---|
| `encerrada` | colide com `research/schemas/oportunidade.schema.md` linha 47 — *"`estado: encerrada` exige apontar o artefato que a resolveu"* — e nesta subfaixa nada resolveu, logo não há artefato a apontar. Para `OP-018` (tarefa `falhou`) o rótulo afirmaria o que não aconteceu |
| `aceita` | devolve a oportunidade à fila do planejador e **reabre o laço de recriação**: a guarda de duplicata de `planejar.triar` é cega em **29 de 29** casos medidos (§6 do dossiê) |
| `aberta` | mesmo laço, e perde também o registro da decisão do planejador |

Das duas que chegaram ao dono, a rejeitada era *"não mover estado; só uma varredura que
reclame"* — custo quase zero, e move **0** documentos, contra os **25** que a opção escolhida
move. Uma varredura que reclama não conserta o rótulo errado que a triagem seguinte lê.

O que a §7.1 registra da opção escolhida, e é o que ela tem: move os **25** documentos; não
esbarra na exigência de artefato da linha 47 do schema; não devolve a OP à fila do planejador.

## 3. O nome `sem_desfecho` é exemplo, não decreto

O dono escreveu **"ex. `sem_desfecho`"**. O "ex." é literal e está preservado aqui de propósito:
**decidida está a forma — um estado novo, fora dos cinco existentes —, não o identificador.**

Quem escolhe o nome final: o nome vai parar na seção 5 de
`research/governanca/protocolos/oportunidades.md` e na linha 25 do schema
(`estado: <aberta|aceita|em_tarefa|recusada|encerrada>`), e os dois são governança protegida
pelo item 1 da lista fechada de `research/governanca/protocolos/escalada-ao-dono.md` §1 — *"os
protocolos (`research/governanca/protocolos/`)"*. Portanto: **quem implementa propõe o nome na
tarefa, com o critério escrito; quem o sela é o dono**, e `sem_desfecho` entra nessa proposta
como candidato já nomeado por ele, não como decisão fechada. Propor outro nome não contraria
esta decisão; propor *não criar estado novo* contraria.

## 4. Onde o custo é pago — três arquivos, o schema, e a norma

A §7.1 publica o custo assim, verbatim, na coluna `custo de codigo`:

> 4 pontos: `oportunidades.js` `STATES` (linha 47), `validar.js` `OPPORTUNITY_STATES` (linha
> 252), a ordem de coluna do painel (`painel/quadro.js`) e o schema

e, na coluna `onde a norma muda`: *"secao 5 do protocolo, **e** o schema"*. Note que o schema é
ao mesmo tempo o quarto dos "4 pontos" e metade da mudança de norma — são **três arquivos de
código** mais o schema, e a seção 5 do protocolo por cima.

Conferido por caminho próprio em 2026-09-07, com `grep -n` sobre a árvore de hoje:

| ponto | caminho e linha | o que está lá |
|---|---|---|
| 1 | `research/ferramentas/oportunidades.js:47` | `const STATES = new Set(["aberta", "aceita", "em_tarefa", "recusada", "encerrada"]);` |
| 2 | `research/ferramentas/validar.js:252` | `const OPPORTUNITY_STATES = new Set(["aberta", "aceita", "em_tarefa", "recusada", "encerrada"]);` |
| 3 | `research/ferramentas/painel/quadro.js:71` | `const ORDEM_OPORTUNIDADE = ["aberta", "aceita", "em_tarefa", "recusada", "encerrada"];` — a **ordem** é a fila da esquerda para a direita, não alfabética, então acrescentar o estado exige decidir a posição dele na fila |
| 4 | `research/schemas/oportunidade.schema.md:25` | `estado: <aberta|aceita|em_tarefa|recusada|encerrada>` |
| norma | `research/governanca/protocolos/oportunidades.md` §5 | `aberta → aceita → em_tarefa → encerrada`, e `aberta → recusada` |

A §7.1 declara que o custo **se propaga a toda ferramenta que enumere estado de oportunidade**.
Varri a forma literal dessa enumeração com
`node research/ferramentas/busca-literal.js buscar --termo '"em_tarefa", "recusada", "encerrada"' --em research/ferramentas --em research/schemas --em research/governanca`
e obtive exatamente **3 ocorrências** — as três dos pontos 1 a 3 acima. **Limite dessa varredura,
declarado:** ela casa uma única grafia literal. Enumeração em outra ordem, quebrada em linhas,
montada dinamicamente ou escrita em prosa não aparece nela, e o dossiê fala de propagação, não de
três lugares. Quem implementar varre de novo, com mais de uma grafia.

## 5. Restrição de ordem — medida, não opinada

Transcrita da §7.1, verbatim:

> **Restricao de ordem, medida e nao opinada:** as opcoes `aceita` e `aberta` so ficam seguras
> **depois** que a guarda de duplicata parar de ser cega. Isso e consequencia da secao 6, nao
> preferencia minha.

A restrição continua valendo depois desta decisão, e vale ao contrário: **é justamente por a
guarda estar cega que `aceita` e `aberta` não estavam disponíveis hoje.** Se algum dia a guarda
for consertada, as duas voltam a ser opções — e voltar a elas seria mudança de norma, ou seja,
nova decisão do dono, não consequência automática do conserto.

## 6. O que esta decisão NÃO resolve

**a) A guarda de duplicata continua cega, e isso é item próprio.** `planejar.triar` procura o id
da oportunidade no título da tarefa; o título vem do texto **depois** do travessão de
`# OP-NNN — <titulo>`, e o id fica à esquerda dele, então nunca entra. Medido na §6: de 167
títulos, **18** contêm algum `OP-NNN`, **0** citam a própria oportunidade de origem, a guarda
dispararia para **2** e **0** apontando a tarefa certa. Esta decisão não toca nisso. Ela só evita
piorar: o estado novo não devolve a OP à fila, então não depende da guarda para ser seguro.

**b) A subfaixa `falhou`/`cancelada` não é o mesmo caso de `concluida`, e nenhuma opção única a
cobre bem.** Entre as 25 órfãs há **1** de `falhou` (`OP-018 -> T-032`) e **0** de `cancelada`.
Os três desfechos afirmam coisas diferentes, e a §8.2 do dossiê mostra que a máquina já distingue
duas subfaixas dentro de `falhou`: `research/ferramentas/tarefas.js` exige, ao falhar,
`--por-criterio-de-morte` **ou** `--oportunidade OP-NNN` (`FALHA_SEM_RASTRO`, linhas **1215** e
**1217**, conferidas por mim). Falha pelo critério de morte é resultado — a pergunta foi
respondida com "não". Falha com oportunidade nova é achado que voltou para a fila, e ali a OP de
origem quase certamente **não** deve fechar. `cancelada` afirma menos ainda: a tarefa nunca
respondeu nada.

**Quem implementar tem de decidir essa subfaixa ou escalar de novo.** Esta decisão responde à
pergunta que foi feita — a de tarefa `concluida`, que é 24 das 25 órfãs. Estender o mesmo estado
a `falhou` e `cancelada` por analogia é decisão nova, e é norma.

**c) O passivo já formado.** Corrigir as 25 (ou 26, ver §7), corrigir só as de setembro, corrigir
nenhuma e só parar a hemorragia daqui para frente — a §7.3 lista as saídas e não escolhe, e esta
decisão também não. `research/ferramentas/planejar.js:248` registra que retroativo obrigatório já
mordeu este repositório duas vezes (`OP-019`, `OP-028`).

**d) Quem move.** A §7.2 põe três ganchos na mesa — `revisor-integrador` ao concluir, portão na
transição terminal de `tarefas.js`, varredura de `retrospectiva.js` — e não escolhe. Esta decisão
diz **para onde** a oportunidade vai, não **quem** a leva. Vale registrar o que a §7.2 mediu sobre
o segundo: hoje `tarefas.js` **não escreve uma linha** em `research/oportunidades/` — só lê. Fazer
a máquina de tarefas escrever na fila de oportunidades é acoplamento novo.

**e) O vínculo OP→tarefa.** Qualquer gancho depende dele, e a §8.1 declara o conserto zero que
vem antes de tudo: a regex do gerador é cega para grifo, e tolerá-la leva o alcance de **20/29**
para **29/29** sem tocar em norma nenhuma.

**Nota de 2026-11-27 — decisão do dono sobre o acoplamento de §6d/§6e, só para a entrada.** A
pergunta era se `tarefas.js create --oportunidade OP-NNN` (parte (b) de `Z-109`) deveria passar a
escrever em `research/oportunidades/`. Resposta do dono, em chat, texto literal: *"Sim, ligar OP à
tarefa"*. O que a decisão autoriza: `tarefas.js` escreve em `research/oportunidades/` **neste ato e
em nenhum outro** — `create` com `--oportunidade` grava o vínculo no evento `tarefa.criada` e leva
a OP `aberta`/`aceita` a `em_tarefa`, com a marca e o histórico de `planejar.js`
(`T-309`). O que **não** decide, e continua aberto como estava acima: o gancho de **saída** de
`em_tarefa` (quem a move ao concluir, §6d) e a faixa `falhou`/`cancelada` (§6b). A frase de §6d
"hoje `tarefas.js` não escreve uma linha em `research/oportunidades/`" é registro datado de
2026-09-07 e não se reescreve; passa a valer com esta ressalva a partir da instalação de `T-309`.

**Nota de 2026-11-28 — a faixa `falhou`/`cancelada` (§6b) foi decidida pelo fluxo, e o parágrafo
de 2026-09-07 acima fica como foi escrito.** O parágrafo dizia que *"quem implementar tem de decidir
essa subfaixa ou escalar de novo"*. Escalar deixou de ser saída: `DEC-009` §4 derrubou o item 1 da
lista fechada de `research/governanca/protocolos/escalada-ao-dono.md` §1 — a norma passou a ser
editável pelo fluxo, com o rito inteiro e o quórum do nível dela (`DEC-010`) —, e o dono ordenou em
chat, em 2026-11-28, que *"uma das premissas do projeto é ele andar sozinho sem mim, então não
existe 'é uma decisão que só você pode tomar', tem que ter um fluxo de validação que siga sem
mim"*. A decisão foi tomada por `T-311` (`OP-670`), e o texto dela, com a justificativa por caso, a
medição e o fundamento nos casos reais (`OP-1020 → T-310`, `OP-681 → T-176`, `OP-598 → T-150`,
`OP-694 → T-179`, `OP-018 → T-032`), mora em `research/governanca/protocolos/oportunidades.md` §5
(bloco *faixa `falhou`/`cancelada`*), no item 10 de `research/governanca/papeis/revisor-integrador.md`
e em `oportunidades.js sem-desfecho`. Em resumo: `cancelada` e `falhou` com `--oportunidade` levam a
`sem_desfecho`; `falhou` por critério de morte leva a `sem_desfecho` se o gatilho que disparou difere
do que a própria OP declara e a `encerrada` (por `encerrar`, com artefato) se coincide — porque só
então a pergunta **da OP** foi respondida. **Não muda o que esta decisão diz sobre a §2:** `encerrada`
continua exigindo o artefato que resolveu, `aceita` e `aberta` continuam fora, e a guarda de
duplicata continua sem fechar o laço (remedida em 2026-11-28 chamando `planejar.triar`: dispara em 33 de 66
pares e em nenhum dos quatro casos presos; `tarefasVinculadasA` acha tarefa para 0 de 67 OPs). Esta nota também registra que `DEC-009` §4 chegou a este texto — o que
`research/zeladoria/Z-111-*.md` apontava como ausente (parte 2).

## 7. A ironia auto-observada, e ela é evidência

`OP-651` previu, **antes de acontecer**, que ela mesma viraria órfã. Verbatim, da seção
`### Sobre a ironia: OP-651 vira a próxima órfã` (linha 370) de
`research/oportunidades/OP-651-nada-na-maquina-move-uma-oportunidade-de-em-tarefa-quando-a-.md`:

> Ao aceitar, `OP-651` vai a `em_tarefa` por `research/ferramentas/planejar.js:376`. Quando a
> tarefa derivada chegar a estado terminal, nada a moverá — pelo próprio defeito que ela
> descreve. **Correção de contagem:** já há **16** órfãs medidas hoje, não 15, então `OP-651`
> será a **17ª**, não a 16ª.

A previsão disparou. `T-167` está `concluida` (`estado_operacional: concluida` em
`research/tarefas/T-167/tarefa.md`; 16 eventos na cadeia), e rodei os dois instrumentos da
própria `T-167` contra a árvore de hoje:

| grandeza | dossiê (16:51:05Z / 16:54:00Z) | minha medição (2026-09-07T20:01Z) |
|---|---:|---:|
| órfãs pela leitura estrita | 16 | **17** |
| órfãs com o grifo tolerado (B2) | 25 | **26** |
| `em_tarefa` no acervo | 29 | 29 |

`node research/tarefas/T-167/outbox/codigo/medir-orfas.js` (20:01:15.123Z) devolve
`peca_1_contagem: {"em_tarefa":29,"orfas":17,...}`, e a última linha da lista de órfãs é
`"OP-651 -> T-167:concluida"`. `node research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js`
(20:01:34.393Z) devolve `orfas_antes: 17`, `orfas_depois: 26`.

**E o documento de `OP-651` não mudou um byte.** O `sha256` dele hoje começa em `eb33701d0654`,
que é exatamente o `digest_depois` da entrada 4 do `.log.md` companheiro — a entrada do
planejador que a levou a `em_tarefa`. Nada escreveu nele desde então.

Isto é evidência, não anedota, por uma razão só: a previsão foi **pré-registrada** e o
mecanismo previsto era o único que podia produzi-la. O próprio `OP-651` declarou o desfecho
alternativo: *"se ela **não** estiver [`em_tarefa`], existe uma saída que este item afirma não
existir — e isso é o **critério de morte 2** disparando"*. Ela está.

**E o que não se pode fazer com isso:** `OP-651` continua `em_tarefa`, e é para continuar até que
o conserto exista. Encerrá-la ou reetiquetá-la à mão para escapar da própria estatística é o ato
que o critério de morte 4 dela proíbe. Esta decisão **não** move o estado de nenhuma
oportunidade.

## 8. O que NÃO muda

- **o código.** Nada foi tocado nesta decisão. `oportunidades.js`, `validar.js`,
  `painel/quadro.js` e o schema estão como estavam; o conserto vai por tarefa, com parecer, como
  qualquer entrega;
- **os cinco estados existentes.** `aberta`, `aceita`, `em_tarefa`, `recusada` e `encerrada`
  mantêm o significado. O estado novo é acréscimo, não redefinição;
- **a exigência da linha 47 do schema.** `encerrada` continua exigindo apontar o artefato que
  resolveu. É por ela que `encerrada` não serve aqui, e enfraquecê-la seria outra decisão;
- **`T-167`.** Está `concluida` e não se reescreve. Este documento a cita como fonte, não a
  corrige;
- **o estado de `OP-651`, `OP-626`, `OP-632` e de qualquer outra oportunidade.** Nenhum foi
  movido.

## 9. Limite desta decisão

Registra a norma e nada mais. Não implementa, não cria tarefa, não move estado, não promove
claim, não fecha parecer. Responde uma das três perguntas de norma do dossiê — a 7.1, e dentro
dela a faixa `concluida`. As perguntas 7.2 (quem move) e 7.3 (o passivo já formado) seguem
abertas, e a subfaixa `falhou`/`cancelada` segue aberta dentro da 7.1.
