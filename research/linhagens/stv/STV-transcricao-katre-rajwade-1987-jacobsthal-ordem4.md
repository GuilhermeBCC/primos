---
id: STV-transcricao-katre-rajwade-1987-jacobsthal-ordem4
tipo_documento: evidencia.fonte_secundaria
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md`
> - **digest da origem:** `99c4869b3d091c87…`
> - **o original declara:** *"Status: Transcricao seletiva + validacao local R1. Apoia a normalizacao quartica usada no lab, mas nao prova a identidade interna `J=2u`."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** documento de referência/compilação — agrega afirmações de terceiros; este rótulo não resume o conteúdo, cada sub-afirmação tem o próprio nível de verificação

---
# Transcricao Seletiva - Katre-Rajwade 1987, Jacobsthal de Ordem 4

## Autor da Frente

Guilherme Farias Lima

## Status

Transcricao seletiva + validacao local R1. Apoia a normalizacao quartica usada no lab, mas nao prova a identidade interna `J=2u`.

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
referencias/katre_rajwade_1987_scan_pages/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal_page_03.png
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

## Teorema 1 - Numeros ciclotomicos de ordem 4

Na pagina 1, os autores fixam:

```txt
q = p^n == 1 mod 4,
q = 1 + 4f,
v gerador de F_q^*.
```

Se `p == -1 mod 4`, tomam:

```txt
s = (-p)^(n/2),  t = 0.
```

Se `p == 1 mod 4`, escolhem `s,t` por:

```txt
q = s^2 + t^2,
p nao divide s,
s == 1 mod 4,
v^((q-1)/4) == s/t mod p.
```

Com essa normalizacao, os numeros ciclotomicos de ordem 4 correspondentes a `v` ficam determinados sem ambiguidade de sinal.

### Caso `f` par

Para `f` par, a tabela transcrita das paginas 1-2 e:

```txt
A = (0,0) = (q - 11 - 6s)/16
B = (0,1) = (1,0) = (3,3) = (q - 3 + 2s + 4t)/16
C = (0,2) = (2,0) = (2,2) = (q - 3 + 2s)/16
D = (0,3) = (3,0) = (1,1) = (q - 3 + 2s - 4t)/16
E = (1,2) = (2,1) = (1,3) = (3,1) = (2,3) = (3,2) = (q + 1 - 2s)/16
```

### Caso `f` impar

Para `f` impar, a tabela transcrita da pagina 2 e:

```txt
A = (0,0) = (2,0) = (2,2) = (q - 7 + 2s)/16
B = (0,1) = (1,3) = (3,2) = (q + 1 + 2s - 4t)/16
C = (0,2) = (q + 1 - 6s)/16
D = (0,3) = (1,2) = (3,1) = (q + 1 + 2s + 4t)/16
E = (1,0) = (1,1) = (2,1) = (2,3) = (3,0) = (3,3) = (q - 3 - 2s)/16
```

## Parametros `s,t` para `q=p^n`

Ainda na pagina 2, os autores registram que, para `p == 1 mod 4`, se:

```txt
p = s0^2 + t0^2,
s0 == 1 mod 4,
v^((q-1)/4) == s0/t0 mod p,
```

entao os parametros de `q=p^n` podem ser escritos por expansoes binomiais:

```txt
s = s0^n - binom(n,2)s0^(n-2)t0^2 + binom(n,4)s0^(n-4)t0^4 - ...
t = t0[binom(n,1)s0^(n-1) - binom(n,3)s0^(n-3)t0^2 + ...].
```

Para `n=2`, isso da:

```txt
s = s0^2 - t0^2.
```

Esta e a ponte direta com a quantidade `u=a^2-b^2` usada no lab.

## Soma de Jacobsthal

Na pagina 2, os autores definem a soma de Jacobsthal correspondente como:

```txt
Phi_2(a;q) = sum_{x in F_q} chi( x(x^2+a) ),
```

para `a in F_q^*` e `q == 1 mod 4`.

Eles citam o resultado classico de Jacobsthal para `q=p`, `p == 1 mod 4`, no qual o valor de `Phi_2(a;p)` depende de a ser quarta potencia, quadrado nao quarta potencia, ou nao quadrado, em termos de `s0` e `t0`.

## Teorema 2 - Resolucao da soma de Jacobsthal

Na pagina 3, os autores declaram que, para `q=p^n == 1 mod 4` e `a != 0`, a soma `Phi_2(a)` fica sem ambiguidade por:

```txt
Phi_2(a) = -2s,  se a e quarta potencia em F_q,
Phi_2(a) =  2s,  se a e quadrado mas nao quarta potencia em F_q,
Phi_2(a) =  2t,  se a nao e quadrado em F_q,
```

com `s,t` normalizados como acima; no caso em que `a` nao e quadrado, o sinal de `t` e fixado em termos de `a` por:

```txt
a^((q-1)/4) == s/t mod p.
```

Eles tambem dao a formulacao alternativa em termos de `s0,t0` para `q=p^n`, paralela as expansoes binomiais anteriores.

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

## Validacao Computacional da Transcricao

Em 2026-07-23, foi adicionada a validacao:

```txt
validacoes/validacao_katre_rajwade_ordem4.py
resultados/validacao_katre_rajwade_ordem4.txt
```

Ela verifica o caso `q=p` por contagem direta de numeros ciclotomicos:

```txt
(i,j) = #{x in C_i : x+1 in C_j},
C_i = <v^4>v^i.
```

Resultado: `PASSOU` para `p = 5,13,17,29,37,41,53,61,73,89,97,101`.

Limite: valida a leitura das tabelas no caso primo `q=p`, mas nao valida extensoes `p^n` nem transforma a soma interna do lab em `Phi_2`.

## Proximo Passo

Derivar diretamente:

```txt
J = -sum_v chi(v(v-1))a_v = 2u
```

a partir de uma soma de Jacobi/Jacobsthal, ou transcrever a formula exata em literatura classica que corresponda a este caso.
