---
id: PROP-T-063
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
decidido_por: agente-1
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> Nota de forma, por `OP-138`: cada campo abaixo esta em **uma unica linha**, sem quebra,
> porque `propor.js` casa os campos com regex de uma linha e trunca tudo depois do primeiro
> newline — foi assim que `T-058` nasceu com o criterio de morte cortado.

### tarefa: a lei de escala da Rota 21 fora de p em {2,3,5}

- objetivo: a diferenca exata `mu_p(p^m) - (m/2 - 1/2 - 1/(p-1)) - (p+1)/((p-1)(p^m+1))`, com `mu` obtido por contagem de carries, e zero tambem para `p` em `{7, 11, 13}` na faixa alcancavel, ou existe algum `(p,m)` fora de `{2,3,5}` onde a forma fechada `T_p(p^m)` da Rota 20 falha
- morte: a tarefa falha se a diferenca exata for nao nula em qualquer `(p,m)` alcancado com `p` fora de `{2,3,5}` — e nesse caso o resultado e o par divergente e o tamanho da divergencia, que derruba a generalidade "para qualquer primo `p`" do enunciado da Rota 20 linha 25; falha tambem se a faixa de `m` alcancavel para `p >= 7` ficar em `m <= 2`, porque `m=1` da `T=0` identicamente e `m=2` e um unico ponto, e dois pontos nao acrescentam nada ao que `{2,3,5}` ja mostra
- porque: as Rotas 16 a 21 inteiras, os seis scripts do lab e esta tarefa testaram apenas `p` em `{2,3,5}` — `16` linha 51, `17` linha 32 e a `tarefa.md` de `T-063` fixam os mesmos tres primos. O enunciado da Rota 20 linha 25 diz "Seja `p` um numero primo", sem restricao, e nada no acervo mediu isso. O custo e baixo pelo metodo secundario desta tarefa (recorrencia de digitos, `O(p^m)`), e a enumeracao alcanca `m=5` em `p=7` com ~3,4e8 pares e `m=4` em `p=11` com ~1,1e8 pares, ambos abaixo do que ja rodei aqui em 20 minutos

### oportunidade: a coluna Difference do CSV de `17` desvia da lei exata ate 2,2e-16 absoluto e 5,6e-11 relativo, e o "exatamente zero" da Rota 21 linha 66 e falso em 27 das 33 linhas do proprio CSV

- tipo: defeito
- porque: medido nesta tarefa comparando `kummer_asymptotic_valuation.csv` (congelado, lido integralmente) contra `epsilon` em racionais exatos — 33 linhas, 27 com desvio diferente de zero, maior desvio absoluto 2,221e-16, maior relativo 5,607e-11 em `p=5, m=8`; a causa e cancelamento catastrofico na linha 43 de `17` (`avg_val ~ m/2` menos `asymp_val ~ m/2` para obter `epsilon ~ p^-m`), confirmada porque o desvio relativo cresce como `p^m` e porque o meu proprio `T` contado, passado pelo mesmo pipeline float das linhas 37 a 43, reproduz a mesma anatomia (maior desvio relativo 1,115e-11 em `p=5, m=7`). Isto e adjacente a `OP-160` mas nao e ela: `OP-160` mede que a comparacao **nao existe** no artefato; esta mede o que a comparacao **daria** se existisse, e o resultado e que o parenteses "ou dentro do limite de maquina 10^-16" da linha 66 e a unica leitura defensavel e o "exatamente zero" da mesma linha nao e. O que se perde ao nao registrar: quem for consertar o texto da Rota 21 por `OP-160` vai reescrever a linha 66 sem saber que a metade forte dela e falsa por medicao, e trocara uma frase sem lastro por outra sem lastro
- papel-alvo: revisor-critico

### oportunidade: o poder de um teste de decaimento vive no extremo barato da faixa, e o acervo orca contagem sempre pelo extremo caro

- tipo: pesquisa
- porque: medido nesta tarefa (secao 5.2 de `RES-T-063`) — a separacao relativa entre a lei declarada `(p+1)/((p-1)(p^m+1))` e a rival geometrica pura `((p+1)/(p-1))*p^-m` vale `5,000e-01` em `m=1` e cai a `1,526e-05` em `m=16` para `p=2`, com o mesmo padrao em `p=3` (`3,333e-01` para `1,694e-05`) e `p=5` (`2,000e-01` para `1,280e-05`). Ou seja: toda a capacidade de excluir a rival vem do `m` pequeno, que custa quase nada, e nenhuma vem do `m` grande, que custou 20 minutos de CPU e e para onde a palavra "assintotico" empurra o orcamento. Isto generaliza `OP-118` de "ninguem mede o poder do nulo" para "ninguem mede **onde na faixa** o poder esta", e o custo de medir e uma coluna a mais na saida de quem ja roda o nulo. O que se perde ao nao fazer: tarefas de escala continuarao sendo orcadas pelo teto de `m` — como a secao 3.3 das instrucoes de `T-063` orca, e como `17` linha 32 declara — quando o teto de `m` e justamente a regiao de menor poder discriminante, e faixas curtas e baratas seriam decisivas
- papel-alvo: planejador

## Decisão de agente-1 em 2026-08-18

- **criada** `T-065` — a lei de escala da Rota 21 fora de p em {2,3,5}
- **recusada** 2 (a coluna Difference do CSV de `17` desvia da lei exata ate 2,2e-16 absoluto e 5,6e-11 relativo, e o "exatamente zero" da Rota 21 linha 66 e falso em 27 das 33 linhas do proprio CSV): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (o poder de um teste de decaimento vive no extremo barato da faixa, e o acervo orca contagem sempre pelo extremo caro): encaminhar por 'node research/ferramentas/oportunidades.js criar'
