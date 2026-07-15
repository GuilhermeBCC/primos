# Prova Beta da Soma Appell como Momento de Greene 2F1

## Autor

Guilherme Farias Lima

## Status

Reducao beta com referencia local. Nao promover para R3.

## Nivel de Rigor

R2-beta

## Resumo

A etapa anterior reduziu o sublema `U` a uma soma Appell:

```txt
U = sum_{x,y} B(x)chi(1-x)B(y)chi(1-y)B(1-xy),
```

onde `B=rho^-1` e `chi=B^2`.

Esta nota identifica a soma interna em `y` como uma funcao hipergeometrica finita de Greene:

```txt
sum_y B(y)chi(1-y)B(1-xy)
= p * 2F1(rho, B; rho | x)
```

para `x != 0`. Como o fator externo `B(x)` mata `x=0`, segue:

```txt
U = p * sum_x B(x)chi(1-x) 2F1(rho,B;rho | x).
```

O alvo final vira a avaliacao do momento:

```txt
p * sum_x B(x)chi(1-x) 2F1(rho,B;rho | x)
= B(-1)(J(B,B)^2 + 1).
```

## Referencia Local

Fuselier 2007, `referencias/fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.txt`, Theorem II.2.3, registra a forma de soma de caracteres de Greene para `2F1`.

Na notacao usada aqui:

```txt
2F1(A,D;C | x)
= eps(x) D*C(-1)/p * sum_y D(y) \bar{D}C(1-y)\bar{A}(1-xy).
```

## Hipotese

Escolhendo:

```txt
A = rho,
D = B = rho^-1,
C = rho,
```

o teorema de Greene deve reproduzir exatamente o kernel Appell interno.

## Predicao

Como:

```txt
D*C = 1,
\bar{D}C = chi,
\bar{A} = B,
```

para `x != 0` deve valer:

```txt
p * 2F1(rho,B;rho | x)
= sum_y B(y)chi(1-y)B(1-xy).
```

Portanto:

```txt
U = p * sum_x B(x)chi(1-x)2F1(rho,B;rho | x).
```

Atualizacao posterior: `teorias/prova_beta_3f2_especial_sublema_U_v1.md` identifica termo a termo:

```txt
U = p^2 * 3F2(chi,chi,chi;epsilon,B | 1)
```

e reduz a avaliacao a uma transformacao especial para o caso degenerado `3F2(epsilon,B,epsilon;chi,rho|1)`.

## Validacao Computacional

Arquivo:

```txt
validacoes/validacao_appell_para_greene_2f1.py
```

Resultado:

```txt
resultados/validacao_appell_para_greene_2f1.txt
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

**Hipotese avaliada:** a identificacao como `2F1` fecha a prova.

**Resultado:** nao fecha. Ela ancora a soma Appell numa definicao padrao de Greene, mas ainda falta avaliar o momento ponderado em `x`.

**Risco de artefato:** baixo para a identificacao, pois a validacao compara a soma Appell, o numerador do momento `2F1` e o alvo `B(-1)(J^2+1)` em 15 primos.

**Risco de normalizacao:** medio. A formula depende de interpretar corretamente as barras/conjugacoes de caracteres na transcricao OCR de Fuselier. A validacao confirma a escolha `A=C=rho`, `D=B`.

**Conclusao:** manter R2-beta. A proxima tarefa deve avaliar o momento de `2F1`, possivelmente com transformacoes de Greene ou com as transformacoes `3F2(1)` listadas por Dawsey-McCarthy.

## Limitacoes

- A prova final foi reduzida a uma transformacao especial entre dois valores `3F2(1)`, ainda nao demonstrada textualmente.
- A referencia local cobre `2F1`, nao uma formula pronta para o momento ponderado.
- A transcricao OCR de Fuselier tem caracteres degradados; a normalizacao deve ser conferida visualmente antes de citacao formal.

## Proximo Passo

Avaliar:

```txt
p * sum_x B(x)chi(1-x)2F1(rho,B;rho | x).
```

Rotas candidatas:

1. aplicar uma transformacao de Greene para trocar `x` por `1-x`;
2. converter o momento ponderado em uma `3F2(1)` e usar as transformacoes de Dawsey-McCarthy/Greene;
3. buscar diretamente a identidade no artigo original de Greene.
4. conferir a substituicao de parametros no Teorema 4.37 de Greene conforme `teorias/prova_beta_3f2_especial_sublema_U_v1.md`.

## Referencias Internas

- `teorias/prova_beta_reparam_appell_sublema_U_v1.md`
- `validacoes/validacao_appell_para_greene_2f1.py`
- `resultados/validacao_appell_para_greene_2f1.txt`
- `referencias/fuselier_2007_hypergeometric_finite_fields_modular_forms_elliptic_curves.txt`
- `teorias/prova_beta_3f2_especial_sublema_U_v1.md`
- `validacoes/validacao_3f2_especial_sublema_U.py`
- `resultados/validacao_3f2_especial_sublema_U.txt`
