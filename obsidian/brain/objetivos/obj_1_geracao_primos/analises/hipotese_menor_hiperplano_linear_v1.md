# Hipotese do Menor Hiperplano Linear

## Autor

Guilherme Farias Lima

## Status

Hipotese / red team tecnico.

## Nivel de Rigor

R1.

## Resumo

A rota "dono unico" tenta trocar o crivo por multiplas incidencias

```text
(q, n) tal que q | n
```

por um certificado canonico:

```text
n pertence somente ao hiperplano de lpf(n)
```

onde `lpf(n)` e o menor fator primo de `n`.

Isso reduz o numero de escritas de compostos para `O(N)`, mas tambem revela
um risco importante: a versao direta e essencialmente o crivo linear de Euler.
Portanto, essa frente so vira avanco novo se a formulacao primorial conseguir
preservar a eliminacao unica sem armazenar `lpf` para todo o intervalo e sem
recuperar o custo `sum N/p`.

## Problema

O `primesieve` risca compostos por cada primo que os divide ate `sqrt(N)`.
Mesmo com roda e segmentacao, o modelo estrutural segue:

```text
N * sum_{p<=sqrt(N)} 1/p = O(N log log N)
```

Para reduzir interacoes, cada composto deve ser processado uma unica vez.

## Hipotese Central

Se cada composto coprimo a roda `W` for atribuido ao menor primo externo a
`W` que o divide, entao cada composto possui um unico hiperplano dono:

```text
owner(n) = lpf(n)
```

e a eliminacao deixa de contar incidencias repetidas.

## Definicoes

Para `n = r + Wt`, com `gcd(r, W)=1`, e primo `q` coprimo a `W`, o hiperplano
de `q` sobre o spoke `r` e:

```text
t == -r * W^-1 (mod q)
```

O menor hiperplano de `n` e o menor `q` tal que:

```text
q | n
q nao divide W
q <= sqrt(n)
```

Se nenhum `q` existe, `n` e primo ou igual a 1.

## Desenvolvimento

### Fato operacional

O crivo linear de Euler ja implementa a regra:

```text
para cada i:
    para cada primo p <= lpf(i):
        marcar i*p com dono p
```

Cada composto `m` aparece uma unica vez como:

```text
m = p * i
p = lpf(m)
p <= lpf(i)
```

Logo, a versao ingenua do menor hiperplano nao e uma nova classe algoritmica;
ela e uma reinterpretacao geometrica do crivo linear.

### Possivel abertura original

A abertura do projeto esta em fazer a mesma atribuicao usando coordenadas
primoriais:

1. manter apenas spokes vivos da roda;
2. emitir pares `(r, t)` cujo dono e `q`;
3. evitar armazenar `lpf` denso para todos os inteiros;
4. segmentar a regra sem perder a propriedade de dono unico.

Se isso funcionar, o ganho real nao vem de hardware, mas de remover strikes
repetidos.

## Predicoes

1. O numero de marcas unicas deve ser exatamente `N - pi(N) - 1`.
2. O numero de compostos coprimos a `W` marcados uma vez deve coincidir com o
   modelo "dono unico ideal" do mapa assintotico.
3. Todo composto coprimo a `W` marcado pelo crivo linear deve satisfazer a
   congruencia de hiperplano do seu dono `p = lpf(n)`.
4. O custo em iteracoes internas deve crescer como `O(N)`, mas com memoria
   `O(N)` na versao direta.

## Criterio de Morte da Hipotese

**Hipotese:** menor hiperplano gera um algoritmo novo para superar
`primesieve`.

**Criterio de morte:** abandonar como frente original se a unica
implementacao viavel exigir `lpf[1..N]` denso ou fatoracao por tentativa de
cada candidato.

**Numero maximo de tentativas antes de pivotar:** 2 validacoes:
uma densa e uma segmentada.

**Sinal minimo para continuar:** uma versao segmentada deve marcar cada
composto uma vez e usar memoria sublinear no intervalo total.

**Custo estimado de continuar:** medio.

## Validacao Computacional

