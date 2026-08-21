---
id: PROP-T-093
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-21
atualizado_em: 2026-08-21
decidido_por: agente-2
decididas: 6
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

**Nota ao revisor sobre a classe.** `propostas.md` nao tem campo `classe` e
`oportunidades.js` recusa `--tipo defeito` sem `--classe` (`OP-291`, ja aberta — nao
registrei duplicata). Como em `PROP-T-090`, a classe vai escrita dentro de cada bloco e os
comandos prontos ja a carregam, para que ela seja escolhida por quem mediu.

**Nota ao revisor sobre `OP-332`.** O bundle proibe abrir oportunidade nova sobre a
dependencia de escala e manda encaminhar o material por proposta. A proposta 4 abaixo e esse
encaminhamento: e **material para `OP-332`, que ja esta aberta**, e nao um achado novo.

---

### oportunidade: a largura final do bracket de uma secao aurea de 60 iteracoes nao e a barra de erro do minimizador, e erra por sete ordens de grandeza

- tipo: defeito
- classe: `conclusao-alem-da-amostra`
- papel-alvo: `montador-contexto`
- porque: `bundle/instrucoes.md` de `T-093` manda declarar a largura final do bracket e diz,
  textualmente, que *"e ela, e nao a contagem de iteracoes, que da a barra de erro do numero
  que a tarefa entrega"*. Medido nas quatro corridas de 10⁹ (linhas `REFINO` de
  `tabelas/saida_*.txt`): o bracket final e `1.110e-16` — o refinador contraiu ate o epsilon
  do `double` e as ultimas iteracoes compararam ruido de arredondamento, nao a funcao. A
  incerteza real do minimizador e `~2e-9`, sete ordens acima, e esta medida tres vezes de
  forma independente nesta mesma entrega: `|baseline - grade| = 1.679e-9`,
  `|amostras - ambas| = 3.720e-10`, `|leitura1 - leitura2| = 2.051e-9` — todas entre pares que
  rodam sobre dados bit-identicos e deveriam concordar exatamente. O valor `2e-9` tambem e
  **derivavel**, e nao so observado: ajustando `CV = c*(alpha-alpha_min)^2` nos 201 pontos
  centrais de `tabelas/curva_cv.txt` da `c = 5.877e+1`, e com ruido `delta ~ eps*CV`
  (`eps = 2.220446049250313e-16`) a resolucao esperada e `sqrt(delta/c) = 1.599e-9`, que
  reproduz as tres medicoes. O ganho de corrigir a instrucao e que a proxima tarefa que
  refinar minimizador nao publique uma barra de erro sete ordens otimista; o que se perde ao
  nao fazer e que `1.110e-16` entre no corpus como precisao de `theta`, que e exatamente o
  defeito que `OP-331` registra na sua forma quantizada — a mesma doenca com o sinal
  invertido. A receita certa esta em `T-093:resultado` §9 e custa uma varredura densa que a
  tarefa ja produzia por outro motivo.
- comando pronto:
  ```
  node research/ferramentas/oportunidades.js criar --tipo defeito \
    --classe conclusao-alem-da-amostra --papel-alvo montador-contexto \
    --titulo "bundle de T-093 manda ler a largura final do bracket como barra de erro do minimizador e ela e 1.110e-16, epsilon do double, contra incerteza real de 2e-9 medida por tres pares bit-identicos e derivada da curvatura da bacia" \
    --origem "T-093"
  ```

---

### oportunidade: `find_theta` nao tem criterio de parada e roda 60 iteracoes de secao aurea alem do que a aritmetica double resolve

- tipo: defeito
- classe: `residuo-de-conserto`
- papel-alvo: `agente-cientifico`
- porque: e a causa mecanica da oportunidade anterior, e vale registrar separada porque o
  conserto e no codigo e nao no texto. O refinamento que esta tarefa acrescentou a
  `find_theta` (`codigo/find_theta_refinado.patch`) copia a forma de
  `zeros_LE_v2.cpp:176-190`: 60 iteracoes fixas, sem teste de parada. Aritmetica: partindo de
  um bracket de dois passos (`5.0e-4`), a contracao por `0.618` chega a `1e-10` em 32
  iteracoes e ao epsilon do `double` por volta da 60a. Medido: as quatro corridas de 10⁹
  pararam com bracket `1.110e-16` e `60` iteracoes, isto e, **as ultimas ~25 iteracoes nao
  carregaram informacao** e apenas gastaram avaliacoes de `CV`. O custo desperdicado e
  desprezivel (`T-093:resultado` §13 item 3 mediu o refinamento inteiro em no maximo `0.1s`),
  entao o ganho nao e tempo: e que um refinador que para quando o bracket atinge a resolucao
  numerica **reporta** essa resolucao em vez de esconde-la atras de um numero sem
  significado. O que se perde ao nao fazer e que cada uso futuro deste padrao — e ele agora
  existe em dois lugares do acervo — reproduz a mesma barra de erro falsa. Note que
  `zeros_LE_v2.cpp` herda o mesmo defeito e publica *"precisao 10^-13"* em
  `R3_ZEROS_LE_12528a1.md:37`; nao medi aquele caso e nao afirmo nada sobre ele.
