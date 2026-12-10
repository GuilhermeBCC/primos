---
id: OP-300
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-083
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-083/outbox/enumeracao-mutantes.py@55a17bc41f74
atualizado_em: 2026-08-31
---

# OP-300 — custo.py da montagem de T-083 modela todo mutante pelo laco ORIGINAL, que nunca estoura o teto, e subestima o custo em 2,77x: 12 dos 66 mutantes nao terminam e respondem por 57% do trabalho

## Oportunidade

O modelo de custo de uma enumeracao de mutantes nao pode usar o programa ORIGINAL como
substituto do mutante medio, porque a populacao prevista contem, por construcao, uma fracao
de programas que NAO terminam — e o original nunca esta nessa fracao.

## Por que vale

Medido em `T-083` (`RES-T-083` secao 9, e `python outbox/enumeracao-mutantes.py --custo`,
amostra de 18 linhas `n = 250, 350, ..., 1950`, todos os `k`, cinco primos):

- `custo.py` (congelado em `research/tarefas/T-083/bundle/arquivos/montagem/`) mede o lado (B)
  chamando `val_p` — o laco CORRETO — 49 vezes por par, e conclui 3,489 us/par, 339 s para
  49 mutantes na faixa inteira, 381 s no total;
- escalada por mutante para os 66 realmente enumerados: `41,9 + 339 x 66/49 = 498,5 s`;
- a passada real custou **1.379,5 s**. Razao **2,77**;
- a causa medida: os 66 mutantes custam 612,4 us/par, os **54 que terminam** custam
  261,4 us/par. Os **12 que estouram o teto respondem por 695,9 s de 1.214,2 s do lado (B) —
  57% do trabalho sendo 18% dos mutantes**. Cada um custa 29,250 us/par contra 4,840 us/par de
  um mutante que termina: razao **6,0**, contra o teto teorico `CAP/iteracoes = 64/7 = 9,1`;
- o modelo corrigido projeta 1.264,3 s contra 1.379,5 s medidos — 8% abaixo, folga de
  amostragem.

O defeito nao e o numero. E que o modelo mede **uma populacao** (o laco correto) para prever
**outra** (mutantes, dos quais uma fracao nao termina por construcao), e nada comparava as duas
ate a primeira execucao real.

O que se perde ao nao corrigir: toda montagem futura que estimar custo de enumeracao de
mutantes por este molde erra por um fator que **cresce com a fracao de nao-terminantes do
catalogo**, e quem desenhar o programa pode escolher funil — isto e, medir menos — por causa de
um numero errado. Em `T-083` a decisao de nao usar funil continuou certa mesmo com o custo
maior, mas isso foi propriedade do caso (o lado (A) e 3,6% do total), nao consequencia do modelo.

## Custo estimado

Baixo. E acrescentar ao molde de `custo.py` uma amostra que rode os PROPRIOS mutantes do
catalogo (nao `val_p`) em algumas dezenas de linhas, e reportar separadamente o custo dos que
terminam e dos que estouram o teto. `T-083` ja escreveu essa medicao: o modo `--custo` de
`research/tarefas/T-083/outbox/enumeracao-mutantes.py` e o exemplo executavel.

## Criterio de morte

A tarefa derivada falha se, aplicado o molde corrigido a um catalogo de mutantes com fracao
conhecida de nao-terminantes, a projecao continuar errando por fator maior que 1,3 contra a
passada real medida — e nesse caso o resultado e o fator obtido e a declaracao de que a causa
do erro de estimativa NAO e a substituicao do mutante pelo original.

## Busca de duplicata

Buscado em `research/oportunidades/` por `custo`, `estimativa`, `montagem` e `mutante`.
`OP-283` trata de divergencia entre dois numeros de pares declarados no bundle de `T-064`, nao
de modelo de custo. `OP-164` e `OP-284` tratam da aptidao de controle positivo, nao de custo.
Nenhuma duplicata encontrada.

## Decisão

**aceita.** Conferido em 2026-08-31: o `custo.py` que a oportunidade mede
(`research/tarefas/T-083/bundle/arquivos/montagem/custo.py`) não existe mais no repositório —
o bundle de montagem de `T-083` foi limpo após a conclusão da tarefa (`estado_operacional:
concluida`), e não há template geral de estimativa de custo em `research/ferramentas/` ou em
qualquer outro lugar fora daquele bundle já removido. Não há arquivo vivo para editar. O
próprio critério de morte desta oportunidade exige aplicar o "molde corrigido" a um "catálogo
de mutantes com fração conhecida de não-terminantes" — isto é, uma medição nova, dentro de uma
tarefa derivada de montagem (`papel_alvo: montador-contexto`), que este executor de triagem
está proibido de criar (limite explícito desta rodada: não criar tarefas novas). Fica
registrada para quando essa tarefa derivada existir. Nada foi tocado.
