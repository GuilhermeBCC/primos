# Reducao da soma de Selberg total para coordenadas (A,B)

## Autor

Guilherme Farias Lima

## Status

Proposicao demonstrada

## Nivel de Rigor

R3

## Enunciado

Seja `p = 1 (mod 4)`, seja `chi` o caracter quadratico de `F_p` e seja
`rho` um caracter quartico com `rho^2 = chi`. Para

```text
S_e = sum_{c monico, deg(c)=2} mu(c) chi(c(0)c(1)) rho(Disc(c)),
```

vale a identidade exata

```text
S_e = sum_{A,B em F_p} chi(AB) conjugado(rho)((B-A-1)^2-4A).
```

## Demonstracao

Escreva cada polinomio monico de grau 2 de maneira unica como

```text
c(T) = T^2+sT+t,
D = Disc(c) = s^2-4t.
```

Sobre `F_p`, a funcao de Moebius polinomial satisfaz `mu(c) = chi(D)`. Isso
inclui `D=0`: nesse caso ambos os lados sao zero. Como `rho^2=chi`,

```text
mu(c) rho(D) = chi(D)rho(D) = rho^3(D) = conjugado(rho)(D),
```

novamente com igualdade em `D=0` pela extensao dos caracteres por zero.

Introduza `A=t` e `B=1+s+t`. A transformacao `(s,t) -> (A,B)` e uma bijecao
afim de `F_p^2`, com inversa `t=A`, `s=B-A-1`. Consequentemente,

```text
c(0)c(1) = t(1+s+t) = AB,
D = (B-A-1)^2-4A.
```

Substituir essas identidades termo a termo prova o enunciado. Nao ha restricao
de dominio nem multiplicidade residual, pois a mudanca de coordenadas e
bijetiva em todo `F_p^2`.

## Validacao Computacional Independente

- Arquivo: `validacoes/auditoria_selberg_total_para_AB.py`
- Resultado: `resultados/auditoria_selberg_total_para_AB.txt`
- Escopo: todos os `p^2` pares para 14 primos entre 5 e 113
- Checagens: inversa, bijecao, igualdade termo a termo, locus `D=0` e totais
- Resultado: zero falhas em 14/14 primos
- Status: `PASSOU`

## Red Team

- Possivel perda do locus `D=0`: refutada; os dois termos anulam exatamente.
- Possivel multiplicidade na parametrizacao: refutada pela inversa explicita.
- Possivel erro de conjugacao: refutado por `chi rho = rho^3 = conjugado(rho)`.
- Risco de artefato computacional: baixo; a demonstracao e algebrica e o teste
  apenas audita cada identidade local.
- Conclusao: promover este elo isolado para R3.

## Escopo e Limitacoes

Combinada com as proposicoes R3 posteriores sobre fibras de discriminante,
`N_D`, a identidade transformada e a soma quartica `U`, esta proposicao fecha a
avaliacao da soma de Selberg total. Ela nao demonstra a passagem da parte split
para `J_ordered`; esse elo permanece separado e deve ser auditado antes da
promocao da identidade global envolvendo `2 Re(J(rho,rho)^2)`.

## Referencias Internas

- `teorias/prova_beta_avaliacao_total_selberg_j_v1.md`
- `teorias/prova_fibras_discriminante_AB_v1.md`
- `teorias/prova_ND_para_identidade_transformada_v1.md`
- `validacoes/auditoria_selberg_total_para_AB.py`
- `resultados/auditoria_selberg_total_para_AB.txt`
