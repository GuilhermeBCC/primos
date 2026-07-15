# Claims Atkin CRT qpair64 v1

## Autor

Guilherme Farias Lima

## Status

Proposicoes validadas computacionalmente

## Nivel de Rigor

R3 para a identidade modular; R3 para a barreira condicional de bandas

## Resumo

Esta nota registra dois claims estreitos do Objetivo 1. Eles nao afirmam ganho
contra `primesieve`. O objetivo e consolidar o que sobreviveu aos testes como
conhecimento util para a pesquisa Atkin/CRT.

1. A assinatura `qpair64`, definida pela paridade dos pares
   `(x^2 mod 64, y^2 mod 64)`, dobra exatamente para o `lane_mask` de 64 bits
   das formas quadraticas de Atkin.
2. A compressao por familias de `k` em progressoes `x = x0 + kL` e impossivel
   em bandas com largura `B < 3L^2` para as formas 2 e 3.
3. A transformacao linear `qpair64 -> lane_mask`, restrita aos residuos
   quadraticos modulo 64, tem posto baixo: `43` para forma 2, `33` para forma
   3, `65` para formas 2+3 e `79` para formas 1+2+3.
4. Ao aplicar as regras reais base-12 do Atkin, as formas 2+3 observadas caem
   em subespaco de apenas `32` bits: os lanes `3 mod 4` de cada forma.

## Claim C-068

Para as formas de Atkin

```txt
F1(x,y) = 4x^2 + y^2
F2(x,y) = 3x^2 + y^2
F3(x,y) = 3x^2 - y^2
```

o lane de `n mod 64` e determinado apenas pelo par
`(x^2 mod 64, y^2 mod 64)`.

Se `Q_f` e a assinatura booleana de paridade dos pares
`(x^2 mod 64, y^2 mod 64)` para uma word, entao o `lane_mask` e obtido por uma
aplicacao linear sobre `F_2`:

```txt
lane(F1) = 4(x^2 mod 64) + (y^2 mod 64) mod 64
lane(F2) = 3(x^2 mod 64) + (y^2 mod 64) mod 64
lane(F3) = 3(x^2 mod 64) - (y^2 mod 64) mod 64
```

## Demonstracao de C-068

Como a reducao modulo 64 e compatível com soma e produto,

```txt
F_i(x,y) mod 64 = F_i(x mod 64, y mod 64) mod 64.
```

Como cada `F_i` depende de `x` e `y` apenas por `x^2` e `y^2`, a classe final
depende apenas de `x^2 mod 64` e `y^2 mod 64`.

Quando duas representacoes caem no mesmo lane, Atkin usa paridade. Portanto,
a composicao de contribuicoes e XOR, isto e, uma aplicacao linear sobre `F_2`.

## Claim C-069

Considere as formas 2 e 3 em uma progressao

```txt
x = x0 + kL
F(x,y) = 3x^2 +/- y^2
```

com `y^2` fixo. Se uma banda de destino tem largura `B < 3L^2`, entao essa
banda nao pode conter dois valores consecutivos de `k`. Assim, qualquer
agregacao por familias de `k` dentro dessa banda degenera para granularidade
de evento individual.

## Demonstracao de C-069

Para `x_k = x0 + kL`,

```txt
F(x_{k+1}, y) - F(x_k, y)
  = 3((x_k + L)^2 - x_k^2)
  = 3(2x_kL + L^2).
```

Como `x_k >= 0`, segue que

```txt
F(x_{k+1}, y) - F(x_k, y) >= 3L^2.
```

Logo, se `B < 3L^2`, dois termos consecutivos da mesma familia nao cabem na
mesma banda. A conclusao independe do sinal de `+ y^2` ou `- y^2`, pois `y^2`
esta fixo e cancela na diferenca.

## Claim C-070

No dominio atingivel pelas formas de Atkin modulo 64,

```txt
Q64 = {(x^2 mod 64, y^2 mod 64) : x,y in Z},
```

existem apenas `12 * 12 = 144` pares de residuos quadraticos. A aplicacao
linear de `Q64` para masks de lanes tem os seguintes postos sobre `F_2`:

| Formas | Dominio | Codominio | Posto | Nucleo | Projecao minima exata |
|--------|---------|-----------|------:|-------:|----------------------:|
| F1 | 144 | 64 | 25 | 119 | 25 bits |
| F2 | 144 | 64 | 43 | 101 | 43 bits |
| F3 | 144 | 64 | 33 | 111 | 33 bits |
| F2+F3 | 144 | 128 | 65 | 79 | 65 bits |
| F1+F2+F3 | 144 | 192 | 79 | 65 | 79 bits |

Assim, uma representacao linear exata menor que `qpair64` existe. Para formas
2+3, `65` bits sao suficientes e necessarios no modelo linear geral restrito
aos residuos quadraticos modulo 64.

## Interpretacao de C-070

C-070 e um resultado de algebra linear finita, nao um algoritmo competitivo.
A projecao minima exata e equivalente a computar uma base independente da
imagem `lane_mask`. Portanto, ela reduz o tamanho da representacao, mas nao
resolve por si so o problema principal: gerar essa imagem agregadamente, sem
enumerar as contribuicoes individuais de Atkin.

## Claim C-071

Depois de aplicar as condicoes base-12 do crivo de Atkin, as formas 2 e 3 nao
ocupam o subespaco linear geral de rank `65` de C-070. Elas ocupam exatamente
o subespaco coordenado de `32` bits:

