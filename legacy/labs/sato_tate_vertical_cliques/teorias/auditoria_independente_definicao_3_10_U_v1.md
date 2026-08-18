# Auditoria independente do sublema U pela Definicao 3.10

## Autor

Guilherme Farias Lima

## Status

Auditoria computacional exata

## Nivel de Rigor

R3 candidato

## Hipotese

Se a identificacao corrigida

```txt
U=p^2*3F2(chi,chi,epsilon;epsilon,B | 1)
```

esta correta, entao a Definicao 3.10 de Greene, avaliada diretamente pela soma sobre todos os caracteres multiplicativos, deve coincidir com `U` sem usar as formulas (3.6), (3.8) ou 4.9.

## Predicao

Para cada primo testado, o polinomio ciclotomico que representa

```txt
(p-1)*p^2*3F2 - (p-1)*U
```

deve ter resto exatamente zero modulo `Phi_{p-1}`.

## Criterio de Sucesso

- ground truth dos coeficientes binomiais `p*binom(epsilon,epsilon)=p-2` e `p*binom(chi,epsilon)=-1`;
- igualdade exata com `U` em pelo menos cinco primos;
- simetria de pares exata para os quintuplos `(chi,chi,epsilon;epsilon,B)` e `(chi,epsilon,chi;B,epsilon)`.

## Criterio de Fracasso

Qualquer resto nao nulo modulo `Phi_{p-1}`, falha no ground truth ou divergencia entre os parametros pareados.

## Criterio de Morte da Hipotese

**Hipotese:** a prova v2 usa a normalizacao correta de Greene.

**Criterio de morte:** abandonar a promocao se uma unica escala exata falhar depois de validar a aritmetica ciclotomica nos casos basais.

**Numero maximo de tentativas antes de pivotar:** duas, sendo a segunda apenas para corrigir bug comprovado no auditor.

**Sinal minimo para continuar:** resto zero em cinco ou mais primos e em ambos os quintuplos pareados.

**Custo estimado de continuar:** medio.

## Metodo Independente

Cada caractere de `F_p^*` e representado por um expoente `k` de `zeta_{p-1}`. Os somatorios de Jacobi sao polinomios inteiros no anel de grupo `Z[C_{p-1}]`. A Definicao 2.4 fornece `p*binom(A,B)` como um polinomio inteiro; a Definicao 3.10 fornece

```txt
p^2*3F2 = 1/(p-1) * sum_X
  [p*binom(A0*X,X)]
  [p*binom(A1*X,B1*X)]
  [p*binom(A2*X,B2*X)].
```

A comparacao e feita simbolicamente modulo o polinomio ciclotomico `Phi_{p-1}`, sem aproximacoes complexas.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_definicao_3_10_U.py`
- Resultado: `resultados/auditoria_definicao_3_10_U.txt`
- Dependencia: SymPy apenas para reducao polinomial exata.
- Aleatoriedade: nenhuma.

## Red Team

- O auditor nao importa a implementacao de (3.6) nem as rotinas da prova v2.
- O valor `U` e recalculado diretamente como soma dupla quartica.
- O teste de simetria de pares funciona como controle metamorfologico.
- Os dois ground truths binomiais verificam sinal, extensao em zero e fase em `-1`.

## Limitacoes

Uma auditoria computacional exata em varias escalas nao substitui a derivacao formal escrita, mas fornece o metodo alternativo exigido para reproducibilidade R3 do sublema.

