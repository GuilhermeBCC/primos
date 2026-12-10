# Red Team da Decomposicao dos Nucleos `x`

## Autor

Guilherme Farias Lima

## Hipotese Avaliada

A estrutura observada nos 15 nucleos:

```txt
6 zero + 8A - 8A
```

poderia ser artefato de poucos primos.

## Teste

Foi executado:

```txt
validacoes/red_team_decomposicao_nucleos_x_par_grande.py
```

em 15 primos `p == 1 mod 4` ate `149`.

## Resultado

Todas as checagens passaram:

- os 6 nucleos zero permaneceram zero;
- os 8 nucleos residuais permaneceram iguais;
- o nucleo excepcional permaneceu `-8A(p)`;
- a soma total recompôs zero.

Checagem auxiliar:

```txt
A(p) = -6u(p) - 12.
```

## Conclusao

O red team nao refutou a decomposicao. Ela deve ser tratada como R2 beta:
forte o suficiente para orientar prova, mas insuficiente para promocao R3 sem
derivacao formal.

