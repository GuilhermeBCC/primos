---
id: OP-670
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: revisao adversarial da migracao do passivo de DEC-006 7.3, achado 2; conferido por zelador em 2026-09-07
papel_alvo: diretor
criado_em: 2026-09-07
atualizado_em: 2026-11-28
---

# OP-670 — a subfaixa falhou/cancelada de DEC-006 secao 6b perdeu o unico caso vivo com o encerramento de OP-018 e ficou sem portador: nenhuma oportunidade forca a decisao e nenhum canal a carrega

## Oportunidade

**Enunciado falseavel:** a pergunta de norma que `DEC-006` secao 6b deixou explicitamente **nao
decidida** — o que fazer com a oportunidade cuja tarefa vinculada terminou `falhou` ou
`cancelada` — nao tem hoje **nenhum portador vivo**: nem oportunidade aberta, nem fila de
decisoes pendentes do dono, nem item de zeladoria. Ela existe so como frase dentro de duas
decisoes que a declaram aberta.

Falsifica-se apontando um documento vivo que a carregue como pendencia com dono. Se ele existir,
este item e duplicata e morre.

Isto e **registro**, nao conserto: decidir a subfaixa e norma, e norma e do dono
(`zelador.md` secao 5, `escalada-ao-dono.md` secao 1). Este documento **nao decide nada** — ele
existe para que a pergunta pare de depender de uma linha de prosa dentro de uma decisao fechada.

## Por que vale

**Medido por mim em 2026-09-07 (relogio local no mesmo comando).**

1. **A pergunta esta declarada aberta, e em dois lugares** — 21:00:44:

```
grep -rn "subfaixa" research/governanca
```

devolve so dois arquivos: `DEC-006` (secoes 2, 6b e 9) e `DEC-007` (secao 5). `DEC-006` secao 6b
diz *"Quem implementar tem de decidir essa subfaixa ou escalar de novo"* e a secao 9 fecha com
*"a subfaixa `falhou`/`cancelada` segue aberta dentro da 7.1"*. `DEC-007` secao 5 repete:
*"nao fecha a 7.3 (...) nem a subfaixa `falhou`/`cancelada` da 7.1. As duas seguem abertas"*, e a
secao 4.3 registra o motivo de nao a estender: *"`falhou` e `cancelada` continuam fora. `DEC-006`
secao 6b deixou as duas em aberto de proposito, e o comando recusa nomeando a lacuna. Esta decisao
**nao** as estende: quem escolhe o dever nao escolheu a faixa"*.

2. **O canal de decisao pendente do dono nao a menciona, e nem esta vivo** — 21:00:44:
`research/oportunidades/DECISOES-PENDENTES.md` abre com `estado_documental: substituido` e o aviso
*"Substituido por `DEC-003` em 11/ago (...) deixa de valer como fila"*. Nao ha entrada sobre a
subfaixa.

3. **Nao ha item de zeladoria com ela** — 21:02:20: `node research/ferramentas/zeladoria.js listar`
devolve `Z-001` a `Z-064`, e nenhum enuncia a subfaixa; o unico item da familia, `Z-003`
(`resolvida`), e sobre parecer bloqueante em `encerrar`, nao sobre estado de tarefa.

4. **E o unico caso que a forcava saiu de cena.** `DEC-006` secao 6b mediu, entre as 25 orfas,
**1** de `falhou` (`OP-018 -> T-032`) e **0** de `cancelada`. Hoje, com `OP-018` `encerrada`,
o censo do acervo (recontado as 21:08:58, por leitura do front matter de cada `.md` de
`research/oportunidades/`, excluindo `.log.md`) da:

| estado | quantidade |
|---|--:|
| `encerrada` | 398 |
| `aceita` | 132 |
| `aberta` | 88 |
| `recusada` | 31 |
| `sem_desfecho` | 17 |
| **`em_tarefa`** | **3** |

O censo e **fotografia**: ha outras sessoes escrevendo no acervo agora, e a contagem de `aberta`
subiu entre 21:05:37 e 21:08:58 na mesma rodada. O numero que este item usa e o de `em_tarefa`, e
ele nao se moveu.

e as tres `em_tarefa` sao `OP-577`, `OP-581` e `OP-598`. As tarefas que as citam (21:07:41) estao
em `criada` (`T-147`, `T-153`, `T-158`) e `bloqueada` (`T-150`) — **nenhuma em `falhou` ou
`cancelada`**. Logo **nenhuma oportunidade viva forca a decisao**.

5. **E a faixa nao e pequena, so esta sem gatilho.** Censo de tarefas em 21:07:30
(`grep -h "^estado_operacional:" research/tarefas/T-*/tarefa.md`): **28** `cancelada` e **10**
`falhou`, contra **81** `concluida`. A pergunta que ficou sem portador cobre o desfecho de 38
tarefas; ela so nao tem instancia porque o vinculo `OP -> tarefa` nao existe em campo, e nao
porque o caso seja raro.

