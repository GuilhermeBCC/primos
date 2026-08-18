# Auditoria da parametrizacao de fibras (A,B) para (D,u)

## Autor

Guilherme Farias Lima

## Status

Auditoria exata

## Nivel de Rigor

R3 candidato

## Hipotese

A transformacao

```txt
u=B-A-1,
D=u^2-4A
```

e uma bijecao de `F_p^2`, com inversa

```txt
A=(u^2-D)/4,
B=((u+2)^2-D)/4,
```

e preserva o peso quadratico

```txt
chi(AB)=chi((u^2-D)((u+2)^2-D)).
```

## Predicao

Todos os `p^2` pares devem voltar exatamente pela inversa, sem colisoes, e os pesos devem coincidir ponto a ponto.

## Criterio de Sucesso

Zero falhas locais em pelo menos cinco primos e igualdade das somas ponderadas por `B(D)`.

## Criterio de Fracasso

Qualquer colisao, falha da inversa ou divergencia de peso.

## Criterio de Morte da Hipotese

Uma unica falha exata encerra a promocao.

## Validacao

- Arquivo: `validacoes/auditoria_fibras_discriminante_AB.py`
- Resultado: `resultados/auditoria_fibras_discriminante_AB.txt`
- Aleatoriedade: nenhuma.

