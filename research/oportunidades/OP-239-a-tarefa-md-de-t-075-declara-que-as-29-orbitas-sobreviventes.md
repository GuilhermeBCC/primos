---
id: OP-239
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-075 (montagem, agente-2)
papel_alvo: agente-cientifico
criado_em: 2026-08-20
atualizado_em: 2026-08-24
---

# OP-239 — a tarefa.md de T-075 declara que as 29 orbitas sobreviventes tem forma T_O=c*(p-5)*(p-2-2u^2), e a recontagem dos coeficientes congelados de T-053 le 24: as outras 5 (28, 221, 226, 550, 563) ajustam em base de 10 termos com p^3 e p^2*u^2 nao nulos

## Oportunidade

O objetivo de `research/tarefas/T-075/tarefa.md` afirma que "as formas fechadas medidas em
T-053 para 29 orbitas de c4(Gamma_e)" sao "do tipo `T_O(p) = c*(p-5)*(p-2-2u^2)`". A
afirmacao vale para 24 das 29 e e falsa para 5.

**A medicao, com o comando.** Recontei os coeficientes das 29 linhas de
`research/tarefas/T-053/outbox/tabelas/modelo_p_u2.csv` — as linhas cujo `orbita` aparece em
`anomalia_36_sobreviventes.csv` e cujo `modelo_exato` e `true` — testando proporcionalidade
exata ao vetor `(10, -7, 10, 1, -2, 0)` da base de 6 termos `[1, p, u^2, p^2, p*u^2, u^2^2]`,
que e a expansao de `c*(p-5)*(p-2-2u^2)`. Script proprio em Node, 2026-08-20, sobre as
tabelas congeladas:

| | orbitas |
|---|---|
| casam, com `c` em `{96, 48, 24, 12}` | **24** — 37, 38, 41, 45, 88, 98, 100, 217, 220, 222, 223, 225, 231, 253, 306, 346, 380, 411, 431, 499, 503, 512, 553, 566 |
| **nao casam** | **5** — 28, 221, 226, 550, 563 |

As 5 sao exatamente as que a coluna `base_usada` do proprio CSV marca com `10` e nao com `6`:
ajustam na base de 10 termos, com coeficiente **nao nulo** em `p^3` e em `p^2*u^2` e
coeficiente **nulo** no termo constante. Nenhuma delas cabe numa base de 6 termos, logo
nenhuma pode ser escrita como `c*(p-5)*(p-2-2u^2)` para constante `c` alguma.

## Por que vale

**A origem da generalizacao e rastreavel, e e o padrao que importa.** `T-053-resultado`
secao 7.4 exibe **uma** forma fechada, e diz por que a exibe: *"Forma fechada legivel,
exibida porque e curta e verificavel (orbita 38, grau 6, |O| = 24)"*. A entrega nunca afirmou
que as 29 tem essa forma — afirmou que 29 tem **modelo `(p, u^2)` exato**, que e outra coisa.
A generalizacao aparece pela primeira vez na proposta (`PROP-T-053`) e foi copiada verbatim
para o objetivo e para o `criterio_de_morte` de `T-075`. E a mesma anatomia que `OP-226` mediu
no criterio de morte herdado: o texto viaja da proposta para a tarefa sem que ninguem o
reconfira contra a tabela.

**O que se perde ao nao fazer.** O `criterio_de_morte` de T-075 fala em "as 29" nas duas
metades. Um executor que leia a premissa como verdadeira tem tres saidas ruins e nenhuma boa:
procura a reducao so para a forma de 6 termos e responde por 24 chamando-as de 29; ou tenta
encaixar as 5 na forma que elas nao tem e conclui que "nao ha reducao" por um motivo que e
artefato da premissa; ou repete a frase da tarefa no resultado — que e literalmente o defeito
de `OP-082`, em que o criterio de aceitacao obrigava o executor a repetir uma afirmacao falsa
da montagem.

**O conserto e barato e nao e do executor.** Reescopar o objetivo e o criterio de morte de
T-075 para "duas familias de forma fechada" e edicao de `tarefa.md`, que e autoridade de
`diretor`/`planejador`. A montagem de T-075 ja declarou o conflito em `instrucoes.md`
(conflito 3) e mandou o executor responder pelas duas familias separadamente, o que contem o
dano nesta rodada mas **nao** conserta o texto da tarefa nem o das tarefas futuras que
derivarem dela.

## Custo estimado

Baixo. Uma edicao de `research/tarefas/T-075/tarefa.md` (objetivo e `criterio_de_morte`), ou
uma decisao explicita de que o escopo de T-075 sao so as 24 e as 5 vao para tarefa propria. O
que a torna nao trivial e que `tarefa.md` ja esta congelada por `tarefa_sha256` no bundle de
T-075: editar agora invalida o bundle e exige remontagem (`OP-101`). Decidir antes de o
executor aceitar custa uma remontagem; decidir depois custa a rodada inteira.

## Critério de morte

Falha se a recontagem por um segundo ator, sobre a mesma
`research/tarefas/T-053/outbox/tabelas/modelo_p_u2.csv`, devolver 29 orbitas com vetor de
coeficientes proporcional a `(10, -7, 10, 1, -2, 0)` — porque entao a premissa da `tarefa.md`
esta certa e o defeito e da minha recontagem. Falha tambem se as 5 orbitas (28, 221, 226,
550, 563) admitirem, em base de 6 termos, ajuste exato que preveja os 4 primos cegos
(173, 181, 193, 197) com os `T_O` congelados em `saida_modelo_p_u.txt` — porque entao a base
de 10 termos era escolha do ajustador e nao propriedade das orbitas.

## Busca de duplicata

Busquei por `p-2-2u`, `p - 2 - 2u`, `(p-5)(p-2` e `modelo_p_u2` em `research/oportunidades/`
e em `research/revisoes/`. `RC-T-053` conferiu a formula de **uma** orbita (a 38) e a validou
— *"a formula publicada e correta"* — e nao mediu a generalizacao para as 29, que e o objeto
aqui. `OP-236` toca as mesmas 36 orbitas mas por outro eixo: a discordancia entre as duas
leituras do controle anti-`R-13`. `OP-226` e a duplicata mais proxima em **anatomia** (texto
herdado que chega errado a tarefa derivada), e nao em objeto. Nenhuma cobre esta.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-075` registrou a correção histórica em seu resultado: duas famílias, `24 + 5`, com as cinco órbitas excepcionais nomeadas e ambas as formas verificadas em 29/29 órbitas. Evento terminal `000010`.**
