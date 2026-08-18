# Diagnostico dos Tracos Completos Grau 3/4

## Autor

Guilherme Farias Lima

## Status

Diagnostico experimental.

## Nivel de Rigor

R1 diagnostico.

## Resumo

Esta nota diagnostica os alvos completos isolados em
`teorias/reducao_tracos_nucleos_residuais_grau34_v1_beta.md`.

Para os tres nucleos cubicos:

```txt
x*1-ux*1-vx,
x*1-x*1-ux,
x*1-x*1-vx,
```

o total completo esperado e:

```txt
-6u_p - 6.
```

Para o nucleo quartico:

```txt
x*1-x*1-ux*1-vx,
```

o total completo esperado e:

```txt
-6u_p - 12.
```

## Validacao Computacional

- Arquivo: `validacoes/diagnostico_tracos_completos_grau34.py`
- Resultado: `resultados/diagnostico_tracos_completos_grau34.txt`
- Status: `PASSOU_COMO_DIAGNOSTICO`
- Escala: 15 primos `p == 1 mod 4` ate `149`

O teste confirmou os alvos em todos os primos.

## Observacao Estrutural

Os tres cubicos possuem a mesma distribuicao de valores de fibra em todos os
primos testados, mas nao sao iguais fibra a fibra. As diferencas de fibras
somam zero:

```txt
diff_sum = 0
```

para cada par de cubicos, mas ha muitos `mismatch`.

Exemplo:

```txt
p=149
compare=x*1-ux*1-vx vs x*1-x*1-ux
mismatch=18784, diff_sum=0.
```

## Interpretacao

A prova dos cubicos deve ser agregada. Uma prova por igualdade fibra a fibra
entre os tres cubicos nao e suportada pelos dados atuais.

O fato de as distribuicoes de valores coincidirem sugere uma bijecao nas fibras,
mas nao uma das transformacoes simples testadas anteriormente em `(u,v)`.
Pode haver uma transformacao acoplada envolvendo tambem o parametro interno
`x`, ou apenas uma igualdade agregada por familia de tracos.

## Red Team

- **Rota refutada:** igualdade fibra a fibra direta entre os cubicos.
- **Rota ainda aberta:** igualdade por distribuicao de fibras, transformacao
  acoplada em `x,u,v`, ou avaliacao agregada por tracos de Legendre/Jacobi.
- **Risco:** diagnostico numerico nao substitui prova dos tracos completos.

## Proximo Passo

Escolher um cubico representante, preferencialmente:

```txt
x(1-ux)(1-vx),
```

e tentar reescrever:

```txt
sum_{u,v} outer(u,v) * sum_x chi(x(1-ux)(1-vx))
```

como soma dupla de tracos Legendre, buscando o alvo `-6u_p-6`.
