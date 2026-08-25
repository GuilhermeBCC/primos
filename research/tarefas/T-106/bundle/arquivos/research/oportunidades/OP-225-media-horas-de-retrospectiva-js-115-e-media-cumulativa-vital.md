---
id: OP-225
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-047 / parecer RC-T-047 de agente-2
papel_alvo: agente-cientifico
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-225 — media_horas de retrospectiva.js:115 e media cumulativa vitalicia e esta sendo lida como taxa recente: amortecida por construcao, ela esconde variacao de 2,0 a 34,4 h por passagem nova

## Oportunidade

`retrospectiva.js:115` calcula `media_horas` como `total_ms / passagens`, e `total_ms` e a
soma **vitalicia** de `retrospectiva.js:95` e `:107` sobre toda a historia do repositorio,
incluindo as 52 tarefas terminais. Logo `media_horas` e uma media cumulativa, nao uma taxa
por periodo, e e amortecida por construcao: cada rodada nova entra dividida por um
denominador que so cresce.

`RES-T-047` secao 5 usa a estabilidade dessa media (18,7h a 20,9h de 14/ago em diante) como
evidencia de que "cada tarefa esperar mais" nao explica o crescimento do total. A grandeza
nao sustenta essa leitura. Medido por `agente-2` a partir da propria tabela de `RES-T-047`
secao 4, a media incremental entre projecoes consecutivas — `Δhoras / Δpassagens` — e:

| janela | Δhoras | Δpassagens | h por passagem nova |
|---|---:|---:|---:|
| 12→13/ago | 350,4 | 0 | n/d |
| 13→14/ago | 241,1 | 7 | **34,4** |
| 14→15/ago | 23,0 | 0 | n/d |
| 15→16/ago | 167,0 | 11 | **15,2** |
| 16→18/ago | 364,6 | 12 | **30,4** |
| 18→19/ago | 13,6 | 4 | **3,4** |
| 19/ago→vivo | 6,0 | 3 | **2,0** |

Faixa de 2,0 a 34,4 — espalhamento de 17x — no mesmo periodo em que a media cumulativa nao
saiu de 18,7–20,9. A media cumulativa esta estavel porque e cumulativa, nao porque a espera
recente esteja estavel.

**O que esta oportunidade NAO afirma.** `Δhoras/Δpassagens` tambem nao e uma taxa limpa: o
numerador inclui acrescimo em intervalos ja abertos de tarefas vivas em `criada`, nao so
espera de passagens novas. Ela nao e proposta como a grandeza certa. O que esta medido e
que **nenhuma das duas grandezas hoje disponiveis isola a taxa recente**, e que a conclusao
de `RES-T-047` secao 5 item 2 se apoia na que menos a isola.

## Por que vale

`T-072` foi criada por esta mesma revisao e seu objetivo declarado e "emitir um achado que
dispare sobre `vazao.gargalo` por si so, usando `media_horas` como grandeza e nao `horas`".
Se `media_horas` for adotada sem esta correcao, o alarme novo herda o defeito que pretende
consertar: `horas` e monotona e dispararia sempre; `media_horas` e amortecida e ficaria
quase parada. Perde-se, ao nao registrar, um segundo alarme nao calibrado — e o criterio de
morte de `T-072` **nao protege contra isso**: nos oito pontos medidos, `media_horas` vale
5,7 / 16 / 19,1 / 19,7 / 18,7 / 20,9 / 19,9 / 19,1, e um limiar em torno de 18 dispara em
seis dos oito, satisfazendo "nem todos, nem nenhum" enquanto detecta apenas o degrau unico
de 12/ago.

A conclusao geral de `RES-T-047` **nao cai** por isto: a perna independente do argumento —
`espera_por_estado` nunca decrementa (`:95` e `:107`), logo crescer nao e sinal — foi
conferida e sobrevive sozinha.

## Custo estimado

Pequeno-medio. Duas partes separaveis: (a) corrigir a leitura em `RES-T-047` secao 5 item 2
e em secao 9, que e texto; (b) decidir a grandeza de taxa que `retrospectiva.js` deveria
expor — janela movel, ou espera por passagem fechada no periodo —, que e projeto e nao
conserto. A parte (b) e o que a encarece: exige definir a janela antes de definir o limiar,
e a serie disponivel tem oito pontos em oito dias.

## Critério de morte

Rodar a grandeza escolhida contra os oito pontos de `RES-T-047` secao 4 **e** contra a
tabela incremental acima. Se ela reproduzir a mesma faixa estreita da media cumulativa
(18,7–20,9h) em vez de acompanhar a variacao medida de 2,0 a 34,4, a tarefa derivada falhou:
seria a media cumulativa com outro nome.

## Busca de duplicata

Buscado em `research/oportunidades/`: `grep -rln 'media_horas|media cumulativa|soma
vitalicia'` devolveu **zero** arquivos. `OP-055`, `OP-188`, `OP-191`, `OP-223` e `OP-224`
tocam `retrospectiva.js` por outros objetos — gargalo invisivel, emissao da projecao, pulso,
mecanismo atribuido e valor do limiar. Nenhuma oportunidade viva sobre a semantica de
`media_horas`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-073` passou a rotular `media_horas` como média cumulativa amortecida, não taxa recente, no texto do achado `gargalo-por-estado`; evento terminal `000010`.**
