---
id: STV-transcricao-katre-rajwade-1985-ordem5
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/TRANSCRICAO_KATRE_RAJWADE_1985_ORDEM5.md`
> - **digest da origem:** `65d485026617fa42…`
> - **o original declara:** *"Status: fichamento/transcricao seletiva R1."*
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
# Transcricao Seletiva - Katre-Rajwade 1985 Ordem 5

Autor intelectual da frente: Guilherme Farias Lima.

Status: fichamento/transcricao seletiva R1.

Fonte local:

```txt
referencias/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.pdf
referencias/katre_rajwade_1985_scan_pages/
```

Referencia:

```txt
S. A. Katre and A. R. Rajwade,
Complete solution of the cyclotomic problem in F_q for any prime modulus l,
q=p^alpha, p == 1 mod l,
Acta Arithmetica XLV (1985), 183-199.
```

## Objetivo da Transcricao

Verificar se a fonte contem precedencia direta ou equivalente para:

```txt
c_3(Gamma)=S_512/3072
K_5(P_p)=p(p-1)S_512/122880
```

com:

```txt
S_512=p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p).
```

## Resultado Curto

Nao ha precedente direto identificado nesta leitura seletiva.

A fonte resolve o problema ciclotomico de ordem `l`, e registra o caso `l=5`
em termos de numeros ciclotomicos `A_ij` e somas de Jacobi `J(i,j)`. Isso e
uma adjacencia forte, mas nao e a mesma afirmacao que contar `K_5(P_p)` ou
triangulos em `Gamma=N(0) cap N(1)` no grafo de Paley.

## Definicoes Extraidas

Para um gerador `gamma` de `F_q^*`, uma raiz `l`-esima complexa `zeta` e o
caracter `chi(gamma)=zeta`, a fonte define:

```txt
J(i,j)=sum_{v in F_q} chi^i(v) chi^j(v+1)
```

e:

```txt
A_ij = Card{v in F_q : chi(v)=zeta^i, chi(v+1)=zeta^j}.
```

A relacao estrutural registrada e:

```txt
sum_i sum_j zeta^(-ai-bj) J(i,j) = l^2 A_ab
```

e inversamente:

```txt
sum_i sum_j A_ij zeta^(ai+bj) = J(a,b).
```

Ou seja, conhecer as somas de Jacobi de ordem `l` determina os numeros
ciclotomicos de ordem `l`, e vice-versa.

## Teorema Principal Relevante

O teorema principal de Katre-Rajwade 1985 afirma que, para `p == 1 mod l`, as
condicoes diofantinas/arithmeticas sobre os coeficientes de:

```txt
H=sum_i a_i zeta^i
```

junto com a condicao nova que liga `gamma^((q-1)/l)` modulo `p`, determinam
univocamente `H=J(1,n)` para o gerador fixado `gamma`. Em seguida, os
coeficientes `a_i(n)` recuperam `A_ij`.

Forma operacional registrada para `a_0(n)=0`:

```txt
l^2 A_00 = q - 3l + 1 - sum_{n=1}^{l-2} sum_{k=1}^{l-1} a_k(n)
```

e:

```txt
l^2 A_ij = epsilon(i)+epsilon(j)+epsilon(i-j)
           + l sum_{n=1}^{l-2} a_{in+j}(n)
           + l^2 A_00,
```

com indices modulo `l` e:

```txt
epsilon(i)=0 se l divide i,
epsilon(i)=l se l nao divide i.
```

## Caso `l=5` Transcrito

Na introducao, a fonte relembra a forma de Dickson para ordem `5`:

```txt
16p = x^2 + 50u^2 + 50v^2 + 125w^2
xw = v^2 - 4uv - u^2
x == 1 mod 5.
```

Ela registra exemplos de numeros ciclotomicos:

```txt
A_00 = (p - 14 + 3x)/25
```

e:

```txt
A_01 = (4p - 16 - 3x + 50u + 25w)/100.
```

Na proposicao 2, a fonte da uma versao sem ambiguidade para `q=p^alpha`,
`p == 1 mod 5`, usando:

```txt
16q = X^2 + 50U^2 + 50V^2 + 125W^2
XW = V^2 - 4UV - U^2
X == 1 mod 5
p nao divide X^2 - 125W^2
```

com:

```txt
A = X^2 - 125W^2
B = 2XU - XV - 25VW
```

e a condicao de selecao do gerador:

```txt
gamma^((q-1)/5) == (A - 10B)/(A + 10B) mod p.
```

Para a solucao unica `(X,U,V,W)`, a fonte registra:

```txt
J(1,1)=1/4(-X+2U+4V+5W)zeta
      +1/4(-X+4U-2V-5W)zeta^2
      +1/4(-X-4U+2V-5W)zeta^3
      +1/4(-X-2U-4V+5W)zeta^4.
```

E exemplos de numeros ciclotomicos de ordem `5` associados ao gerador:

```txt
A_00 = (q - 14 + 3X)/25
```

```txt
A_01 = A_10 = A_44
     = (4q - 16 - 3X + 50V + 25W)/100.
```

## Comparacao com `K_5(P_p)` e `c_3(Gamma)`

### O que coincide conceitualmente

1. A fonte trabalha com numeros ciclotomicos e somas de Jacobi.
2. O lab tambem reescreve contagens de Paley por somas de caracteres.
3. A fonte fornece uma base historica para converter entre `A_ij` e `J(i,j)`.

### O que nao coincide diretamente

1. Katre-Rajwade 1985 exige `p == 1 mod 5` para ordem `5`; a formula do lab
   para `K_5(P_p)` esta no escopo `p == 1 mod 4`.
2. A ordem `5` da fonte e ordem multiplicativa de classes de quinta potencia;
   o `5` em `K_5(P_p)` e o numero de vertices da clique.
3. A fonte nao menciona `K_5(P_p)`, `c_3(Gamma)`, vizinhanca comum de uma
   aresta, triangulos em `Gamma`, `S_512` ou a combinacao `p,u_p,T5(p)`.
4. O caso `l=5` da fonte resolve numeros `A_ij` de ordem `5`, nao a contagem
   de cinco pontos arbitrarios com todas as diferencas quadraticas.

## Decisao de Precedencia

Classificacao atual:

```txt
precedencia_direta: nao encontrada nesta leitura seletiva
precedencia_parcial: sim, como linguagem ciclotomica/Jacobi de alta relevancia
risco_residual: medio
```

Motivo do risco residual: Dickson 1935, citado pela fonte, contem formulas
mais extensas para numeros ciclotomicos de ordem `5`. Mesmo que isso nao seja
diretamente `K_5(P_p)`, pode haver combinacoes de `A_ij` historicamente
conhecidas que precisem ser separadas do resultado do lab.

## Proximo Passo Recomendado

Buscar e fichar Dickson 1935, especialmente:

```txt
L. E. Dickson,
Cyclotomy, higher congruences, and Waring's problem,
American Journal of Mathematics 57 (1935), 391-424.
```

e:

```txt
L. E. Dickson,
Cyclotomy and trinomial congruences,
Transactions of the American Mathematical Society 37 (1935), 363-380.
```

Objetivo: confirmar se as formulas completas de ordem `5` citadas por
Katre-Rajwade ainda permanecem apenas em ciclotomia quintica, ou se alguma
combinacao historica se aproxima de `K_5/c_3(Gamma)`.
