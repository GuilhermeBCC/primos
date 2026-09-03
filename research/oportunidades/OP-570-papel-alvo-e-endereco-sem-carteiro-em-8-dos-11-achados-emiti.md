---
id: OP-570
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: revisao adversarial de Z-043, 2026-09-02
papel_alvo: diretor
criado_em: 2026-09-02
medido_em:
  - research/ferramentas/despertar.js@e1bf858d5070
  - research/ferramentas/retrospectiva.js@9ce3c6cbed45
atualizado_em: 2026-09-03
---

# OP-570 — papel_alvo e endereco sem carteiro em 8 dos 11 achados emitiveis: oportunidadesDaOrdem so e anexada a ordem de tarefa e a escalada, e ordem de planejador ou curador nunca carrega oportunidade

## Oportunidade

Se `despertar.js` anexar `oportunidadesDaOrdemComTeto(papel, null)` também às ordens **sem tarefa** — diretor-lab, curador e planejador —, então uma oportunidade com `papel_alvo` desses papéis chega a quem pode agir; hoje ela nunca chega, e o campo é endereço sem carteiro.

## Por que vale

**Medido em 2026-09-02.** `oportunidadesDaOrdemComTeto` tem exatamente **dois** chamadores em
`research/ferramentas/despertar.js`: a faixa de escalada (papel fixo `diretor`) e a ordem de
**tarefa** (papel derivado do degrau). As três ordens sem tarefa — diretor-lab, curador,
planejador — **não anexam `oportunidades`**.

Os papéis que uma ordem de tarefa pode carregar são `revisor-critico`, `revisor-integrador` e o
papel escrito na tarefa. Nas 146 tarefas do acervo esse campo é `agente-cientifico` 114 vezes,
`montador-contexto` 30 e `diretor` 2. **`planejador` e `curador`: nunca.**

Consequência sobre os achados que `Z-043` acabou de rotear:

| | |
|---|--:|
| achados que emitem oportunidade (severidade alta/media) | 11 |
| desses, com `papel_alvo` que o despertar **nunca** serve | **8** |

Os oito: `criterio-decorativo`, `ma-formulacao`, `passivo-crescendo`, `fila-parada`,
`gargalo-espera-recente`, `vazao-gargalo-trocou`, `regra-do-vazio`, `funil-de-pesquisa-seco`.

O item 3 de `Z-043` — dar endereço ao dono do achado — está **certo e incompleto**: o campo passou
a ser tipado e validado, mas para a maioria dos achados não existe entrega. Declarar `papel_alvo`
sem isto é endereço sem carteiro.

**Assimetria adicional, medida e não declarada por ninguém:** `oportunidadesDaOrdem` roteia apenas
oportunidade com `estado: aberta`, enquanto a deduplicação de `emitir` silencia a chave até ela
ficar `encerrada` ou `recusada`. Estado da fila hoje: **aberta 6, aceita 122, em_tarefa 22**. A
janela em que a oportunidade é entregue é estreita; a janela em que ela cala a re-emissão é larga.
É o mecanismo exato que prende `bloqueios-abertos` desde 2026-08-12 por causa de `OP-018`, que está
`em_tarefa` — nem entregue nem silenciosa.

**O que se perde sem fazer:** `OP-569` (ligar a emissão) fica sem sentido para 8 dos 11 achados —
emitir para um endereço que ninguém recebe produz fila que só cresce.

## Custo estimado

Pequeno em código: três chamadas de `oportunidadesDaOrdemComTeto` nas ordens sem tarefa, no padrão
que os dois chamadores existentes já usam.

O que a torna cara é decidir o **predicado de entrega**. Rotear só `aberta` deixa 144 oportunidades
(aceita + em_tarefa) invisíveis para quem poderia agir; rotear `aceita` também pode servir ao
planejador trabalho que ele já triou. E há interação com a deduplicação: se a entrega passar a
incluir `aceita`, a assimetria acima muda de forma e precisa ser reavaliada junto. Isso é
julgamento de fluxo, não conserto mecânico — por isso é oportunidade e não item de zeladoria.

## Critério de morte

A tarefa derivada FALHA se: (a) a ordem sem tarefa passar a carregar oportunidade que o papel
servido não pode executar (medir por papel, contra o arquivo de cada papel); (b) o número de
oportunidades anexadas a uma ordem estourar o teto que `oportunidadesDaOrdemComTeto` já aplica,
transformando a ordem num despejo; (c) mudar o predicado de `aberta` para incluir outros estados
sem reavaliar a deduplicação de `emitir` no mesmo ato; (d) `npm test` ou `validar.js` regredirem.

## Busca de duplicata

Buscado `oportunidadesDaOrdem`, `papel_alvo` e `TETO_OPORTUNIDADES_NA_ORDEM` em
`research/ferramentas/`, `research/governanca/` e `research/oportunidades/`. Encontradas
`OP-475/OP-485/OP-497/OP-498` (vínculo de subator com tarefa, não roteamento de oportunidade) e
`OP-566` (parecer sem degrau). Nenhuma trata de a qual ordem a oportunidade é anexada. Sem
duplicata.

## Decisão

aceita. Reconferido `research/ferramentas/despertar.js` em 2026-09-03:
`oportunidadesDaOrdemComTeto` tem exatamente dois chamadores (linha 762, faixa de escalada com
papel fixo `diretor`; linha 1105, ordem de tarefa com o papel do degrau) — nenhuma chamada nas
ordens sem tarefa (diretor-lab, curador, planejador). O achado confere.

Bloqueio real, nao falta de informacao: o proprio custo estimado diz "isso e julgamento de
fluxo, nao conserto mecanico — por isso e oportunidade e nao item de zeladoria", e o motivo e
concreto — o predicado de entrega (rotear so `estado: aberta`, ou tambem `aceita`) muda o
comportamento do sistema inteiro (fila hoje: aberta 6, aceita 122, em_tarefa 22) e interage com
a deduplicacao de `emitir` que `OP-569` tambem trava por decisao pendente. Escolher o predicado
sem essa reavaliacao conjunta e exatamente o item (c) do proprio criterio de morte desta OP.
Alem disso esta OP e pre-requisito declarado de `OP-569` ("`OP-569` fica sem sentido para 8 dos
11 achados sem isto") — as duas emperram na mesma decisao de politica de fluxo (quem recebe
oportunidade, quando, e o que a fila espera que ele faca com ela), que cabe ao diretor/
planejador, nao a este executor.

Nao apliquei o conserto. Fica para o diretor decidir o predicado de entrega junto com `OP-569`
(mesma revisao adversarial de origem, mesma data, dependencia mutua declarada). O dono pode
reverter.
