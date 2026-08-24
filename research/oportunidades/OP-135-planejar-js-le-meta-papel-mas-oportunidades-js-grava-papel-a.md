---
id: OP-135
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: medido pelo arquiteto em 2026-08-16 ao criar T-057 a partir de OP-111 (papel_alvo: diretor) e receber papel: agente-cientifico
papel_alvo: diretor
criado_em: 2026-08-16
atualizado_em: 2026-08-24
---

# OP-135 — planejar.js le meta.papel mas oportunidades.js grava papel_alvo: as 60 oportunidades que declaram papel nunca rotearam, e toda tarefa criada pelo planejador nasce agente-cientifico

## Oportunidade

`research/ferramentas/oportunidades.js` linha 171 grava o campo como **`papel_alvo`**.
`research/ferramentas/planejar.js` linha 162 le **`meta.papel`**, chave que nenhuma
oportunidade tem. Logo `op.papel` e sempre `null`, e a linha 255
(`role: options.papel || op.papel || "agente-cientifico"`) cai sempre no ultimo termo.

**60 oportunidades declaram `papel_alvo`. Zero rotearam.** Toda tarefa que o planejador criou
nasceu `papel: agente-cientifico`, inclusive as que pedem explicitamente outro papel.

O comentario das linhas 251-254 do proprio `planejar.js` descreve o conserto como **feito**:

> *"O papel era fixo em agente-cientifico, e isso produzia tarefa mal-enderecada (...) mais uma
> rodada queimada pelo mesmo motivo de OP-017. A oportunidade pode declarar `papel:`."*

A oportunidade **nao** pode declarar `papel:` — a ferramenta que a cria grava `papel_alvo`. O
conserto de `OP-017` foi escrito e nunca funcionou; a prosa do comentario mascarou isso.

## Por que vale

**Medido hoje, sobre instancia nova.** `T-057` foi criada de `OP-111`, que declara
`papel_alvo: diretor`, e nasceu `papel: agente-cientifico`.

**E `OP-111` e justamente a devolucao que trava o fluxo.** Os dois bloqueios de 2026-08-16
(`T-040` as 13:32, `T-050` as 19:27) terminam com o mesmo pedido escrito no evento: a tarefa
*"passa a esperar quem pode decidir o destino da devolucao (**diretor**)"*. O fluxo nao
consegue produzir tarefa de diretor a partir de oportunidade — entao o pedido dos dois
bloqueios nao tinha como ser atendido. O defeito de roteamento e **a razao de os bloqueios nao
drenarem**, e nao um incomodo lateral.

**Contagem atual das tarefas por papel:** 25 `agente-cientifico`, 31 `montador-contexto`,
**1** `diretor`. Os 31 e o 1 vieram de geradores proprios (migracao), nao do planejador. O
planejador produziu 25 tarefas e 25 vezes o mesmo papel.

**O que se perde ao nao fazer:** toda oportunidade de processo — as que pedem `diretor`,
`planejador` ou `curador` — vira tarefa de executor. Quem a pega bloqueia por falta de
autoridade, exatamente a rodada queimada que `OP-017` existia para evitar.

## Custo estimado

**O conserto e de uma linha:** `planejar.js:162` passar a ler `meta.papel_alvo || meta.papel`.

Caro e o resto:

- **passivo**: as tarefas vivas criadas pelo planejador cujo `papel` esta errado precisam ser
  reendereçadas uma a uma, e algumas ja foram executadas com o papel errado;
- **conferir se ha outros pares assim**: `oportunidades.js` grava `classe_defeito`, e
  `planejar.js` nao le esse campo em lugar nenhum — pode ser a mesma familia de erro, ou pode
  ser deliberado (o comentario da linha 64-66 diz que classificar por `classe_defeito` seria
  adivinhar). Precisa ser lido, nao presumido;
- **o comentario mentiroso**: a prosa das linhas 251-254 afirma um conserto que nao existe. Ela
  tem de cair junto, senao a proxima leitura repete a confianca.

## Criterio de morte

A tarefa derivada **falha** se:

1. ~~`grep -c "^papel:" research/oportunidades/*.md` retornar **> 0**~~ — **criterio mal
   escrito, e ja executado: retorna 1.** `OP-019` grava `papel: diretor`, a mao e nao pela
   ferramenta. Isso **nao** refuta o diagnostico; e o **controle positivo** dele: `T-034`,
   criada de `OP-019`, e a **unica** das 25 tarefas do planejador com papel diferente de
   `agente-cientifico`, e o papel dela e `diretor`. O caminho de leitura funciona quando a
   grafia bate — e 60 oportunidades usam a outra grafia. O criterio correto e o inverso: **se
   `T-034` NAO tivesse `papel: diretor`**, a causa seria outra e este documento erraria o atomo;
2. depois do conserto de uma linha, criar tarefa a partir de uma oportunidade com
   `papel_alvo: diretor` **continuar** produzindo `papel: agente-cientifico`;
3. o conserto quebrar a criacao de tarefa a partir de oportunidade **sem** `papel_alvo`: o
   fallback para `agente-cientifico` tem de continuar valendo, e e ele que sustenta as 60-N
   oportunidades sem declaracao.

## Busca de duplicata

| busca | achado |
|---|---|
| `papel_alvo` em `research/oportunidades/` | 60 declaracoes; **nenhuma OP sobre o campo nao ser lido** |
| `^papel:` em `research/oportunidades/` | **1** (`OP-019`, a mao) — e a unica que roteou, via `T-034` |
| `OP-017` | citada no comentario de `planejar.js` como origem do conserto; `encerrada` |
| `OP-028` | citada em `oportunidades.js:130` como quem pediu o campo; `encerrada` |
| `roteamento`, `mal-endereçada`, `papel errado` | `OP-113` (fonte legada muda entre plan e build) e `OP-114` (`planejar.js` carimba `classe: pesquisa` em toda tarefa) — **vizinhas e da mesma familia**, nenhuma cobre o campo do papel |

**`OP-114` e a mais proxima e nao e duplicata:** ela mede `classe` carimbada fixa; esta mede
`papel` carimbado fixo. Mesmo arquivo, mesma linha de codigo (`criar`), campos diferentes e
consequencias diferentes — `classe` afeta contabilidade, `papel` afeta quem consegue executar.
Se as duas virarem tarefa, vale fundir; a decisao e do planejador, nao deste documento.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `research/ferramentas/planejar.js` lê `meta.papel_alvo` antes do fallback legado `meta.papel`. Artefato resolvente: commit `b1ca3a3`, incorporado na tarefa concluída `T-057`.**
