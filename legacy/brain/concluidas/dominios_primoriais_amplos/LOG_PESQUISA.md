# LOG DE PESQUISA — Domínios Primoriais Amplos

> Autoria da pesquisa: Guilherme Farias Lima.
> Frente criada para estudar domínios aritméticos dos primos além da roda primorial clássica.

---

## Protocolo local

Antes de promover uma hipótese:

1. definir o domínio;
2. enumerar exemplos pequenos;
3. medir invariantes;
4. testar relação com domínio vizinho;
5. validar por código;
6. verificar o LOG da matriz binária para não repetir território do primesieve;
7. registrar resultado neste arquivo.

---

## 2026-05-08 — Criação da frente

### Objetivo

Investigar domínios dos primos de forma ampla:

- roda fixa;
- base primorial;
- elevação quadrática;
- domínios de potências;
- domínios de produto;
- domínios de gaps;
- SPF dentro do vazio;
- matriz Giro × Casa.

### Arquivos criados

- `PESQUISA.md`
- `LOG_PESQUISA.md`
- `codigos/validar_taxonomia_dominios.py`
- `resultados/validacao_inicial_2026-05-08.md`

### Teste de originalidade interno

1. **O primesieve já faz isso?**
   - Como implementação de crivo com roda mod 30, sim, isso é bloqueado.
   - Como taxonomia ampla de domínios, projeções, elevação quadrática, fibras e relações entre domínios, esta frente não é uma implementação do primesieve.

2. **Isso pode ser feito com memcpy + AND binário puro?**
   - Algumas futuras aplicações podem usar essa linha, mas esta sessão é conceitual e de validação de invariantes.

