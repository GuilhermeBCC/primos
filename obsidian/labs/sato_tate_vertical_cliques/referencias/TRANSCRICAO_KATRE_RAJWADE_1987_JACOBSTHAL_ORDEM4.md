# Transcricao Seletiva - Katre-Rajwade 1987, Jacobsthal de Ordem 4

## Autor da Frente

Guilherme Farias Lima

## Status

Transcricao seletiva / apoio de precedencia. Nao prova a identidade interna `J=2u`.

## Referencia

S. A. Katre, A. R. Rajwade, "Resolution of the sign ambiguity in the determination of the cyclotomic numbers of order 4 and the corresponding Jacobsthal sum", Mathematica Scandinavica 60 (1987), 52-62.

Arquivo local:

```txt
referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf
```

Paginas consultadas:

```txt
referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_01.png
referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_02.png
```

## Pontos Transcritos/Parafraseados

Na pagina 1, os autores declaram que tratam numeros ciclotomicos de ordem 4 para `q=p^n == 1 mod 4`.

Eles usam uma decomposicao:

```txt
q = s^2 + t^2,
```

com a normalizacao:

```txt
p nao divide s,
s == 1 mod 4.
```

Quando `p == 1 mod 4`, a pagina 2 registra que `s,t` para `q=p^n` sao obtidos a partir de `p=s0^2+t0^2`. Em particular, para `n=2`, a formula exibida implica:

```txt
s = s0^2 - t0^2.
```

No lab, para `p=a^2+b^2`, `a` impar e `b` par:

```txt
u = a^2 - b^2.
```

Portanto, a quantidade `u` do lab coincide com o parametro `s` de ordem 4 quando se olha a extensao quadratica `q=p^2`, ate a convencao de sinal de `s0`.

## Soma de Jacobsthal

Na pagina 2, os autores definem a soma de Jacobsthal correspondente como:

```txt
Phi_2(a;q) = sum_{x in F_q} chi( x(x^2+a) ),
```

para `a in F_q^*` e `q == 1 mod 4`.

Eles citam o resultado classico de Jacobsthal para `q=p`, `p == 1 mod 4`, no qual o valor de `Phi_2(a;p)` depende de a ser quarta potencia, quadrado nao quarta potencia, ou nao quadrado, em termos de `s0` e `t0`.

## Relevancia para J=2u

A identidade interna do lab e:

```txt
J(p) = sum_{x,y in F_p} chi(x(x-1)y(y-1)(x-y)) = 2u.
```

A validacao local tambem mostrou:

```txt
J(p) = -sum_v chi(v(v-1))a_v.
```

Esta transcricao nao prova que `J` e exatamente uma `Phi_2(a;q)` de Katre-Rajwade. O que ela estabelece como precedencia forte e:

1. somas de Jacobsthal de ordem 4 sao classicas;
2. seus valores sao expressos por parametros vindos de `q=s^2+t^2`;
3. para `q=p^2`, o parametro `s` tem a forma `s0^2-t0^2`, isto e, a mesma forma do `u` usado no lab.

## Conclusao

`J=2u` deve ser tratado como identidade auxiliar beta com precedente estrutural forte em Jacobsthal/cyclotomic numbers de ordem 4.

Ainda falta uma derivacao formal que transforme `J` numa soma de Jacobsthal ou Jacobi normalizada e explique o fator `2`.

## Auditoria Computacional Posterior da Normalizacao

Em 2026-06-19, o lab adicionou a validacao:

```txt
validacoes/validacao_normalizacao_jacobi_quartica_A_mod4.py
resultados/validacao_normalizacao_jacobi_quartica_A_mod4.txt
```

A validacao confirma, para a escolha computacional de caracter quartico, que:

```txt
J(rho,rho)=A+Bi,
A^2+B^2=p,
A == -1 mod 4.
```

Com `p=a^2+b^2`, `a` impar positivo e `b` par positivo, isso implica:

```txt
Re(J(rho,rho)^2)=A^2-B^2=a^2-b^2=u.
```

Limite: esta auditoria confirma a normalizacao internamente, mas nao substitui OCR/transcricao integral da formula classica em Katre-Rajwade/Parnami.

## Proximo Passo

Derivar diretamente:

```txt
J = -sum_v chi(v(v-1))a_v = 2u
```

a partir de uma soma de Jacobi/Jacobsthal, ou transcrever a formula exata em literatura classica que corresponda a este caso.
