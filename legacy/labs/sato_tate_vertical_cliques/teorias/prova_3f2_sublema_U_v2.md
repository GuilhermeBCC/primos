# Sublema U por reducao hipergeometrica degenerada

## Autor

Guilherme Farias Lima

## Status

Proposicao demonstrada

## Nivel de Rigor

R3

## Enunciado

Seja `p == 1 mod 4`, `rho` um caractere de ordem 4 de `F_p`, `B=bar(rho)` e `chi=rho^2`. Entao

```txt
U=sum_{a,b in F_p} B(a)B(1-a)chi(b(1-b)(a-b))
 =B(-1)*(J(B,B)^2+1).
```

## Prova

A formula (3.6) de Dawsey-McCarthy, com a convencao de Greene, e

```txt
p^2*3F2(A,C1,C2;D,E | 1)
=sum_{a,b} A*bar(E)(a) bar(C2)*E(1-a)
            C1(b) bar(C1)*D(b-1) bar(A)(a-b).
```

Com `(A,C1,C2;D,E)=(chi,chi,epsilon;epsilon,B)`, o lado direito e `U`. Logo

```txt
U=p^2*3F2(chi,chi,epsilon;epsilon,B | 1).
```

Pela simetria de pares de Greene (3.18),

```txt
3F2(chi,chi,epsilon;epsilon,B | 1)
=3F2(chi,epsilon,chi;B,epsilon | 1).
```

A reducao degenerada (Dawsey-McCarthy (3.8), caso de Greene 3.15) fornece

```txt
3F2(chi,epsilon,chi;B,epsilon | 1)
=binom(B,chi)*2F1(B,B;rho | 1)
 -B(-1)/p*binom(chi,epsilon),
```

pois `chi(-1)=1`. Pelo Teorema 4.9 de Greene,

```txt
2F1(B,B;rho | 1)=B(-1)*binom(B,chi).
```

Usando `binom(B,chi)=J(B,chi)/p` e `binom(chi,epsilon)=-1/p`, obtemos

```txt
U=B(-1)*(J(B,chi)^2+1).
```

Por mudanca de variavel na soma de Jacobi,

```txt
J(A,C)=A(-1)J(A,bar(A*C)).
```

Para `A=B` e `C=chi`, isso da `J(B,chi)=B(-1)J(B,B)`. Como `B(-1)^2=1`, segue

```txt
U=B(-1)*(J(B,B)^2+1).
```

## Validacao Independente

A prova foi auditada diretamente pela Definicao 3.10 de Greene, sem usar (3.6), (3.8) ou 4.9:

- arquivo: `validacoes/auditoria_definicao_3_10_U.py`;
- resultado: `resultados/auditoria_definicao_3_10_U.txt`;
- escalas: `p=13,17,29,37,41,53,61,73`;
- aritmetica: exata em `Z[zeta_(p-1)]`, reduzida modulo `Phi_(p-1)`;
- controles: `p*binom(epsilon,epsilon)=p-2`, `p*binom(chi,epsilon)=-1`, simetria de pares e comparacao direta com `U`;
- status: `PASSOU` em 8/8 primos.

## Red Team

A versao anterior inverteu `bar(C)*E` para `C*bar(E)` em (3.6). O erro foi detectado porque violava a simetria obrigatoria (3.18). Os quintuplos v1 foram invalidados, e a implementacao corrigida foi comparada com duas representacoes independentes.

## Escopo e Limitacoes

O resultado demonstra o sublema `U`. Ele nao promove por si so a cadeia global `J(p)=2Re(J(rho,rho)^2)`; as reducoes Selberg e de fibras anteriores devem ser auditadas separadamente.

## Referencias

- John Greene, "Hypergeometric Functions over Finite Fields", 1987, Definicao 3.10, Teorema 3.15, (3.18), Teorema 4.9.
- Madeline Locus Dawsey e Dermot McCarthy, "Generalized Paley Graphs and Their Complete Subgraphs", formula (3.6) e reducao (3.8).
- `teorias/prova_beta_3f2_sublema_U_v2.md`
- `teorias/auditoria_independente_definicao_3_10_U_v1.md`
