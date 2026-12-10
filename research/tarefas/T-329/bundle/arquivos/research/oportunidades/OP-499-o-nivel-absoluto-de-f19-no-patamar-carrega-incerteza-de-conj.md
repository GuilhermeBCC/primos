---
id: OP-499
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: T-117 (RES-T-117 secao 4.3; proposta 2, confirmada por agente-2)
papel_alvo: agente-cientifico
criado_em: 2026-08-27
atualizado_em: 2026-09-01
---

# OP-499 — o nivel absoluto de f19 no patamar carrega incerteza de conjunto de seeds de 0,01-0,02, e nao os 0,008 do erro binomial com que os valores de T-115 e T-117 estao publicados a quatro casas

## Oportunidade

O nivel absoluto de `f19` no patamar (`A >= 80 h`) carrega uma incerteza de **conjunto de
seeds** da ordem de `0,01`-`0,02`, e nao os `0,0079` do erro binomial com que `MED-T-115` e
`MED-T-117` publicam os seus valores a quatro casas decimais. A frase e falseavel: repetir
qualquer degrau do patamar sobre um terceiro conjunto de seeds disjunto deve produzir `|delta|`
compativel com `0,008` se ela for falsa.

## Por que vale

O controle C-seed de `RES-T-117` secao 4.3 repetiu a escada inteira sobre um conjunto de seeds
DISJUNTO (`4.001..8.000`) e mediu o maior `|delta|` em `0,0178` (degrau de `160 h`), **2,25
vezes** o erro binomial de `0,0079` que 4.000 sorteios em `p = 0,5` produzem, com **seis dos
sete** deltas positivos.

A causa esta medida e nao e estatistica: dentro de um conjunto de seeds os sete degraus
compartilham os mesmos sorteios (numeros aleatorios comuns), entao a curva inteira sobe ou desce
junto e os sete deltas sao UMA realizacao correlacionada, nao sete independentes.

Consequencia direta: `A*` e robusto (cai no mesmo degrau, `40 h`, nos dois conjuntos) mas o
NIVEL absoluto de cada ponto no patamar nao e, e isso alcanca os nove degraus publicados em
`MED-T-115` e o valor `0,2507` de C-sat tanto quanto os sete degraus de T-117 — todos medidos
sobre um unico conjunto de seeds e reportados a quatro casas decimais.

O ganho concreto: a comparacao que sustenta a anomalia 7.1 de `RES-T-117` e uma diferenca de
`0,0482` contra `0,2507`, e saber que a incerteza de nivel e `0,01`-`0,02` e nao `0,008` e a
diferenca entre um mergulho de `6,1` erros e um de `2,4`-`4,8` — continua real, e deixa de ser
reportavel a quatro casas.

O que se perde ao nao fazer: cada entrega desta linhagem publica quatro casas decimais sobre uma
precisao que ela nao tem, e a proxima comparacao entre degraus de tarefas diferentes vai tratar
`0,01` de diferenca como sinal.

**Medicao independente do revisor, registrada aqui porque aperta o numero e nao o afrouxa**
(`RC-T-117`, achado 1, instrumento congelado de T-117 com `main()` neutralizado): a assintota de
`f19` medida em `A = 1e10 h` sobre TRES conjuntos de seeds disjuntos da `0,2625 / 0,2635 /
0,2657` em `S19` e `0,2757 / 0,2707 / 0,2820` em `S20`. A dispersao entre conjuntos e de
`0,003` em `S19` e `0,011` em `S20`, o que **confirma a ordem de grandeza desta oportunidade em
`S20` e a atenua em `S19` no regime saturado**. Nao mede o patamar intermediario, que e onde
C-seed achou `0,0178`.

## Custo estimado

Baixo, uma rodada de replay. O instrumento esta congelado (`medir-travessia.js`), a funcao
`medirBlocosDesloc` ja parametriza o deslocamento de seed, e a mudanca e rodar a escada sobre
mais dois ou tres conjuntos disjuntos e publicar `<f19> +/- sigma` entre conjuntos em vez de
quatro casas de um conjunto so. O que a encarece nao e a medicao: e decidir quantas casas
`RES-T-115` e `RES-T-117` passam a publicar, o que toca entrega ja concluida e e do
`revisor-integrador`, nao do executor.

## Criterio de morte

Se a escada for repetida sobre tres conjuntos de seeds disjuntos adicionais e, em **todos** os
degraus do patamar (`A >= 80 h`), o desvio padrao de `f19` entre conjuntos ficar **abaixo** de
`0,0079` — o erro binomial com que os valores estao publicados —, entao `0,0178` foi uma
realizacao de cauda de um unico par, a precisao de quatro casas esta justificada, e a tarefa
derivada **falha**: o registro dessa falha e o argumento a favor de manter a notacao atual e de
tratar C-seed como controle de degrau (que passou) e nao como estimador de dispersao.

## Busca de duplicata

Buscado por `conjunto de seeds` e `erro binomial` em `research/oportunidades/*.md`: um unico
acerto alheio, `OP-483` (fechar T-115 torna RC-T-115 inalcancavel pela fila), que e defeito de
fluxo e nao de precisao numerica. Nenhuma duplicata.

## Correção (OP-509, 2026-09-01)

A faixa `0,01`-`0,02` acima **subestima** a dispersao real no trecho `80`-`160 h`: `MED-T-121`
secao 9 (cadeia congelada, conjuntos de seeds `1..4.000` e `4.001..8.000`) mede
`|delta| = 0,0077` em `80 h`, `0,0230` em `113,137 h` e `0,0178` em `160 h` — confirmado por
leitura direta de `research/tarefas/T-121/outbox/tabelas/medicao.txt` secao 9 nesta triagem. Os
dois pontos **compartilhados** com `RES-T-117` secao 4.3 (`80 h` e `160 h`) reproduzem o
publicado ao ultimo algarismo, o que solda as duas medicoes: a diferenca esta nos degraus
**novos**, nao no metodo. A faixa correta e **`0,01`-`0,023`, crescente em `A` no trecho medido**,
nao constante. `RES-T-121` secao 7.1 usa isso para concluir que refinar a grade nesse trecho nao
vale, porque ali a dispersao (`0,0230`) e `3,07` vezes a estrutura que se quer separar (`0,0075`).

## Decisão

**Aceita em 2026-09-01, bloqueada.** Achado correto e confirmado. Reconferi que `T-115` e
`T-117` estao `concluida` (terminais): `MED-T-115` e `MED-T-117` sao outboxes imutaveis por
construcao (precedente `OP-278`/`OP-396`/`OP-397`). A propria oportunidade nomeia o dono do
conserto — "decidir quantas casas RES-T-115 e RES-T-117 passam a publicar... toca entrega ja
concluida e e do revisor-integrador, nao do executor" — e essa fronteira de papel vale igual para
quem executa fila de oportunidades. Fica para o `agente-cientifico`/`revisor-integrador` (a
oportunidade nomeia os dois papeis conforme a etapa) decidir a notacao e, se quiser, repetir a
escada sobre conjuntos de seeds adicionais conforme o criterio de morte proprio da oportunidade.