- Arquivo:
  `objetivos/obj_1_geracao_primos/validacoes/validar_menor_hiperplano_linear_v1.py`
- Comando:
  `python3 obsidian/brain/objetivos/obj_1_geracao_primos/validacoes/validar_menor_hiperplano_linear_v1.py`
- Resultado:
  passou para `N=10^5`, `10^6` e `10^7`.
- Status:
  `PASSOU` como validacao de equivalencia R1.
- Limite da validacao:
  valida a equivalencia com crivo linear denso, nao uma versao competitiva.

## Resultado da Execucao R1

```text
N=10^5:
  pi(N)=9592
  marcas lineares=90407
  compostos esperados=N-pi(N)-1=90407
  compostos coprimos a W com dono unico=13268
  strikes de hiperplanos fixos=17299
  falhas de certificado=0

N=10^6:
  pi(N)=78498
  marcas lineares=921501
  compostos esperados=N-pi(N)-1=921501
  compostos coprimos a W com dono unico=150076
  strikes de hiperplanos fixos=216272
  falhas de certificado=0

N=10^7:
  pi(N)=664579
  marcas lineares=9335420
  compostos esperados=N-pi(N)-1=9335420
  compostos coprimos a W com dono unico=1621137
  strikes de hiperplanos fixos=2534659
  falhas de certificado=0
```

Interpretacao: o menor hiperplano fornece certificado exato de dono unico,
mas a construcao direta coincide com o crivo linear. A frente deve pivotar
para uma versao segmentada/primorial, ou ser tratada apenas como linguagem
geometrica para um algoritmo conhecido.

## Red Team

**Possivel contraexemplo:** se a segmentacao exige consultar `lpf(i)` para
`i` fora do bloco, a memoria volta a ser global.

**Risco de artefato:** contar apenas escritas e ignorar iteracoes de controle
favorece o crivo linear.

**Risco de benchmark injusto:** comparar Python denso com `primesieve` seria
invalido; esta validacao mede work, nao tempo competitivo.

**Metrica mede o avanco real?** Parcial. Ela mede eliminacao unica, mas ainda
nao mede viabilidade segmentada.

**Explicacao alternativa:** o ganho observado pode ser apenas a propriedade
ja conhecida do crivo linear.

**Conclusao:** manter como R1 ate existir versao segmentada ou primorial que
preserve dono unico sem vetor `lpf` denso.

## Red Team Segmentado Ingenuo

Foi testada a variante:

```text
para cada segmento:
    para cada primo p:
        visitar multiplos de p
        escrever somente se ainda nao houver dono
```

Ela passa em corretude, mas nao reduz visitas. Resultado:

```text
N=10^5:
  visits=193078
  raw_eratosthenes_strikes=193078
  unique_writes=90407
  duplicate_visits=102671
  criterio_morte_naive_owner=SIM

N=10^6:
  visits=2122048
  raw_eratosthenes_strikes=2122048
  unique_writes=921501
  duplicate_visits=1200547
  criterio_morte_naive_owner=SIM

N=10^7:
  visits=22850051
  raw_eratosthenes_strikes=22850051
  unique_writes=9335420
  duplicate_visits=13514631
  criterio_morte_naive_owner=SIM
```

Conclusao: `if-unset` economiza escritas, mas nao economiza interacoes. Essa
variante segmentada deve ser abandonada como rota assintotica.

## Limitacoes

1. `O(N)` e melhor que `O(N log log N)`, mas pior que a referencia
   Atkin-Bernstein `O(N/log log N)`.
2. A memoria densa `lpf[1..N]` torna a versao direta pouco comparavel ao
   `primesieve`, que usa segmentacao e bitsets compactos.
3. A formula de hiperplano certifica o dono, mas nao resolve sozinha como
   encontrar esse dono sem custo adicional.

## Proximos Testes

1. Executar a validacao densa ate `10^7`.
2. Criar uma versao segmentada que receba primos base e tente emitir somente
   compostos de menor dono `p`.
3. Medir se a segmentacao reintroduz multiplas passagens por composto.
4. Comparar a rota com Atkin-Bernstein primorial antes de investir em C++.
