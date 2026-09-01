---
id: OP-505
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: RC-T-120 achado 2
papel_alvo: agente-cientifico
criado_em: 2026-08-27
atualizado_em: 2026-09-01
---

# OP-505 — a linhagem T-114/T-116/T-118/T-120 conclui estabilidade contando argmax que nao se moveram e nunca publica a margem topo-1 vs topo-2: em T-120 so 3 de 50 pares estavam ao alcance do deslocamento e 2 dos 3 trocaram

## Oportunidade

`RES-T-120` secao 4.3 conclui *"Duas trocas em 50 argmax (25 grades x 2 estatisticas). 48 nao se
moveram"*, e a secao 5.1 defende que o teste teve poder porque o deslocamento mexeu em 904 de
904 celulas. Nenhuma das duas mede a quantidade que importa: quantos dos 50 argmax estavam a
distancia de troca. Um argmax com margem de 98% nao pode se mover sob um deslocamento cuja
mediana e `0,21%` e cujo p95 e `2,98%`; conta-lo entre os "48 que nao se moveram" e contar um
controle que nunca esteve em jogo. A frase e falseavel: medir a margem relativa entre o 1o e o
2o colocado, por grade e por estatistica, deve mostrar que a maioria dos 50 pares esta fora de
alcance do deslocamento se a frase for verdadeira.

## Por que vale

**Medido** (`RC-T-120` achado 2, mesmo instrumento congelado de `T-120`):

| pares (grade, estatistica) com margem abaixo de | quantos de 50 | quais |
|---|--:|---|
| `0,21%` (mediana do deslocamento) | **1** | `G3` sob `A` (`0,000%`, empate exato) |
| `2,98%` (p95 do deslocamento) | **3** | + `S2` sob `A` (`1,320%`), `S5` sob `Q` (`1,341%`) |
| `20,5%` (deslocamento maximo) | 12 | — |

Dos 3 pares ao alcance do p95, **2 trocaram** (`G3` e `S5`); o unico que nao trocou, `S2` sob `A`
com margem `1,320%`, tem margem MENOR que a de `S5` sob `Q`, que trocou com `1,341%`. Os outros
47 pares tem margem entre `3,2%` e `99,6%` e estavam fora de alcance por construcao.

Lido com o denominador certo, o resultado se inverte de tom: o deslocamento moveu **2 dos 3**
argmax que conseguia mover. Isso nao contradiz o veredito de `T-120` — o criterio de morte foi
medido sobre numeros pre-registrados e disparou —, mas contradiz a leitura de robustez que a
frase "48 nao se moveram" transmite. Ressalva do proprio revisor: margem pequena e condicao
necessaria para a troca, nao suficiente para mudar `POS_A` ou `POS_Q` — a tabela mede exposicao,
nao consequencia.

O que se perde ao nao fazer: a linhagem inteira (`T-114`/`T-116`/`T-118`/`T-120`) continua
publicando so a contagem de conjuntos, e qualquer leitor conclui robustez de um numerador sem
saber o denominador alcancavel.

## Custo estimado

Baixo. O dado ja e computado pelo instrumento congelado de `T-120` — falta imprimi-lo. O menor
conserto, ja nomeado pelo proprio revisor: publicar a tabela de margens por grade e por
estatistica, e reescrever a secao 4.3 com o denominador alcancavel ao lado do total ("2 trocas em
50 argmax, e 2 dos 3 argmax cuja margem estava abaixo do p95 do deslocamento"). Isso e escrita em
`RES-T-120`, tarefa cujo estado operacional e `devolvida` — fora do lease e do processo proprio de
quem executa fila de oportunidades.

## Critério de morte

Se, ao publicar a tabela completa de margens, a proporcao de argmax "ao alcance do deslocamento"
que efetivamente trocaram for baixa (por exemplo, menos de 1 em 3, o oposto de "2 de 3" medido
aqui), entao a leitura de robustez original ("48 nao se moveram") estava correta em espirito e
so imprecisa em enunciado, o denominador nao muda o tom do resultado, e a tarefa derivada
**falha**.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `margem relativa`, `48 nao se moveram` e `margem
topo`: nenhum acerto alem desta oportunidade. `OP-516` cita esta como vizinha e nao duplicata
(ela mede o argmax que oscila entre degraus de resolucao; esta mede a margem topo-1 vs topo-2 sob
o deslocamento de `T-120`). Origem: `RC-T-120` achado 2, parecer de `agente-2`; o corpo desta
oportunidade estava vazio ate esta triagem (2026-09-01) — reconstruido verbatim a partir do texto
ja medido em `research/revisoes/RC-T-120-o-veredito-de-t-120-reproduz-byte-a-byte-e-a-exclusao-mais-c.md`,
secao "Achado 2", sem medicao nova.

## Decisão

**Aceita em 2026-09-01, bloqueada.** O corpo desta oportunidade estava vazio e eu o reconstitui
integralmente a partir do texto ja medido em `RC-T-120` achado 2, sem medicao nova. Achado
correto e confirmado (2 de 3 argmax ao alcance do deslocamento trocaram). O menor conserto que a
propria oportunidade nomeia — publicar a tabela de margens e reescrever a secao 4.3 de
`RES-T-120` com o denominador alcancavel — e escrita na outbox de `T-120`, tarefa `devolvida` com
papel e lease proprios; nao e escrita de quem executa fila de oportunidades fora do processo da
tarefa. Fica para o `agente-cientifico` que retomar `T-120` aplicar o conserto conforme o
criterio de morte proprio da oportunidade.
