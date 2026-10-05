---
id: OP-663
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-124
papel_alvo: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-10-05
---

# OP-663 — RES-T-124 sec. 10 e 15 atribuem o mergulho ao argmax sem que nenhum dos dois antecedentes esteja medido: o piso de deteccao de Q1 e 21,6% da amplitude na primaria contra uma feature de 3,65% em f19, e f19 reprova a regra dos dois conjuntos (argmin k=3 em D1, k=2 em D2)

## Oportunidade

`RES-T-124` secoes 10 e 15 concluem que *"o mergulho e do `argmax`, nao da serie"* e que
*"a atribuicao ficou DECIDIDA"*. A regra que autorizaria essa conclusao e literal do `objetivo`
de `T-124`: a atribuicao e do `argmax` se o extremo aparecer **so** em `f19`. Nenhum dos dois
antecedentes esta medido, e ambos podem ser conferidos **sem experimento novo**, dentro dos
numeros que a propria entrega publica:

1. **a ausencia em `P25` nao esta estabelecida.** `Q1` decide por sinal de diferenca finita, e
   numa curva com tendencia o piso de deteccao e o **menor passo** da curva, nao o erro de
   medida. Das tabelas de `medicao.txt` secoes 9 e 12: `fneg2` (primaria) tem amplitude `0,3935`
   e menor passo `0,0848` — piso de **21,6 %** da amplitude; a melhor das 22 curvas (`fneg`,
   `W = 1`) tem piso de **7,6 %**; mediana das 22, **13,8 %**. A feature em disputa, `f19`, tem
   profundidade `0,0075` sobre amplitude `0,2055` — **3,65 %**. A primaria e `5,9x` menos
   sensivel que o necessario e a melhor curva ainda e `2,1x`. O piso e `2,9x` a `160,6x` o `D`
   publicado de cada curva: **mesmo com ruido zero** o teste nao veria a feature. Logo
   `D/P = 0,08` — que compara ruido com degrau — nao licencia a leitura de `Q1`;
2. **a presenca em `f19` nao esta estabelecida sob o mesmo padrao.** `P25` e julgada pela regra
   dos dois conjuntos (extremo interior somente se cair no mesmo `k` em D1 **e** em D2); `f19` e
   creditada por `argmin` em D1 sozinho. Com os dez valores que esta entrega publica como ground
   truth nivel 3 (secao 4), `f19` da `argmin` em `k = 3` em D1 e `k = 2` em D2 — a regra reprova.
   `MED-T-121` secao 9 ja registra o `k = 2`.

A conclusao que os numeros sustentam e **INDECIDIDA**, saida que o proprio pre-registro 1.5
previa para falta de resolucao.

## Por que vale

A conclusao de atribuicao e o resultado da tarefa: e ela que entraria na linhagem e seria lida
por `T-114`/`T-117`/`T-121`/`T-124` a jusante. Publicada como esta, ela afirma sobre o mundo
(*"o mergulho e do `argmax`"*) o que os dados so permitem afirmar sobre o instrumento
(*"nenhuma das duas rotas resolve a questao nesta escada"*). A medicao inteira permanece de pe —
os seis niveis de ground truth passam, os controles e os dois nulos estao publicados, o
pre-registro esta pinado por `sha256` — e o conserto e de **redacao mais duas tabelas**, ambas
derivadas de numeros ja no disco.

O que se perde ao nao fazer: a explicacao rival mais barata (nenhum mergulho estabelecido em
lugar nenhum; `f19` e flutuacao de conjunto de seeds, `|D1-D2| = 0,0230` contra profundidade
`0,0075`) fica nao-excluida e nao-registrada, e uma atribuicao sem antecedente entra no corpo
como se fosse resultado.

## Custo estimado

Baixo, e **sem rodar experimento**. Duas tabelas derivadas de dados publicados (piso por curva a
partir de `medicao.txt` secoes 9 e 12; as duas linhas de `f19` D1/D2 da secao 4) e a reescrita
das secoes 10 e 15 mais a limitacao da secao 13, que hoje trata do limite em **largura** e nao
diz nada sobre **amplitude**. Ordem de grandeza: uma rodada de execucao.

Rota alternativa mais forte, ainda sobre dado ja medido e opcional: reaplicar `Q1` ao **residuo**
de um ajuste afim/monotono, onde a escala relevante passa a ser `D = 0,0112` e nao o passo.

## Criterio de morte

Se, recalculado o menor passo das 22 curvas a partir das tabelas publicadas, o piso ficar
**abaixo** de `3,65 %` da amplitude na estatistica primaria — isto e, se `Q1` de fato pudesse
enxergar em `P25` uma feature do tamanho da de `f19` —, o achado 1 cai e a ausencia em `P25`
passa a ser resultado. E se a regra dos dois conjuntos aplicada a `f19` devolver o **mesmo** `k`
interior em D1 e em D2, o achado 2 cai e o antecedente do `objetivo` fica estabelecido. Com os
dois caidos a atribuicao ao `argmax` se sustenta como escrita e esta oportunidade nao tem
conteudo.

## Busca de duplicata

Buscadas as oportunidades abertas de origem `T-124`: `OP-658` (a `tarefa.md` atribui a
`RES-T-117` sec. 5 uma tabela que ela nao tem — defeito de instrucao, nao de conclusao),
`OP-659` (controle de invariancia escrito como `sd === 0` — armadilha de implementacao),
`OP-660` (independencia entre `W = 7` e `W = 10` nao separada de "nao resolvida em `n = 4.000`" —
outra quantidade) e `OP-661` (`preflight` vermelho por `C-020` — rito, papel-alvo
`revisor-integrador`). Nenhuma toca a atribuicao ao `argmax` nem o piso de deteccao de `Q1`.

Registro a vizinhanca, que **nao** e duplicata: `RC-T-124` secao Oportunidades propoe generalizar
o achado 1 em *"medir a curva de poder de uma escada por sinal de diferenca finita"*, controle
que valeria para `T-114`, `T-117`, `T-121` e `T-124`. Essa e a generalizacao do metodo; esta aqui
e o conserto da conclusao de **uma** entrega, e nao depende dela.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova: `T-124` está `bloqueada` por esta OP (último evento de bloqueio, campo `oportunidade`), e o conserto é a reentrega de `T-124` depois do reescopo pelo `diretor` (`FLUXO.md` §3-ter), ou a decisão dele de cancelar ou decompor. Uma tarefa separada duplicaria `T-124`. `aceita` não trava o portão `BLOQUEIO_AINDA_ABERTO`, que só barra `aberta` (comentário de `despertar.js` perto da linha 658). **Não criar tarefa derivada enquanto `T-124` estiver viva.** Quem concluir a reentrega encerra esta OP.

Seis perguntas: (1) vivo pela leitura: os dois antecedentes não medidos saem das tabelas publicadas em `medicao.txt`; (2) morte observável e com as duas saídas nomeadas; (3) dado publicado; (4) sem duplicata: `OP-672` corrige um número desta mesma OP (menor passo contra passo mínimo) e deve ir junto na mesma reentrega; `OP-658`, `OP-659`, `OP-660` e `OP-673` tratam de outros pontos de `T-124`; (5) conserto nomeado, sem experimento novo; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
