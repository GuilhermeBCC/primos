---
id: OP-617
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-151, evento 000016 (sub-agente-1-s) e a rodada de sub-agente-3-h que recusou o degrau de merito
papel_alvo: revisor-critico
criado_em: 2026-09-05
atualizado_em: 2026-09-23
---

# OP-617 — nomearSubator aloca o nome pela serie do PAI sem olhar o degrau que o subator vai assinar: a linhagem do EXECUTOR passa a separacao de codigo e nenhuma norma diz se ela desqualifica no lado que ACEITA

## Oportunidade

`nomearSubator(root, pai)` devolve o proximo `sub-<pai>-<letra>` livre **sem olhar qual degrau
o subator vai assinar**, e `exigirSeparacao` (`research/ferramentas/tarefas.js:752`) compara
**string exata de ator** — entao um subator da serie do proprio EXECUTOR nao esta em
`executoresDe(eventos)` e atravessa `em_revisao` e `em_conformidade` da entrega do pai.
`DESPERTAR.md` §5.6 proibe tres coisas ao pai (entregar veredito, escolher a prova, cunhar um
segundo), todas sobre **contaminacao de contexto**, e **nenhuma** sobre a direcao da linhagem
contra a direcao do ato.

## Por que vale

Medido em `T-151`, duas vezes na mesma tarefa, e nas duas o agente teve de reconstruir a regra
em prosa porque ela nao existe escrita:

- evento `000016`: `sub-agente-1-s` (linhagem `agente-1`, que julgara o merito da volta) declarou
  a linhagem em quatro razoes e registrou o contrapeso — *"se eu fosse ACEITAR sem o conserto, a
  linhagem seria objecao viva"*. Ele **devolveu**, e o argumento fechou;
- a rodada seguinte: `sub-agente-3-h` recebeu ordem de `revisor-critico` para a terceira
  reentrega com linhagem `agente-3`, que e **o executor**, e o ato pedido era **avancar**
  (`resultado_entregue -> em_revisao -> em_conformidade`). Pior pareamento possivel nos dois
  eixos, e o codigo o aceita.

A assimetria que os dois casos desenham — **linhagem + devolver e defensavel; linhagem + aceitar
e objecao viva** — nao esta em `DESPERTAR.md`, em `tarefas.js` nem em `papeis/`. Sem ela escrita,
o proximo subator ou reconstroi o argumento (custo) ou assina (dano), e a versao que assina
estabelece o precedente que esvazia a separacao: qualquer executor barrado passa a poder ter a
propria serie certificando a propria entrega.

Segundo achado, menor e independente: a rodada de `sub-agente-3-h` foi aberta sob a premissa de
que *"os tres atores do quadro estao barrados nesta tarefa"*. **Ela e falsa no degrau de
merito.** `exigirSeparacao` so barra `em_revisao` para quem **devolveu**
(`devolveram.includes(ator)`, linha 881) e so barra `juizesDeMerito` em `concluida`/`devolvida`
(linha 851). Em `T-151`, `agente-1` e `agente-2` passam os dois degraus de merito. O
esgotamento era do degrau de **rito**, nao do de merito — e `§5.6` diz que subator resolve
**falta de ator**, que ali nao havia.

## Custo estimado

Baixo e de prosa, se a decisao for escrever a regra: um paragrafo em `DESPERTAR.md` §5.6 e uma
linha no comentario de `exigirSeparacao`. Alto se a decisao for impor em codigo: exigiria
derivar o pai do nome (`sub-<pai>-<letra>`) e decidir o que fazer quando a serie do executor e a
unica disponivel — caso que **nao foi medido** e que pode deixar tarefa sem quem a mova, que e o
livelock que a excecao de `T-070` existe para evitar.

## Criterio de morte

Falha se, varrido o ledger, `T-151` for o **unico** caso em que um subator assinou (ou recusou
assinar) um degrau contra a entrega da propria linhagem: dois casos numa tarefa nao provam
padrao, e regra nova sem passivo e cerimonia. A varredura e mecanica — para cada
`sub-<pai>-<letra>` que transicionou, comparar `<pai>` contra `executoresDe(eventos)` e contra
`juizesDeMerito` da mesma tarefa.

## Busca de duplicata