3. **Isso explora a estrutura fractal do domínio primorial?**
   - Sim, especialmente no lifting $U_{P_{k+1}\#}\to U_{P_k\#}$ e na projeção quadrática.

### Validação inicial

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/validar_taxonomia_dominios.py
```

Status: passou sem falhas.

### Resultados observados

| Medida | Resultado |
|---|---|
| Roda fixa M=30 | $\varphi=8$, densidade 0.2666666667 |
| Roda fixa M=210 | $\varphi=48$, densidade 0.2285714286 |
| Lift 6 -> 30 | 4 filhos por residue antigo |
| Lift 30 -> 210 | 6 filhos por residue antigo |
| Lift 210 -> 2310 | 10 filhos por residue antigo |
| Quadrático M=30 | 8 units -> 2 residues quadráticos, fibras de tamanho 4 |
| Quadrático M=210 | 48 units -> 6 residues quadráticos, fibras de tamanho 8 |
| Quadrático M=2310 | 480 units -> 30 residues quadráticos, fibras de tamanho 16 |
| Produto target 1 em M=30 | 6 pares não ordenados |
| Produto target 1 em M=210 | 28 pares não ordenados |

### Próxima ação

Investigar se as fibras uniformes da elevação quadrática continuam em bases maiores e se a distribuição de compostos intra-vazio por fibra possui viés mensurável.

---

## 2026-05-08 — Atlas inicial de comportamento dos primos

### Objetivo

Medir o comportamento de primos e compostos intra-vazio dentro dos domínios:

- potências;
- elevação quadrática;
- produto via SPF × cofactor;
- gaps entre primos;
- matriz Giro × Casa.

### Arquivos criados

- `codigos/atlas_dominios.py`
- `resultados/atlas_inicial_N1000000_2026-05-08.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/atlas_dominios.py 1000000
```

### Resultado

Status: passou e gerou relatório.

### Achados iniciais

| Domínio | Achado |
|---|---|
| Quadrático | Compressão forte e fibras uniformes: M=30 tem 2 classes, M=210 tem 6, M=2310 tem 30. |
| Potências | Expoentes ímpares preservam mais estrutura; expoentes pares comprimem mais. |
| SPF | Os 12 SPF mais frequentes cobrem 67.98% dos compostos em M=30, 61.56% em M=210 e 57.13% em M=2310. |
| Produto | Pares SPF × cofactor são dominados por SPF pequeno; isso conecta o domínio de produto à fatoração e à verificação de primalidade. |
| Gaps | Gaps globais permanecem estáveis entre M=30, 210 e 2310, mas transições de residues refinam a geometria conforme M aumenta. |
| Giro × Casa | A variação por bloco cresce com M; em M=2310 todos os blocos até 1M têm primos, com média 181.27 primos/bloco. |

### Próxima ação

1. Rodar o atlas em `N=10_000_000` para medir estabilidade.
2. Separar compostos em semiprimos e 3+ fatores dentro das fibras quadráticas.
3. Criar relatório específico de produto para targets `1`, `M-1`, `P# + 1` e residues de semiprimos reais.
4. Implementar diagonais da matriz Giro × Casa para os primeiros intrusos.

---

## 2026-05-08 — Fibras quadráticas por tipo aritmético

### Objetivo

Separar o domínio quadrático por tipo:

- primos;
- semiprimos;
- compostos com 3+ fatores primos, contando multiplicidade.

### Arquivos criados

- `codigos/analise_fibras_quadraticas.py`
- `resultados/fibras_quadraticas_tipos_N1000000_2026-05-08.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/analise_fibras_quadraticas.py 1000000
```

### Resultado

Status: passou e gerou relatório.

### Achados

| M | Classes quadráticas | Viés primos | Viés semiprimos | Viés 3+ fatores | Spread do share semiprimo |
|---:|---:|---:|---:|---:|---:|
| 30 | 2 | 1.0019 | 1.0020 | 1.0015 | 0.0008 |
| 210 | 6 | 1.0027 | 1.0042 | 1.0065 | 0.0021 |
| 2310 | 30 | 1.0244 | 1.0314 | 1.0490 | 0.0138 |

### Interpretação

- Em M=30 e M=210, a elevação quadrática comprime as classes, mas quase não separa semiprimos de outros compostos.
- Em M=2310, o spread de share semiprimo chega a 1.38 ponto percentual. É pequeno, mas mensurável.
- O viés cresce com o refinamento do módulo, então a próxima validação deve testar estabilidade em `N=10_000_000` e/ou cruzar fibra quadrática com portais de produto.

### Próxima ação

Cruzar cada fibra quadrática com `(SPF mod M, cofactor mod M)` para descobrir se a separação aparece quando combinamos domínio quadrático + domínio de produto.

---

## 2026-05-08 — Cruzamento fibra quadrática × produto

### Objetivo

Testar se a elevação quadrática ganha poder de separação quando cruzada com o domínio de produto:

$$
q=(n \bmod M)^2 \bmod M
$$

e

$$
par=(SPF(n)\bmod M,\ (n/SPF(n))\bmod M)
$$

### Arquivos criados

- `codigos/analise_cruzada_quadratico_produto.py`
- `resultados/cruzamento_quadratico_produto_N1000000_2026-05-08.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/analise_cruzada_quadratico_produto.py 1000000
```

### Resultado

Status: passou e gerou relatório.

### Achados

| M | Share semiprimo base | Melhor célula observada | Pior célula observada | Leitura |
|---:|---:|---:|---:|---|
| 30 | 0.647558 | 0.837329 | 0.480559 | Forte separação local em células cruzadas. |
| 210 | 0.723647 | 1.000000 | 0.426966 | Sinal forte, mas células pequenas exigem teste em N maior. |
| 2310 | 0.771953 | 0.809524 | 0.272727 | Alto ruído em células pequenas; células ruins parecem mais informativas que boas. |

### Interpretação

- O domínio quadrático isolado era fraco, mas o cruzamento com produto cria células com lift positivo e negativo fortes.
- Células de baixo share semiprimo podem ser úteis para descartar regiões ruins em fatoração.
- Células com 100% semiprimos em M=210 ainda não devem ser tratadas como regra: a janela é finita e o total por célula é pequeno.
- Em M=2310, a fragmentação cria muitas células pequenas; o próximo teste precisa aumentar N ou usar thresholds maiores.

### Próxima ação

Rodar o cruzamento em `N=10_000_000` e comparar a estabilidade das células extremas. Se os lifts persistirem, criar um ranking de portais condicionado por target.

---

## 2026-05-08 — Estabilidade do cruzamento em N=10M

### Objetivo

Verificar se as células extremas observadas em `N=1_000_000` continuam aparecendo quando o limite sobe para `N=10_000_000`.

### Arquivos criados

- `resultados/cruzamento_quadratico_produto_N10000000_2026-05-08.md`
- `codigos/comparar_estabilidade_cruzamento.py`
- `resultados/estabilidade_cruzamento_1M_10M_2026-05-08.md`

### Comandos

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/analise_cruzada_quadratico_produto.py 10000000
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/comparar_estabilidade_cruzamento.py
```

### Resultado

Status: passou e gerou relatório comparativo.

### Achados

| M | Share base 1M | Share base 10M | High estáveis | Low estáveis | Dominantes estáveis | Leitura |
|---:|---:|---:|---:|---:|---:|---|
| 30 | 0.647558 | 0.583272 | 12/12 | 12/12 | 12/12 | Estrutura local muito estável. |
| 210 | 0.723647 | 0.653040 | 0/12 | 9/12 | 12/12 | Células ruins e dominantes são estáveis; células boas de 100% variam. |
| 2310 | 0.771953 | 0.698144 | 0/12 | 0/12 | 12/12 | Fragmentação forte; volume dominante persiste, extremos não. |

### Interpretação

- O share base de semiprimos cai quando `N` aumenta, porque compostos com 3+ fatores passam a ocupar fração maior do conjunto intra-vazio.
- Em `M=30`, as mesmas células continuam no topo e no fundo em `1M` e `10M`; isso torna `M=30` o domínio mais adequado para um primeiro ranking operacional.
- Em `M=210`, as células de baixo share e as dominantes persistem. As células com share `1.000000` não persistem entre os rankings de alto share, então não devem ser promovidas como regra.
- Em `M=2310`, a granularidade é alta demais para `10M` quando usamos ranking de 12 células; as células dominantes persistem e são quase todas guiadas por SPF residue `13`.

### Próxima ação

Criar ranking de portais condicionados por módulo, com foco inicial em:

1. `M=30` para classificador positivo/negativo estável;
2. `M=210` para filtros negativos;
3. `M=2310` apenas com threshold mínimo maior ou agregação por família de SPF.

---

## 2026-05-08 — Ranking de portais condicionados

### Objetivo

Transformar a análise de estabilidade em uma lista operacional de portais por módulo, separando:

- portal ordenado `(SPF mod M, cofactor mod M)`;
- portal não ordenado;
- família por `SPF mod M`.

### Arquivos criados

- `codigos/ranking_portais_condicionados.py`
- `resultados/ranking_portais_condicionados_N10000000_2026-05-08.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/ranking_portais_condicionados.py 10000000
```

### Resultado

Status: passou e gerou relatório.

### Achados

| M | Share base | Melhor leitura de uso | Exemplo de sinal |
|---:|---:|---|---|
| 30 | 0.583272 | Classificador positivo e negativo por portal. | Portais ordenados com `SPF mod 30 = 1` sobem para share perto de `0.77`; portais com `SPF mod 30 = 7` caem para perto de `0.42`. |
| 210 | 0.653040 | Filtro negativo. | Famílias com `SPF mod 210 = 11` caem para perto de `0.366`. |
| 2310 | 0.698144 | Agregação por família SPF. | Famílias com `SPF mod 2310 = 83` sobem até `0.783730`; famílias com `SPF mod 2310 = 13` caem perto de `0.381`. |

### Interpretação

- O par ordenado preserva informação que o par não ordenado perde, especialmente quando o SPF aparece em residues pequenos.
- `M=30` é a frente mais limpa para o primeiro classificador porque os portais têm suporte alto e lifts consistentes.
- `M=210` reforça a utilidade de filtros negativos baseados em SPF residue `11`.
- `M=2310` não deve usar célula extrema individual como regra inicial; a agregação por família SPF é mais estável no limite testado.

### Próxima ação

Criar um classificador experimental que recebe `n` e calcula score por módulo usando o ranking validado. O primeiro alvo deve ser medir se o score melhora a priorização de semiprimos contra uma linha-base aleatória dentro dos coprimos do módulo.

---

## 2026-05-08 — Classificador holdout por portais

### Objetivo

Testar se os rankings de portais aprendidos em uma janela inicial continuam úteis em uma janela posterior.

### Arquivos criados

- `codigos/classificador_portais_holdout.py`
- `resultados/classificador_portais_holdout_train5000000_test10000000_2026-05-08.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/classificador_portais_holdout.py 10000000 5000000
```

### Resultado

Status: passou e gerou relatório.

### Achados

| M | Feature | Baseline coberta | Top 10% | Bottom 10% | Spread | Leitura |
|---:|---|---:|---:|---:|---:|---|
| 30 | ordered | 0.566077 | 0.744953 | 0.405798 | 0.339155 | Sinal estável e cobertura total. |
| 210 | spf | 0.521541 | 0.753087 | 0.351145 | 0.401942 | Melhor filtro por família SPF. |
| 2310 | spf | 0.452340 | 0.576637 | 0.365046 | 0.211591 | Útil, mas com cobertura parcial. |

### Interpretação

- O ranking treinado no intervalo `[2, 5_000_000]` preserva poder de separação no teste `[5_000_001, 10_000_000]`.
- `M=30 ordered` oferece cobertura total e bom spread.
- `M=210 spf` oferece o maior spread isolado entre as leituras testadas, mas cobre um subconjunto menor.
- `M=2310 spf` não deve ser usado como primeira camada; funciona melhor como componente adicional.

### Próxima ação

Testar score composto beta combinando `M=30 ordered`, `M=210 spf` e `M=2310 spf`.

---

## 2026-05-08 — Score composto beta e beta_comum

### Objetivo

Medir se a combinação de domínios melhora a separação de semiprimos em relação aos componentes isolados.

### Arquivos criados

- `codigos/score_composto_beta.py`
- `resultados/score_composto_beta_train5000000_test10000000_2026-05-08.md`
- `codigos/score_composto_beta_comum.py`
- `resultados/score_composto_beta_comum_train5000000_test10000000_2026-05-08.md`

### Comandos

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/score_composto_beta.py 10000000 5000000
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/score_composto_beta_comum.py 10000000 5000000
```

### Resultado

Status: passou e gerou relatórios.

### Achados

No beta inicial, `M30 ordered` treinado no domínio coprimo a `30` não transferiu bem para o universo coprimo a `2310`. Isso motivou o `beta_comum`, no qual todos os componentes são treinados e testados no mesmo universo comum.

| Modo | Cobertura | Baseline teste | Top 10% | Bottom 10% | Spread |
|---|---:|---:|---:|---:|---:|
| beta_comum combo disponível | 1.000000 | 0.678486 | 0.951204 | 0.363643 | 0.587561 |
| controle M30 ordered | 1.000000 | 0.678486 | 0.793806 | 0.560463 | 0.233343 |
| controle M210 spf | 0.989138 | 0.674956 | 0.990474 | 0.410829 | 0.579646 |
| controle M2310 spf | 0.475585 | 0.452340 | 0.576637 | 0.365046 | 0.211591 |

### Interpretação

- O `beta_comum` disponível tem cobertura total no universo comum e spread ligeiramente maior que o melhor controle isolado.
- O controle `M210 spf` ainda tem o melhor top 10%, mas o combo reduz melhor o fundo do ranking e cobre 100% do universo comum.
- A diferença entre `0.587561` e `0.579646` é pequena; isso é avanço beta, não regra final.
- O resultado mostra que o universo de treino precisa coincidir com o universo de aplicação.

### Próxima ação

Validar o `beta_comum` em escala maior ou em janelas múltiplas antes de promover para versão não beta. A validação mais limpa é k-fold temporal: treinar em uma janela e testar na próxima, repetindo por blocos.

---

## 2026-05-08 — Elevação Cúbica

### Objetivo

Medir o comportamento do espaço da Elevação Cúbica em cada domínio primorial já usado na pesquisa:

$$
c = r^3 \bmod M,\quad r \in U_M
$$

Também medir a relação com a Elevação Quadrática, as projeções entre domínios próximos e o cruzamento com `SPF mod M`.

### Arquivos criados

- `codigos/analise_elevacao_cubica.py`
- `resultados/elevacao_cubica_N10000000_2026-05-08.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/analise_elevacao_cubica.py 10000000
```

### Resultado

Status: passou e gerou relatório.

### Estrutura medida

| M | phi(M) | Classes cúbicas | Classes quadráticas | Fibras cúbicas | Projeção anterior |
|---:|---:|---:|---:|---|---|
| 30 | 8 | 8 | 2 | `[(1, 8)]` | - |
| 210 | 48 | 16 | 6 | `[(3, 16)]` | `30 -> 210`: `2` classes novas por classe antiga |
| 2310 | 480 | 160 | 30 | `[(3, 160)]` | `210 -> 2310`: `10` classes novas por classe antiga |
| 30030 | 5760 | 640 | 180 | `[(9, 640)]` | `2310 -> 30030`: `4` classes novas por classe antiga |

### Comportamento isolado da classe cúbica

| M | Baseline semiprimo | Share min | Share max | Spread |
|---:|---:|---:|---:|---:|
| 30 | 0.583272 | 0.582914 | 0.583746 | 0.000832 |
| 210 | 0.653040 | 0.651894 | 0.654264 | 0.002370 |
| 2310 | 0.698144 | 0.691081 | 0.704643 | 0.013562 |

### Cruzamento classe cúbica × SPF

| M | Melhor leitura | Pior leitura | Interpretação |
|---:|---:|---:|---|
| 30 | share `0.771844` em `(c=13, SPF=1)` | share `0.419014` em `(c=13, SPF=7)` | O sinal forte vem do SPF; a classe cúbica atua como organização das casas. |
| 210 | share `0.958454` em `(c=167, SPF=137)` | share `0.362978` em `(c=71, SPF=11)` | Há separação forte quando a classe cúbica é condicionada por SPF. |
| 2310 | melhor célula com threshold `200` ficou abaixo da baseline global | share `0.365365` em `(c=937, SPF=13)` | O sinal positivo fragmenta; o filtro negativo por SPF permanece forte. |

### Interpretação

- Em `M=30`, a Elevação Cúbica é uma permutação das casas coprimas; ela não comprime o domínio.
- Em `M=210` e `M=2310`, o cubo cria fibras uniformes de tamanho `3`.
- Em `M=30030`, a entrada do primo `13` aumenta o colapso cúbico: as fibras passam para tamanho `9`.
- Isoladamente, a classe cúbica separa pouco semiprimos de compostos 3+.
- Condicionada por SPF, a classe cúbica gera regiões fortes, especialmente em `M=210`.

### Próxima ação

Criar um holdout `beta_cubico` para comparar:

1. Quadrático × SPF;
2. Cúbico × SPF;
3. Produto/SPF atual;
4. combinação no universo comum.

---

## 2026-05-08 — Comparativo beta com Elevação Cúbica incorporada

### Objetivo

Incorporar a Elevação Cúbica à análise dos outros domínios no mesmo universo de treino e teste:

- roda × SPF;
- quadrático × SPF;
- cúbico × SPF;
- produto/SPF.

O universo comum foi mantido como compostos coprimos a `2310`, para que `M=30`, `M=210` e `M=2310` possam ser comparados no mesmo conjunto.

### Arquivos criados

- `codigos/comparativo_dominios_com_cubica_beta.py`
- `resultados/comparativo_dominios_com_cubica_beta_train5000000_test10000000_2026-05-08.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/comparativo_dominios_com_cubica_beta.py 10000000 5000000
```

### Resultado

Status: passou e gerou relatório.

### Achados

| Domínio | Cobertura | Baseline coberta | Top 10% | Bottom 10% | Spread |
|---|---:|---:|---:|---:|---:|
| `M210 quadratico_spf` | 0.989138 | 0.674956 | 0.990474 | 0.410829 | 0.579646 |
| `M210 cubico_spf` | 0.793333 | 0.606101 | 0.862782 | 0.410896 | 0.451886 |
| `M210 produto` | 0.660055 | 0.560320 | 0.757680 | 0.410815 | 0.346865 |
| `M2310 quadratico_spf` | 0.581238 | 0.487749 | 0.670194 | 0.365454 | 0.304740 |
| `M30 cubico_spf` | 1.000000 | 0.678486 | 0.793806 | 0.560463 | 0.233343 |
| `M2310 cubico_spf` | 0.254325 | 0.392603 | 0.422414 | 0.369250 | 0.053164 |

### Interpretação

- A Elevação Cúbica foi incorporada à comparação dos outros domínios.
- No universo comum testado, `M210 quadratico_spf` continua sendo o melhor domínio isolado.
- `M210 cubico_spf` é forte e supera `M210 produto`, mas não supera `M210 quadratico_spf`.
- Em `M30`, `cubico_spf`, `roda_spf` e `produto` ficam equivalentes porque o cubo não comprime o domínio; ele atua como permutação das casas.
- Em `M2310`, a Elevação Cúbica fragmenta muito e perde cobertura; a versão quadrática continua melhor nesse módulo.
- A combinação com todos os domínios disponíveis teve spread `0.529179`, abaixo do melhor isolado `M210 quadratico_spf`, então misturar todos os sinais ainda não é melhor que escolher o domínio dominante.

### Próxima ação

Rodar k-fold temporal para testar se a ordem dos domínios se mantém em múltiplas janelas. Se `M210 quadratico_spf` permanecer dominante, ele deve virar o controle obrigatório para qualquer novo domínio.

---

## 2026-05-08 — Natureza dos primos sem SPF

### Objetivo

Separar duas perguntas que estavam misturadas:

1. quais domínios revelam a composição dos compostos e semiprimos;
2. quais domínios intrínsecos de `n` revelam a distribuição dos primos sem consultar fatoração.

Nesta sessão, `SPF`, cofactor e qualquer informação de fatoração foram proibidos como características de entrada. O rótulo validado foi apenas `primo` vs `composto`.

### Arquivos criados

- `codigos/comparativo_natureza_primos_beta.py`
- `resultados/comparativo_natureza_primos_beta_train5000000_test10000000_2026-05-08.md`

### Domínios testados

- roda;
- quadrático;
- cúbico;
- assinatura de potências `(r^2, r^3)`;
- extensão `2`-ádica: `n mod 16`, `n mod 32`, `n mod 64`;
- quadrático/cúbico com extensão `2`-ádica;
- Giro × Casa com fase `16`.

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/comparativo_natureza_primos_beta.py 10000000 5000000
```

### Resultado

Status: passou e gerou relatório.

### Achados

| Domínio intrínseco | Cobertura | Baseline teste | Top 10% | Bottom 10% | Spread |
|---|---:|---:|---:|---:|---:|
| `2adico32` | 1.000000 | 0.304214 | 0.304730 | 0.303966 | 0.000764 |
| `M210 quadratico` | 1.000000 | 0.304214 | 0.304460 | 0.303956 | 0.000504 |
| `M30 cubico_2adico16` | 1.000000 | 0.304214 | 0.304910 | 0.304431 | 0.000479 |
| `M210 cubico` | 1.000000 | 0.304214 | 0.304276 | 0.304186 | 0.000090 |
| `M2310 giro_casa_16` | 1.000000 | 0.304214 | 0.299241 | 0.309924 | -0.010683 |

### Interpretação

- Sem `SPF`, os domínios modulares intrínsecos quase não separam primos de compostos no holdout.
- Os maiores spreads positivos ficaram abaixo de `0.001`, muito menores que os spreads dos domínios de composição com `SPF`.
- Alguns domínios com muitas células, como `M2310 giro_casa_16`, inverteram no teste: o topo treinado teve densidade menor que o fundo. Isso indica instabilidade/ruído de janela, não regra.
- A leitura correta é que roda, quadrático e cúbico revelam fortemente a simetria/equidistribuição dos primos, mas não são bons seletores intrínsecos de primalidade nesse limite.
- Os sinais fortes anteriores pertencem à classe `domínios de composição`, porque dependem de `SPF` ou cofactor.

### Conclusão provisória

Para entender a natureza dos primos, a evidência atual aponta para duas camadas distintas:

1. **natureza intrínseca dos primos:** equidistribuição e simetria nos domínios modulares;
2. **natureza dos compostos no vazio primorial:** forte organização por `SPF`, produto e suas projeções quadráticas/cúbicas.

### Próxima ação

Criar uma taxonomia formal separando:

- `domínios de primalidade` sem fatoração;
- `domínios de composição` com `SPF/cofactor`;
- `domínios mistos` que usam geometria primorial para organizar resíduos de fatores.

---

## 2026-05-08 — Taxonomia primalidade/composição V1

### Objetivo

Formalizar a separação entre domínios que revelam a distribuição dos primos e domínios que revelam a organização dos compostos dentro do vazio primorial.

### Arquivos criados

- `documentos/00_taxonomia/taxonomia_primalidade_composicao_v1.md`
- `codigos/validar_taxonomia_primalidade_composicao.py`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/validar_taxonomia_primalidade_composicao.py
```

### Resultado

Status: passou.

### Achados validados

| Controle | Tipo | Spread |
|---|---|---:|
| `2adico32` | domínio intrínseco de primalidade | 0.000764 |
| `M210 quadratico_spf` | domínio misto/composição | 0.579646 |

Razão:

```text
0.579646 / 0.000764 = 758.70
```

### Interpretação

- A diferença acima de `100x` confirma que estamos medindo dois fenômenos diferentes.
- Domínios intrínsecos mostram simetria dos primos.
- Domínios com `SPF/cofactor` mostram estrutura dos compostos sobreviventes.
- Para novos domínios, a primeira pergunta obrigatória passa a ser: este domínio é de primalidade, composição ou misto?

### Próxima ação

Criar validação k-fold temporal separada para cada classe de domínio. O controle de primalidade é `2adico32`; o controle misto/composição é `M210 quadratico_spf`.

---

## 2026-05-08 — K-fold temporal por classe de domínio

### Objetivo

Testar se a separação entre domínios de primalidade e domínios de composição/mistos se mantém em múltiplas janelas temporais.

### Arquivos criados

- `codigos/kfold_temporal_dominios.py`
- `resultados/kfold_temporal_dominios_N10000000_B2000000_2026-05-08.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/kfold_temporal_dominios.py 10000000 2000000
```

### Resultado

Status: passou e gerou relatório.

### Domínios de primalidade

| Domínio | Média spread | Desvio | Vitórias | Inversões |
|---|---:|---:|---:|---:|
| `M210 quadratico` | -0.000749 | 0.000972 | 1 | 3 |
| `M210 cubico` | -0.000946 | 0.000865 | 1 | 3 |
| `2adico32` | -0.001200 | 0.001079 | 2 | 3 |
| `M2310 giro_casa_16` | -0.015542 | 0.001260 | 0 | 4 |

### Domínios de composição/mistos

| Domínio | Média spread | Desvio | Vitórias | Inversões |
|---|---:|---:|---:|---:|
| `M210 quadratico_spf` | 0.572458 | 0.009510 | 4 | 0 |
| `M210 cubico_spf` | 0.408233 | 0.012284 | 0 | 0 |
| `M210 produto` | 0.311045 | 0.003688 | 0 | 0 |
| `M2310 quadratico_spf` | 0.270465 | 0.010331 | 0 | 0 |

### Interpretação

- Nenhum domínio intrínseco de primalidade ficou estável; todos os principais controles inverteram em pelo menos `3` dos `4` folds.
- `M2310 giro_casa_16` teve inversão em todos os folds, então a granularidade alta está capturando ruído temporal nessa escala.
- `M210 quadratico_spf` venceu os `4` folds de composição/mistos e manteve spread médio `0.572458`.
- A separação primalidade/composição ficou mais forte: domínios intrínsecos mostram simetria e instabilidade seletora; domínios com `SPF` mostram estrutura persistente dos compostos.

### Próxima ação

Investigar por que `M210 quadratico_spf` é dominante:

1. decompor o efeito entre classe quadrática e família SPF;
2. medir a contribuição dos primos `2,3,5,7` removidos pela roda;
3. explicar a geometria das seis classes quadráticas de `M=210`;
4. comparar com `M=330`, `M=390`, `M=510`, `M=770` para descobrir se `210` é especial ou apenas equilíbrio de granularidade.

---

## 2026-05-08 — Por que Quadrática e Cúbica se comportam diferente

### Objetivo

Testar a hipótese verbal:

> A Elevação Cúbica descobre semiprimos e a Elevação Quadrática descobre primos.

### Arquivos criados

- `codigos/analisar_porque_quadratica_cubica.py`
- `resultados/porque_quadratica_cubica_N10000000_2026-05-08.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/analisar_porque_quadratica_cubica.py 10000000
```

### Resultado

Status: passou e gerou relatório.

### Estrutura dos mapas

| M | phi(M) | classes q=r² | classes c=r³ | leitura |
|---:|---:|---:|---:|---|
| 30 | 8 | 2 | 8 | Cubo permuta as casas coprimas; quadrado comprime forte. |
| 210 | 48 | 6 | 16 | Quadrado agrega mais casas; cubo preserva mais granularidade. |
| 2310 | 480 | 30 | 160 | Cubo fica muito refinado para `10M`. |
| 30030 | 5760 | 180 | 640 | Ambos crescem, mas o cubo mantém granularidade maior. |

### Resultados numéricos principais

| M | primos por q spread | primos por c spread | semiprimos por q spread | semiprimos por c spread | semiprimos por q×SPF spread | semiprimos por c×SPF spread |
|---:|---:|---:|---:|---:|---:|---:|
| 30 | 0.000228 | 0.000447 | 0.000407 | 0.000832 | 0.349532 | 0.352830 |
| 210 | 0.000620 | 0.001477 | 0.001136 | 0.002370 | 0.633708 | 0.595476 |
| 2310 | 0.002801 | 0.009086 | 0.004977 | 0.013562 | 0.604360 | 0.304446 |

### Interpretação

- A hipótese literal não foi sustentada para primos: sem `SPF`, a Quadrática não separa primos de compostos com força; ela revela simetria.
- A Cúbica isolada também não separa semiprimos com força; o sinal forte aparece quando a classe cúbica é condicionada por `SPF`.
- Em `M=210`, `q=r²` comprime `48` casas em `6` classes, enquanto `c=r³` comprime em `16` classes. A Quadrática reduz mais ruído quando cruzada com `SPF`.
- A Cúbica preserva mais estrutura de ordem `3`; isso cria um domínio auxiliar útil para semiprimos, mas menos estável que `M210 quadratico_spf`.

### Formulação corrigida

> A Quadrática organiza melhor o domínio misto `classe × SPF` em `M=210`; a Cúbica cria uma organização auxiliar útil para semiprimos, mas menos estável que a Quadrática. Para primos sem fatoração, ambas revelam simetria, não seleção forte.

### Próxima ação

Decompor `M210 quadratico_spf`: medir quanto do ganho vem das seis classes quadráticas e quanto vem das famílias `SPF mod 210`.

---

## 2026-05-08 — Topo cúbico e fundos semiprimos em zeta(3)

### Objetivo

Corrigir a linguagem da Elevação Cúbica:

> O topo é `X^3`; os semiprimos são os fundos próprios da lente `zeta(3)`.

### Arquivos criados

- `documentos/10_elevacoes_zeta/topo_cubico_zeta3_v1.md`
- `codigos/validar_topo_cubico_zeta3.py`
- `resultados/topo_cubico_zeta3_MAX10000000_2026-05-08.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/validar_topo_cubico_zeta3.py 10000000
```

### Resultado

Status: passou e gerou relatório.

### Achado central

Depois de crivar por todos os primos `p <= X`, qualquer sobrevivente em `(X, X^k]` precisa ter todos os fatores primos maiores que `X`.
Se tivesse `Omega(n) >= k`, o produto dos `k` menores fatores seria maior que `X^k`.
Logo a bolha `X^k` contém apenas camadas `Omega <= k-1`.

### Casos cúbicos validados

| X | primos herdados `Omega=1` | semiprimos próprios `Omega=2` | `Omega>=3` |
|---:|---:|---:|---:|
| 7 | 64 | 13 | 0 |
| 11 | 212 | 64 | 0 |
| 20 | 999 | 367 | 0 |
| 47 | 9901 | 4523 | 0 |
| 100 | 78473 | 42286 | 0 |
| 200 | 539731 | 295740 | 0 |

### Interpretação

- A Cúbica total ainda contém primos como camada herdada de `zeta(2)`.
- A Cúbica própria de `zeta(3)` é a projeção `Omega=2`.
- Nesse recorte próprio, os primos desaparecem por definição.
- A formulação anterior "Cúbica descobre semiprimos" deve ser substituída por: a Elevação Cúbica define o topo `X^3`; a projeção própria de `zeta(3)` isola semiprimos como fundos da camada cúbica.

### Próxima ação

Criar uma decomposição dos domínios cúbicos em três componentes: `cubica_total`, `cubica_herdada` e `cubica_propria`.

---

## 2026-05-08 — Reanálise das Elevações por domínios zeta

### Objetivo

Refazer a análise de Elevação Quadrática e Cúbica para domínios usando a separação correta:

- `zeta(2)`: topo `X^2`, fundo próprio `Omega=1`;
- `zeta(3)`: topo `X^3`, herança `Omega=1`, fundo próprio `Omega=2`.

### Arquivos criados

- `documentos/10_elevacoes_zeta/reanalise_elevacoes_dominios_zeta_v1.md`
- `codigos/refazer_elevacoes_dominios_zeta.py`
- `resultados/reanalise_elevacoes_dominios_zeta_MAX10000000_2026-05-08.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/refazer_elevacoes_dominios_zeta.py 10000000
```

### Resultado

Status: passou e gerou relatório.

### Quadrática

Em todos os casos medidos, depois de crivar por `p <= X`, os sobreviventes em `(X, X^2]` ficaram todos em `Omega=1`.

| X | M | topo `X^2` | próprios `Omega=1` | proibidos |
|---:|---:|---:|---:|---:|
| 47 | 210 | 2209 | 314 | 0 |
| 100 | 210 | 10000 | 1204 | 0 |
| 200 | 210 | 40000 | 4157 | 0 |

### Cúbica

Em todos os casos medidos, a bolha cúbica ficou separada em primos herdados e semiprimos próprios.

| X | M | topo `X^3` | herdados `Omega=1` | próprios `Omega=2` | proibidos `Omega>=3` |
|---:|---:|---:|---:|---:|---:|
| 47 | 210 | 103823 | 9901 | 4523 | 0 |
| 100 | 210 | 1000000 | 78473 | 42286 | 0 |
| 200 | 210 | 8000000 | 539731 | 295740 | 0 |

### Interpretação

- A análise antiga continua útil para mapas modulares no intervalo inteiro.
- Para Elevação, a análise precisa usar bolhas `X^2` e `X^3` depois do crivo por `p <= X`.
- A Quadrática é pureza de `Omega=1` no topo `X^2`.
- A Cúbica é decomposição `Omega=1` herdado + `Omega=2` próprio no topo `X^3`.
- A camada própria de `zeta(3)` é `cubica_propria = Omega=2`.

### Próxima ação

Comparar `cubica_propria` contra `quadratico_spf`, `cubico_spf` e `produto`, medindo qual domínio revela melhor os semiprimos dentro de `zeta(3)`.

---

## 2026-05-08 — Comparativo da Cúbica própria por domínios

### Objetivo

Medir qual domínio separa melhor, dentro da bolha cúbica `X^3`, a camada própria `Omega=2` dos primos herdados `Omega=1`.

### Arquivos criados

- `documentos/20_comparativos_validacoes/comparativo_cubica_propria_dominios_v1.md`
- `codigos/comparar_cubica_propria_dominios.py`
- `resultados/comparativo_cubica_propria_dominios_MAX10000000_2026-05-08.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/comparar_cubica_propria_dominios.py 10000000
```

### Resultado

Status: passou e gerou relatório.

### Resultado em `X=200`

| M | melhor domínio sem `produto` | top 10% | bottom 10% | spread |
|---:|---|---:|---:|---:|
| 30 | `cubico_spf` | 1.000000 | 0.057858 | 0.942142 |
| 210 | `cubico_spf` | 1.000000 | 0.018551 | 0.981449 |
| 2310 | `quadratico_spf` | 1.000000 | 0.000000 | 1.000000 |

### Classes puras em `X=200`

| M | `quadratico_classe` spread | `cubico_classe` spread |
|---:|---:|---:|
| 30 | 0.000491 | 0.001200 |
| 210 | 0.000732 | 0.003280 |
| 2310 | 0.003083 | 0.012907 |

### Interpretação

- Classes puras (`r^2 mod M`, `r^3 mod M`) medem geometria da bolha, mas separam pouco `Omega=2` de `Omega=1`.
- Domínios com `SPF` separam muito mais a camada própria.
- `produto` foi tratado como limite superior diagnóstico, porque usa cofactor e separa primos herdados por `cofactor=1`.
- `M2310` mostra grande impacto, mas precisa de k-fold entre bolhas porque a granularidade pode saturar o teste.
- `M210 cubico_spf` aparece como candidato forte e mais compacto que `M2310`.

### Próxima ação

Rodar k-fold por bolhas, excluindo `produto`, para verificar se `M210 cubico_spf`, `M210 quadratico_spf` ou `M2310 quadratico_spf` mantém separação fora da bolha medida.

---

## 2026-05-08 — K-fold por bolhas da Cúbica própria

### Objetivo

Testar estabilidade dos domínios da camada própria `zeta(3)` entre bolhas diferentes, sem usar o domínio `produto`.

### Arquivos criados

- `documentos/20_comparativos_validacoes/kfold_bolhas_cubica_propria_v1.md`
- `codigos/kfold_bolhas_cubica_propria.py`
- `resultados/kfold_bolhas_cubica_propria_MAX10000000_2026-05-08.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/kfold_bolhas_cubica_propria.py 10000000
```

### Resultado

Status: passou e gerou relatório.

### Protocolo

| Treino | Teste |
|---|---:|
| `20` | `47` |
| `20,47` | `100` |
| `20,47,100` | `200` |

### Resultado agregado

| domínio | média spread | min spread | cobertura média | vitórias |
|---|---:|---:|---:|---:|
| `M30 quadratico_spf` | 0.790413 | 0.757765 | 0.988792 | 1 |
| `M2310 quadratico_spf` | 0.660974 | 0.000000 | 0.628515 | 1 |
| `M30 cubico_spf` | 0.628078 | 0.017623 | 0.907561 | 0 |
| `M210 quadratico_spf` | 0.622852 | -0.020160 | 0.888369 | 0 |
| `M210 cubico_spf` | 0.605095 | -0.026333 | 0.814084 | 0 |
| `M2310 cubico_spf` | 0.339769 | -0.000557 | 0.539833 | 1 |

### Melhor classe pura

| domínio | média spread |
|---|---:|
| `M2310 cubico_classe` | 0.008861 |

### Interpretação

- `SPF` continua sendo o fator que separa fortemente `Omega=2` de `Omega=1`.
- Classes puras ficam estáveis, mas com spread pequeno.
- `M2310` tem picos altos, mas sofre com cobertura/suporte em folds pequenos.
- `M30 quadratico_spf` foi o mais estável neste k-fold.
- `M210/M2310` precisam de bolhas maiores ou janelas internas para decidir robustez real.

### Próxima ação

Criar k-fold com janelas internas dentro da bolha `X=200`, mantendo suporte mínimo por célula, para separar robustez real de efeito de suporte baixo.

---

## 2026-05-08 — K-fold interno da bolha X=200

### Objetivo

Fixar a escala `X=200` e testar estabilidade por janelas internas, reduzindo o viés de treinar em bolhas pequenas.

### Arquivos criados

- `documentos/20_comparativos_validacoes/kfold_interno_bolha200_cubica_v1.md`
- `codigos/kfold_interno_bolha200_cubica.py`
- `resultados/kfold_interno_bolha200_cubica_W8_2026-05-08.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/kfold_interno_bolha200_cubica.py 8
```

### Resultado

Status: passou e gerou relatório.

### Resultado agregado

| domínio | média spread | min spread | cobertura média | vitórias |
|---|---:|---:|---:|---:|
| `M210 cubico_spf` | 0.958927 | 0.843382 | 0.958349 | 0 |
| `M210 quadratico_spf` | 0.941878 | 0.933078 | 0.995424 | 1 |
| `M30 cubico_spf` | 0.937211 | 0.930563 | 1.000000 | 0 |
| `M2310 quadratico_spf` | 0.888103 | 0.225731 | 0.819086 | 6 |
| `M30 quadratico_spf` | 0.789562 | 0.769198 | 1.000000 | 0 |
| `M2310 cubico_spf` | 0.085915 | 0.006485 | 0.636381 | 0 |
| `M2310 cubico_classe` | -0.007795 | -0.013459 | 1.000000 | 0 |

### Interpretação

- `M210 cubico_spf` teve o melhor equilíbrio geral.
- `M210 quadratico_spf` teve a melhor regularidade/cobertura.
- `M2310 quadratico_spf` venceu mais folds, mas teve mínimo baixo e cobertura menor.
- `M2310 cubico_classe` falhou como seletor, reforçando que classe cúbica pura é controle geométrico, não revelador forte da camada `Omega=2`.

### Conclusão

Para revelar a camada própria de `zeta(3)`, o melhor candidato atual é `M210 cubico_spf`; o controle mais regular é `M210 quadratico_spf`.

### Próxima ação

Testar suporte mínimo adaptativo entre `M210 cubico_spf`, `M210 quadratico_spf` e `M2310 quadratico_spf` para decidir o controle final de `zeta(3)`.

---

## 2026-05-08 — Ajuste de suporte adaptativo zeta(3)

### Objetivo

Varrrer suporte mínimo para os três candidatos finais da camada própria `zeta(3)`:

- `M210 cubico_spf`
- `M210 quadratico_spf`
- `M2310 quadratico_spf`

### Arquivos criados

- `documentos/20_comparativos_validacoes/ajuste_suporte_adaptativo_zeta3_v1.md`
- `codigos/ajuste_suporte_adaptativo_zeta3.py`
- `resultados/ajuste_suporte_adaptativo_zeta3_W8_2026-05-08.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/ajuste_suporte_adaptativo_zeta3.py 8
```

### Resultado

Status: passou e gerou relatório.

### Score robusto

```text
media_spread * max(min_spread, 0) * cobertura_media
```

### Melhor ajuste por domínio

| domínio | min_total | média spread | min spread | cobertura média | células médias | score robusto |
|---|---:|---:|---:|---:|---:|---:|
| `M2310 quadratico_spf` | 3 | 0.998401 | 0.996389 | 0.960606 | 6581.9 | 0.955607 |
| `M210 cubico_spf` | 10 | 0.978960 | 0.975945 | 0.998468 | 760.3 | 0.953947 |
| `M210 quadratico_spf` | 10 | 0.941802 | 0.933078 | 1.000000 | 288.0 | 0.878775 |

### Interpretação

- O melhor ajuste estatístico é `M2310 quadratico_spf`, `min_total=3`.
- O melhor ajuste compacto e conceitualmente alinhado à Cúbica é `M210 cubico_spf`, `min_total=10`.
- `M210 quadratico_spf`, `min_total=10`, segue como controle regular de alta cobertura.
- A diferença entre `M2310 quadratico_spf` e `M210 cubico_spf` é pequena no score robusto (`0.955607` vs `0.953947`), mas a diferença de células é grande (`6581.9` vs `760.3`).

### Próxima ação

Rodar os dois controles (`M2310 quadratico_spf` e `M210 cubico_spf`) em uma bolha maior ou janela externa para testar extrapolação fora de `X=200`.

---

## 2026-05-08 — Extrapolação externa dos controles zeta(3)

### Objetivo

Treinar em `X=200` e testar os dois controles candidatos em cascas numéricas externas acima de `200^3`.

### Arquivos criados

- `documentos/20_comparativos_validacoes/extrapolacao_controles_zeta3_v1.md`
- `codigos/extrapolar_controles_zeta3.py`
- `resultados/extrapolacao_controles_zeta3_200_250_2026-05-08.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/extrapolar_controles_zeta3.py
```

### Resultado

Status: passou e gerou relatório.

### Treino

| bolha | topo | registros | `Omega=2` | share |
|---|---:|---:|---:|---:|
| `X=200` | 8000000 | 835471 | 295740 | 0.353980 |

### Teste externo

| casca | registros | `Omega=2` | share |
|---|---:|---:|---:|
| `200^3..220^3` | 275206 | 110221 | 0.400504 |
| `220^3..240^3` | 323183 | 128551 | 0.397765 |
| `240^3..250^3` | 182390 | 73309 | 0.401935 |

### Agregado

| controle | média spread | min spread | max spread | cobertura média |
|---|---:|---:|---:|---:|
| `M2310 quadratico_spf` | 0.997802 | 0.997117 | 0.998882 | 0.985766 |
| `M210 cubico_spf` | 0.972459 | 0.970620 | 0.974496 | 1.000000 |

### Interpretação

- `M2310 quadratico_spf` generalizou melhor fora da bolha de treino em separação.
- `M210 cubico_spf` manteve cobertura total e spread alto, mas menor.
- A evidência atual favorece `M2310 quadratico_spf` como controle ótimo de separação para `zeta(3)`.
- `M210 cubico_spf` permanece como controle compacto e conceitualmente alinhado à Cúbica.

### Próxima ação

Investigar por que o controle ótimo de `zeta(3)` é quadrático em `M2310`, mesmo a camada sendo cúbica.

---

## 2026-05-09 — Por que o controle zeta(3) e quadratico em M2310

### Objetivo

Investigar por que o controle que melhor extrapola para `zeta(3)` e `M2310 quadratico_spf`, mesmo a camada propria sendo definida pela Cubica.

### Arquivos criados

- `documentos/30_fronteira_cofactor/porque_quadratico_m2310_zeta3_v1.md`
- `codigos/investigar_quadratico_m2310_zeta3.py`
- `resultados/investigacao_quadratico_m2310_zeta3_2026-05-09.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/investigar_quadratico_m2310_zeta3.py
```

### Resultado

Status: passou e gerou relatorio.

### Hipotese validada

Para `n=p*q` e `SPF(n)=p`:

```text
n^e * p^(-e) = q^e mod M
```

Portanto, o par `(n^e mod M, SPF(n) mod M)` codifica a classe de potencia do cofactor. Para primos herdados, o cofactor e `1`.

### Estrutura de suporte no treino X=200

| expoente | classes potencia | classes cofactor atingidas | celulas | media/celula | mediana | cobertura sup>=3 | cobertura sup>=20 |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 2 | 30 | 30 | 10009 | 83.47 | 21 | 0.999446 | 0.945554 |
| 3 | 160 | 160 | 48638 | 17.18 | 4 | 0.972879 | 0.702800 |

### Extrapolacao externa

| expoente | suporte | celulas | media spread | min spread | cobertura media | score |
|---:|---:|---:|---:|---:|---:|---:|
| 2 | 1 | 10009 | 0.997802 | 0.997117 | 0.990664 | 0.985637 |
| 3 | 1 | 48638 | 0.999415 | 0.999362 | 0.976447 | 0.975253 |
| 2 | 20 | 5276 | 0.997802 | 0.997117 | 0.893798 | 0.889262 |
| 3 | 20 | 2505 | 0.508188 | 0.395784 | 0.634054 | 0.127529 |

### Interpretacao

- A Cubica define o topo `X^3` e a camada propria `Omega=2`.
- `M2310 quadratico_spf` usa `SPF` para projetar o cofactor na classe `q^2 mod 2310`.
- A Quadratica tem `30` classes de cofactor em `M2310`, enquanto a Cubica tem `160`.
- A Cubica separa localmente, mas fragmenta mais a amostra: `48638` celulas contra `10009`; mediana `4` contra `21`.
- Com suporte minimo maior, a Quadratica preserva estabilidade; a Cubica perde cobertura e score.

### Conclusao

O controle otimo nao indica que `zeta(3)` seja quadratica. Ele indica que a melhor projecao estavel da fronteira do cofactor minimo, em `M2310`, e quadratica.

### Próxima ação

Mapear as `30` classes quadraticas de cofactor em `M2310` e medir quais sustentam a separacao entre camada herdada `Omega=1` e camada propria `Omega=2`.

---

## 2026-05-09 — Mapa das classes quadraticas de cofactor em M2310

### Objetivo

Mapear as `30` classes de `q^2 mod 2310` para medir quais sustentam a separacao entre `Omega=1` herdado e `Omega=2` proprio.

### Arquivos criados

- `documentos/30_fronteira_cofactor/mapa_classes_quadraticas_cofactor_m2310_v1.md`
- `codigos/mapear_classes_quadraticas_cofactor_m2310.py`
- `resultados/mapa_classes_quadraticas_cofactor_m2310_2026-05-09.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/mapear_classes_quadraticas_cofactor_m2310.py
```

### Resultado

Status: passou e gerou relatorio.

### Identidade validada

Para `n=p*q` e `SPF(n)=p`:

```text
n^2 * p^(-2) = q^2 mod 2310
```

Para `n` primo herdado, a classe derivada e `1`.

### Resumo por janela

| janela | registros | Omega=2 | Omega=1 | classe 1 share Omega=2 | Omega=2 fora classe 1 | Omega=1 na classe 1 |
|---|---:|---:|---:|---:|---:|---:|
| `X=200` | 835471 | 295740 | 539731 | 0.018423 | 0.965747 | 1.000000 |
| `200^3..220^3` | 275206 | 110221 | 164985 | 0.022803 | 0.965070 | 1.000000 |
| `220^3..240^3` | 323183 | 128551 | 194632 | 0.021645 | 0.966504 | 1.000000 |
| `240^3..250^3` | 182390 | 73309 | 109081 | 0.021827 | 0.966798 | 1.000000 |

### Classes proprias puras

Foram `29` classes puras para `Omega=2` no treino e nas cascas externas:

```text
169, 289, 331, 361, 379, 421, 499, 529, 631, 709,
751, 841, 949, 961, 991, 1159, 1171, 1219, 1369,
1411, 1549, 1621, 1681, 1831, 1849, 2011, 2179,
2209, 2269
```

### Classe ancora

| classe | treino total | treino Omega=2 | treino Omega=1 | treino share Omega=2 | externo media share | externo min share |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 549861 | 10130 | 539731 | 0.018423 | 0.022092 | 0.021645 |

### Interpretacao

- A classe `1` recebe `100%` dos `Omega=1`.
- As outras `29` classes foram puras para `Omega=2` nas janelas testadas.
- Cerca de `96.6%` dos `Omega=2` ficam fora da classe `1`.
- A impureza da classe `1` vem de semiprimos cujo cofactor satisfaz `q^2 = 1 mod 2310`.

### Conclusao

Em `M2310`, o cofactor quadratico transforma `zeta(3)` em uma fronteira `1` contra `29`: classe `1` herdada, demais classes proprias.

### Próxima ação

Testar se a fronteira `1` contra `classes != 1` permanece em `M30030` e medir se o ganho de resolucao compensa a perda de suporte.

---

## 2026-05-09 — Fronteira quadratica do cofactor em M30030

### Objetivo

Testar se a fronteira `classe 1` contra `classes != 1`, observada em `M2310`, permanece em `M30030`, e medir se o ganho de resolucao compensa a perda de suporte.

### Arquivos criados

- `documentos/30_fronteira_cofactor/fronteira_m30030_cofactor_v1.md`
- `codigos/testar_fronteira_m30030_cofactor.py`
- `resultados/fronteira_m30030_cofactor_2026-05-09.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/testar_fronteira_m30030_cofactor.py
```

### Resultado

Status: passou e gerou relatorio.

### Cardinalidade

| M | phi(M) | classes `q^2` | classes proprias | raizes por classe |
|---:|---:|---:|---:|---:|
| 2310 | 480 | 30 | 29 | 16 |
| 30030 | 5760 | 180 | 179 | 32 |

### Fronteira derivada

| M | janela | classe 1 share Omega=2 | Omega=2 fora classe 1 | Omega=1 na classe 1 | suporte minimo proprio |
|---:|---|---:|---:|---:|---:|
| 2310 | `X=200` | 0.018423 | 0.965747 | 1.000000 | 8473 |
| 30030 | `X=200` | 0.003651 | 0.993312 | 1.000000 | 511 |
| 2310 | `240^3..250^3` | 0.021827 | 0.966798 | 1.000000 | 2228 |
| 30030 | `240^3..250^3` | 0.004636 | 0.993070 | 1.000000 | 262 |

### Controle completo quadratico_spf

| M | suporte | celulas | media spread | min spread | cobertura media | score |
|---:|---:|---:|---:|---:|---:|---:|
| 2310 | 1 | 10009 | 0.997802 | 0.997117 | 0.990664 | 0.985637 |
| 30030 | 1 | 59342 | 0.999605 | 0.999200 | 0.939433 | 0.938311 |

### Interpretacao

- A fronteira `classe 1` contra `classes != 1` permanece em `M30030`.
- `M30030` reduz a impureza da classe `1` de cerca de `2%` para cerca de `0.4%`.
- `M30030` aumenta a captura de `Omega=2` fora da classe `1` de cerca de `96.6%` para cerca de `99.3%`.
- A resolucao aumenta de `30` para `180` classes quadraticas.
- O suporte cai: no menor teste externo, o suporte minimo proprio cai de `2228` em `M2310` para `262` em `M30030`.
- No controle completo `quadratico_spf`, `M30030` tem spread maior, mas perde cobertura e score.

### Conclusao

`M30030` confirma e fortalece a fronteira conceitual `classe 1` contra `classes != 1`, mas `M2310` segue como melhor controle operacional para `quadratico_spf` nesta escala.

### Próxima ação

Usar `M30030` como lente diagnostica: testar uma hierarquia `M2310 -> M30030`, usando `M30030` para refinar a impureza da classe `1`.

---

## 2026-05-09 — Prioridades atuais por dominio

### Objetivo

Definir a fila de prioridades da pesquisa por dominio, separando frente principal, apoio ativo, observacao e frentes congeladas.

### Arquivos criados

- `documentos/90_decisoes/prioridades_dominios_v1.md`
- `codigos/definir_prioridades_dominios.py`
- `resultados/prioridades_dominios_2026-05-09.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/definir_prioridades_dominios.py
```

### Resultado

Status: passou e gerou relatorio.

### P1 — Prioridade principal

| dominio | papel | metrica | valor | decisao |
|---|---|---|---:|---|
| `M2310 quadratico_spf` | controle operacional | score robusto externo | 0.985637 | padrao para `zeta(3)` |
| `M2310 q2 cofactor` | fronteira estrutural | `Omega=2` fora classe `1` | 0.965747 | explicacao da fronteira `1` contra `29` |

### P2 — Apoio ativo

| dominio | papel | decisao |
|---|---|---|
| `M30030 q2 cofactor` | lente diagnostica | refinar impureza da classe `1` |
| `M210 cubico_spf` | controle compacto cubico | manter como controle alinhado a Cubica |
| `M210 quadratico_spf` | controle misto estavel | manter como baseline de estabilidade |

### P3 — Observacao

```text
M30030 quadratico_spf
M2310 cubico_spf
quadratico_classe puro
cubico_classe puro
```

### P4 — Congelados como frentes principais

```text
2adico32
Giro x Casa
produto/cofactor
```

### Fila recomendada

1. Testar hierarquia `M2310 -> M30030` para refinar a impureza da classe `1`.
2. Usar `M2310 quadratico_spf` como controle operacional padrao de `zeta(3)`.
3. Manter `M210 cubico_spf` como controle compacto cubico.
4. Usar `M30030 q2 cofactor` apenas como lente diagnostica ate novo teste de suporte.
5. Congelar classes puras, `2adico32`, `Giro x Casa`, `produto/cofactor` e `M2310 cubico_spf` como frentes principais.

### Conclusao

A Elevação continua definindo a camada, mas a prioridade dos proximos passos volta para a engenharia dos dominios que melhor revelam a estrutura interna dessa camada.

---

## 2026-05-09 — Organizacao da pasta dominios_primoriais_amplos

### Objetivo

Organizar a pasta da frente para facilitar busca de informacoes, mantendo `PESQUISA.md` e `LOG_PESQUISA.md` como entradas principais.

### Arquivos criados

- `INDICE_PESQUISA.md`
- `documentos/90_decisoes/organizacao_dominios_v1.md`
- `codigos/validar_organizacao_dominios.py`
- `resultados/organizacao_dominios_2026-05-09.md`

### Documentos movidos para `documentos/`

| pasta | documentos |
|---|---|
| `documentos/00_taxonomia/` | `taxonomia_primalidade_composicao_v1.md` |
| `documentos/10_elevacoes_zeta/` | `topo_cubico_zeta3_v1.md`, `reanalise_elevacoes_dominios_zeta_v1.md` |
| `documentos/20_comparativos_validacoes/` | comparativos, k-folds, ajuste de suporte e extrapolacao |
| `documentos/30_fronteira_cofactor/` | documentos da fronteira quadratica do cofactor |
| `documentos/90_decisoes/` | prioridades e organizacao |

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/validar_organizacao_dominios.py
```

### Resultado

Status: passou e gerou relatorio.

### Estrutura validada

| grupo | quantidade |
|---|---:|
| diretorios obrigatorios | 8 |
| arquivos raiz obrigatorios | 3 |
| documentos catalogados | 13 |
| scripts-chave | 4 |

### Conclusao

A raiz fica reservada para entrada, LOG, indice, codigo, resultados e documentos organizados por tema. Os documentos versionados sairam da raiz e passaram a viver em `documentos/`.

---

## 2026-05-09 — Compatibilidade natural dos dominios com primos e pi^2/6

### Objetivo

Antes de continuar a linha operacional com `SPF`/cofactor, testar qual dominio intrinseco e mais compativel com a estrutura natural dos primos apos `24000`, e medir como `pi^2/6` afeta o fundo estrutural.

### Arquivos criados

- `documentos/40_estrutura_natural/compatibilidade_primos_pi2_v1.md`
- `codigos/analisar_compatibilidade_primos_pi2.py`
- `resultados/compatibilidade_primos_pi2_2026-05-09.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/analisar_compatibilidade_primos_pi2.py
```

### Resultado

Status: passou e gerou relatorio.

### Protocolo

```text
limite = 10.000.000
corte de estabilidade = 24.000
janela pos-corte = 500.000
sem SPF/cofactor como atributo de dominio
```

### Fundo squarefree

| universo | densidade medida | densidade esperada | erro abs |
|---|---:|---:|---:|
| todos | 0.607928929 | 0.607927102 | 0.000001828 |
| `U30` | 0.949889222 | 0.949886097 | 0.000003125 |
| `U210` | 0.969680650 | 0.969675390 | 0.000005260 |
| `U2310` | 0.977762437 | 0.977756019 | 0.000006419 |
| `U30030` | 0.983579630 | 0.983575995 | 0.000003635 |

### Ranking equilibrado pos-24000

| rank | dominio | celulas | TV primo vs squarefree | volatilidade | min suporte | score |
|---:|---|---:|---:|---:|---:|---:|
| 1 | `Q2310` | 30 | 0.006768 | 0.010321 | 953 | 0.836092 |
| 2 | `U210` | 48 | 0.007904 | 0.012368 | 591 | 0.807059 |
| 3 | `2adico32` | 16 | 0.003946 | 0.006193 | 1812 | 0.795928 |
| 4 | `C210` | 16 | 0.004242 | 0.006873 | 1800 | 0.787724 |
| 5 | `U30` | 8 | 0.002425 | 0.003939 | 3651 | 0.765478 |

### Compatibilidade bruta com squarefree

| dominio | TV primo vs squarefree | celulas |
|---|---:|---:|
| `Q30` | 0.000752 | 2 |
| `Q210` | 0.002082 | 6 |
| `U30` | 0.002425 | 8 |
| `C30` | 0.002425 | 8 |
| `2adico32` | 0.003946 | 16 |

### Interpretacao

- `6/pi^2` aparece como densidade global do fundo squarefree.
- Ao condicionar por rodas primoriais, a densidade squarefree sobe porque os quadrados dos primos da roda ja foram removidos.
- `Q30` e `Q210` sao mais proximos do fundo squarefree em sentido bruto, mas sao muito comprimidos.
- `Q2310` vence no equilibrio entre compatibilidade, suporte e resolucao.
- Dominios de alta resolucao como `U2310`, `Q30030` e `U30030` ainda sofrem por suporte/volatilidade nesta escala.

### Conclusao

`pi^2/6` nao aparece como seletor direto de primos. A constante entra como normalizador do fundo squarefree; os primos se distribuem com estabilidade crescente sobre esse fundo. O dominio mais equilibrado para estudar a estrutura natural pos-`24000` e `Q2310`.

### Próxima ação

Testar `Q2310` separando primos, squarefree compostos e nao-squarefree para medir o que vem do fundo `6/pi^2` e o que e exclusivo dos primos.

---

## 2026-05-09 — Integracao squarefree/Q2310/Q30030

### Objetivo

Incorporar na frente `dominios_primoriais_amplos` a conclusao validada na frente `relacao_quadrado_primo`:

```text
usar squarefree/nao-squarefree como separador de fundo;
manter Q2310 como dominio de equilibrio;
usar Q30030 como lupa local para micro-assinaturas.
```

### Arquivos criados

- `documentos/40_estrutura_natural/integracao_squarefree_q2310_q30030_v1.md`
- `codigos/integrar_squarefree_q2310_q30030.py`
- `resultados/integracao_squarefree_q2310_q30030_2026-05-09.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/integrar_squarefree_q2310_q30030.py
```

### Resultado

Status: passou e gerou relatorio.

### Criterios validados

| criterio | valor |
|---|---:|
| `Q2310` rank 1 em compatibilidade natural | 1 |
| erro da densidade squarefree em `U2310` | 0.000006770 |
| TV primos vs squarefree compostos em `Q2310` | 0.010021 |
| TV primos vs nao-squarefree em `Q2310` | 0.024334 |
| TV residual `Q2310` em `U30030` | 0.000792 |
| TV residual `Q30030` em `U30030` | 0.003171 |
| retencao `Q30030 -> Q2310` | 0.249684 |
| retencao `Q30030 -> Q30` | 0.036577 |

### Interpretacao

- `squarefree/nao-squarefree` entra como separador de fundo.
- `Q2310` permanece como dominio natural de equilibrio.
- `Q30030` amplia micro-assinaturas, mas tambem amplia variancia e cancelamento.
- O residual `primos - squarefree compostos` fica como camada secundaria, nao como eixo principal.

### Proxima acao

Retornar aos dominios primoriais amplos usando essa separacao como protocolo padrao: toda analise nova deve distinguir fundo squarefree, nao-squarefree e residual especifico do alvo.

---

## 2026-05-09 — Reavaliacao M2310 com fundo squarefree

### Objetivo

Reavaliar os dominios prioritarios `M2310 quadratico_spf` e `M2310 q2 cofactor` separando:

```text
primos;
squarefree compostos;
nao-squarefree.
```

---

## 2026-05-10 — Hierarquia natural cruzada com dominios mistos

### Objetivo

Cruzar a hierarquia natural:

```text
Q210  -> controle de fundo;
Q2310 -> dominio-base;
Q30030 -> lupa local.
```

com dominios mistos que usam `SPF/cofactor`:

```text
M2310 quadratico_spf;
M2310 q2 cofactor;
M30030 q2 cofactor.
```

O objetivo foi medir se o ganho vem do fundo squarefree, da camada nao-squarefree ou da informacao de fatoracao.

### Arquivos criados

- `documentos/40_estrutura_natural/hierarquia_natural_dominios_mistos_v1.md`
- `codigos/cruzar_hierarquia_natural_dominios_mistos.py`
- `resultados/hierarquia_natural_dominios_mistos_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/cruzar_hierarquia_natural_dominios_mistos.py
```

### Resultado

Status: passou e gerou relatorio.

### Protocolo

| parametro | valor |
|---|---:|
| limite | 10.000.000 |
| corte | 24.000 |
| janela | 1.000.000 |
| camadas | primos, squarefree compostos, nao-squarefree |

### Comparativo central

| dominio | celulas | TV primo/sq | TV primo/nao-sq | TV sq/nao-sq | residual TV | dist residual | cos medio | score estavel | mediana suporte |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `Q210 natural` | 6 | 0.000404 | 0.000806 | 0.000518 | 0.000404 | 0.001928 | 0.224680 | 0.209667 | 380038 |
| `Q2310 natural` | 30 | 0.001050 | 0.001817 | 0.001836 | 0.001050 | 0.006234 | 0.168055 | 0.168456 | 69098 |
| `M2310 quadratico_spf` | 10775 | 0.968467 | 0.981158 | 0.423453 | 0.968467 | 0.078500 | 0.998696 | 12.337126 | 34 |
| `M2310 q2 cofactor` | 30 | 0.966437 | 0.965573 | 0.020849 | 0.966437 | 0.005699 | 0.999996 | 169.572910 | 47042 |
| `M30030 q2 cofactor` | 180 | 0.994104 | 0.993826 | 0.054683 | 0.994104 | 0.020534 | 0.999990 | 48.412907 | 6980 |

### Classe 1 em q2 cofactor

| dominio | primos na classe 1 | sq comps na classe 1 | nao-sq na classe 1 |
|---|---:|---:|---:|
| `M2310 q2 cofactor` | 1.000000 | 0.033563 | 0.034427 |
| `M30030 q2 cofactor` | 1.000000 | 0.005896 | 0.006174 |

### Interpretacao

- `Q210` e `Q2310` continuam explicando o fundo natural, com residual pequeno.
- `q2 cofactor` separa fortemente porque usa `SPF`; para primo, `SPF(n)=n`, entao o cofactor e `1`.
- `M2310 q2 cofactor` foi mais estavel que `M30030 q2 cofactor`, apesar do contraste bruto menor.
- `M2310 quadratico_spf` teve alto contraste, mas suporte mediano baixo por celula.

### Decisao

Separar as frentes:

```text
Natureza dos primos:
  Q210 como controle;
  Q2310 como dominio-base.

Composicao/fatoracao:
  M2310 q2 cofactor como eixo principal;
  M30030 q2 cofactor como lupa;
  M2310 quadratico_spf com suporte minimo e holdout.
```

### Proxima acao

Treinar um classificador simples por celulas de `M2310 q2 cofactor` em uma janela e testar em janelas externas, mantendo `Q210` e `Q2310 natural` como controles.

---

## 2026-05-10 — Holdout q2 cofactor com controles naturais

### Objetivo

Treinar um ranking por celulas na primeira janela pos-24.000 e testar em janelas externas:

```text
treino: 24.000..1.024.000;
teste: 9 janelas externas ate 10.000.000.
```

Dominios:

```text
Q210 natural;
Q2310 natural;
M2310 q2 cofactor;
M30030 q2 cofactor.
```

O objetivo foi medir se o ganho de `q2 cofactor` generaliza e se ele vem de assinatura distribuida ou da classe `1`.

### Arquivos criados

- `documentos/40_estrutura_natural/holdout_q2_cofactor_com_controles_v1.md`
- `codigos/holdout_q2_cofactor_com_controles.py`
- `resultados/holdout_q2_cofactor_com_controles_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/holdout_q2_cofactor_com_controles.py
```

### Resultado

Status: passou e gerou relatorio.

### Resumo

| dominio | celulas treino | baseline treino | baseline teste | top 10% | bottom 10% | spread medio | min spread | inversoes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `Q210 natural` | 6 | 0.350101 | 0.293671 | 0.293742 | 0.293425 | 0.000317 | -0.001551 | 4 |
| `Q2310 natural` | 30 | 0.381926 | 0.320368 | 0.319527 | 0.321157 | -0.001630 | -0.006444 | 6 |
| `M2310 q2 cofactor` | 30 | 0.381926 | 0.320368 | 0.933316 | 0.000000 | 0.933316 | 0.928759 | 0 |
| `M30030 q2 cofactor` | 180 | 0.411313 | 0.345012 | 0.988905 | 0.000000 | 0.988905 | 0.988235 | 0 |

### Classe 1 em q2 cofactor nos testes

| dominio | primos classe 1 | sq comps classe 1 | primos fora classe 1 | sq comps fora classe 1 | share primos classe 1 |
|---|---:|---:|---:|---:|---:|
| `M2310 q2 cofactor` | 584.314 | 41.645 | 0 | 1.197.705 | 1.000000 |
| `M30030 q2 cofactor` | 584.314 | 6.544 | 0 | 1.102.542 | 1.000000 |

### Interpretacao

- `q2 cofactor` generaliza muito bem em janelas externas.
- O ganho vem da classe `1`, porque para primo `n`, `SPF(n)=n` e o cofactor vira `1`.
- Nao ha primos fora da classe `1` nos testes externos.
- `Q210` e `Q2310` continuam como controles naturais; os spreads ficam perto de zero e sofrem inversoes.

### Decisao

`q2 cofactor` deve ser tratado como dominio composicional/fatoracao, nao como dominio natural de primalidade sem `SPF`.

### Proxima acao

Separar as proximas frentes:

```text
Natureza dos primos sem SPF:
  voltar ao residual Q2310 com Q210 como baseline e Q30030 como lupa.

Composicao/fatoracao com SPF:
  aplicar q2 cofactor em verificacao/fatoracao, medindo se classe 1 e fora-de-1 ajudam antes de fatorar completamente.
```

---

## 2026-05-10 — Resposta quadratica dos primos

### Objetivo

Validar a descoberta:

```text
A estrutura dos primos nao e independente do fundo quadratico.
Primos proximos criam zonas de contaminacao quadratica ao seu redor.
A camada p^2 responde a distribuicao dos primos.
Essa resposta e previsivel por restricoes modulares, com erro abaixo de 1%.
```

### Arquivos criados

- `documentos/40_estrutura_natural/resposta_quadratica_primos_v1.md`
- `codigos/validar_resposta_quadratica_primos.py`
- `resultados/resposta_quadratica_primos_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/validar_resposta_quadratica_primos.py
```

### Resultado

Status: passou e gerou relatorio.

### Protocolo

| parametro | valor |
|---|---:|
| limite | 30.000.000 |
| corte | 24.000 |
| bloco | 3.000.000 |
| dominios | `Q210`, `Q2310`, `Q30030` |
| camada observada | nao-squarefree em `U_M` |
| modelo | produto de sobrevivencia por restricoes `p^2` |

### Resumo

| dominio | classes Q | nao-sq observado | erro total modular medio | erro total modular max | erro celula modular medio | erro celula modular max | erro celula plano medio |
|---|---:|---:|---:|---:|---:|---:|---:|
| `Q210` | 6 | 207.764 | 0.000195 | 0.000463 | 0.002221 | 0.005066 | 0.002823 |
| `Q2310` | 30 | 138.545 | 0.000317 | 0.000644 | 0.003961 | 0.005513 | 0.012716 |
| `Q30030` | 180 | 94.424 | 0.000418 | 0.001023 | 0.010111 | 0.010686 | 0.072663 |

### Interpretacao

- A descoberta foi validada no nivel de massa total por janela: erro maximo abaixo de 1% nos tres dominios.
- A leitura por celula tambem melhora contra o controle plano, especialmente em `Q2310` e `Q30030`.
- Em `Q30030`, o erro por celula fica perto de 1% por perda de suporte, entao ele continua como lupa local.
- `Q2310` permanece o dominio de equilibrio para estudar a resposta quadratica.

### Decisao

Antes de interpretar residual dos primos em `Q_M`, descontar ou controlar a resposta quadratica previsivel por `p^2`.

### Proxima acao

Criar:

```text
residual_corrigido = observado_QM - resposta_quadratica_p2_prevista
```

e testar se ainda resta residual estavel especifico dos primos em `Q210`, `Q2310` e `Q30030`.

---

## 2026-05-10 — Residual corrigido pela resposta p2

### Objetivo

Criar e testar:

```text
residual_p2_corrigido = nao_squarefree_observado - resposta_p2_prevista
```

e medir se ainda sobra residual estavel especifico dos primos depois de remover o componente alinhado a resposta `p^2`.

### Arquivos criados

- `documentos/40_estrutura_natural/residual_corrigido_p2_v1.md`
- `codigos/testar_residual_corrigido_p2.py`
- `resultados/residual_corrigido_p2_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/testar_residual_corrigido_p2.py
```

### Resultado

Status: passou e gerou relatorio.

### Protocolo

| parametro | valor |
|---|---:|
| limite | 30.000.000 |
| corte | 24.000 |
| bloco | 3.000.000 |
| dominios | `Q210`, `Q2310`, `Q30030` |

### Resumo central

| dominio | alpha p2 | alinhamento p2 | share norma explicado | amp primo bruto | cos bruto | amp primo corrigido | dist corrigido | cos corrigido | amp p2 corrigido | cos p2 corrigido |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `Q210` | -0.124430 | -0.913502 | 0.593165 | 0.000163 | 0.142559 | 0.000062 | 0.001165 | 0.058855 | 0.000030062 | 0.784980 |
| `Q2310` | -0.147549 | -0.273711 | 0.038188 | 0.000641 | 0.175362 | 0.000622 | 0.003681 | 0.164065 | 0.000022394 | 0.458708 |
| `Q30030` | 0.018247 | 0.047969 | 0.001151 | 0.002463 | 0.216685 | 0.002472 | 0.010873 | 0.216721 | 0.000038460 | 0.470262 |

### Interpretacao

- Apos descontar a resposta `p^2` prevista, nao apareceu residual estavel forte dos primos.
- Em todos os dominios, a distancia media das janelas ao vetor acumulado ficou maior que a amplitude acumulada.
- `Q210` tinha forte componente alinhado a `p^2`, mas a correcao reduziu amplitude sem produzir estabilidade.
- `Q2310` continua dominio-base de equilibrio, mas o residual corrigido ainda e fraco.
- `Q30030` amplia a microestrutura, mas tambem amplia a variacao por janela.

### Decisao

Nao priorizar residual corrigido global como assinatura primaria dos primos nesta escala.

### Proxima acao

Testar condicionamento local:

```text
dividir janelas em sub-blocos;
medir densidade local de primos;
testar se o residual corrigido estabiliza condicionado por densidade local.
```

---

## 2026-05-10 — Residual corrigido p2 condicionado por densidade local

### Objetivo

Testar se o residual dos primos, depois de descontar a resposta `p^2`, fica mais estavel quando condicionado por densidade local de primos.

### Arquivos criados

- `documentos/40_estrutura_natural/residual_corrigido_p2_condicionado_v1.md`
- `codigos/testar_residual_corrigido_p2_condicionado.py`
- `resultados/residual_corrigido_p2_condicionado_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/testar_residual_corrigido_p2_condicionado.py
```

### Resultado

Status: passou e gerou relatorio.

### Protocolo

| parametro | valor |
|---|---:|
| limite | 30.000.000 |
| corte | 24.000 |
| sub-bloco | 300.000 |
| sub-blocos | 100 |
| dominios | `Q210`, `Q2310`, `Q30030` |
| condicionamento | tercis de densidade local de primos |

### Comparativo global contra condicionado

| dominio | cos global | dist global | amp global | cos condicionado | dist condicionada | ganho cos | ganho dist | dist alta-baixa | cos alta-baixa |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `Q210` | 0.008712 | 0.005039 | 0.000062 | 0.077053 | 0.005018 | 0.068341 | 0.000021 | 0.000281 | 0.230246 |
| `Q2310` | 0.041732 | 0.015638 | 0.000622 | 0.107385 | 0.015560 | 0.065653 | 0.000078 | 0.002502 | -0.000040 |
| `Q30030` | 0.056733 | 0.041587 | 0.002472 | 0.127403 | 0.041319 | 0.070670 | 0.000268 | 0.007913 | -0.137901 |

### Interpretacao

- O condicionamento por densidade local melhora um pouco o alinhamento em todos os dominios.
- A melhora e insuficiente para classificar o residual corrigido como estavel.
- `Q2310` mostra diferenca mensuravel entre baixa e alta densidade, mas sem alinhamento comum.
- `Q30030` amplia a diferenca local, mas tambem a variacao.
- `Q210` confirma o papel de controle compacto.

### Decisao

A densidade local de primos nao explica sozinha o residual corrigido restante.

### Proxima acao

Testar condicionamento por gaps locais:

```text
gap medio;
gap mediano;
densidade de pares proximos;
tercis de gap;
comparacao contra condicionamento por densidade.
```

O objetivo foi medir se a separacao forte vem do fundo squarefree ou da informacao de composicao embutida por `SPF/cofactor`.

### Arquivos criados

- `documentos/30_fronteira_cofactor/reavaliacao_m2310_fundo_squarefree_v1.md`
- `codigos/reavaliar_dominios_m2310_com_fundo.py`
- `resultados/reavaliacao_m2310_fundo_squarefree_2026-05-09.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/reavaliar_dominios_m2310_com_fundo.py
```

### Resultado

Status: passou e gerou relatorio.

### Distancia media por janela pos-24000

| dominio | TV primo vs sq comp | TV primo vs nao-sq | TV sq comp vs nao-sq |
|---|---:|---:|---:|
| `M2310 quadratico_spf` | 0.968510 | 0.981303 | 0.489283 |
| `M2310 q2 cofactor` | 0.966445 | 0.965575 | 0.034605 |

### Fronteira classe 1 em q2 cofactor

| camada | total | classe 1 | share classe 1 | share fora classe 1 |
|---|---:|---:|---:|---:|
| primos | 664574 | 664574 | 1.000000 | 0.000000 |
| squarefree compostos | 1367138 | 45858 | 0.033543 | 0.966457 |
| nao-squarefree | 46208 | 1590 | 0.034410 | 0.965590 |

### Interpretacao

- `q2 cofactor` separa primos de compostos porque primos herdados ficam em `cofactor=1`.
- `M2310 quadratico_spf` amplia a separacao porque combina classe quadratica de `n` com residue do menor fator.
- A separacao forte dos dominios mistos vem de informacao de composicao, nao apenas do fundo squarefree.
- `Q2310` permanece como dominio-base natural; `M2310 q2 cofactor` explica a fronteira; `M2310 quadratico_spf` fica como controle operacional.

### Proxima acao

Aplicar o mesmo protocolo na camada `zeta(3)`, separando `Omega=1` herdado, `Omega=2` proprio, fundo squarefree, nao-squarefree, `q2 cofactor` e `quadratico_spf`.

---

## 2026-05-09 — Reavaliacao zeta(3) M2310 com fundo squarefree

### Objetivo

Aplicar o protocolo de fundo na camada `zeta(3)`, separando:

```text
Omega=1 herdado;
Omega=2 proprio;
Omega=2 squarefree;
Omega=2 nao-squarefree.
```

O objetivo foi medir se a fronteira `Omega=1/Omega=2` vem do fundo squarefree ou da geometria `cofactor=1/cofactor!=1`.

### Arquivos criados

- `documentos/10_elevacoes_zeta/reavaliacao_zeta3_m2310_fundo_squarefree_v1.md`
- `codigos/reavaliar_zeta3_m2310_com_fundo.py`
- `resultados/reavaliacao_zeta3_m2310_fundo_squarefree_2026-05-09.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/reavaliar_zeta3_m2310_com_fundo.py
```

### Resultado

Status: passou e gerou relatorio.

### Resumo por janela

| janela | registros | Omega=1 | Omega=2 | Omega=2 squarefree | Omega=2 nao-sq | share nao-sq em Omega=2 |
|---|---:|---:|---:|---:|---:|---:|
| X=200 | 835471 | 539731 | 295740 | 295376 | 364 | 0.001231 |
| 200^3..220^3 | 275206 | 164985 | 110221 | 110170 | 51 | 0.000463 |
| 220^3..240^3 | 323183 | 194632 | 128551 | 128494 | 57 | 0.000443 |
| 240^3..250^3 | 182390 | 109081 | 73309 | 73279 | 30 | 0.000409 |

### Distancias acumuladas

| dominio | herdado vs proprio | Omega=2 sq vs nao-sq |
|---|---:|---:|
| `M2310 q2 cofactor` | 0.965911 | 0.062020 |
| `M2310 quadratico_spf` | 0.965911 | 0.967014 |

### Classe 1 em q2 cofactor

| camada | total | classe 1 | share classe 1 | share fora classe 1 |
|---|---:|---:|---:|---:|
| Omega=1 herdado | 1008429 | 1008429 | 1.000000 | 0.000000 |
| Omega=2 proprio | 607821 | 20720 | 0.034089 | 0.965911 |
| Omega=2 squarefree | 607319 | 20702 | 0.034088 | 0.965912 |
| Omega=2 nao-squarefree | 502 | 18 | 0.035857 | 0.964143 |

### Interpretacao

- A fronteira `Omega=1` contra `Omega=2` continua dominada por `cofactor=1` contra `cofactor!=1`.
- Dentro de `Omega=2`, quase tudo e squarefree; `nao-squarefree` tem suporte baixo.
- `squarefree/nao-squarefree` explica o fundo natural, mas nao e a causa principal da separacao herdado/proprio em `zeta(3)`.
- `q2 cofactor` explica a fronteira; `quadratico_spf` permanece como controle operacional composicional.

### Proxima acao

Retomar a pesquisa geral por dominios usando a regra: `Q2310` para fundo natural, `q2 cofactor` para fronteira `zeta(3)`, `quadratico_spf` para controle operacional e `Q30030/M30030` como lupa local.

---

## 2026-05-09 — Prioridades dos dominios v2

### Objetivo

Atualizar as prioridades depois da separacao entre:

```text
fundo natural;
fronteira composicional;
controle operacional.
```

### Arquivos criados

- `documentos/90_decisoes/prioridades_dominios_v2.md`
- `codigos/definir_prioridades_dominios_v2.py`
- `resultados/prioridades_dominios_v2_2026-05-09.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/definir_prioridades_dominios_v2.py
```

### Resultado

Status: passou e gerou relatorio.

### Validacoes principais

| criterio | valor |
|---|---:|
| score natural `Q2310` | 0.836092 |
| retencao `Q30030 -> Q2310` | 0.249684 |
| `M2310 quadratico_spf` primo vs sq comp | 0.968510 |
| `M2310 q2 cofactor` primo vs sq comp | 0.966445 |
| `zeta(3)` q2 herdado vs proprio | 0.965911 |
| `zeta(3)` q2 sq vs nao-sq | 0.062020 |
| `Omega=1` na classe 1 | 1.000000 |
| `Omega=2` fora classe 1 | 0.965911 |

### Decisao

```text
Eixo A - natureza dos primos:
  P1 = Q2310 + squarefree/nao-squarefree
  P2 = Q30030 como lupa local

Eixo B - zeta(3) e composicao:
  P1 = M2310 q2 cofactor
  P1 = M2310 quadratico_spf
  P2 = M30030 q2 cofactor
```

### Proxima acao

Continuar a pesquisa aplicando o protocolo v2: toda nova proposta deve primeiro passar por `Q2310` e separacao squarefree/nao-squarefree; se a pergunta envolver `zeta(3)`, medir `q2 cofactor`; so depois usar `quadratico_spf` e `Q30030/M30030`.

---

## 2026-05-09 — Relacao com dominios_primoriais_v2

### Objetivo

Relacionar a teoria `obsidian/brain/pesquisas/teorias/dominios_primoriais_v2.md` com a frente atual `dominios_primoriais_amplos`.

### Arquivos criados

- `documentos/90_decisoes/relacao_dominios_primoriais_v2_com_amplos_v1.md`
- `codigos/relacionar_dominios_primoriais_v2.py`
- `resultados/relacao_dominios_primoriais_v2_2026-05-09.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/relacionar_dominios_primoriais_v2.py
```

### Resultado

Status: passou e gerou relatorio.

### Interpretacao

```text
dominios_primoriais_v2:
  engenharia do territorio primorial.

dominios_primoriais_amplos:
  cartografia dos comportamentos dentro desse territorio.
```

### Decisao

- A pesquisa atual nao substitui `dominios_primoriais_v2`.
- A pesquisa atual amplia a teoria antiga da construcao dos candidatos para a leitura dos dominios internos.
- `Q2310`, `Q30030`, `q2 cofactor` e `quadratico_spf` devem ser entendidos como mapas novos sobre o territorio mecanico definido pela teoria anterior.

---

## 2026-05-10 — Micro-assinaturas em Q2310 apos fundo squarefree

### Objetivo

Testar se o residual:

```text
distribuicao_Q2310(primos) - distribuicao_Q2310(squarefree compostos)
```

permanece estavel em blocos maiores depois de remover o fundo squarefree.

### Arquivos criados

- `documentos/40_estrutura_natural/microassinaturas_q2310_v1.md`
- `codigos/testar_microassinaturas_q2310.py`
- `resultados/microassinaturas_q2310_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/testar_microassinaturas_q2310.py
```

### Resultado

Status: passou e gerou relatorio.

### Protocolo

| parametro | valor |
|---|---:|
| limite | 30.000.000 |
| corte | 24.000 |
| bloco | 3.000.000 |
| classes `Q2310` | 30 |

### Resultado acumulado

| primos | squarefree compostos | nao-squarefree | TV residual |
|---:|---:|---:|---:|
| 1855191 | 4235043 | 138545 | 0.000641 |

### Estabilidade por bloco

| metrica | valor |
|---|---:|
| distancia media ao total | 0.003592 |
| distancia maxima ao total | 0.004756 |
| cosseno medio com total | 0.175362 |
| cosseno minimo com total | -0.125139 |

### Classes candidatas

| classe | residual total | sinais iguais |
|---:|---:|---:|
| 2209 | 0.000153060 | 7/10 |
| 841 | -0.000106247 | 7/10 |
| 1549 | -0.000101124 | 7/10 |
| 379 | 0.000064420 | 7/10 |

### Interpretacao

- O residual acumulado existe, mas o alinhamento entre blocos ainda e fraco.
- A distancia media dos blocos ao vetor acumulado e maior que a TV acumulada.
- `Q2310` continua valido como dominio-base natural, mas o residual puro ainda nao deve ser tratado como assinatura estavel dos primos.
- As classes `2209`, `841`, `1549` e `379` viram candidatas para lupa `Q30030`.

### Proxima acao

Abrir apenas as classes candidatas em `Q30030` para medir se alguma micro-assinatura ganha estabilidade ou se o sinal continua cancelando entre blocos.

---

## 2026-05-10 — Lupa Q30030 nas classes candidatas de Q2310

### Objetivo

Abrir em `Q30030` as classes candidatas de `Q2310`:

```text
2209;
841;
1549;
379.
```

O objetivo foi medir se a lupa estabiliza o residual `primos - squarefree compostos`.

### Arquivos criados

- `documentos/40_estrutura_natural/lupa_q30030_candidatas_v1.md`
- `codigos/testar_lupa_q30030_candidatas.py`
- `resultados/lupa_q30030_candidatas_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/testar_lupa_q30030_candidatas.py
```

### Resultado

Status: passou e gerou relatorio.

### Resumo por classe-pai

| Q2310 pai | filhos Q30030 | TV residual | dist media | cos medio | cos min |
|---:|---:|---:|---:|---:|---:|
| 2209 | 6 | 0.001994 | 0.008727 | 0.232533 | -0.356099 |
| 841 | 6 | 0.001512 | 0.009143 | 0.219380 | -0.661890 |
| 1549 | 6 | 0.001543 | 0.008279 | 0.183996 | -0.729156 |
| 379 | 6 | 0.001452 | 0.010245 | 0.257131 | -0.429032 |

### Interpretacao

- `Q30030` aumentou a resolucao e a amplitude local do residual.
- Nenhuma classe-pai apresentou estabilidade forte: todos os cossenos medios ficaram baixos e todos os cossenos minimos ficaram negativos.
- O residual continua mais compativel com flutuacao local do que com assinatura primaria dos primos.
- `Q2310` permanece dominio-base natural e `Q30030` permanece lupa local.

### Proxima acao

Mudar a pergunta: em vez de insistir em residual puro, medir como o fundo squarefree relaxa por faixa de escala dentro de `Q2310` apos o corte de `24.000`.

---

## 2026-05-10 — Relaxamento do fundo squarefree em Q2310

### Objetivo

Medir se `Q2310` tem uma dinamica de relaxamento para o fundo squarefree apos o corte de `24.000`.

### Arquivos criados

- `documentos/40_estrutura_natural/relaxamento_squarefree_q2310_v1.md`
- `codigos/analisar_relaxamento_squarefree_q2310.py`
- `resultados/relaxamento_squarefree_q2310_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/analisar_relaxamento_squarefree_q2310.py
```

### Resultado

Status: passou e gerou relatorio.

### Protocolo

| parametro | valor |
|---|---:|
| limite | 60.000.000 |
| corte | 24.000 |
| bloco | 3.000.000 |
| dominio | Q2310 |

### Densidade squarefree em U2310

| esperado condicionado | media medida | erro media | ultimo bloco | erro ultimo | slope por bloco |
|---:|---:|---:|---:|---:|---:|
| 0.977756019 | 0.977755500 | 0.000000519 | 0.977734116 | 0.000021903 | -0.000000217779 |

### Tendencias

| medida | primeiro | ultimo | media | slope por bloco |
|---|---:|---:|---:|---:|
| primo vs sq comp | 0.002210 | 0.003699 | 0.003816 | 0.000036972 |
| primo vs esperado | 0.001414 | 0.002687 | 0.002707 | 0.000034999 |
| sq comp vs esperado | 0.000809 | 0.001029 | 0.001122 | 0.000001711 |
| sq all vs esperado | 0.000103 | 0.000146 | 0.000148 | 0.000000382 |

### Interpretacao

- O fundo squarefree em `U2310` fica extremamente proximo do valor condicionado por `6/pi^2`.
- Nao houve relaxamento monotono forte dos primos para o fundo nesta escala.
- `Q2310` deve ser entendido como janela do fundo natural, nao como seletor direto de primos.
- O resultado reforca a prioridade v2, mas torna a leitura do eixo natural mais precisa.

### Proxima acao

Comparar a mesma dinamica entre `Q210`, `Q2310` e `Q30030` para medir onde o fundo squarefree e mais regular e onde os primos ficam menos volateis.

---

## 2026-05-10 — Comparacao do relaxamento squarefree em Q210, Q2310 e Q30030

### Objetivo

Rodar a mesma metrica de relaxamento em tres dominios quadraticos:

```text
Q210, Q2310, Q30030.
```

O objetivo foi separar tres perguntas:

- qual dominio tem o fundo squarefree mais regular;
- qual dominio amplia melhor o residual dos primos contra squarefree compostos;
- qual dominio equilibra contraste e estabilidade.

### Arquivos criados

- `documentos/40_estrutura_natural/comparacao_relaxamento_squarefree_q210_q2310_q30030_v1.md`
- `codigos/comparar_relaxamento_squarefree_q210_q2310_q30030.py`
- `resultados/comparacao_relaxamento_squarefree_q210_q2310_q30030_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/comparar_relaxamento_squarefree_q210_q2310_q30030.py
```

### Resultado

Status: passou e gerou relatorio.

### Protocolo

| parametro | valor |
|---|---:|
| limite | 60.000.000 |
| corte | 24.000 |
| bloco | 3.000.000 |
| janelas | 20 |
| dominios | `Q210`, `Q2310`, `Q30030` |

### Comparativo central

| dominio | classes Q | erro dens | sq all vs esperado | primo vs sq comp | residual TV | dist residual media | cos residual medio |
|---|---:|---:|---:|---:|---:|---:|---:|
| `Q210` | 6 | 0.000000145 | 0.000038 | 0.001196 | 0.000098 | 0.001200 | 0.062640 |
| `Q2310` | 30 | 0.000000519 | 0.000148 | 0.003816 | 0.000553 | 0.003754 | 0.133738 |
| `Q30030` | 180 | 0.000000429 | 0.000635 | 0.011696 | 0.001768 | 0.011561 | 0.150655 |

### Interpretacao

- `Q210` teve o fundo squarefree mais regular, mas comprime a geometria em 6 classes.
- `Q30030` teve o maior contraste bruto, mas com maior fragmentacao.
- `Q2310` teve o melhor contraste ajustado pela estabilidade do residual.

### Decisao

Manter a hierarquia:

```text
Q210  -> controle de fundo;
Q2310 -> dominio-base de equilibrio;
Q30030 -> lupa local.
```

### Proxima acao

Cruzar essa hierarquia natural com dominios mistos `SPF/cofactor`, sempre separando:

```text
primos;
squarefree compostos;
nao-squarefree.
```

---

## 2026-05-10 — Sintese de explicadores para o residual restante

### Objetivo

Buscar nas frentes relacionadas do projeto uma explicacao para o residual corrigido que permaneceu apos descontar fundo squarefree, resposta quadratica `p^2` e densidade local.

### Fontes consultadas

- `relacao_quadrado_primo/P9-Deep`: efeito de gaps locais sobre a contaminacao squarefree.
- `relacao_quadrado_primo/P14`: bacias CRT e separacao entre posicoes frageis e robustas.
- `contadores_primoriais/C10`: assinatura de carga, colisoes e mortos em hiperplanos.
- `contadores_primoriais/C11`: assinatura parcial antes do crivo completo.
- `ponte_mat_cs/resultado_roda_vs_correlacao`: parcela extra de correlacao alem da roda fixa.
- `ponte_mat_cs/resultado_fase1_decomposicao`: assinatura persistente do crivo progressivo.

### Arquivos criados

- `documentos/40_estrutura_natural/explicacao_residual_restante_v1.md`
- `codigos/validar_sintese_explicacao_residual_restante.py`
- `resultados/sintese_explicacao_residual_restante_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/validar_sintese_explicacao_residual_restante.py
```

### Resultado

Status: passou e gerou relatorio.

### Metricas usadas na sintese

| metrica | valor |
|---|---:|
| `Q2310` cos condicionado por densidade local | 0.107385 |
| `Q30030` cos condicionado por densidade local | 0.127403 |
| erro medio da teoria gap -> squarefree | 0.006300 |
| correlacao carga hiperplano vs primos/giro | -0.661635 |
| ganho de MAE em gap por carga+colisao+gap anterior | 12.89% |
| reconstrucao exata parcial `Q=223` | 59.92% |
| ganho por mortos parciais em `Q=223` | 6.62% |
| correlacoes extras alem da roda | 24.30% |
| limite observado de `R_crivo` | -0.034000 |

### Interpretacao

O residual restante nao parece ser explicado por densidade local escalar. A sintese validada aponta quatro componentes provaveis:

```text
residual_restante =
  efeito de gaps locais
  + assinatura parcial de hiperplanos
  + carries/acoplamento entre niveis primoriais
  + correlacao residual da roda/crivo progressivo.
```

### Decisao

Manter `Q2310` como dominio-base de equilibrio e testar o residual corrigido com variaveis que nao dependem de fatoracao completa:

```text
gap_anterior;
gap_posterior;
gap_medio_subbloco;
pares_proximos;
load_Q;
dead_Q;
collision_Q;
carry_Q2310.
```

### Proxima acao

Implementar uma validacao combinada para medir quanto do residual corrigido e removido ao adicionar gaps locais e assinaturas parciais de hiperplanos. Se o residual cair mais do que no controle por densidade local, a explicacao ganha suporte computacional.

---

## 2026-05-10 — Teste beta do residual p2 com features locais

### Objetivo

Testar se o `residual_corrigido_p2` em `Q2310` fica mais explicavel quando condicionado por:

```text
gap_anterior;
gap_posterior;
gap_medio_subbloco;
load_Q;
dead_Q;
collision_Q;
carry_Q2310.
```

### Arquivos criados

- `documentos/40_estrutura_natural/residual_p2_features_locais_beta.md`
- `codigos/testar_residual_p2_features_locais.py`
- `resultados/residual_p2_features_locais_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/testar_residual_p2_features_locais.py
```

### Resultado

Status: passou e gerou relatorio.

### Protocolo

| parametro | valor |
|---|---:|
| dominio | `Q2310` |
| limite | `30.000.000` |
| corte | `24.000` |
| sub-bloco | `300.000` |
| sub-blocos | `100` |
| classes quadraticas | `30` |
| hiperplanos parciais | `11 < q <= 223` |
| validacao | holdout temporal 70/30 e k-fold por 5 blocos |

### Resultado k-fold

| modelo | dist modelo | ganho medio contra baseline | cos medio |
|---|---:|---:|---:|
| `densidade_local` | 0.015463 | -2.91% | -0.068848 |
| `gaps` | 0.015584 | -3.66% | -0.032923 |
| `hiperplanos` | 0.015464 | -2.87% | -0.057833 |
| `carry` | 0.015401 | -2.45% | -0.068436 |
| `gaps_hiperplanos` | 0.018871 | -27.76% | -0.043081 |
| `features_completas` | 0.018957 | -28.36% | -0.032941 |

### Interpretacao

O condicionamento por features locais agregadas em media de sub-bloco nao explicou o residual restante. O melhor modelo foi `carry`, mas ainda perdeu contra o baseline sem condicionamento.

### Decisao

Nao promover este desenho como explicacao. A hipotese de gaps + hiperplanos + carries continua ativa, mas o teste deve mudar de granularidade:

```text
de sub-bloco agregado
para celula local / giro / transicao entre classes.
```

### Proxima acao

Testar `residual_corrigido_p2` em granularidade `(subbloco, classe Q2310)` ou `(giro Q2310, classe quadratica, estado parcial de hiperplanos)`, atribuindo `dead_Q`, `load_Q`, `collision_Q` e carries por classe, nao por media global do sub-bloco.

---

## 2026-05-10 — Residual p2 por classe Q2310 com features locais

### Objetivo

Refazer o teste anterior em granularidade:

```text
(subbloco, classe Q2310)
```

O objetivo foi evitar que `load_Q`, `dead_Q`, `collision_Q` e carries fossem misturados em uma unica media global do sub-bloco.

### Arquivos criados

- `documentos/40_estrutura_natural/residual_p2_features_por_classe_beta.md`
- `codigos/testar_residual_p2_features_por_classe.py`
- `resultados/residual_p2_features_por_classe_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/testar_residual_p2_features_por_classe.py
```

### Resultado

Status: passou e gerou relatorio.

### Protocolo

| parametro | valor |
|---|---:|
| dominio | `Q2310` |
| limite | `30.000.000` |
| corte | `24.000` |
| sub-bloco | `300.000` |
| sub-blocos | `100` |
| classes quadraticas | `30` |
| linhas avaliadas | `3000` |
| hiperplanos parciais | `11 < q <= 223` |
| baseline | media historica da propria classe no treino |
| validacao | holdout temporal 70/30 e k-fold por 5 blocos |

### Resultado k-fold

| modelo | baseline MAE | modelo MAE | ganho MAE medio | corr media |
|---|---:|---:|---:|---:|
| `densidade_bloco` | 0.00100437 | 0.00100436 | 0.00% | -0.058819 |
| `densidade_classe` | 0.00100437 | 0.00140594 | -45.02% | 0.683310 |
| `gaps_classe` | 0.00100437 | 0.00100553 | -0.11% | -0.060184 |
| `hiperplanos_classe` | 0.00100437 | 0.00094425 | 5.90% | 0.356133 |
| `carry_classe` | 0.00100437 | 0.00100304 | 0.14% | -0.023054 |
| `gaps_hiperplanos_classe` | 0.00100437 | 0.00094913 | 5.38% | 0.349569 |
| `features_completas_classe` | 0.00100437 | 0.00115597 | -19.01% | 0.594585 |

### Interpretacao

O teste por classe revelou sinal que a media por sub-bloco apagava. O melhor modelo estavel foi:

```text
hiperplanos_classe = load_Q_cell + dead_Q_cell + collision_Q_cell
```

com ganho medio de `5.90%` no k-fold.

### Decisao

Promover `hiperplanos_classe` como explicador ativo do residual restante. Nao promover ainda `features_completas_classe`, porque venceu no holdout temporal mas perdeu no k-fold.

### Proxima acao

Descer para:

```text
(giro Q2310, classe quadratica, estado parcial de hiperplanos)
```

e testar cortes `Q=53`, `Q=101`, `Q=223`, `Q=467`. Se o ganho crescer com `Q`, o residual restante fica melhor explicado como sombra parcial da cascata de hiperplanos.

---

## 2026-05-11 — Registro beta do dominio fatorial

### Objetivo

Registrar um dominio extra novo antes de continuar os testes de residual:

```text
dominio fatorial
```

### Arquivos criados

- `documentos/00_taxonomia/dominio_fatorial_beta.md`
- `codigos/validar_dominio_fatorial.py`
- `resultados/dominio_fatorial_2026-05-11.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/validar_dominio_fatorial.py
```

### Resultado

Status: passou e gerou relatorio.

### Definicoes

```text
F_M(n)     = n! mod M
UFact_M(n) = produto dos k <= n com gcd(k,M)=1, mod M
```

### Resultado central

| M | primeiro n com `n! = 0 mod M` | ciclo `UFact` | celulas `UFact` |
|---:|---:|---:|---:|
| 30 | 5 | 1 | 6 |
| 210 | 7 | 1 | 28 |
| 2310 | 11 | 1 | 296 |
| 30030 | 13 | 1 | 3620 |

### Interpretacao

O fatorial cru `n! mod M` colapsa cedo em modulos primoriais e fica inutil apos o corte `24.000`. A versao nao degenerada e o fatorial restrito as unidades:

```text
UFact_M(n)
```

### Decisao

Registrar como dominio extra beta:

```text
Dominio Fatorial de Unidades
```

Notacao:

```text
UFact_M
```

### Proxima acao

Depois de testar `(giro Q2310, classe quadratica, estado parcial de hiperplanos)`, medir:

```text
baseline: hiperplanos_classe
teste:    hiperplanos_classe + UFact_2310
```

Se houver ganho, `UFact_2310` passa de registro beta para dominio ativo de fase multiplicativa.
