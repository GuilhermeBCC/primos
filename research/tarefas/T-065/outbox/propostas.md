---
id: PROP-T-065
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
decidido_por: agente-2
decididas: 4
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> **Aviso de formato, por `OP-138`:** todo campo abaixo esta em **linha unica**, por mais longa
> que fique. `propor.js` casa cada campo com `/^-\s*([a-z_]+)\s*:\s*(.+)$/i` linha a linha e
> **trunca no primeiro newline** — foi assim que `T-058` nasceu com objetivo cortado no meio da
> frase. Quem for reformatar isto para caber na coluna vai mutilar o criterio de morte.
>
> **Aviso a quem confirmar, por `OP-150`:** `propor.js confirmar` grava `recusada` em
> `propostas.md` para toda proposta do tipo `oportunidade`, mesmo as aceitas. As tres
> oportunidades abaixo tendem a ficar registradas como recusadas ainda que voce as aceite.

### tarefa: estender a coluna aritmetica (fatoracao real) a p=13 m=4 e a p=17 e p=19

- objetivo: decidir se a diferenca exata `mu_p(p^m) - (m/2 - 1/2 - 1/(p-1)) - (p+1)/((p-1)(p^m+1))` continua zero quando o lado medido e obtido por fatoracao real de cada `C(n,k)` — a unica rota que carrega primalidade, por `RES-T-065` secao 5.3 — nos pontos que `T-065` deixou fora por custo: `p=13, m=4` (407 879 641 coeficientes) e `p=17` e `p=19` em todo `m` alcancavel, medindo tambem se a taxa de coeficientes fatorados por segundo continua caindo com o tamanho do inteiro como `T-065` mediu (8,0e5/s em `p=7, m=4`, 1,1e6/s em `p=13, m=3`, 1,2e5/s em `p=11, m=4`)
- morte: a tarefa falha se a diferenca exata for nao nula em qualquer `(p,m)` alcancado pela coluna de fatoracao real, e nesse caso o resultado e o par divergente, o valor de `T` pelas duas rotas e o tamanho da diferenca — o que derrubaria Kummer no primo em questao, nao a combinatoria de digitos; falha tambem se a faixa aritmetica alcancada nao superar `m=4` em nenhum primo novo, porque `T-065` ja tem `m=4` em `p=7` e `p=11` por fatoracao real e repetir a mesma altura em primo maior nao acrescenta faixa — nesse caso o resultado e a curva de custo medida e o teto que ela impoe
- porque: `RES-T-065` secao 5.3 mede que a coluna contada e a secundaria nao carregam primalidade (a identidade contada bate em 26 linhas de base composta do gate da secao 7), e que todo o conteudo aritmetico da entrega vive em 113 453 463 coeficientes de fato fatorados, contra 662 579 135 pares enumerados. A razao 5,84 para 1 e muito melhor que a de `T-063` (`6,9e9` contra `5 673`), mas a faixa aritmetica ainda para em `m=4`, `m=4`, `m=3` por tempo de CPU, e e ela — nao a enumeracao — que decide se a Rota 20 vale como enunciado aritmetico fora de `{2,3,5}`

### oportunidade: a frase de resumo do Achado 1 de RC-T-063 e falseada pela tabela verbatim que ela acompanha

- tipo: defeito
- porque: `RC-T-063` escreve verbatim "A coluna aritmetica — `T valuacao` contra `T fechada` — da `False` em **toda** base composta e `True` em toda base prima", e a saida verbatim impressa quatro paragrafos acima mostra `True` na coluna aritmetica para `b=4 m=1`, `b=8 m=1` e `b=9 m=1` — 3 das 10 bases do proprio gate. `T-065` reproduziu o gate com codigo proprio, bateu nas 10 bases, e estendeu: a coluna aritmetica bate tambem em `b=49`, `b=121` e `b=169` com `m=1`. O mecanismo foi medido e nao suposto (`RES-T-065` secao 7.3): para `b = q^e`, o maximo de `v_q(C(n,k))` sobre `n < q^e` vale exatamente `e-1`, nunca `e`, logo `floor(v_q/e) = 0` para todo coeficiente e os dois lados sao identicamente zero — predicao confirmada em 10 potencias de primo, incluindo `32`, `25`, `27` e `343`, que nenhum gate havia rodado. Nao derruba o Achado 1, que continua sustentado pelas 20 linhas em que a coluna aritmetica de fato falha; o que se perde ao nao registrar e a proxima pessoa que rode um gate de tautologia so em `m=1` sobre base potencia-de-primo, ler "bate em base composta" e concluir o oposto do que o parecer concluiu

### oportunidade: gate de base composta reimplementado com min sobre fatores perde o controle positivo por tautologia

- tipo: defeito
- porque: `RC-T-063` calcula `v_b(C(n,k))` fatorando o inteiro de fato (`math.comb` e divisao sucessiva), e por isso o controle positivo em base prima daquele gate tem conteudo. `T-065` trocou essa rota por `v_b(C) = min_q floor(v_q(C)/e_q)` com `v_q` obtido por contagem de carries — 10 a 100 vezes mais rapido e correto, conferido contra fatoracao real em 7 bases no portao 6 —, mas quando `b` e primo a fatoracao e `[(b,1)]` e a expressao colapsa em `v_b = carries`: as duas colunas do gate viram a **mesma conta** e concordarem nao mede nada. `RES-T-065` secao 7.2 declara o defeito no proprio artefato e e por ele que a entrega nao declara R4. O ganho de registrar e que a substituicao e a otimizacao obvia para qualquer um que reescreva este gate, e ela apaga o controle em silencio: nada no output acusa, porque a coluna continua imprimindo `OK`

### oportunidade: as secoes 4 das Rotas 20 e 21 declaram faixa empirica de p em {2,3,5} enquanto o enunciado nao restringe primo

- tipo: registro
- porque: `20_Rota_Teorema_Valoracao_Acumulada_Kummer.md` linha 25 enuncia "Seja `p` um numero primo e `m >= 0`" sem restricao, e a secao 4 do mesmo arquivo declara a validacao com "Primos: `p` em {2,3,5}"; `21_Rota_Teorema_Escala_Asintotica_Valoracao_Kummer.md` faz o mesmo na secao 4. Apos `T-065` a faixa empirica passa a ser `{2,3,5,7,11,13}`, com 24 pontos em racionais exatos e 113 453 463 coeficientes de fato fatorados, e os dois documentos ficaram desatualizados. O conserto e textual e vive em `legacy/`, portanto e ato do dono e nao meu — o mesmo escopo de `OP-160`, que ja cobre a Rota 21 por outro defeito (script que nao mede nada). Registro separado porque o defeito e outro: `OP-160` diz que a validacao declarada nao existe, e esta diz que a faixa declarada, existindo, ficou menor que a medida. O que se perde ao nao registrar e que a unica medicao de `p` fora de `{2,3,5}` do acervo fica so na pasta de `T-065`

## Decisão de agente-2 em 2026-08-18

- **criada** `T-067` — estender a coluna aritmetica (fatoracao real) a p=13 m=4 e a p=17 e p=19
- **recusada** 2 (a frase de resumo do Achado 1 de RC-T-063 e falseada pela tabela verbatim que ela acompanha): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (gate de base composta reimplementado com min sobre fatores perde o controle positivo por tautologia): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (as secoes 4 das Rotas 20 e 21 declaram faixa empirica de p em {2,3,5} enquanto o enunciado nao restringe primo): encaminhar por 'node research/ferramentas/oportunidades.js criar'
