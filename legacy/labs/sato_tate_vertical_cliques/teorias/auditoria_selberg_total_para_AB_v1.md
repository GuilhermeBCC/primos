# Auditoria Selberg total para coordenadas A,B

## Autor

Guilherme Farias Lima

## Status

Auditoria exata

## Nivel de Rigor

R3 candidato

## Hipotese

Para `c(T)=T^2+sT+t`, a mudanca `A=t`, `B=1+s+t` leva termo a termo

```txt
mu(c)chi(c(0)c(1))rho(D(c))
```

a

```txt
chi(AB)bar(rho)((B-A-1)^2-4A).
```

## Predicao

Todos os `p^2` termos devem coincidir, inclusive `D=0`, e a mudanca deve ser bijetiva.

## Criterio de Sucesso

Zero falhas locais em pelo menos cinco primos e totais iguais.

## Criterio de Fracasso

Qualquer falha no locus ramificado, na funcao de Mobius ou na inversa afim.

## Criterio de Morte da Hipotese

Uma unica falha exata encerra a promocao.

## Validacao

- Arquivo: `validacoes/auditoria_selberg_total_para_AB.py`
- Resultado: `resultados/auditoria_selberg_total_para_AB.txt`
- Cobertura: todos os pares `(s,t)`.

