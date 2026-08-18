# Prova Beta 3F2 Especial do Sublema U

> **SUPERADA POR CORRECAO DE NORMALIZACAO.** A leitura visual de Dawsey-McCarthy (3.6) mostrou que o segundo fator e `bar(C)*E(1-a)`, nao `C*bar(E)(1-a)`. Portanto os quintuplos `T_MAIN` e `T_DEGENERATE` desta versao nao representam os `3F2` declarados. A igualdade das somas duplas calculadas continua exata, mas a interpretacao hipergeometrica v1 e invalida. Ver `prova_beta_3f2_sublema_U_v2.md`.

## Autor

Guilherme Farias Lima

## Status

Reducao R2-beta com uma transformacao especial pendente. Nao promover para R3.

## Nivel de Rigor

R2-beta

## Resumo

Seja `rho` um caractere quartico, `B=rho^-1` e `chi=rho^2`. A formula de soma dupla (3.6) de Dawsey-McCarthy/Greene identifica termo a termo:

```txt
U = p^2 * 3F2(chi,chi,chi; epsilon,B | 1).
```

Uma busca exata nos `4^5=1024` quintuplos quarticos encontrou o valor degenerado:

```txt
p^2 * 3F2(epsilon,B,epsilon; chi,rho | 1),
```

que coincide com `U` em 15 primos e admite a avaliacao formal:

```txt
p^2 * 3F2(epsilon,B,epsilon; chi,rho | 1)
= B(-1)(J(B,B)^2+1).
```

Logo a prova do sublema fica reduzida a uma unica transformacao especial:

```txt
3F2(chi,chi,chi; epsilon,B | 1)
= 3F2(epsilon,B,epsilon; chi,rho | 1).
```

Essa igualdade foi validada, mas ainda nao foi derivada textualmente a partir do Teorema 4.37 de Greene.

## Identificacao Termo a Termo

A formula (3.6) usada no lab e:

```txt
p^2 * 3F2(A,C1,C2;D,E | 1)
= sum_{a,b}
  A*bar(E)(a)
  C2*bar(E)(1-a)
  C1(b)
  bar(C1)*D(b-1)
  bar(A)(a-b).
```

Escolha:

```txt
(A,C1,C2;D,E) = (chi,chi,chi;epsilon,B).
```

Os cinco fatores viram:

```txt
B(a) B(1-a) chi(b) chi(b-1) chi(a-b).
```

Como `chi(-1)=1`, isto e exatamente:

```txt
B(a)B(1-a)chi(b(1-b)(a-b)),
```

isto e, o sublema `U` com `a=lambda` e `b=x`.

## Avaliacao Formal do Caso Degenerado

Para:

```txt
(A,C1,C2;D,E) = (epsilon,B,epsilon;chi,rho),
```

a mesma formula produz:

```txt
H_deg
= sum_{a,b} B(a)B(1-a)B(b)B(b-1)epsilon(a-b).
```

Defina:

```txt
f(t)=B(t)B(1-t).
```

Como:

```txt
B(b)B(b-1)=B(-1)f(b),
```

e `epsilon(a-b)` remove apenas a diagonal `a=b`, temos:

```txt
H_deg
= B(-1) [ (sum_t f(t))^2 - sum_t f(t)^2 ].
```

O primeiro termo e `J(B,B)^2`. Para o segundo:

```txt
f(t)^2 = chi(t)chi(1-t),
sum_t f(t)^2 = J(chi,chi) = -chi(-1) = -1.
```

Portanto:

```txt
H_deg = B(-1)(J(B,B)^2+1).
```

Esta parte da avaliacao e formal e nao depende da busca numerica.

## Transformacao Especial Pendente

Resta demonstrar:

```txt
H_main = H_deg,
```

ou seja:

```txt
3F2(chi,chi,chi;epsilon,B|1)
=3F2(epsilon,B,epsilon;chi,rho|1).
```

O Teorema 4.37 de Greene 1987 e o analogo finito de Dixon e avalia familias de `3F2(1)` em produtos de coeficientes binomiais/Jacobi. Dawsey-McCarthy usam explicitamente esse teorema para avaliar `3F2(phi,phi,phi;epsilon,epsilon|1)`. Entretanto, a extracao textual da formula geral de Greene esta degradada e o encaixe exato dos parametros acima ainda precisa conferencia tipografica ou derivacao independente.

## Validacao Computacional

Arquivo:

```txt
validacoes/validacao_3f2_especial_sublema_U.py
```

Resultado:

```txt
resultados/validacao_3f2_especial_sublema_U.txt
```

Saida:

```txt
status: PASSOU
```

Primos testados:

```txt
13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149
```

## Red Team

**Hipotese avaliada:** a igualdade dos dois `3F2` vem das orbitas `T1..T8` de McCarthy-Springfield.

**Resultado:** nao. O quintuplo principal `(2,2,2,0,3)` pertence a `X_4` e sua orbita local tem 30 elementos. O quintuplo degenerado `(0,3,0,2,1)` tem parametros superiores triviais e nao pertence a `X_4`.

**Conclusao:** a igualdade e uma avaliacao/transformacao degenerada especial, nao uma simetria orbital generica.

**Risco de precedencia:** alto. Greene 1987 e precedente direto para Dixon finito; nao tratar a transformacao isolada como original.

## Limitacoes

- A transformacao `H_main=H_deg` ainda nao foi provada no texto.
- O Teorema 4.37 de Greene foi localizado, mas a formula extraida precisa conferencia visual para uma substituicao rigorosa de parametros.
- O resultado permanece R2-beta apesar da avaliacao formal do lado degenerado.

## Proximo Passo

1. Transcrever visualmente o Teorema 4.37 de Greene e testar a substituicao de parametros.
2. Se o encaixe falhar, derivar `H_main=H_deg` por transformacoes (4.23)-(4.26) mais uma reducao degenerada.
3. So depois atualizar a prova formal de `J=2u`.

## Referencias

- John Greene, "Hypergeometric functions over finite fields", Transactions of the AMS 301 (1987), 77-101, Theorem 4.37.
- `referencias/greene_1987_hypergeometric_functions_finite_fields.pdf`
- `referencias/dawsey_mccarthy_2020_generalized_paley_complete_subgraphs_arxiv2006.14716.txt`, formulas (3.6), (6.3)-(6.4).

## Referencias Internas

- `teorias/prova_beta_appell_para_greene_2f1_v1.md`
- `validacoes/validacao_3f2_especial_sublema_U.py`
- `resultados/validacao_3f2_especial_sublema_U.txt`
