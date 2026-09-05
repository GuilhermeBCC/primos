---
id: OP-617
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-151, evento 000016 (sub-agente-1-s) e a rodada de sub-agente-3-h que recusou o degrau de merito
papel_alvo: revisor-critico
criado_em: 2026-09-05
atualizado_em: 2026-09-05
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

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
