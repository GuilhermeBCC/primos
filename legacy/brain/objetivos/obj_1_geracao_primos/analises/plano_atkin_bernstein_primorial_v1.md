# Plano Atkin-Bernstein Primorial

## Autor

Guilherme Farias Lima

## Status

Hipotese de pesquisa / baseline em construcao.

## Nivel de Rigor

R1.

## Resumo

Apos o red team da rota "dono unico", a alternativa com melhor fundamento
assintotico e usar Atkin-Bernstein como base e procurar uma formulacao
primorial/CRT que reduza trabalho antes da enumeracao.

O objetivo nao e afirmar que Atkin classico vence `primesieve` na pratica. O
objetivo e isolar onde uma versao primorial poderia ganhar por limite:

```text
Eratostenes segmentado: O(N log log N)
Crivo linear denso:    O(N)
Atkin-Bernstein:       O(N / log log N)
Saida de primos:       Omega(N / log N)
```

## Problema

O crivo de Atkin classico, implementado de forma direta, percorre pares
`(x,y)` ate `sqrt(N)`, ou seja, cerca de `N` pares. Isso ja remove a soma
`sum N/p`, mas ainda nao atinge a forma otimizada de Atkin-Bernstein.

Para virar frente competitiva, a parte primorial precisa reduzir a enumeracao
de pares ou classes residuais sem perder corretude.

## Hipotese Central

Se as formas quadraticas de Atkin forem filtradas por classes CRT de uma roda
primorial maior que 60, entao a enumeracao pode evitar pares `(x,y)` que nao
podem produzir residuos admissiveis, preservando a paridade de toggles.

## Definicoes

Atkin classico usa condicoes do tipo:

```text
n = 4x^2 + y^2, n mod 12 in {1, 5}
n = 3x^2 + y^2, n mod 12 = 7
n = 3x^2 - y^2, x > y, n mod 12 = 11
```

Depois remove multiplos de quadrados dos sobreviventes.

Uma versao primorial substituiria parte dessas condicoes por uma assinatura
CRT modulo:

```text
W = 2 * 3 * 5 * 7 * ...
```

mantendo apenas classes que podem representar primos.

## Predicao

1. O baseline Atkin deve bater `pi(N)` nos valores tabelados.
2. O trabalho direto deve ser dominado por `sqrt(N)^2 ~= N` iteracoes de
   pares `(x,y)`.
3. Se a filtragem primorial for promissora, uma validacao futura deve mostrar
   queda na quantidade de pares avaliados, nao apenas queda de toggles.

## Criterio de Sucesso

Para o baseline:

```text
pi(N) obtido == pi(N) tabelado
```

para `N=10^5,10^6,10^7`.

Para a etapa primorial futura:

```text
pairs_avaliados_primorial / pairs_avaliados_atkin_classico -> 0
```

ou pelo menos uma reducao crescente com `W`, mantendo os mesmos toggles.

## Criterio de Fracasso

Abandonar a versao primorial se:

1. a filtragem por CRT custar mais do que avaliar o par diretamente;
2. a reducao de classes for apenas constante fixa;
3. o algoritmo continuar `O(N)` sem caminho para `O(N/log log N)`;
4. a paridade dos toggles divergir do Atkin classico.

## Validacao Computacional

- Arquivo:
  `objetivos/obj_1_geracao_primos/validacoes/validar_atkin_baseline_v1.py`
- Comando:
  `python3 obsidian/brain/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_baseline_v1.py`
- Resultado:
  baseline Atkin passou para `N=10^5`, `10^6` e `10^7`.
- Status:
  `PASSOU` como baseline R1.
- Limite da validacao:
  valida Atkin classico direto, nao Atkin-Bernstein otimizado.

## Resultado do Baseline Atkin

```text
N=10^5:
  pi(N)=9592
  xy_pairs=99856
  work_xy_plus_square=108896
  raw_eratosthenes_strikes=193078

N=10^6:
  pi(N)=78498
  xy_pairs=1000000
  work_xy_plus_square=1090937
  raw_eratosthenes_strikes=2122048

N=10^7:
  pi(N)=664579
  xy_pairs=9998244
  work_xy_plus_square=10909046
  raw_eratosthenes_strikes=22850051
```

