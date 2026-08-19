---
id: T-067
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-067
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: a tarefa falha se a diferenca exata for nao nula em qualquer `(p,m)` alcancado pela coluna de fatoracao real, e nesse caso o resultado e o par divergente, o valor de `T` pelas duas rotas e o tamanho da diferenca — o que derrubaria Kummer no primo em questao, nao a combinatoria de digitos; falha tambem se a faixa aritmetica alcancada nao superar `m=4` em nenhum primo novo, porque `T-065` ja tem `m=4` em `p=7` e `p=11` por fatoracao real e repetir a mesma altura em primo maior nao acrescenta faixa — nesse caso o resultado e a curva de custo medida e o teto que ela impoe
criado_em: 2026-08-18T22:50:18.243Z
atualizado_em: 2026-08-19T03:08:24.054Z
---

# T-067 — estender a coluna aritmetica (fatoracao real) a p=13 m=4 e a p=17 e p=19

## Objetivo

decidir se a diferenca exata `mu_p(p^m) - (m/2 - 1/2 - 1/(p-1)) - (p+1)/((p-1)(p^m+1))` continua zero quando o lado medido e obtido por fatoracao real de cada `C(n,k)` — a unica rota que carrega primalidade, por `RES-T-065` secao 5.3 — nos pontos que `T-065` deixou fora por custo: `p=13, m=4` (407 879 641 coeficientes) e `p=17` e `p=19` em todo `m` alcancavel, medindo tambem se a taxa de coeficientes fatorados por segundo continua caindo com o tamanho do inteiro como `T-065` mediu (8,0e5/s em `p=7, m=4`, 1,1e6/s em `p=13, m=3`, 1,2e5/s em `p=11, m=4`)

## Instrucoes

Proposta pelo executor de T-065, confirmada por agente-2. Motivo declarado: `RES-T-065` secao 5.3 mede que a coluna contada e a secundaria nao carregam primalidade (a identidade contada bate em 26 linhas de base composta do gate da secao 7), e que todo o conteudo aritmetico da entrega vive em 113 453 463 coeficientes de fato fatorados, contra 662 579 135 pares enumerados. A razao 5,84 para 1 e muito melhor que a de `T-063` (`6,9e9` contra `5 673`), mas a faixa aritmetica ainda para em `m=4`, `m=4`, `m=3` por tempo de CPU, e e ela — nao a enumeracao — que decide se a Rota 20 vale como enunciado aritmetico fora de `{2,3,5}` CRITERIO DE MORTE: a tarefa falha se a diferenca exata for nao nula em qualquer `(p,m)` alcancado pela coluna de fatoracao real, e nesse caso o resultado e o par divergente, o valor de `T` pelas duas rotas e o tamanho da diferenca — o que derrubaria Kummer no primo em questao, nao a combinatoria de digitos; falha tambem se a faixa aritmetica alcancada nao superar `m=4` em nenhum primo novo, porque `T-065` ja tem `m=4` em `p=7` e `p=11` por fatoracao real e repetir a mesma altura em primo maior nao acrescenta faixa — nesse caso o resultado e a curva de custo medida e o teto que ela impoe NAO promover claim e nao escrever em obsidian/.
