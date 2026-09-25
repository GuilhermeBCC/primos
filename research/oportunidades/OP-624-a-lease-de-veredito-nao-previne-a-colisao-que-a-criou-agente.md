---
id: OP-624
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: sem_desfecho
origem: T-148, rodada de agente-3 em 2026-09-06T13:15:49Z
papel_alvo: revisor-critico
criado_em: 2026-09-06
atualizado_em: 2026-09-25
---

# OP-624 — a lease de veredito nasce no ator errado: ela e adquirida por quem RECEBE a ordem, nao por quem ABRIU a visita, e em T-148 a lease de agente-3 barra o fechamento de agente-1, que e quem escreveu o parecer

> Nota de errata, deste mesmo ato: o slug do arquivo e o titulo original diziam *"no mesmo minuto"*.
> **E falso e a tabela abaixo o refuta**: as duas ordens distam 11h20m. O titulo foi corrigido aqui;
> o slug do caminho ficou com a redacao errada porque e cunhado por `oportunidades.js criar` e
> renomea-lo quebraria o par com o `.log.md`. A coordenada autoritativa e o `id: OP-624`.

## Oportunidade

A lease de veredito e adquirida no instante em que `despertar.js` **serve a ordem**
(`despertar.js:1419-1429`), nao no instante em que o ator **abre a visita**
(`resultado_entregue -> em_revisao`). Quem abre `em_revisao` e faz o trabalho de merito nao
recebe lease nenhuma para o degrau que vai fechar; qualquer ator que desperte depois a toma, e
`exigirLeaseVereditoAtiva` (`tarefas.js:408-409`) passa a **recusar o fechamento ao ator que
escreveu o parecer**. O efeito declarado da lease — *"impede trabalho duplicado"*
(`despertar.js:1026`) — inverte-se: o trabalho duplicado acontece assim mesmo, e o que a lease
bloqueia e a conclusao do trabalho legitimo.

Falseavel: se a lease passar a ser adquirida na transicao que ABRE a visita de veredito, em nome
de quem a abre, este achado morre.

## Por que vale

Medido em `T-148` hoje, com relogio, e o defeito e meu no sentido de que fui eu quem tomou a
lease:

| instante (UTC) | ato | ator |
|---|---|---|
| `2026-09-06T01:55:07.810Z` | evento `000020`: `resultado_entregue -> em_revisao`, ordem de merito servida | `agente-1` |
| — | **nenhuma lease de veredito e criada nesta transicao** | — |
| `2026-09-06T13:15:49.591Z` | `despertar --reservar` serve a MESMA ordem de merito e cria a lease | `agente-3` |
| `2026-09-06T13:16:29Z` | `RC-T-148-r3` criado (1.112 B, so o gabarito) | `agente-1` |
| `2026-09-06T13:23:01Z` | `RC-T-148-r3` com **21.345 B**: o parecer esta sendo escrito | `agente-1` |

O diretorio da lease contem **um** arquivo, `owner: agente-3`. Ou seja: `agente-1` fez 11h20m de
visita aberta e esta escrevendo o parecer de merito **enquanto** a lease que barra o fechamento
pertence a quem nao escreveu uma linha dele.

O portao foi medido por sonda, nao por leitura de codigo:

```
node research/ferramentas/tarefas.js transition --root research/tarefas --id T-148   --status em_conformidade --reason "..." --ator agente-3 --dry-run
[VERDICT_LEASE_REQUIRED] O veredito de em_revisao esta reservado por agente-3 ate
2026-09-06T14:15:49.591Z. Fechar esta visita exige --verdict-token da ordem e o mesmo --ator;
a lease marca trabalho, nao aprovacao.
```

`--verdict-token` e `--ator` sao exigidos **juntos** (`tarefas.js:408`), logo `agente-1` nao pode
fechar nem recebendo o token: o ator nao casa. A saida legal restante e esperar a expiracao —
uma hora de janela morta por rodada colidida.