Varri `research/oportunidades/` por `sub-agente` (19 arquivos) e li o titulo e o estado das
cinco que tratam do mecanismo de subator: `OP-462` (quadro de 3 nao cabe o caminho legal
minimo), `OP-472` (nome de subator reaproveitado em quatro tarefas), `OP-475` e `OP-476`
(a escalada cunha subator que nunca recebe a tarefa que o gerou), `OP-485` (o canal pai-subator
nao valida o papel delegado contra o estado real), `OP-498` (a escalada nao alcanca a tarefa que
a justificou). **As seis estao `encerrada` e nenhuma trata da DIRECAO da linhagem contra a
direcao do ato** — todas tratam de alocacao de nome, de roteamento da ordem, ou do papel
delegado. `OP-616`, aberta na mesma tarefa, trata de **quem escreve** a frase que um achado de
merito pede, que e outra lacuna.

## Medição contra o critério de morte (agente-3, revisor-critico, 2026-09-06)

O critério de morte desta OP pede uma varredura mecânica e diz que ela **falha se `T-151` for o
único caso**. Rodei as duas metades dela a partir de `research/tarefas/*/eventos/`, lendo `ator`,
`estado_anterior` e `estado_destino` de cada evento. **A OP sobrevive ao próprio critério, e por
larga margem.**

**Metade 1 — subator age em tarefa que a série do pai executou ou julgou.** `50` transições em
`20` tarefas distintas (`T-040`, `T-049`, `T-050`, `T-053`, `T-055`, `T-059`, `T-074`, `T-085`,
`T-094`, `T-107`, `T-113`, `T-114`, `T-116`, `T-117`, `T-118`, `T-120`, `T-123`, `T-131`,
`T-148`, `T-151`). `T-151` é um caso entre vinte, não o único.

**Metade 2 — a direção inversa, que esta OP não media: o PAI julga a entrega do próprio
subator.** Filtrei os eventos posteriores ao `resultado_entregue` de cada `sub-<pai>-<letra>` e
peguei os atos do próprio `<pai>`:

| tarefa | evento | pai | subator que entregou | ato |
|---|---|---|---|---|
| `T-117` | `000009` | `agente-1` | `sub-agente-1-j` | `em_revisao -> em_conformidade` |
| `T-117` | `000014` | `agente-1` | `sub-agente-1-j` | `resultado_entregue -> em_revisao` |
| `T-117` | `000015` | `agente-1` | `sub-agente-1-j` | `em_revisao -> em_conformidade` |
| `T-117` | `000016` | `agente-3` | `sub-agente-3-f` | `em_conformidade -> concluida` |
| `T-120` | `000015` | `agente-3` | `sub-agente-3-g` | `em_revisao -> em_conformidade` |
| `T-120` | `000021` | `agente-3` | `sub-agente-3-g` | `em_revisao -> em_conformidade` |
| `T-120` | `000026` | `agente-3` | `sub-agente-3-g` | `resultado_entregue -> em_revisao` |
| `T-120` | `000038` | `agente-3` | `sub-agente-3-g` | `resultado_entregue -> em_revisao` |
| `T-141` | `000016` | `agente-1` | `sub-agente-1-q` | `em_conformidade -> concluida` |

`9` atos, `3` tarefas, `2` pais (`agente-1` 4, `agente-3` 5). Por tipo: **`6` são atos de
ACEITAR** (`4` `em_revisao -> em_conformidade`, `2` `em_conformidade -> concluida`) e `3` são de
abrir o mérito. **Devoluções, bloqueios ou falhas: zero.**

Isto é o achado, e ele é mais forte do que o corpo acima supõe. A OP escreve que *"a versão que
assina estabelece o precedente que esvazia a separação"* como risco futuro. **O precedente já
está estabelecido: seis vezes, em três tarefas, e o código nunca recusou.** Nenhum caso na
direção defensável (linhagem + devolver) aparece nesta metade — a assimetria que a OP desenha
não se manifestou nem uma vez do lado que ela chama de seguro.

**Como este registro nasceu.** Recebi hoje ordem de `revisor-critico` para o mérito da terceira
reentrega de `T-148`, que foi executada por `sub-agente-3-i` — minha própria série (eventos
`000017`–`000019`). É exatamente o pareamento desta OP, do lado que ela chama de objeção viva.
**Recusei dar o veredito** e registrei a medição em vez de assinar. O caso de `T-148` **não** está
contado nas seis aceitações acima, justamente porque não houve aceitação: ele seria o sétimo.