```txt
F2: lanes 3,7,11,...,63
F3: lanes 3,7,11,...,63
```

Logo, os masks reais observados das formas 2+3 vivem em dimensao `32`, com
`16` graus por forma.

## Demonstracao de C-071

As condicoes base-12 de Atkin sao:

```txt
F2(x,y) = 3x^2 + y^2  aceita apenas n mod 12 = 7
F3(x,y) = 3x^2 - y^2  aceita apenas n mod 12 = 11
```

Como

```txt
7 mod 12  =>  3 mod 4
11 mod 12 =>  3 mod 4,
```

ambas as formas so podem ativar lanes `n mod 64` congruentes a `3 mod 4`.
Existem `16` desses lanes em uma word de 64 bits. Como a validacao observa os
16 lanes independentes para cada forma, o rank observado de formas 2+3 e `32`.

## Validacao Computacional

- Arquivo:
  `obsidian/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_claims_qpair64_r3_v1.py`
- Arquivo:
  `obsidian/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_qpair64_rank_kernel_v1.py`
- Arquivo:
  `obsidian/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_qpair64_base65_observada_v1.py`
- Comando:
  `python3 obsidian/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_claims_qpair64_r3_v1.py`
- Comando:
  `python3 obsidian/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_qpair64_rank_kernel_v1.py`
- Comando:
  `python3 obsidian/brain/codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_qpair64_base65_observada_v1.py --limits 100000 1000000 10000000`
- Resultado:

```txt
qpair_unit_mismatches: 0
qpair_linearity_mismatches: 0
reachable_lanes_por_forma: {1: 25, 2: 43, 3: 33}
band_barrier: N=1000000 L=960 width=1000001 min_delta_form23=2764800 barrier_holds=True sample_ok=True
band_barrier: N=10000000 L=6720 width=10000001 min_delta_form23=135475200 barrier_holds=True sample_ok=True
status: PASSOU
```

Resultado da base 65 e subespaco observado:

```txt
base65_rank: 65
N=100000:   local_rank=32, word_rank=32, pi_obtained=9592
N=1000000:  local_rank=32, word_rank=32, pi_obtained=78498
N=10000000: local_rank=32, word_rank=32, pi_obtained=664579
local_rank_form2=16, local_rank_form3=16
word_rank_form2=16, word_rank_form3=16
active_lanes: F2/F3 lanes 3,7,11,...,63
status: PASSOU
```

Resultado da medicao de posto/nucleo:

```txt
square_residue_count: 12
quadratic_residue_12x12_forms_1: rank=25, nullity=119
quadratic_residue_12x12_forms_2: rank=43, nullity=101
quadratic_residue_12x12_forms_3: rank=33, nullity=111
quadratic_residue_12x12_forms_23: rank=65, nullity=79
quadratic_residue_12x12_forms_123: rank=79, nullity=65
status: PASSOU
```

## Red Team

**Contraexemplo simples:** para C-068, um contraexemplo exigiria dois pares com
mesmo `(x^2 mod 64, y^2 mod 64)` produzindo lanes diferentes. Isso contradiz
a congruencia polinomial modulo 64. Para C-069, um contraexemplo exigiria dois
termos consecutivos com diferenca menor que `3L^2`, contradizendo a formula da
diferenca.

**Risco de artefato:** baixo para os claims formais, porque ambos seguem de
identidades modulo 64 e diferencas quadraticas. O script valida a implementacao
da dobra e os parametros usados nos testes anteriores.

**Risco de benchmark injusto:** nao aplicavel; nenhum claim de performance foi
feito.

**Explicacao alternativa:** `qpair64` pode ser uma forma normal correta sem ser
um algoritmo competitivo. C-068 nao implica que a assinatura possa ser gerada
mais barato que eventos individuais.

**Red Team de C-070:** o posto baixo pode ser apenas a compressao trivial para
a imagem linear, isto e, o proprio `lane_mask` em uma base independente. Isso
nao invalida o claim de algebra linear, mas impede promover qualquer claim de
performance.

**Red Team de C-071:** a reducao para 32 bits pode ser apenas a propria regra
base-12 de Atkin reexpressa em coordenadas de word. Portanto, ela e um claim
estrutural util, mas ainda nao prova reducao de custo para gerar os masks.

**Conclusao:** promover claims estreitos C-068, C-069, C-070 e C-071; manter
OP-017 aberta para a busca de geracao agregada de masks.

## Limitacoes

- C-068 nao reduz custo por si so; apenas identifica a coordenada exata antes
  da materializacao do lane.
- C-069 e condicional ao modelo `x = x0 + kL`, `y^2` fixo e bandas com
  `B < 3L^2`.
- C-070 nao fornece uma forma barata de gerar a projecao; apenas prova o menor
  tamanho linear necessario/suficiente no dominio modular finito.
- C-071 reduz o subespaco observado das formas 2+3 para 32 bits, mas isso
  ainda pode ser apenas a formulacao em word da filtragem base-12 do Atkin.
- Nenhum dos claims demonstra ganho assintotico contra `primesieve`.

## Proximos Testes

1. Trocar o alvo de compressao de `qpair64` para a base observada de 32 lanes
   `3 mod 4`.
2. Medir se, dentro desses 32 bits, os masks por bloco/word possuem subespaco
   menor por classes CRT adicionais.
3. Testar geracao direta dos 32 lanes por agregacao em `y^2` ou por transformada sobre
   classes de residuos, evitando a rota bloqueada por familias de `k`.