Interpretacao: o Atkin classico direto remove a soma `sum N/p` e trabalha em
regime aproximadamente `O(N)`, mas ainda nao e a forma Atkin-Bernstein
`O(N/log log N)`.

## Resultado da Analise Primorial de Residuos

Arquivo:
`objetivos/obj_1_geracao_primos/validacoes/validar_atkin_residuos_primorial_v1.py`

```text
W=12:
  density_over_3_forms=0.314815
  relative_density_vs_W12=1.000000

W=60:
  density_over_3_forms=0.254815
  relative_density_vs_W12=0.809412

W=420:
  density_over_3_forms=0.236553
  relative_density_vs_W12=0.751405

W=4620:
  density_over_3_forms=0.217327
  relative_density_vs_W12=0.690334
```

Interpretacao: ha reducao de classes, mas o sinal inicial e de constante
moderada, nao de uma queda assintotica forte. Uma versao primorial que apenas
testa mais residuos provavelmente nao basta. O caminho promissor teria que
enumerar diretamente as classes sobreviventes ou usar estrutura
Atkin-Bernstein mais profunda.

## Resultado da Enumeracao Direta de Classes CRT

Arquivo:
`objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_classes_v1.py`

Esta validacao substitui o loop:

```text
para todo x, y:
    testar formas
```

por:

```text
para cada forma:
    para cada classe (x mod W, y mod W) sobrevivente:
        iterar apenas essa classe
```

Resultados principais:

```text
W=60, N=10^5:
  pi(N)=9592
  generated_form_instances=60502
  baseline_form_tests=102945
  work_generated_plus_square=65542

W=60, N=10^6:
  pi(N)=78498
  generated_form_instances=604889
  baseline_form_tests=1034032
  work_generated_plus_square=655826

W=60, N=10^7:
  pi(N)=664579
  generated_form_instances=6043784
  baseline_form_tests=10355487
  work_generated_plus_square=6554586

W=420, N=10^5:
  pi(N)=9592
  generated_form_instances=55321
  baseline_form_tests=102945
  work_generated_plus_square=58321

W=420, N=10^6:
  pi(N)=78498
  generated_form_instances=553389
  baseline_form_tests=1034032
  work_generated_plus_square=583918

W=420, N=10^7:
  pi(N)=664579
  generated_form_instances=5528663
  baseline_form_tests=10355487
  work_generated_plus_square=5835384
```

Interpretacao:

1. A enumeracao por classes preservou corretude para `N=10^5`, `10^6` e
   `10^7`.
2. `W=420` reduziu instancias de forma para cerca de `53%` do baseline.
3. O trabalho `generated + square_clear` ficou perto de `0.58N`.
4. A razao estabilizou com a escala, indicando ganho de constante, nao ainda
   evidencia de limite `O(N/log log N)`.

Conclusao R1: a rota CRT e util como compressao operacional do Atkin classico,
mas ainda precisa de uma ideia adicional para virar Atkin-Bernstein efetivo.
O proximo teste deve medir se `W` crescente pode ser usado sem tabela
quadratica `W^2` e sem custo de construcao maior que o dominio.

## Red Team

**Possivel contraexemplo:** a filtragem CRT pode apenas reproduzir a roda
modulo 60 ja embutida no Atkin classico.

**Risco de artefato:** contar toggles e ignorar pares rejeitados favorece a
hipotese. A metrica principal deve ser pares avaliados.

**Risco de benchmark injusto:** comparar Python Atkin com `primesieve` nao e
valido. Esta etapa mede work e corretude.

**Metrica mede o avanco real?** Parcial. O baseline mede corretude; a etapa
primorial ainda precisa medir reducao de pares.

**Conclusao:** manter R1 ate existir filtro primorial que preserve paridade e
reduza pares avaliados.

## Proximos Testes

1. Validar Atkin classico ate `10^7`.
2. Construir tabela de residuos admissiveis modulo `W=60`, `420` e `4620`
   para as tres formas quadraticas. Estes modulos preservam `mod 12`.
3. Medir quantos pares `(x mod W, y mod W)` sobrevivem.
4. Verificar se a reducao de pares compensa o custo de mapear classes CRT.