**O que se perde ao nao registrar.** A proxima tarefa que falhar e tiver nascido de oportunidade
cai no mesmo vazio: `oportunidades.js sem-desfecho` recusa (a aresta exige `concluida`),
`encerrar` aceita sem perguntar nada, e quem estiver na rodada escolhe sozinho — que foi
exatamente o que aconteceu com `OP-018`, cujo motivo de encerramento declara em primeira pessoa
*"Uso encerrar e nao sem-desfecho de proposito: a tarefa esta falhou, faixa que DEC-006 secao 6b
deixou em aberto e que o comando recusa com razao"*. A decisao acabou sendo tomada na pratica, por
um ator, sem norma — e sem que ninguem a tenha escolhido como norma.

## Custo estimado

**Para o dono: uma decisao, do tamanho de `DEC-006`.** As opcoes ja estao levantadas e nao
precisam de medicao nova — `DEC-006` secao 6b ja distingue as duas subfaixas dentro de `falhou`
(falha pelo criterio de morte, que e resultado, contra falha com oportunidade nova, que e achado
de volta na fila) e `cancelada`, que *"afirma menos ainda: a tarefa nunca respondeu nada"*.

**Para quem registra: zero alem deste documento.** Nada a implementar aqui. Se a decisao vier,
o custo de implementa-la e uma aresta a mais em `marcarSemDesfecho` mais o texto do estado — e
isso e outra rodada, com tarefa propria.

## Critério de morte

Morre se for medido que a subfaixa **ja tem portador vivo com dono** — um documento em estado
nao terminal (`aberta`, `aceita`, `em_tarefa`, ou item de zeladoria `aberta`) cujo enunciado seja
a pergunta de 6b. `DEC-006` e `DEC-007` **nao** contam: as duas a declaram aberta e nenhuma a
carrega como pendencia com dono, que e a distincao que este item faz.

Morre tambem se o dono decidir a subfaixa: a decisao e o desfecho, e o registro cumpriu a funcao.

## Busca de duplicata

Buscado em 2026-09-07 21:02:29 com

```
node research/ferramentas/busca-literal.js buscar --termo "falhou/cancelada" --termo subfaixa \
  --termo "artefato resolvedor" --em research/oportunidades --em research/zeladoria
```

`"total_hits": 5`, e os cinco sao (re-rodado as 21:08:58 depois de este documento existir devolve
`"total_hits": 26` em `"arquivos_varridos": 1484`, e a diferenca sao os documentos que acabei de
criar):

- **`OP-018`** (`.log.md`, linha 24) — a entrada de encerramento de 2026-09-07, que **cita** a
  lacuna para justificar a escolha de `encerrar`. Cita, nao carrega: `OP-018` esta `encerrada`,
  e item encerrado nao e portador. **Nao esta sendo reaberta por este documento**;
- **`OP-651`** (`.md` linha 115 e `.log.md`) — **a candidata mais forte, e nao serve.** Ela e a
  instancia auto-observada do defeito e nomeia tres perguntas em aberto, entre elas *"qual e o
  estado certo para uma oportunidade cuja tarefa terminou sem resolve-la"*. Duas diferencas: (i)
  ela pergunta pela faixa `concluida`, que `DEC-006` **ja decidiu**; (ii) ela esta em
  `sem_desfecho` (conferido no front matter em 21:02:29), que e estado terminal — nao esta na fila
  de ninguem. Um item terminal nao carrega pendencia viva;
- **`OP-233`** (linha 34) — o rename `obsidian`/`legacy` e citacoes quebradas. Outro objeto.

Conferido tambem `research/oportunidades/DECISOES-PENDENTES.md` (`substituido`) e a fila inteira
de zeladoria (`Z-001` a `Z-064`, 21:02:20). Nenhum portador.

## O que NAO se sustenta

- **Nao se sustenta que este documento decide a subfaixa.** Ele nao propoe estado, nem aresta, nem
  rotulo. Propor um seria mudar norma, que `zelador.md` secao 5 proibe expressamente;
- **Nao se sustenta que `OP-018` foi encerrada errado.** A escolha esta declarada e argumentada no
  motivo dela, e o vazio de norma e justamente a razao pela qual ela teve de ser argumentada. Este
  item **nao pede reversao de ato nenhum** da migracao dos 25;
- **Nao se sustenta que as 38 tarefas em `falhou`/`cancelada` tenham oportunidade de origem.** O
  numero 38 mede tarefas, nao pares. O vinculo `OP -> tarefa` nao existe em campo — `DEC-006`
  registra que a regex do gerador alcancou 20 de 29 pares —, entao quantas dessas 38 nasceram de
  oportunidade e **medicao que nao foi feita**, e afirma-la aqui seria numero sem comando;
