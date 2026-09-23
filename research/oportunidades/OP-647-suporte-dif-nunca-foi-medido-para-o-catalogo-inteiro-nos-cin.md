---
id: OP-647
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
classe_defeito: nao-classificada
estado: aceita
origem: T-109
papel_alvo: agente-cientifico
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-647 — suporte_dif nunca foi medido para o catalogo inteiro nos cinco primos: p=7 e p=11 sao os primos com a MENOR populacao nao terminante, entao |classe I|=15 e o maximo possivel e C4, E6 e E10 nem seriam classificados em p=2

## Oportunidade

A particao dos 66 mutantes por classe de visibilidade ao predicado `v > 0` pode ser
artefato da escolha de `p = 7` e `p = 11`, e nada nos dados autoriza extrapola-la para
`p = 2`.

## Por que vale

`T-109` mediu `suporte_dif` em `p = 7` e `p = 11`, que sao **os dois primos onde a
populacao nao terminante e a MENOR**: 6 dos 66, contra 12 em `p = 2` (medido por `T-083`
tabela 5.1 e reproduzido pelo portao (d) de `RES-T-109`). Consequencia aritmetica: a
classe N daquela rodada e a menor possivel e **a classe I e a maior possivel**.
`|classe I| = 15` e um numero daqueles dois primos, nao da base `p` em geral.

Concretamente: `V7`, `C4`, `E6`, `E10`, `S5` e `E17` estouram o teto so em `p = 2`. Tres
deles — `C4`, `E6` e `E10` — foram classificados I em `T-109` e em `p = 2` nem chegariam
a ser comparados. **`E10` e um deles**, e e o caso que originou toda a linha.

O ganho e saber se a particao por classe e estavel nos cinco primos. O que se perde ao
nao fazer: qualquer frase da forma *"o comparador de suporte e cego a uma familia"* fica
valendo para dois primos e sendo lida como se valesse para a base `p` em geral —
exatamente a distancia entre `T-086` §7 (um mutante) e `T-109` (uma classe), so que um
degrau acima.

Precedencia conferida pelo revisor: `grep -rl suporte_dif research/tarefas` devolve
apenas `T-086/outbox/codigo/verificacao-kummer-estendida.py` (onde a grandeza
`suporte_dif_pm1` e medida so para a variante `p-1`, isto e `E10`) e as copias congeladas
dela. Nenhuma tarefa mediu `suporte_dif` para o catalogo inteiro, em primo nenhum, antes
de `T-109`.

## Custo estimado

Conhecido e nao barato. `T-083` gastou **1.379,5 s** para os cinco primos com o mesmo
catalogo e a mesma faixa; o contador de suporte acrescenta uma comparacao por par.
`T-109` gastou 419,6 s para dois primos com o contador incluido. Ordem de grandeza:
~1.400-1.800 s de maquina unica.

## Critério de morte

Falha se a particao por classe de visibilidade nos cinco primos coincidir com a de
`p = 7` e `p = 11` para todo mutante que termina nos cinco — isto e, se nenhum mutante
mudar de classe I para V ou de V para I ao variar o primo. Nesse caso a particao nao e
artefato da escolha dos dois primos, e a extrapolacao que a tarefa questiona estava
autorizada.

## Busca de duplicata

Buscado por `suporte_dif` em `research/tarefas`, `research/revisoes` e
`research/oportunidades`. O portao de precedencia da montagem de `T-109` (passada 2,
`research/revisoes` + `research/oportunidades`, 1.588 arquivos) devolveu 3 hits, todos
sobre `E10` isoladamente (`OP-379`, `RC-T-086-r2`). Nenhuma oportunidade aberta pede esta
medicao. Encaminhada por `propor.js confirmar`; proposta 3 de `RES-T-109`.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**. Espera vaga. Pesquisa sem artefato (classe 4): pede rodar o catálogo de mutantes em `p = 2, 3, 5`. A morte é observável: a partição não muda. `T-109` está `concluida`, e o resultado corrige ou autoriza a leitura dela.

Seis perguntas: (1) vivo pela leitura; (2) morte observável; (3) instrumento existe em `T-083`, execução a produzir; (4) sem duplicata; (5) medição nomeada; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
