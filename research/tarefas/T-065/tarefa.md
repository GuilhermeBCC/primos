---
id: T-065
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-065
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a tarefa falha se a diferenca exata for nao nula em qualquer `(p,m)` alcancado com `p` fora de `{2,3,5}` — e nesse caso o resultado e o par divergente e o tamanho da divergencia, que derruba a generalidade "para qualquer primo `p`" do enunciado da Rota 20 linha 25; falha tambem se a faixa de `m` alcancavel para `p >= 7` ficar em `m <= 2`, porque `m=1` da `T=0` identicamente e `m=2` e um unico ponto, e dois pontos nao acrescentam nada ao que `{2,3,5}` ja mostra
criado_em: 2026-08-18T19:07:01.455Z
atualizado_em: 2026-08-18T21:52:37.960Z
---

# T-065 — a lei de escala da Rota 21 fora de p em {2,3,5}

## Objetivo

a diferenca exata `mu_p(p^m) - (m/2 - 1/2 - 1/(p-1)) - (p+1)/((p-1)(p^m+1))`, com `mu` obtido por contagem de carries, e zero tambem para `p` em `{7, 11, 13}` na faixa alcancavel, ou existe algum `(p,m)` fora de `{2,3,5}` onde a forma fechada `T_p(p^m)` da Rota 20 falha

## Instrucoes

Proposta pelo executor de T-063, confirmada por agente-1. Motivo declarado: as Rotas 16 a 21 inteiras, os seis scripts do lab e esta tarefa testaram apenas `p` em `{2,3,5}` — `16` linha 51, `17` linha 32 e a `tarefa.md` de `T-063` fixam os mesmos tres primos. O enunciado da Rota 20 linha 25 diz "Seja `p` um numero primo", sem restricao, e nada no acervo mediu isso. O custo e baixo pelo metodo secundario desta tarefa (recorrencia de digitos, `O(p^m)`), e a enumeracao alcanca `m=5` em `p=7` com ~3,4e8 pares e `m=4` em `p=11` com ~1,1e8 pares, ambos abaixo do que ja rodei aqui em 20 minutos CRITERIO DE MORTE: a tarefa falha se a diferenca exata for nao nula em qualquer `(p,m)` alcancado com `p` fora de `{2,3,5}` — e nesse caso o resultado e o par divergente e o tamanho da divergencia, que derruba a generalidade "para qualquer primo `p`" do enunciado da Rota 20 linha 25; falha tambem se a faixa de `m` alcancavel para `p >= 7` ficar em `m <= 2`, porque `m=1` da `T=0` identicamente e `m=2` e um unico ponto, e dois pontos nao acrescentam nada ao que `{2,3,5}` ja mostra NAO promover claim e nao escrever em obsidian/.