- **Nao se sustenta que a lacuna esteja causando dano medido hoje.** O que esta medido e a
  ausencia de portador. Que ela produza rotulo errado no futuro e previsao, nao medicao.

## Decisão

**Aceita pelo planejador em 2026-11-28 por `planejador-OP670-s1`.** Encaminhada para `T-311`.

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita, **sem tarefa**: a pergunta que ela carrega (o que fazer com a oportunidade cuja tarefa terminou `falhou` ou `cancelada`, `DEC-006` §6b) é decisão do dono, e esta OP, `aceita`, passa a ser o portador vivo que a morte dela diz faltar. Ganhou caso nesta rodada: várias OPs ficaram `aceita` com o conserto na reentrega de uma tarefa `bloqueada` (`OP-576`, `OP-648`, `OP-663`, `OP-676`, `OP-734`, `OP-738`, `OP-739`, `OP-741`), e, se o `diretor` cancelar uma dessas tarefas, a OP fica sem destino pela mesma lacuna. Registrei `aceita` e não `em_tarefa` justamente para que voltem à fila nesse caso.

Seis perguntas: (1) vivo: `DEC-006` §6b a declara aberta; (2) morte observável (portador com dono ou decisão); (3) —; (4) sem duplicata; `OP-018` está `encerrada`; (5) o ato é a decisão do dono; (6) —.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

### Acréscimo de 2026-11-28 por `planejador-OP670-s1` — esta OP sai da leitura "decisão do dono" e vira tarefa

O parágrafo acima, de 2026-09-23, diz que a pergunta de `DEC-006` §6b "é decisão do dono". Ele fica
como está, por ser registro datado, e **deixa de valer como leitura**, por duas razões:

1. **Ordem do dono, no chat, em 2026-11-28, literal:** *"uma das premissas do projeto é ele andar
   sozinho sem mim, então não existe 'é uma decisão que só você pode tomar', tem que ter um fluxo
   de validação que siga sem mim"* — dita sobre esta mesma faixa `falhou`/`cancelada`;
2. **`DEC-009` §4** derrubou o item 1 da lista fechada de `escalada-ao-dono.md` §1: mudar
   protocolo, papel e `DEC-*` é ato do fluxo, com o rito normal (tarefa com critério de morte,
   parecer de `revisor-critico`, conformidade de `revisor-integrador`, histórico), e o quórum
   escala com o nível do arquivo (`DEC-010`; catraca `research/ferramentas/catraca-normativa.js`).
   O que continua do dono são os itens 3, 4 e 5 da lista, e a faixa não cai em nenhum deles.

**Medição de 2026-11-28 (script do planejador no scratchpad: lê as OPs `em_tarefa`, extrai
`T-NNN` da marca "Encaminhada para" e lê o estado reduzido da cadeia de eventos com
`readTask`):** 5 OPs `em_tarefa`, 4 delas com tarefa em estado terminal que `sem-desfecho`
recusa: `OP-1020`→`T-310` (`falhou`), `OP-681`→`T-176` (`falhou`), `OP-598`→`T-150`
(`cancelada`), `OP-694`→`T-179` (`cancelada`). O mesmo comando acusa só essas quatro, o que
reproduz a medição do arquiteto no mesmo dia. `OP-018`→`T-032` (`falhou`) é o caso histórico,
resolvido à mão por `encerrar` em 2026-09-07.

Esta OP segue **`aceita` até a tarefa ser criada**; a criação a leva a `em_tarefa` pelo
`planejar.js` (`criar()`), com a marca e a linha de histórico do próprio ato. A tarefa decide a
faixa por regra escrita, implementa na ferramenta e na norma e aplica às quatro OPs, e **não**
toca nas quatro condições de `AGENTS.md` §2.5 nem nos itens 3, 4 e 5 da escalada. O dono pode
reverter, e nada espera por ele.

### Nota de encerramento de 2026-11-28 por `integrador-T311-s1` (proposta 2 de `T-311`; terceiro texto de Z-111 parte 2)

A leitura de 2026-09-23 acima, "a pergunta é decisão do dono", deixou de valer: a faixa `falhou`/`cancelada` foi decidida pelo fluxo em `T-311` (executor `cientifico-T311-s1`, crítico `critico-T311-s1`, integrador `integrador-T311-s1`), e a regra mora em `research/governanca/FLUXO.md` §7 e no item 10 de `research/governanca/papeis/revisor-integrador.md`. O texto de 2026-09-23 fica como registro datado. A OP está `encerrada` pelo artefato `research/tarefas/T-311/outbox/resultado.md`.