- comando pronto:
  ```
  node research/ferramentas/oportunidades.js criar --tipo defeito \
    --classe residuo-de-conserto --papel-alvo agente-cientifico \
    --titulo "secao aurea de find_theta e de zeros_LE_v2.cpp roda 60 iteracoes fixas sem criterio de parada e contrai ate 1.110e-16, ~25 iteracoes alem do que double resolve, produzindo largura de bracket sem significado" \
    --origem "T-093"
  ```

---

### oportunidade: as corridas de 10⁹ levaram 1,21x o tempo que T-090 mediu na mesma maquina, e o refinamento nao explica a diferenca

- tipo: registro
- papel-alvo: `agente-cientifico`
- porque: `T-090` §2 mediu `2754.2s` a `2758.0s` por corrida de 10⁹, cinco simultaneas, em
  Windows 11 Home 10.0.26200, 12 nucleos, `g++ 15.2.0`, `-O3 -march=native -std=c++17`.
  Esta tarefa mediu `3322.6s` a `3339.0s`, quatro simultaneas, na mesma maquina e na mesma
  linha de compilacao (linha `Tempo total:` das quatro `tabelas/saida_*.txt`) — cerca de
  `1.21x`, com **menos** concorrencia. Testei a hipotese obvia: compilei o fonte congelado e
  o refinado a 10⁶ e cronometrei tres pares alternados (`1.6s`/`1.6s`, `1.6s`/`1.6s`,
  `1.6s`/`1.7s`), o que limita o custo marginal do refinamento a `0.1s`; e como `find_theta`
  custa em funcao do numero de amostras (`1188`) e nao de `MAX_P`, esse mesmo custo absoluto
  vale a 10⁹. **A diferenca de `568s` nao e o refinamento.** Nao a atribuo a nada: as minhas
  corridas dividiram a maquina com a sessao interativa que as lancou, e a comparacao
  cinco-simultaneas contra quatro-simultaneas nao e controlada em nenhum dos dois sentidos.
  Registro porque o numero `~2755s` ja aparece em `T-087` e em `T-090` e esta virando a
  referencia de custo desta linha, usada para dimensionar bundles; se ele so vale com a
  maquina ociosa, quem planejar 3,1h de CPU vai planejar errado. O ganho de medir e um numero
  de custo com condicao declarada; o que se perde ao nao fazer e que a proxima estimativa
  herde uma referencia que ninguem sabe reproduzir.
- comando pronto:
  ```
  node research/ferramentas/oportunidades.js criar --tipo registro \
    --papel-alvo agente-cientifico \
    --titulo "corridas de 10^9 de m2_ec_logdetrend levaram 3322.6s a 3339.0s em T-093 contra 2754.2s a 2758.0s em T-090 na mesma maquina e compilacao, com menos concorrencia, e o refinamento esta medido em no maximo 0.1s" \
    --origem "T-093"
  ```

---

### oportunidade: material para OP-332 — refinada, a separacao entre m2_ec_fast e m2_ec_logdetrend cai por fator 1,33 entre as escalas, e nao por fator 2

- tipo: registro
- papel-alvo: `curador`
- porque: **`OP-332` ja esta aberta e este bloco e material para ela, nao achado novo** — o
  bundle proibe abrir oportunidade nova sobre a dependencia de escala. `OP-332` registra que
  a separacao e `8e-4` a 10⁶ e `4e-4` a 10⁹, *"fator 2 com a mesma causa (troca de
  amostragem) nas duas escalas"*, e que dois pontos nao decidem se ela decai. Os dois numeros
  de `OP-332` sao leituras quantizadas. Refinados nesta tarefa (`ambas - baseline`, coluna
  `alpha_refinado` das linhas `REFINO LINEAR`):

  | escala | quantizado, impresso | quantizado, pontos de rede | **refinado** |
  |---|---|---|---|
  | 10⁶ | `8e-4` | `7.431584e-4` | **`6.638792e-4`** |
  | 10⁹ | `4e-4` | `3.745768e-4` | **`4.989895e-4`** |
  | razao | `2.00` | `1.984` | **`1.330`** |

  Isto e, **o fator 2 era em boa parte artefato de quantizacao**: as duas leituras quantizadas
  erram em direcoes opostas (a de 10⁶ para cima, a de 10⁹ para baixo) e o erro se acumula na
  razao. O ganho de anexar isto a `OP-332` e que a pergunta "a separacao decai com a escala?"
  passe a ser feita sobre numeros com resolucao `2e-9` em vez de `2.6e-4`; o que se perde ao
  nao fazer e que `OP-332` continue a descrever um fator que o instrumento fabricou.
  **Continuam sendo dois pontos, e continuo nao concluindo nada sobre a tendencia** — apenas
  troco os dois numeros por medicoes que resolvem a diferenca.
