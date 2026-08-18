# Prova beta v2 do sublema U por reducao degenerada de Greene

> **PROMOVIDA.** A auditoria independente pela Definicao 3.10 passou exatamente em oito primos. A versao R3 esta em `prova_3f2_sublema_U_v2.md`.

## Autor

Guilherme Farias Lima

## Status

Proposicao com derivacao formal em revisao

## Nivel de Rigor

R2-beta, candidata a R3 apos auditoria independente

## Resumo

Seja `rho` um caractere quartico, `B=bar(rho)=rho^3` e `chi=rho^2` sobre `F_p`, com `p == 1 mod 4`. A transcricao visual correta de Dawsey-McCarthy (3.6) identifica

```txt
U = p^2 * 3F2(chi,chi,epsilon;epsilon,B | 1).
```

Esse `3F2` ja e degenerado. A simetria de pares de Greene (3.18), a reducao (3.8), a avaliacao de Gauss finita (Teorema 4.9) e uma identidade de Jacobi fornecem

```txt
U = B(-1) * (J(B,B)^2 + 1).
```

## Correcao da Versao Anterior

A formula correta e

```txt
p^2 * 3F2(A,C1,C2;D,E | 1)
= sum_{a,b}
    A*bar(E)(a)
    bar(C2)*E(1-a)
    C1(b)
    bar(C1)*D(b-1)
    bar(A)(a-b).
```

A versao anterior usou `C2*bar(E)(1-a)`. Isso quebrou a simetria de pares de Greene e deslocou incorretamente o terceiro parametro superior.

## Identificacao Termo a Termo

Escolha `(A,C1,C2;D,E)=(chi,chi,epsilon;epsilon,B)`. Os cinco fatores sao

```txt
B(a), B(1-a), chi(b), chi(b-1), chi(a-b),
```

portanto a soma e exatamente `U`.

## Derivacao Formal

Pela simetria de pares (Greene (3.18)):

```txt
3F2(chi,chi,epsilon;epsilon,B | 1)
=3F2(chi,epsilon,chi;B,epsilon | 1).
```

Aplicando Dawsey-McCarthy (3.8), caso de Greene 3.15:

```txt
3F2(chi,epsilon,chi;B,epsilon | 1)
= chi(-1) * binom(B,chi)
  * 2F1(B,B;rho | 1)
  - B(-1)/p * binom(chi,epsilon).
```

Pelo Teorema 4.9 de Greene:

```txt
2F1(B,B;rho | 1)=B(-1)*binom(B,chi).
```

Como `binom(B,chi)=J(B,chi)/p` e `binom(chi,epsilon)=-1/p`, segue que

```txt
p^2 * 3F2(chi,chi,epsilon;epsilon,B | 1)
=B(-1)*(J(B,chi)^2+1).
```

Finalmente, a identidade elementar

```txt
J(A,C)=A(-1)J(A,bar(A*C))
```

aplicada a `A=B`, `C=chi` fornece `J(B,chi)=B(-1)J(B,B)`. Como `B(-1)^2=1`, obtemos

```txt
U=B(-1)*(J(B,B)^2+1).
```

## Validacao Computacional

- Arquivo: `validacoes/validacao_3f2_sublema_U_v2.py`
- Resultado: `resultados/validacao_3f2_sublema_U_v2.txt`
- Escalas: 15 primos de 13 a 149.
- Checagens: formula (3.6) nas duas formas, simetria de pares, identificacao termo a termo, reducao fechada e identidade de Jacobi.

## Red Team

- A forma v1 falha no ground truth estrutural da simetria (3.18) e foi invalidada.
- A forma v2 deve reproduzir a representacao simetrica de Corolario 3.14(i) antes de avaliar `U`.
- O teste usa aritmetica gaussiana exata; nao ha tolerancia flutuante.
- A derivacao depende da convencao de Greene em que todos os caracteres valem zero em `0`.
- Conclusao: manter em R2-beta ate uma segunda leitura independente das barras em (3.6), (3.8) e 4.9.

## Limitacoes

Esta prova fecha apenas o sublema `U`. Ela nao promove automaticamente toda a cadeia anterior para `J=2u`, cujas demais passagens continuam sujeitas aos red teams ja registrados.

## Proximo Passo

Auditar independentemente a derivacao v2 a partir da Definicao 3.10 de Greene. Se passar, atualizar a cadeia `U -> identidade transformada -> J=2u` e avaliar promocao R3.

## Referencias

- Dawsey e McCarthy, 2020, formula (3.6) e reducao (3.8).
- Greene, 1987, Definicao 3.10, Teorema 3.15, simetria (3.18) e Teorema 4.9.
- `referencias/dawsey_mccarthy_2020_formula_3_6_crop.png`
- `referencias/dawsey_mccarthy_2020_formulas_3_7_3_11_crop.png`
- `referencias/greene_1987_p90_theorem_4_9.png`
