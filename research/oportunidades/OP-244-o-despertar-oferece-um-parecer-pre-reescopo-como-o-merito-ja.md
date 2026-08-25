---
id: OP-244
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aberta
origem: T-046, revisao critica de merito da entrega reescopada (agente-3, 2026-08-20)
papel_alvo: planejador
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# OP-244 — o despertar oferece um parecer PRE-REESCOPO como o merito ja julgado da entrega POS-REESCOPO: RC-T-046 e de 2026-08-19 e a entrega sob revisao foi escrita em 2026-08-20T06:09:48Z, depois do reescopo do arquiteto no evento 000013

## Oportunidade

Quando existe parecer para o alvo, `despertar.js` serve a ordem de `revisor-critico` com o
`porque` *"parecer de merito JA ESCRITO (...): nao refaca a revisao. O que falta e
transicionar"*. A checagem e por **existencia**, nao por **vigencia**: nada compara a data do
parecer com a da entrega que ele deveria julgar, nem com o reescopo que trocou o objeto.

## Por que vale

**Medido em T-046, na rodada de 2026-08-20 (ator `agente-3`):**

| fato | fonte | instante |
|---|---|---|
| RC-T-046 escrito (`severidade: maior`, `ator: agente-1`) | front matter `criado_em`/`atualizado_em` | 2026-08-19 |
| arquiteto reescopa T-046 (`bloqueada -> contexto_pendente`) | evento 000013 | 2026-08-19T23:21:55.120Z |
| bundle remontado; `tarefa_sha256` 44cd21a6 → 41f539ac | evento 000015 | 2026-08-20T05:33:35.528Z |
| **entrega sob revisao escrita** (as duas edicoes + a nova §9) | evento 000018 | 2026-08-20T06:09:48.086Z |
| despertar serve `revisor-critico` dizendo "parecer JA ESCRITO ... nao refaca a revisao" | evento 000019 / saida de `despertar.js --ator agente-3` | 2026-08-20T06:25:25.762Z |

RC-T-046 julga o merito da **classificacao de RES-T-046** — o rotulo `Estado de execucao:
passou`. A entrega que a ordem manda nao rerevisar foi escrita **~31 horas depois** dele, e
o proprio evento 000015 registra que o escopo anterior deixou de valer: *"o bundle anterior
(2026-08-18) congelava o escopo ANTIGO e seu `tarefa_sha256` 44cd21a6 nao casa mais com a
`tarefa.md` vigente (41f539ac)"*. O parecer nao pode ter julgado o que ainda nao existia.

**O efeito, se a ordem for obedecida ao pe da letra:** o agente transiciona
`em_revisao -> em_conformidade`, que por `DESPERTAR.md` §1 **afirma que o merito esta
julgado**, sem que ninguem tenha julgado o merito da entrega sob revisao. As portas nao
pegam: `PARECER_AUSENTE` ve um parecer e passa, `PARECER_BLOQUEANTE_ABERTO` so dispara em
`bloqueante` e RC-T-046 e `maior`. Nesta rodada a separacao so se manteve porque o agente
leu as datas e refez a revisao a mao — o mesmo padrao que `DESPERTAR.md` §1 ja registra em
`T-040`, `T-050` e `T-062`, e o mesmo que a §2 chama de *fluxo que so funciona quando o
humano transporta o achado a mao*.

**Agravante especifico do reescopo:** `revisao-critica.js` deriva o id de `RC-${alvo}`
(linha 116), entao a segunda entrega do mesmo alvo nao tem onde receber parecer proprio sem
cunhar `id` duplicado — ver OP-245. As duas juntas fecham a saida: a maquina nao aceita
parecer novo, e o despertar afirma que o velho basta.

## Custo estimado

Baixo a medio. O sinal ja existe no ledger: comparar `criado_em`/`atualizado_em` do parecer
com o `ocorrido_em` do ultimo evento de entrada em `resultado_entregue`, e — mais forte —
com o `tarefa_sha256` vigente contra o que valia quando o parecer foi escrito. Se o parecer
for anterior, o `porque` deve dizer *"parecer existente e ANTERIOR a esta entrega: revise"*
em vez de *"nao refaca a revisao"*. O que a encarece e decidir o caso intermediario (entrega
devolvida e reentregue **sem** reescopo), que nao foi medido aqui.

## Critério de morte

Rodar `despertar.js` contra uma tarefa em `em_revisao` cujo parecer seja anterior ao ultimo
evento de entrada em `resultado_entregue`: se o `porque` ainda disser "nao refaca a revisao",
a derivada **falhou**. T-046 na sua forma atual serve de caso de teste direto.

## Busca de duplicata

Busquei por `parecer`, `reescopo`, `vigencia`, `despertar` e `porque` na fila:

- **OP-100** — *parecer bloqueante nao e reavaliado quando a causa que ele mediu e consertada
  fora da tarefa*. Vizinha mais proxima e **distinta**: la o parecer envelhece porque o mundo
  mudou fora da tarefa; aqui ele envelhece porque o **objeto** da tarefa foi trocado dentro
  dela, e o defeito esta no texto que o despertar imprime;
- **OP-242** / **OP-241** — guardas de separacao que leem so o ultimo evento de um tipo.
  Mesma familia de *leitura rasa do ledger*, mas medem `exigirSeparacao`, nao a rota do
  parecer;
- **OP-226** — reconciliacao que ficou so na prosa do bundle e que `tarefas.js` nao le. Tema
  vizinho (norma que o codigo nao alcanca), alvo diferente.

Nenhuma cobre vigencia de parecer apos reescopo.

## Evidencia consolidada em 2026-08-25

`OP-384` reproduziu o mesmo defeito em `T-050`: `RC-T-050`, anterior ao blob `4f435bd`, foi
servido com a instrucao `nao refaca a revisao` contra a entrega que continha justamente os
sete consertos prescritos por ele. Os eventos de `T-052` e `T-059` registraram ocorrencias
adicionais da mesma ordem antiga contra entrega reexecutada. O objeto continua unico:
vincular o parecer a rodada/blob que ele julgou, em vez de casar apenas por alvo e estado.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
