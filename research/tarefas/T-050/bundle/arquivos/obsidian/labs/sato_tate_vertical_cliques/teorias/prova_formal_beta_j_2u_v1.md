# Prova Formal Beta de `J(p)=2u`

> Atualizacao de 2026-07-18: superada por `teorias/prova_composicao_j_2u_v1.md`.
> O Lema 1 (ponte quartica global) foi fechado pela cadeia Selberg de seis elos
> R3, e a dependencia externa do Lema 2 foi eliminada por um lema de paridade
> interno (`Jrho == chi(2) mod 2Z[i]` via emparelhamento `x <-> 1-x`).
> `J(p)=2u` esta promovida a R3. Esta nota permanece como registro historico.

## Autor

Guilherme Farias Lima

## Status

Superada. Ver `teorias/prova_composicao_j_2u_v1.md` (R3).

## Nivel de Rigor

R2-beta.

## Resumo

Para `p == 1 mod 4`, escreva:

```txt
p=a^2+b^2,
a > 0 impar,
b > 0 par,
u=a^2-b^2.
```

Esta nota organiza a cadeia beta:

```txt
J(p)
= sum_{x,y in F_p} chi(x(x-1)y(y-1)(x-y))
= 2 Re(J(rho,rho)^2)
= 2u.
```

O segundo igual usa a ponte quartica global validada computacionalmente, mas ainda nao demonstrada por uma prova simbolica completa. O terceiro igual segue da normalizacao quartica `J(rho,rho)=A+Bi`, `A == -1 mod 4`.

## Definicoes

Seja `chi` o caracter quadratico de `F_p`, estendido por `chi(0)=0`.

Seja `rho` um caracter quartico de `F_p^*`, estendido por `rho(0)=0`, tal que:

```txt
rho^2 = chi.
```

Defina a soma de Jacobi:

```txt
J(C,D)=sum_{x in F_p} C(x)D(1-x).
```

Defina:

```txt
J_p = sum_{x,y in F_p} chi(x(x-1)y(y-1)(x-y)).
```

## Lema 1 - Ponte Quartica Global

**Enunciado beta.**

```txt
J_p = J(rho,rho)^2 + conjugado(J(rho,rho)^2)
    = 2 Re(J(rho,rho)^2).
```

**Status.** Validado computacionalmente; prova formal completa ainda pendente.

**Evidencia.**

```txt
validacoes/validacao_j_quartic_jacobi.py
resultados/validacao_j_quartic_jacobi.txt
validacoes/validacao_ponte_quartica_global_j.py
resultados/validacao_ponte_quartica_global_j.txt
```

**Red team conhecido.** A ponte e global. Tentativas de prova por fibra em `x`, por diagonal `x-y=d` ou por involucao `x -> 1-x` foram refutadas:

```txt
validacoes/validacao_red_team_ponte_global_j.py
resultados/validacao_red_team_ponte_global_j.txt
```

Portanto, uma prova final deve explicar cancelamento global. Nao basta provar identidades locais.

## Lema 2 - Normalizacao de `J(rho,rho)`

**Enunciado beta.**

Escreva:

```txt
J(rho,rho)=A+Bi.
```

Entao, na normalizacao classica:

```txt
A^2+B^2=p,
A == -1 mod 4.
```

Com `p=a^2+b^2`, `a > 0` impar, `b > 0` par:

```txt
|A|=a,
|B|=b.
```

Mais precisamente:

```txt
A = a,  se a == 3 mod 4,
A = -a, se a == 1 mod 4.
```

O sinal de `B` depende da escolha de `rho`; esse sinal nao afeta a parte real do quadrado.

**Evidencia.**

```txt
validacoes/validacao_normalizacao_jacobi_quartica_A_mod4.py
resultados/validacao_normalizacao_jacobi_quartica_A_mod4.txt
```

**Precedencia estrutural.**

Katre-Rajwade 1987 trata a ambiguidade de sinal em numeros ciclotomicos de ordem 4 e a soma de Jacobsthal correspondente:

```txt
referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md
```

Limite: a transcricao atual e seletiva; ainda falta OCR/transcricao completa da formula primaria que fixa exatamente a convencao de `J(rho,rho)=A+Bi`.

## Proposicao Beta

Assumindo o Lema 1 e a normalizacao do Lema 2:

```txt
J_p = 2u.
```

## Demonstracao

Pelo Lema 1:

```txt
J_p = 2 Re(J(rho,rho)^2).
```

Escreva, pelo Lema 2:

```txt
J(rho,rho)=A+Bi.
```

Entao:

```txt
J(rho,rho)^2 = (A+Bi)^2 = A^2-B^2+2ABi.
```

Logo:

```txt
Re(J(rho,rho)^2)=A^2-B^2.
```

Como `A^2=a^2` e `B^2=b^2`, segue:

```txt
Re(J(rho,rho)^2)=a^2-b^2=u.
```

Portanto:

```txt
J_p = 2 Re(J(rho,rho)^2) = 2u.
```

Isto prova a proposicao beta sob o Lema 1.

## Red Team

**Hipotese avaliada:** a cadeia `J_p -> 2Re(J(rho,rho)^2) -> 2u` fecha a identidade auxiliar.

**Possivel contraexemplo:** erro de sinal em `A` ou `B`.

**Resposta:** `A` foi fixado por `A == -1 mod 4`; `B` pode trocar de sinal com `rho -> conjugado(rho)`, mas `B^2` e `Re(J(rho,rho)^2)` nao mudam.

**Risco de artefato:** a ponte global `J_p=2Re(J(rho,rho)^2)` ainda esta validada computacionalmente, nao demonstrada formalmente.

**Risco de conclusao forte demais:** alto se esta nota for lida como teorema R3. A conclusao correta e beta condicional: a normalizacao fecha o valor quando a ponte global e aceita.

**Conclusao:** manter beta / testar mais.

## Limitacoes

- A prova final ainda exige demonstrar o Lema 1 por uma identidade global de caracteres.
- A prova final tambem deve ancorar textualmente a normalizacao `A == -1 mod 4` em uma referencia primaria com OCR/transcricao suficiente.
- O escopo e `p == 1 mod 4`.
- A soma `Q(p)` das etapas anteriores nao fornece prova independente de `J=2u`; ela retorna ao mesmo momento `J_p`.

## Proximos Testes

1. Provar simbolicamente o Lema 1 por expansao global de caracteres quarticos ou por rota Fourier-Gauss.
2. Fazer OCR/transcricao seletiva da formula de Katre-Rajwade/Parnami que fixa `J(rho,rho)=A+Bi`.
3. Aplicar a mesma disciplina de normalizacao nas somas lineares `-2-2u` das outras orbitas corretivas.

## Referencias Locais

- `teorias/prova_beta_j_2u.md`
- `validacoes/validacao_j_quartic_jacobi.py`
- `resultados/validacao_j_quartic_jacobi.txt`
- `validacoes/validacao_ponte_quartica_global_j.py`
- `resultados/validacao_ponte_quartica_global_j.txt`
- `validacoes/validacao_red_team_ponte_global_j.py`
- `resultados/validacao_red_team_ponte_global_j.txt`
- `validacoes/validacao_normalizacao_jacobi_quartica_A_mod4.py`
- `resultados/validacao_normalizacao_jacobi_quartica_A_mod4.txt`
- `referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md`