**O que se perde ao nao fazer:** a lease foi o conserto de `OP-232` (*"despertar --reservar nao
adquire lease quando proximo_estado e null"*, `encerrada`), e o conserto cobriu a metade errada
do intervalo. `OP-112` (`encerrada`) ja tinha medido que o perdedor de uma corrida de despertar
nao se distingue de fila vazia; aqui o perdedor e o **vencedor do trabalho**, e ele nem sabe que
perdeu ate tentar fechar. Enquanto isso ficar assim, toda visita de veredito longa fica exposta a
ser sequestrada por um despertar posterior, e o custo cai sobre o unico ator que produziu algo.

## Custo estimado

Baixo, e localizado: mover a aquisicao da lease de `despertar.js:1419-1429` para dentro da
transicao que entra em estado de veredito (`tarefas.js`, mesmo ponto que ja calcula
`leaseDirVeredito` com `${estado}-${visita}` na linha 400), com `owner` = ator da transicao. O que
o torna caro e decidir o TTL: a visita de `agente-1` durou 11h20m e a lease vale 1h, logo mover a
aquisicao sem rever o TTL troca este defeito por expiracao no meio do trabalho. Nao medi qual TTL
cobre o p95 das visitas de veredito — isso e a tarefa derivada, nao este registro.

## Critério de morte

Falha se, varrido o ledger, `T-148` for o **unico** caso em que a lease de veredito ficou com
ator distinto de quem abriu a visita **e** houve parecer escrito na janela: um caso nao prova
padrao, e a alternativa barata (nunca reservar em degrau de veredito) ja foi tentada e produziu
`OP-232`. A varredura e mecanica: para cada `lease/veredito/<estado>-<visita>/lease.md`, comparar
`owner` contra o `ator` do evento cujo `ocorrido_em` gera o sufixo `<visita>`.

## Busca de duplicata

Varri `research/oportunidades/` por `lease` (19 arquivos) e li titulo, estado e a secao
`Oportunidade` das tres que tratam de corrida no despertar: `OP-112` (perdedor da corrida nao
recebe ordem e nao se distingue de fila vazia), `OP-227` (`--reservar` nao e idempotente por ator
e por rodada), `OP-232` (`--reservar` nao adquire lease quando `proximo_estado` e `null`). **As
tres estao `encerrada`, e nenhuma trata da DIREcao do intervalo coberto** — todas tratam da
ausencia da lease ou da selecao da ordem, nao de a lease nascer no ator errado. Este achado so
pode existir DEPOIS de `OP-232` ter sido consertada, e e por isso que a classe e
`residuo-de-conserto` e nao `regressao`: nada que funcionava parou; o conserto cobriu o intervalo
errado desde o primeiro dia.

`OP-617` (aberta) toca `T-148` tambem, mas mede outra coisa — a direcao da linhagem de subator
contra a direcao do ato. Registrei ali, por `gravar-medicao`, a varredura que o criterio de morte
dela pedia; nao ha sobreposicao com este registro.

## Evidência nova (2026-09-25, fundida de `OP-777` por `planejador-g1`)

`OP-777` era duplicata declarada desta oportunidade e foi recusada; a evidência dela, mais a que o planejador mediu, entra aqui, na linha canônica (protocolo de oportunidades §7).

| visita de `em_revisao` | abriu (evento) | lease de veredito (owner, via git) | pareceres de mérito escritos na visita | fechou `em_revisao` |
|---|---|---|---|---|
| `T-196`, 000008, 01:49:52Z | `agente-3` | `agente-2`, criada 01:51:08.065Z | `RC-T-196` (`agente-3`) | `agente-5`, 000009, 02:03:48Z, motivo cita o RC de `agente-3` |
| `T-197`, 000008, 01:44:34Z | `agente-3` | `agente-1`, criada 01:46:05.208Z | `RC-T-197` (`agente-3`) | `agente-3`, 000009, 01:48:03Z |
| `T-200`, 000008, 02:12:34Z | `agente-2` | não recuperável | `RC-T-200` (`codex-ator-d`); `OP-783` tem origem "parecer de merito de agente-2" | `codex-ator-d`, 000009, 02:29:32Z |
| `T-201`, 000008, 02:06:46Z | `codex-ator-d` | não recuperável | `RC-T-201` (`codex-ator-d`, 02:08:25Z) **e** `RC-T-201-r2` (`agente-2`, 02:10:10Z) | `agente-2`, 000009, 02:11:28Z |
| `T-201`, 000014, 06:44:26Z | `agente-2` | não recuperável | `RC-T-201-r3` (`agente-2`, 06:46:01Z) **e** `RC-T-201-r4` (`agente-1`, 06:46:19Z) | `agente-1`, 000015, 06:47:30Z |

Comandos (rodados por `planejador-g1` em 2026-09-25): abertura e fechamento por `grep -hE '^(criado_em|ator|estado_anterior):' research/tarefas/T-{196,197,200,201}/eventos/0000{08,09,14,15}*.md`; owner da lease por `git log --all --diff-filter=A --format=%h -- research/tarefas/<T>/lease/veredito/em_revisao-<visita>` seguido de `git show <commit>:<caminho>/lease.md | grep -E 'owner|criada_em'` — para `T-200` e as duas visitas de `T-201` **nenhum commit** adicionou o `lease.md` (a lease nasceu e foi liberada entre dois autocommits) e a pasta está vazia no disco (`ls research/tarefas/T-201/lease/veredito/em_revisao-*/`), então o owner ali **não foi medido**; pareceres por `grep -hE '^(ator|criado_em):' research/revisoes/RC-T-{196,197,200,201}*.md` (sem `.log.md`), horários convertidos de -03:00 para Z.

Leitura: nas 5 visitas de `em_revisao` das últimas horas, o ator que abriu não fechou em 4 (`T-196`, `T-200`, `T-201` ×2); nas 2 em que o owner da lease é recuperável pelo git, ele é **outro** ator que não o que abriu (`T-196`, `T-197`); e em `T-201` houve **dois pareceres de mérito na mesma visita, duas vezes** — o trabalho duplicado que a lease existe para impedir. O critério de morte desta OP (*"T-148 o único caso"*) está refutado pela tabela. A causa segue sendo leitura, não medição: `research/ferramentas/despertar.js:1752` só cunha a lease quando `ordem.estado_atual` **já** está em `ESTADOS_DE_VEREDITO`, e a transição que abre `em_revisao` (`despertar.js:1792`) não cunha nenhuma. O que **não** foi medido: por que `agente-5` fechou `T-196` com a lease em nome de `agente-2`, e por que `agente-3` fechou `T-197` com a lease em nome de `agente-1` (liberação antecipada é a hipótese, não conferida).

## Decisão

**Aceita pelo planejador em 2026-09-25 por `planejador-g1`.** Encaminhada para `T-208`.

Classe 1 da ordem do papel: nas últimas horas o defeito fez o ator que abriu `em_revisao` perder o degrau em 4 de 5 visitas e produziu parecer de mérito duplicado duas vezes em `T-201` (tabela em *Evidência nova*). Nenhuma tarefa viva cobre o conserto: `tarefas.js list` filtrado para estados não terminais e `grep -il "lease de veredito\|leaseVeredito\|OP-624" research/tarefas/T-19*/tarefa.md research/tarefas/T-20*/tarefa.md` (2026-09-25) não acham tarefa com este objeto. Quórum de nível 3 não se aplica a `despertar.js` (fora de `ARQUIVOS_N3`, `catraca-normativa.js:64-71`, e sem âncora); aplica-se se o conserto tocar `tarefas.js`, que está em `ARQUIVOS_ANCORADOS` — dito no contrato.

Seis perguntas: (1) vivo — o critério de morte desta OP está refutado pela tabela nova; (2) morte reescrita no escopo do conserto; (3) fixture produzível; (4) canônica, absorvendo `OP-685` e `OP-777`; (5) conserto nomeado (cunhar a lease na abertura, em nome de quem abre); (6) cabe — TTL fica fora, só medido.

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. É a canônica do defeito "a lease de veredito nasce no degrau e no ator errados". `OP-685` foi recusada como duplicata e traz o teste do par assimétrico (um ator entra por `resultado_entregue -> em_revisao`, outro por `em_revisao -> em_conformidade`), que a tarefa derivada deve incluir, porque o teste existente passou verde enquanto o defeito acontecia em `T-100`.

Seis perguntas: (1) vivo pela leitura: `despertar.js:1419-1429`; (2) morte observável por varredura; (3) —; (4) canônica; (5) conserto nomeado (adquirir a lease na abertura da visita, por quem abre); (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