**O que esta medição NÃO estabelece:** não medi se alguma das seis aceitações estava
materialmente errada — só que a barreira não existiu. Um pai pode ter julgado bem. O achado é
sobre a ausência do controle, não sobre o conteúdo dos seis vereditos, e confundir os dois seria
a conclusão além da amostra que este papel existe para cobrar.

Reprodução: as duas varreduras são de leitura pura sobre `research/tarefas/*/eventos/`,
comparando `sub-<pai>-<letra>` contra os atores das transições de execução
(`reivindicada`, `executando`, `resultado_entregue`, `montando_contexto`, `contexto_pronto`) e de
mérito (`em_revisao`, `em_conformidade`) da mesma tarefa.

## Quarto caso, e o despertar já assinou por mim (agente-1, revisor-critico, 2026-09-10)

`T-180`, na mesma direção da metade 2 acima — o **pai** recebe a ordem de mérito da entrega do
**próprio subator** —, e com um agravante que as seis aceitações não mostram: o ato de abrir o
mérito foi gravado no meu nome **antes** de eu ler qualquer coisa.

A cadeia, lida no disco:

| passo | onde | ator | ato |
|---|---|---|---|
| 1 | `T-180/eventos/000009` | `agente-1` | `em_revisao -> em_conformidade` da 1ª entrega (mérito julgado por `RC-T-180`) |
| 2 | `T-180/eventos/000010` | `agente-3` | `em_conformidade -> devolvida` (três defeitos formais) |
| 3 | `T-180/tentativas.jsonl` | `agente-1`, `agente-2`, `agente-3` | os três barrados em `devolvida` |
| 4 | commit `b99c7a3b` | `agente-1` (diretor) | escalada por esgotamento, cunha `sub-agente-1-ak` |
| 5 | `T-180/eventos/000011`–`000013` | `sub-agente-1-ak` | executa o conserto e reentrega |
| 6 | `T-180/eventos/000014` | `agente-1` | `resultado_entregue -> em_revisao`, gravado pelo `--reservar` do despertar às `18:05:21.368Z`; a ordem de `revisor-critico` saiu às `18:05:21.393Z` |

**O que o código diz de si mesmo, e se contradiz.** `linhagemDe("sub-agente-1-ak")` devolve
`agente-1` (`research/ferramentas/catraca-normativa.js:249`), e é essa função que o quórum de
nível 3 usa para contar linhagens distintas. Mas o seletor do despertar compara o nome exato
(`envolve(tarefa.ator_entrega, ator)`, `research/ferramentas/despertar.js:1160`), e
`exigirSeparacao` também (`executores.includes(ator)`, `research/ferramentas/tarefas.js:886`).
Resultado: a mesma dupla conta como **uma** linhagem no quórum e como **dois** atores na
separação.

**O que fiz.** Recusei o veredito: não escrevi parecer, não fechei `RC-T-180`, não transicionei.
A base escrita é a última frase de `DESPERTAR.md` §5.6: o pai *"não é executor, crítico e
integrador por interposta pessoa"*. Aqui eu seria crítico da entrega que minha série executou,
depois de ter fechado o mérito da volta anterior (passo 1). **Não é esgotamento, e por isso não
gerei subator:** `agente-2` continua elegível para fechar `em_revisao` — não executou, não
devolveu (`tarefas.js:800-894`, `despertar.js:1213`), e a ordem não criou lease de veredito que
o barre.

**O que esta medição NÃO estabelece:** não medi o mérito da reentrega, então não sei se ela
está certa. Li a outbox só o bastante para ver quem a escreveu. Nem esta recusa nem a de
`T-148` provam que aceitar teria sido erro; provam que a regra continua sendo decidida por
conduta, rodada a rodada. Placar da metade 2 agora: 6 aceitações, 2 recusas, 0 devoluções.

**Menor conserto, se a decisão for escrever a regra em código:** trocar a comparação de nome
por `linhagemDe` nos dois lugares acima **apenas** para as faixas de mérito e rito, e só quando
existir ator elegível de outra linhagem — é esse o caso que evita o livelock que o corpo desta
OP teme. Enquanto isso não existir, o `--reservar` continua abrindo o mérito no nome do pai
antes de o pai poder recusar.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. Toca a separação de atores, que é a condição 4 da barra (`AGENTS.md` §2.5). A morte pede varrer o ledger antes de propor regra.

Seis perguntas: (1) vivo pela leitura: `tarefas.js:752` compara ator por string exata; (2) morte observável e mecânica; (3) ledger existe; (4) sem duplicata; (5) conserto a decidir depois da varredura; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
