---
id: OP-219
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-069
papel_alvo: diretor
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-219 — o degrau em_revisao -> em_conformidade e fechado por ator que nao escreveu o parecer, e o mesmo ator recebe a ordem de integrar: T-069 e a primeira instancia medida do limite que tarefas.js declara nao medido

## Oportunidade

`tarefas.js:474` deriva o critico como `atorDe(eventos, "em_revisao")` — o ator que
ENTROU em `em_revisao` —, e a porta `QUORUM_INSUFICIENTE` de `tarefas.js:482` compara o
integrador contra esse valor. Quando o ator que fecha `em_revisao -> em_conformidade` NAO e
o que entrou em `em_revisao`, ele carimba o veredito de merito sem que nenhuma porta o
registre como critico, e permanece elegivel a receber a ordem de `concluida` da mesma tarefa.

## Por que vale

Medido em T-069, com os comandos abaixo:

```
grep -E "^(estado_anterior|estado_destino|ator):" research/tarefas/T-069/eventos/00000{8,9}-tarefa-transicao.md
grep -E "^(ator|severidade|estado):" "research/revisoes/RC-T-069-os-dois-ramos-do-criterio-de-morte-reproduzem-byte-a-byte-nu.md"
npm run research:despertar -- --ator agente-1 --reservar
```

| evento | transicao | ator |
|---|---|---|
| `000008` | `resultado_entregue -> em_revisao` | `agente-3` |
| `000009` | `em_revisao -> em_conformidade` | **`agente-1`** |

`RC-T-069` tem `ator: agente-3`, e o motivo do evento `000009` diz literalmente
*"merito julgado por agente-3 em RC-T-069 ... Nao refiz a revisao"*. Isto e: `agente-1`
afirmou que o julgamento de merito terminou — que `DESPERTAR.md` secao 2 nomeia como degrau
de **veredito**, aquele em que "reservar viraria julgar" — sem ser quem julgou.

A porta nao pega: `critico` resolve para `agente-3` (evento `000008`), e o despertar da
rodada seguinte serviu a `agente-1` a ordem de `revisor-integrador` sobre a MESMA T-069.
`agente-1` seria entao o ator dos dois degraus de veredito da tarefa — merito e rito —, que
e a segunda das tres recusas de `DESPERTAR.md` secao 1.

**Isto e exatamente o limite que o proprio codigo declara e diz nao ter medido**,
em `tarefas.js:503-506`: *"a guarda tranca `em_revisao` ... Um ator que encontrasse a tarefa
JA em `em_revisao` por mao de terceiro ainda poderia fecha-la em `em_conformidade`; fechar
tambem esse degrau exigiria decidir o que fazer quando o critico da volta anterior e o unico
ator restante, e isso nao foi medido."* T-069 e a primeira instancia medida.

**O que NAO caiu, e por isso este achado e `menor` na pratica e nao bloqueou a integracao de
T-069:** as tres recusas load-bearing seguem intactas na cadeia real de T-069 — executor
`agente-2` distinto de montador `agente-1`, de critico `agente-3` e de integrador `agente-1`;
critico `agente-3` distinto de integrador `agente-1`. O parecer de merito foi escrito por um
terceiro ator e nao foi refeito por ninguem. O defeito e que a maquina nao SABE disso: ela
concede a passagem pelo valor errado, e o resultado correto veio da mao de quem recebeu a
ordem, nao da porta.

O que se perde ao nao fazer: a separacao volta a depender de o agente parar a mao — que e
precisamente o argumento com que `tarefas.js:496-501` justificou fechar a direcao inversa
(tres instancias, T-040, T-050 e T-062, "a separacao so se manteve porque quem recebeu a
ordem a recusou a mao").

## Custo estimado

Baixo para o registro, medio para a decisao. O campo ja e derivavel sem estado novo: o ator
do evento `em_revisao -> em_conformidade` esta no ledger. O que custa e a decisao que o
proprio comentario de `tarefas.js:505-506` adia — o que fazer quando fechar esse degrau deixa
a tarefa sem ator elegivel. Coincide com o territorio de `OP-214` (o integrador que devolveu
ja e derivavel por `atorDe`) e com a peca 1 de `OP-111`.

## Critério de morte

Construir num root temporario uma tarefa em que o ator X entra em `em_revisao`, o ator Y
fecha `em_revisao -> em_conformidade` sem escrever parecer, e Y pede `concluida`. Falha —
isto e, o defeito nao existe — se a maquina de hoje ja recusar Y. Falha tambem, em sentido
oposto, se a guarda proposta recusar o caso legitimo em que Y fecha o degrau e um TERCEIRO
ator Z integra: nesse caso o discriminante escolhido esta apertado demais, e o resultado e
qual ator ficou sem saida.

## Busca de duplicata

Buscado com `grep -ril "em_revisao.*em_conformidade\|ator_conformidade\|fecha-la em .em_conformidade" research/oportunidades/*.md`.
Encontradas e conferidas: `OP-030` (despertar --reservar transiciona sem conferir artefato),
`OP-035` (T-033 chegou a concluida sem parecer), `OP-111` (reentrada em resultado_entregue;
peca 1 pede `ator_conformidade`), `OP-155`, `OP-169`, `OP-214` (integrador que devolveu ja e
derivavel). **Nenhuma mede este degrau**: `OP-111` peca 1 pede o campo, e `OP-214` mostra que
ele e derivavel, mas as duas tratam do ator que DEVOLVEU (`em_conformidade -> devolvida`), nao
do que FECHOU `em_revisao -> em_conformidade`. Sao arestas distintas do mesmo no. Nao e
duplicata; e a vizinha que faltava.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. O código projeta `ator_merito`, agrega os dois juízes em `juizesDeMerito` e filtra ambos no despertar. Artefato resolvente: commit `5af2996`, validado na conclusão de `T-069`.**
