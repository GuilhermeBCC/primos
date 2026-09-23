---
id: OP-673
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: recusada
origem: T-124
papel_alvo: revisor-critico
criado_em: 2026-09-08
atualizado_em: 2026-09-23
---

# OP-673 — revisor-critico sec. 13 nomeia duas portas ('o achado caiu' / 'nao procede') e nenhuma descreve o caso dominante: achado vivo, conserto NAO feito, alavanca ja consumida pela transicao para bloqueada com --oportunidade — quem le literalmente nao fecha, e e assim que se chega aos 103 de OP-566

## Oportunidade

`revisor-critico.md` sec. 13 e `DESPERTAR.md` sec. 4 declaram, com enfase, que o ato da faixa 7
tem **duas portas e nao ha terceira**:

- `resolver` — *"o achado caiu"*, e o motivo diz *"o conserto que entrou, a medicao que o
  refutou, a fonte que apareceu"*;
- `retirar` — *"o achado nao procede"*.

Medido nesta rodada em `RC-T-124`: o caso servido **nao e nenhum dos dois**. Reauditei os dois
achados `bloqueantes` contra o bundle congelado antes de decidir e os dois sobreviveram — o
`argmin` de `f19` da `k = 3` em D1 e `k = 2` em D2 (`RES-T-124` sec. 4, ground truth nivel 3), e o
piso de `Q1` na primaria fica acima de `3,65 %` sob as duas definicoes possiveis de passo
(`21,6 %` ou `13,7 %`). O conserto nao foi feito: `RES-T-124` nao mudou desde 07/set, `T-168` e
`T-169` so tem o evento de criacao, e `OP-663` segue `aberta`. Nenhuma fonte apareceu e nenhuma
medicao refutou.

**O que de fato mudou no mundo e uma terceira coisa, que a sec. 13 nao nomeia:** o evento
`000012` levou `T-124` de `em_revisao` a `bloqueada` com `--oportunidade OP-663`, e as saidas de
`bloqueada` sao `contexto_pendente` ou `cancelada` (`DESPERTAR.md`) — nunca `em_conformidade`. A
funcao do parecer `bloqueante` e *"impede integracao"* (sec. 8), e essa funcao **ja foi
integralmente exercida pela transicao**. O achado continua vivo, mas carregado por `OP-663`, com
`papel_alvo` e criterio de morte proprios. Manter o parecer aberto nao protege nada que `OP-663`
ja nao proteja; so congela a tarefa.

O agente que le a sec. 13 ao pe da letra conclui que nenhuma porta se aplica e devolve a rodada
sem fechar. **Essa e a hipotese mais barata para os `103 aberta` contra `25 resolvida` de
`OP-566`** — nao desleixo, mas duas portas que nao cobrem o caso comum.

## Por que vale

`OP-566` ja mediu o custo: 103 pareceres `aberta` e 14 tarefas presas em `bloqueada`. A sec. 13
foi escrita para consertar isso e nomeia so os dois casos raros — o conserto que entrou e a
retratacao. O caso frequente, *"achado real, alavanca ja consumida pelo bloqueio"*, ficou sem
nome, e o unico jeito de fecha-lo hoje e assinar `resolver` com um motivo que contradiz a glosa
da porta, ou `retirar` mentindo. As duas saidas sujam o ledger, e a auditoria que ler `resolvida`
nao consegue distinguir *"foi consertado"* de *"foi bloqueado e migrou"*.

O que se perde ao nao fazer: a fila volta a crescer pelo mesmo mecanismo, e cada fechamento
correto fica indistinguivel de um carimbo.

## Custo estimado

Baixo, e e trabalho de redacao mais, opcionalmente, um campo. Duas rotas, e a segunda e melhor:

1. **so norma** — acrescentar a sec. 13 e a `DESPERTAR.md` sec. 4 o terceiro caso por extenso:
   *"o achado esta vivo e o conserto migrou para uma oportunidade citada na transicao para
   `bloqueada`; feche por `resolver` e diga no motivo que o achado NAO caiu e qual `OP-NNN` o
   carrega"*. Uma rodada de `revisor-critico` sobre o processo (sec. 11);
2. **norma mais rastro** — o mesmo, com um `--motivo-classe consertado|refutado|migrado` (ou um
   campo `migrado_para: OP-NNN` no frontmatter do parecer) para que `resolvida` deixe de ser
   ambiguo na auditoria. Custa alem da redacao uma alteracao pequena em
   `research/ferramentas/revisao-critica.js`.

## Critério de morte

Varrer os pareceres `resolvida` do repositorio e classificar o motivo de cada um em *conserto
entrou* / *medicao refutou* / *fonte apareceu* / *migrou para oportunidade*. Se **nenhum** cair na
quarta classe, o caso descrito aqui nao ocorre na pratica, a sec. 13 cobre o que existe, e esta
oportunidade nao tem conteudo. E se, entre os `aberta` `bloqueante` cuja tarefa esta em
`bloqueada` com `--oportunidade` registrada, a quarta classe for **minoria**, o mecanismo nao
explica `OP-566` e o ganho nao paga nem a rota 1.

## Busca de duplicata

Buscadas as oportunidades abertas com `papel_alvo: revisor-critico` e as de origem `T-124`.
`OP-566` e a mae e **nao** e duplicata: ela mediu o estoque (103 contra 25) e produziu a sec. 13
como conserto; esta aqui mede que o conserto deixou de fora o caso dominante, e so pode ter
nascido depois dele. As demais de `T-124` (`OP-658`, `OP-659`, `OP-660`, `OP-661`, `OP-663`,
`OP-672`) sao todas de merito ou de rito da propria entrega, nenhuma sobre o ato de fechar
parecer.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: duplicata de `OP-582`.** As duas medem o mesmo caso: `revisor-critico.md` §13 e `DESPERTAR.md` §4 dão à faixa 7 duas portas (`resolver`, `retirar`), e o caso de achado vivo com conserto migrado para oportunidade e tarefa em `bloqueada` não cabe em nenhuma. `OP-582` é anterior (`T-080`). A evidência desta, a medição em `RC-T-124` e a varredura em quatro classes como critério de morte, foi citada na decisão de `OP-582` como primeira etapa da tarefa derivada.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