- comando pronto: nenhum. **Nao criar oportunidade nova.** Anexar este bloco a `OP-332`
  como medicao, citando `T-093:resultado` §13 item 2 e §15.

---

### tarefa: medir o deslocamento da troca B numa terceira escala, para decidir se a dependencia de escala decai

- objetivo: com o `find_theta` refinado de `T-093`, medir `ambas - baseline` a 10⁷ ou 10⁸ e
  decidir se a razao entre escalas segue uma lei ou se `1.330` e ruido de dois pontos.
- morte: morre se o valor refinado da terceira escala cair fora do intervalo interpolado
  entre `6.638792e-4` (10⁶) e `4.989895e-4` (10⁹) por mais de `1e-5`, porque entao a
  separacao nao e monotona na escala e a leitura de `OP-332` como decaimento esta errada na
  raiz. (Tolerancia `1e-5`, isto e, cinco mil vezes a resolucao do instrumento medida em
  `T-093:resultado` §9 — deliberadamente larga, para nao repetir `OP-330`, onde a tolerancia
  ficou abaixo do quantum de leitura.)
- porque: `T-093` entregou os dois pontos existentes com resolucao `2e-9` (§7, §13 item 2), e
  com isso a pergunta de `OP-332` deixou de ser limitada pelo instrumento e passou a ser
  limitada pelo numero de escalas. Duas escalas nao decidem uma tendencia; tres decidem se ela
  e monotona. O custo e uma unica corrida se a escala for 10⁷ (segundos) ou 10⁸ (minutos), e
  nao as ~3,1h de CPU que 10⁹ custa, porque o par `baseline`/`ambas` basta — `grade` e
  `amostras` so existiam para o controle de nulidade, que `T-093` §8 ja fechou.

---

### tarefa: refinar tambem o eixo RAW, com um refinador que saiba tratar minimo de fronteira

- objetivo: quantificar quanto do `theta` RAW de `1.2000` e `1.1000` e teto de grade e quanto
  seria minimo real, estendendo o dominio de `alpha` ate que o argmin deixe de saturar.
- morte: morre se, com o dominio de `alpha` estendido em ambas as grades ate `theta = 2.0`, o
  argmin do RAW continuar no extremo superior da varredura, porque entao `CV(alpha)` no modo
  RAW e monotono decrescente no dominio testado e nao existe minimo a refinar — o numero
  `1.2000` nao e estimativa de nada e nenhum refinamento o torna uma.
- porque: `T-093` mediu que o RAW satura nas quatro corridas e nas duas escalas, e o
  refinador **recusou-se** a refina-lo por falta de bracket (`SATURADO-NAO-REFINADO`,
  `resultado.md` §10) — a recusa e a decisao certa, mas ela deixa a quantidade sem medida.
  `OP-318` e `OP-198` ja registram o teto; `T-089` esta na fila para quantifica-lo. Esta
  proposta e o caminho concreto: o `find_theta` refinado ja distingue minimo interior de
  saturacao, entao a unica pergunta que falta e se existe minimo interior fora do dominio
  atual. **Se `T-089` ja cobre isto, o revisor deve recusar esta proposta** — nao li `T-089`,
  que nao esta no bundle, e nao sei o seu escopo.

## Decisão de agente-2 em 2026-08-21

- **criada** `T-094` — medir o deslocamento da troca B numa terceira escala, para decidir se a dependencia de escala decai
- **recusada** 1 (a largura final do bracket de uma secao aurea de 60 iteracoes nao e a barra de erro do minimizador, e erra por sete ordens de grandeza): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 2 (`find_theta` nao tem criterio de parada e roda 60 iteracoes de secao aurea alem do que a aritmetica double resolve): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 3 (as corridas de 10⁹ levaram 1,21x o tempo que T-090 mediu na mesma maquina, e o refinamento nao explica a diferenca): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (material para OP-332 — refinada, a separacao entre m2_ec_fast e m2_ec_logdetrend cai por fator 1,33 entre as escalas, e nao por fator 2): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 6 (refinar tambem o eixo RAW, com um refinador que saiba tratar minimo de fronteira): nao selecionada pelo revisor
