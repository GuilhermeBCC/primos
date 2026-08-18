# Prova de Fechamento do Par Residual Grande

## Autor

Guilherme Farias Lima

## Status

Proposicao local validada.

## Nivel de Rigor

R3 local para o fechamento do par residual grande.

## Resumo

Esta nota consolida o fechamento do par residual grande `00bb+00ff` na
decomposicao do mapa de complemento de `512` mascaras.

Depois da normalizacao afim e da parametrizacao:

```txt
u=y/x, v=z/x,
```

o par grande se decompõe em `15` nucleos internos em `x`. As provas locais
anteriores estabelecem:

```txt
6 nucleos zero,
8 nucleos iguais a A_x,
1 nucleo excepcional igual a -8A_x.
```

Logo:

```txt
6*0 + 8A_x - 8A_x = 0.
```

## Dependencias Locais

### Representante comum

O representante:

```txt
x
```

satisfaz:

```txt
A_x=-6u_p-12.
```

Referencia:

```txt
teorias/prova_nucleo_A_kernel_x_v1.md
```

### Seis nucleos zero

Os nucleos:

```txt
1-ux,
1-vx,
1-x,
(1-ux)(1-vx),
(1-x)(1-ux),
(1-x)(1-vx)
```

zeram localmente.

Referencias:

```txt
teorias/prova_nucleos_lineares_zero_par_grande_v1.md
teorias/prova_nucleos_quadraticos_zero_par_grande_v1.md
```

### Oito nucleos comuns

Os nucleos:

```txt
x,
x(1-ux),
x(1-vx),
x(1-x),
x(1-ux)(1-vx),
x(1-x)(1-ux),
x(1-x)(1-vx),
x(1-x)(1-ux)(1-vx)
```

todos valem:

```txt
A_x=-6u_p-12.
```

Referencias:

```txt
teorias/prova_nucleos_residuais_grau2_par_grande_v1.md
teorias/prova_pesos_W_lambda_cubico_representante_v1.md
teorias/prova_pesos_W_lambda_outros_cubicos_v1.md
teorias/prova_traco_quartico_pesos_W_lambda_v1.md
```

### Nucleo excepcional

O nucleo:

```txt
(1-x)(1-ux)(1-vx)
```

vale:

```txt
-8A_x=48u_p+96.
```

Referencia:

```txt
teorias/prova_nucleo_excepcional_pesos_W_lambda_v1.md
```

## Conclusao

Somando as classes:

```txt
6*0 + 8(-6u_p-12) + (48u_p+96)
= -48u_p - 96 + 48u_p + 96
= 0.
```

Portanto o par residual grande fecha localmente:

```txt
00bb + 00ff = 0
```

no escopo `p == 1 mod 4`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_fechamento_par_residual_grande.py`
- Resultado: `resultados/auditoria_fechamento_par_residual_grande.txt`
- Status: `PASSOU`
- Escala: 15 primos `p == 1 mod 4` ate `149`

A auditoria recalcula os `15` totais por nucleo e verifica:

- `6` nucleos zero;
- `8` nucleos comuns com valor `A_x`;
- `1` nucleo excepcional com valor `-8A_x`;
- soma total `0`.

## Red Team

- **Escopo:** `p == 1 mod 4`.
- **Dependencias:** usa as provas locais dos nucleos zero, de `A_x`, dos nucleos
  residuais grau `2/3/4` e do nucleo excepcional.
- **Risco de composicao:** controlado pela auditoria final, que recompõe os
  `15` nucleos a partir da decomposicao `UV_EXPANSION`.
- **Nao afirmado:** esta nota nao reabre a precedencia historica nem prova
  automaticamente resultados em `p == 3 mod 4`.

## Limitacoes

O fechamento e local ao formalismo do par residual grande ja normalizado e
parametrizado. A promocao do mapa global `512` deve citar tambem os demais
blocos fechados e suas normalizacoes.

## Proximo Passo

Atualizar a cadeia global do mapa de complemento `512`:

```txt
classe vertical 01ef,
par residual pequeno,
par residual grande.
```

O alvo seguinte e revisar se a formula final de `S_512` pode ser reapresentada
com uma cadeia de dependencias menor e mais limpa.
