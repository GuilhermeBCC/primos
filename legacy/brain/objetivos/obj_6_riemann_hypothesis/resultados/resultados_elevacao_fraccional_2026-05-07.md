# Resultados Iniciais — Elevação Fraccional

Autoria intelectual da pesquisa: Guilherme Farias Lima, cientista da computação formado na Universidade Federal do Pará.

Data: 2026-05-07

Verificador:

- [fractional_elevation_variance_verifier.py](fractional_elevation_variance_verifier.py)
- [fractional_elevation_variance_verifier.c](fractional_elevation_variance_verifier.c)

Comando executado neste ambiente:

```bash
python3 obsidian/brain/obj_6_riemann_hypothesis/fractional_elevation_variance_verifier.py 10000
```

Escala:

- `max_X = 10000`
- `max_upper = X^2 = 100000000`
- primos gerados até `100000000`: `5761455`
- tempo de geração dos primos no script Python: `4.07s`

## Métrica

Para \(q=P_k\#\), \(1<s\le2\):

$$
E_{q,s}(X,a)=
\psi(X^s;q,a)-\psi(X;q,a)-\frac{X^s-X}{\varphi(q)}
$$

e

$$
V_{q,s}(X)=\sum_{a\bmod q}^{*}|E_{q,s}(X,a)|^2.
$$

As duas quantidades normalizadas medidas foram:

$$
\frac{V_{q,s}(X)}{X^s}
$$

e

$$
\max_a\frac{|E_{q,s}(X,a)|}{X^{s/2}}.
$$

## Resultado Principal em \(q=210\)

Para \(q=210\), a razão \(V_{q,s}(X)/X^s\) permaneceu na faixa aproximada `0.95` a `1.82` nos pontos \(X=1000,3000,10000\), para todos os \(s\) testados.

| \(s\) | min \(V/X^s\) | max \(V/X^s\) | max/min |
|------:|--------------:|--------------:|--------:|
| 1.05 | 0.727505 | 1.185485 | 1.630 |
| 1.10 | 1.050946 | 1.307535 | 1.244 |
| 1.25 | 1.108050 | 1.817584 | 1.640 |
| 1.50 | 1.191926 | 1.646244 | 1.381 |
| 1.75 | 1.091102 | 1.291990 | 1.184 |
| 1.90 | 1.182305 | 1.580823 | 1.337 |
| 2.00 | 0.953236 | 1.395717 | 1.464 |

No ponto crítico \(s=2\):

| \(X\) | \(X^2\) | \(V_{210,2}(X)\) | \(V_{210,2}(X)/X^2\) | maxE/X |
|------:|--------:|------------------:|----------------------:|-------:|
| 1000 | 1000000 | \(1.395717\times10^6\) | 1.395717 | 0.464470 |
| 3000 | 8999999 | \(8.579122\times10^6\) | 0.953236 | 0.364610 |
| 10000 | 100000000 | \(1.179440\times10^8\) | 1.179440 | 0.356312 |

## Resultado por Primorial no Ponto Crítico \(s=2\)

| \(q\) | \(\varphi(q)\) | min \(V/X^2\) | max \(V/X^2\) | max/min |
|------:|---------------:|--------------:|--------------:|--------:|
| 30 | 8 | 0.342493 | 0.443307 | 1.294 |
| 210 | 48 | 0.953236 | 1.395717 | 1.464 |
| 2310 | 480 | 3.065926 | 3.253809 | 1.061 |
| 30030 | 5760 | 5.472603 | 5.535037 | 1.011 |

## Leitura

Os dados finitos são compatíveis com a Conjectura de Estabilidade Fraccional Primorial:

$$
V_{q,s}(X)\ll X^s(\log X)^B.
$$

Mais especificamente, nessa escala inicial, \(V_{q,s}(X)/X^s\) não mostrou crescimento explosivo quando \(s\to2\). Para \(q=210\), o ponto crítico \(s=2\) ficou perto de constante \(C\approx1.2\), consistente com as medições anteriores da variância primorial individual.

Isto não prova o limite assintótico. O próximo passo é repetir o protocolo com crivo segmentado/SpokeBit em \(X\) maiores e malha mais densa.
