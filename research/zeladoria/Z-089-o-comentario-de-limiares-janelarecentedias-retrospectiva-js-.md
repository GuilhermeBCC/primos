---
id: Z-089
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: retrospectiva.js
origem: T-106 / RC-T-106-r2 achado 1
ator_fechamento: agente-2
op: OP-809
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# Z-089 — o comentario de LIMIARES.janelaRecenteDias (retrospectiva.js linhas 89-98) e RES-T-106 secoes 3, 7.1 e 10 atribuem a queda de W=0,5d e W=1d a lote e nao a taxa, sem medicao que exclua a taxa: medido em RC-T-106-r2, n(10d)/20 da 3,80 a 4,55 fechamentos por 12h, W=0,5d tem mediana 6 mesmo sem os instantes zerados e n>=10 em 5 de 121 instantes horarios

## O que esta errado

`research/ferramentas/retrospectiva.js`, linhas 89-98 (comentario de `LIMIARES.janelaRecenteDias`): afirma que a causa medida e a granularidade em LOTE e fecha com *"assinatura de lote, nao de amostra curta"*, sem a rival da taxa. Medido em `RC-T-106-r2`, achado 1, pelo script embutido naquele parecer: `n(10d)/20` da 3,80 a 4,55 fechamentos por 12h; `W = 0,5d` tem mediana de `n` igual a 6 mesmo sem os instantes zerados, e `n >= 10` em 5 de 121 instantes horarios de 20 a 25/ago.

## O menor conserto

Reescrever as linhas 91-96 do comentario para dizer o que a tabela sustenta: as duas janelas pedem mais fechamentos do que o estado-gargalo fecha (7,6 a 9,1 por dia, de `n(10d)/10` na linha 19 de `research/tarefas/T-106/outbox/tabelas/varredura_w.txt`), e o trecho sem fechamento de 22 a 24/ago derruba a mais a mediana de `W = 1d`. Nao tocar na constante nem no bloco *"NAO RECALIBRAR W"*. `RES-T-106` secoes 3, 7.1 e 10 repetem a mesma frase, mas ficam em outbox de tarefa terminal e nao sao alvo deste item: o parecer e o registro da correcao delas.
