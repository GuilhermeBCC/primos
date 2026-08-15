# Prova Beta da Identidade J = 2u

> **Atualizacao 2026-06-30:** o sublema hipergeometrico `U=B(-1)(J(B,B)^2+1)` foi demonstrado em R3 e auditado pela Definicao 3.10. A cadeia global permanece beta porque as passagens Selberg/fibras anteriores ainda precisam de auditoria formal consolidada. Ver `teorias/prova_3f2_sublema_U_v2.md`.

## Autor

Guilherme Farias Lima

## Status

Nota de prova beta / identidade auxiliar ainda nao demonstrada formalmente.

## Nivel de Rigor

R1.

## Resumo

Esta nota isola a identidade auxiliar:

```txt
J(p) = sum_{x,y in F_p} chi(x(x-1)y(y-1)(x-y)) = 2u,
```

onde `p == 1 mod 4`, `p=a^2+b^2`, `a` impar, `b` par, e:

```txt
u = a^2 - b^2.
```

Esta identidade aparece na reparametrizacao da orbita corretiva 3 de `c_3(Gamma)`.

## Problema

A orbita corretiva 3 reduz, apos preservar as restricoes `chi(f)^2`, a:

```txt
representante = -4 - 2u
orbita = -12 - 6u.
```

O nucleo sem borda e:

```txt
J = sum_{x,y} chi(x(x-1)y(y-1)(x-y)).
```

O objetivo e provar `J=2u` por uma identidade classica de somas de Jacobi/Jacobsthal.

## Hipotese Central

A soma `J` e um avatar de uma soma de Jacobsthal de ordem 4. O valor `2u` sugere que ela esta ligada ao parametro `u=a^2-b^2` dos numeros ciclotomicos de ordem 4, nao a um momento vertical novo.

## Desenvolvimento

Reescreva `J` agrupando por `y=v`:

```txt
J
= sum_v chi(v(v-1)) sum_x chi(x(x-1)(x-v)).
```

Pela definicao:

```txt
a_v = - sum_x chi(x(x-1)(x-v)).
```

Logo:

```txt
J = - sum_v chi(v(v-1)) a_v.
```

Assim, `J=2u` e equivalente ao momento linear torcido:

```txt
sum_v chi(v(v-1)) a_v = -2u.
```

## Validacao Computacional

Arquivo:

```txt
validacoes/validacao_identidade_j_2u.py
```

Resultado:

```txt
resultados/validacao_identidade_j_2u.txt
```

Status: `PASSOU`.

O teste validou dois caminhos:

```txt
J_direto = sum_{x,y} chi(x(x-1)y(y-1)(x-y))
J_legendre = -sum_v chi(v(v-1))a_v
```

e confirmou:

```txt
J_direto = J_legendre = 2u
```

para primos `p == 1 mod 4` de `5` ate `241` na amostra testada.

## Red Team

**Possivel contraexemplo:** a igualdade poderia depender da convencao de `u`.

**Resposta:** a validacao usa `p=a^2+b^2`, `a` impar e `b` par. Alterar essa convencao muda o sinal esperado.

**Risco de artefato:** `J` pode parecer momento de Legendre, mas o valor `2u` indica uma soma ciclotomica classica.

**Conclusao:** manter como identidade auxiliar beta, nao como descoberta.

## Evidencia Formal

Demonstracao completa: nao.

Reducao formal ja obtida:

```txt
J = -sum_v chi(v(v-1))a_v.
```

Identidade pendente:

```txt
sum_v chi(v(v-1))a_v = -2u.
```

## Caminho de Prova Sugerido

1. Expressar `a_v` como soma cubica de Legendre.
2. Trocar as somas em `v` e `x`.
3. Identificar a soma resultante como uma soma de Jacobi/Jacobsthal de ordem 4.
4. Usar a normalizacao classica para `p=a^2+b^2`, `a` impar, `b` par.
5. Comparar com Katre-Rajwade 1987, onde `u` aparece na resolucao de ambiguidade de sinal de ordem 4/Jacobsthal.

## Ancora de Precedencia em Katre-Rajwade 1987

Foi criada uma transcricao seletiva:

```txt
referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md
```

Ponto relevante: Katre-Rajwade 1987 trabalham com `q=p^n == 1 mod 4` e parametros:

```txt
q = s^2 + t^2,  s == 1 mod 4.
```

Quando `p == 1 mod 4` e `q=p^2`, a formula deles para `s` implica:

```txt
s = s0^2 - t0^2.
```

Isto tem a mesma forma do parametro do lab:

```txt
u = a^2 - b^2.
```

A mesma referencia define a soma de Jacobsthal:

```txt
Phi_2(a;q) = sum_x chi(x(x^2+a)).
```

Interpretacao: isso e precedencia forte para o aparecimento de parametros do tipo `u` em somas de Jacobsthal de ordem 4. Ainda nao e prova de que `J` coincide com uma `Phi_2` especifica.

## Comparacao Computacional com Phi_2 em F_{p^2}

Foi criada uma validacao direta da soma de Jacobsthal:

```txt
Phi_2(a;q) = sum_x chi_q(x(x^2+a))
```

no corpo `F_{p^2}`.

Arquivo:

```txt
validacoes/validacao_j_vs_phi2_p2.py
```

Resultado:

```txt
resultados/validacao_j_vs_phi2_p2.txt
```

Status: `PASSOU`.

O teste escolhe representantes das classes multiplicativas:

```txt
fourth
square_nonfourth
nonsquare
```

e calcula `Phi_2` para cada uma. Para os primos testados, observou:

```txt
Phi_2(square_nonfourth; p^2) = 2u = J(p).
```

Tambem apareceu:

```txt
Phi_2(fourth; p^2) = -2u.
```

Interpretacao R1: isto transforma a precedencia estrutural em uma comparacao computacional direta. Ainda nao constroi um isomorfismo formal entre a soma `J` sobre `F_p^2` e uma soma `Phi_2(a;p^2)`, mas identifica a classe correta em `F_{p^2}`: quadrado que nao e quarta potencia.

## Reducao por Soma de Jacobi Quartica

Seja `rho` um caractere quartico de `F_p^*`, com:

```txt
rho^2 = chi.
```

A validacao computacional indica a identidade intermediaria:

```txt
J(p) = J(rho,rho)^2 + conjugado(J(rho,rho)^2)
     = 2 Re(J(rho,rho)^2).
```

Como a normalizacao classica de ordem 4 escreve:

```txt
J(rho,rho) = A + Bi,
```

com:

```txt
A^2 + B^2 = p,
```

temos:

```txt
2 Re(J(rho,rho)^2) = 2(A^2 - B^2).
```

Na convencao usada pelo lab, isto e exatamente:

```txt
2u = 2(a^2-b^2).
```

Validacao:

```txt
validacoes/validacao_j_quartic_jacobi.py
resultados/validacao_j_quartic_jacobi.txt
```

Status: `PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.

Interpretacao R1: esta e uma reducao mais limpa que a comparacao por `F_{p^2}`. Ela identifica a combinacao exata de soma de Jacobi quartica que produz `J=2u`. O passo ainda pendente e demonstrar formalmente:

```txt
sum_{x,y} chi(x(x-1)y(y-1)(x-y))
= J(rho,rho)^2 + conjugado(J(rho,rho)^2).
```

Uma prova desse passo, somada a avaliacao classica de `J(rho,rho)`, fecharia a identidade auxiliar `J=2u` em nivel formal.

## Ponte Global Separavel e Red Team

A combinacao quartica acima pode ser separada em uma soma bidimensional sem o fator diagonal `x-y`:

```txt
S4 = sum_{x,y in F_p} rho(x(1-x)y(1-y)).
```

Como a soma e separavel:

```txt
S4
= (sum_x rho(x(1-x)))^2
= J(rho,rho)^2.
```

A validacao computacional indica a ponte global:

```txt
sum_{x,y} chi(x(x-1)y(y-1)(x-y))
= S4 + conjugado(S4).
```

ou seja:

```txt
J = 2 Re(S4) = 2 Re(J(rho,rho)^2).
```

Validacao:

```txt
validacoes/validacao_ponte_quartica_global_j.py
resultados/validacao_ponte_quartica_global_j.txt
```

Status: `PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113`.

Red team importante: a validacao tambem testa uma prova candidata mais forte, linha a linha em `x`, e encontra contraexemplos. Portanto, o caminho formal correto nao deve tentar provar:

```txt
chi(x(1-x)) sum_y chi(y(1-y)(x-y))
= 2 Re(rho(x(1-x)) J(rho,rho))
```

para cada `x`. Essa igualdade e falsa em geral. O cancelamento que remove o fator `x-y` deve ocorrer apenas apos somar globalmente em `x,y`.

## Red Team dos Caminhos Locais

Foi criado um red team especifico para evitar tres provas locais falsas:

```txt
validacoes/validacao_red_team_ponte_global_j.py
resultados/validacao_red_team_ponte_global_j.txt
```

O teste confirma, para `p = 13, 17, 29, 37, 41, 53, 61, 73`:

1. a ponte global `J=S4+conjugado(S4)` continua passando;
2. a igualdade por fibra em `x` falha, embora a soma dos erros por fibra seja zero;
3. a igualdade por diagonal `d=x-y` falha, embora a soma dos erros por diagonal seja zero;
4. o erro por fibra e simetrico por `x -> 1-x`, nao anti-simetrico.

Consequencia metodologica: uma prova formal deve explicar uma ortogonalidade/cancelamento global dos erros locais. Nao basta particionar por fibras, diagonais ou pela involucao `x -> 1-x`.

## Rota Fourier-Gauss para a Prova Global

Uma forma mais estrutural de atacar a ponte global e expandir o fator diagonal por Fourier aditivo. Fixe um caractere aditivo nao trivial `psi` e escreva:

```txt
G(chi) = sum_t chi(t) psi(t).
```

Para `z in F_p`, vale a expansao usual:

```txt
chi(z) = G(chi)^(-1) sum_{t != 0} chi(t) psi(tz).
```

Defina:

```txt
H(t) = sum_x chi(x(1-x)) psi(tx).
```

Substituindo a expansao de `chi(x-y)` em:

```txt
J = sum_{x,y} chi(x(1-x)y(1-y)(x-y)),
```

obtemos a identidade formal:

```txt
J = G(chi)^(-1) sum_{t != 0} chi(t) H(t)H(-t).
```

Foi criada a validacao:

```txt
validacoes/validacao_rota_fourier_ponte_j.py
resultados/validacao_rota_fourier_ponte_j.txt
```

Status: `PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97`.

Interpretacao R1: a etapa Fourier em si e uma identidade padrao de Gauss. O ponto ainda nao demonstrado e a avaliacao global:

```txt
G(chi)^(-1) sum_{t != 0} chi(t) H(t)H(-t)
= 2 Re(J(rho,rho)^2).
```

Essa e agora a forma preferida do problema, pois evita as particoes locais refutadas. O proximo passo deve ser avaliar `H(t)` ou a soma ponderada em `t` por Hasse-Davenport, Greene hypergeometric sums ou identidades classicas de Jacobi.

## Reducao Multiplicativa de H(t)

A etapa Fourier pode ser reduzida mais uma vez por transformada multiplicativa. Para `t != 0`, a inversao multiplicativa do caractere aditivo da:

```txt
psi(tx)
= 1/(p-1) sum_A G(A^{-1}) A(tx),
```

onde `A` percorre os caracteres multiplicativos de `F_p^*`. Logo:

```txt
H(t)
= 1/(p-1) sum_A G(A^{-1}) A(t) J(chi A, chi).
```

Substituindo em:

```txt
J = G(chi)^(-1) sum_{t != 0} chi(t)H(t)H(-t),
```

e usando ortogonalidade multiplicativa em `t`, obtemos uma soma unidimensional. Se `B = chi A^{-1}`, entao:

```txt
J
= 1/((p-1)G(chi))
   sum_A
     G(A^{-1})G(B^{-1})
     J(chi A, chi)J(chi B, chi)
     B(-1),

B = chi A^{-1}.
```

Foi criada a validacao:

```txt
validacoes/validacao_reducao_multiplicativa_Ht.py
resultados/validacao_reducao_multiplicativa_Ht.txt
```

Status: `PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61`.

Interpretacao R1: esta reducao remove as variaveis livres `x,y,t`; o problema restante e avaliar a soma unidimensional de produtos de Gauss e Jacobi e provar que ela colapsa para:

```txt
2 Re(J(rho,rho)^2).
```

Esta e uma forma adequada para aplicar Hasse-Davenport ou identidades de produto de Jacobi. Ainda nao e prova final, pois a validacao usa numeros complexos aproximados e nao simplifica simbolicamente a soma em `A`.

## Red Team: A Soma em A Nao e Esparsa Quartica

Uma hipotese tentadora apos a reducao multiplicativa seria que apenas caracteres quarticos contribuem de forma relevante. Essa leitura foi testada e refutada.

Validacao:

```txt
validacoes/validacao_red_team_soma_A_nao_esparsa.py
resultados/validacao_red_team_soma_A_nao_esparsa.txt
```

Resultado: `PASSOU` como red team para `p = 13, 17, 29, 37, 41, 53, 61, 73`.

O teste mostra que, apos a normalizacao da soma em `A`:

```txt
A = 1 e A = chi: modulo 1/(p-1)
demais caracteres: modulo p^(3/2)/(p-1)
```

e existem muitos caracteres nao quarticos com contribuicao grande. Portanto, o colapso para:

```txt
J(rho,rho)^2 + conjugado(J(rho,rho)^2)
```

nao vem de suporte esparso nos caracteres quarticos. Ele deve vir de cancelamento global de fases na soma de todos os caracteres.

## Involucao Natural da Soma em A

Na soma unidimensional, para cada caractere `A` aparece naturalmente:

```txt
B = chi A^{-1}.
```

O termo:

```txt
T(A)
= G(A^{-1})G(B^{-1})J(chi A,chi)J(chi B,chi)B(-1)/((p-1)G(chi))
```

e simetrico em `A` e `B`. Foi criada a validacao:

```txt
validacoes/validacao_involucao_soma_A.py
resultados/validacao_involucao_soma_A.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73`.

Resultado:

```txt
T(A) = T(chi A^{-1})
```

dentro do erro numerico. Isto reduz a soma em `A` por orbitas da involucao `A -> chi A^{-1}`.

Red team: os pares nao sao, em geral, pares conjugados. As somas de orbitas ainda possuem parte imaginaria grande. Portanto, essa involucao reduz o numero de termos, mas nao explica sozinha o valor real final nem o colapso para `J(rho,rho)^2 + conjugado`.

## Grupo de Conjugacao e Involucao

A proxima simetria natural combina:

```txt
A -> A^{-1}
A -> chi A^{-1}
```

Em indices multiplicativos `k mod p-1`, isto e:

```txt
k -> -k
k -> chi-k.
```

Foi criada a validacao:

```txt
validacoes/validacao_grupo_conjugacao_soma_A.py
resultados/validacao_grupo_conjugacao_soma_A.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73`.

Resultado: as orbitas do grupo gerado por essas duas involucoes tem tamanhos `2` ou `4`, e a soma de `T(A)` em cada orbita e real dentro do erro numerico.

Interpretacao R1: essa simetria explica a realidade da soma por orbitas. O que ainda falta e avaliar as contribuicoes reais dessas orbitas e provar que sua soma total e:

```txt
J(rho,rho)^2 + conjugado(J(rho,rho)^2).
```

## Perfil dos Valores Reais por Orbita

Foi criada uma validacao para medir as somas reais por orbita do grupo conjugacao-involucao:

```txt
validacoes/validacao_perfil_valores_orbitas_A.py
resultados/validacao_perfil_valores_orbitas_A.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53`.

O red team testou duas simplificacoes:

1. os valores dependem apenas do tamanho da orbita;
2. as orbitas excepcionais de tamanho 2 dominam a soma.

Ambas falham. As orbitas de tamanho 4 possuem valores reais muito variados, e a contribuicao generica e relevante. Exemplo registrado para `p=29`:

```txt
excepcional = 4.571429
generico    = 37.428571
range_tam4  = 41.325605
```

Conclusao R1: a prova ainda precisa de uma identidade de fase/traco para as orbitas genericas. Classificar por tamanho de orbita ou isolar orbitas excepcionais nao basta.

## Conjugacao Termo a Termo

Foi validada a simetria:

```txt
T(A^{-1}) = conjugado(T(A)).
```

Arquivo:

```txt
validacoes/validacao_conjugacao_termos_A.py
resultados/validacao_conjugacao_termos_A.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73`.

Consequencia: se a orbita generica tem os quatro termos:

```txt
A, A^{-1}, chi A^{-1}, chi A,
```

entao sua contribuicao e:

```txt
4 Re(T(A)).
```

Isto explica a fase imaginaria das orbitas genericas. O problema formal restante fica mais preciso: avaliar `Re(T(A))` e somar esses valores reais nas orbitas genericas, alem dos termos excepcionais.

## Unidade de Fase para Re(T(A))

Para termos genericos, ja foi observado que:

```txt
|T(A)| = p^(3/2)/(p-1).
```

Defina:

```txt
U(A) = T(A) / |T(A)|.
```

Foi criada a validacao:

```txt
validacoes/validacao_unidade_fase_ReTA.py
resultados/validacao_unidade_fase_ReTA.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73`.

Conclusao R1:

```txt
orbita_generica(A) = 4 p^(3/2)/(p-1) Re(U(A)).
```

O red team tambem mostrou que `U(A)` nao e, em geral, uma raiz da unidade simples de ordem `p-1`. Portanto, `Re(T(A))` deve ser tratado como traco real de uma unidade de fase de Jacobi/Gauss, nao como avaliacao elementar de caractere.

## Decomposicao Explícita de U(A)

Para `A` generico e `B=chi A^{-1}`, foi validado que:

```txt
U(A)
= gamma(A^{-1}) gamma(B^{-1})
  j(chi A, chi) j(chi B, chi)
  B(-1) / gamma(chi),
```

onde:

```txt
gamma(C) = G(C)/sqrt(p)
j(C,D) = J(C,D)/sqrt(p)
```

nos casos em que os caracteres envolvidos sao nao triviais. A validacao:

```txt
validacoes/validacao_decomposicao_fase_UA.py
resultados/validacao_decomposicao_fase_UA.txt
```

passou para `p = 13, 17, 29, 37, 41, 53, 61, 73`.

Interpretacao R1: o alvo formal agora e uma identidade de traco para o produto normalizado de fases acima. Essa forma e adequada para aplicar Hasse-Davenport ou formulas de produto de Jacobi.

## Simplificacao de U(A) por Gauss Sums

Aplicando a identidade:

```txt
J(C,D)=G(C)G(D)/G(CD)
```

na decomposicao de `U(A)`, e usando:

```txt
B = chi A^{-1}
B^{-1} = chi A
chi B = A^{-1},
```

obtemos, para `A` generico:

```txt
U(A)
= G(A^{-1})^2 G(chi A)^2 G(chi) B(-1)
  / (G(A)G(B)p^(3/2)).
```

Validacao:

```txt
validacoes/validacao_simplificacao_UA_por_gauss.py
resultados/validacao_simplificacao_UA_por_gauss.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73`.

Interpretacao R1: a fase `U(A)` pode ser estudada inteiramente como produto/razao de somas de Gauss. O proximo passo formal e aplicar Hasse-Davenport ou identidades de produto de Gauss para avaliar o traco real de `U(A)` em orbitas.

## Reflexao de Gauss e Par Misto

A expressao somente em Gauss sums ainda pode ser reduzida por reflexao:

```txt
G(C)G(C^{-1}) = C(-1)p.
```

Como:

```txt
B = chi A^{-1}
B^{-1} = chi A,
```

temos:

```txt
G(A)G(A^{-1}) = A(-1)p
G(B)G(B^{-1}) = B(-1)p.
```

Substituindo na forma:

```txt
U(A)
= G(A^{-1})^2 G(chi A)^2 G(chi) B(-1)
  / (G(A)G(B)p^(3/2)),
```

obtemos:

```txt
U(A) = gamma(chi) M(A)^3 / A(-1),
M(A) = gamma(A^{-1}) gamma(chi A).
```

Validacao:

```txt
validacoes/validacao_reflexao_gauss_mixed_pair_UA.py
resultados/validacao_reflexao_gauss_mixed_pair_UA.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97`.

Red team: a identidade quadratica de Hasse-Davenport foi validada como controle para pares da forma `G(C)G(chi C)`, mas a substituicao ingenua no par misto `G(A^{-1})G(chi A)` falha genericamente. Logo, o proximo alvo nao e aplicar Hasse-Davenport diretamente a `M(A)`, mas encontrar uma transformacao adicional, uma avaliacao orbital ou uma identidade especifica para esse par misto.

## Orbitas do Par Misto

Definindo:

```txt
V(A) = M(A)^3 / A(-1),
U(A) = gamma(chi)V(A),
M(A) = gamma(A^{-1})gamma(chi A),
```

a validacao orbital confirmou as simetrias:

```txt
M(chi A^{-1}) = M(A)
V(chi A^{-1}) = V(A)
V(A^{-1}) = conjugado(V(A)).
```

Consequentemente, as orbitas geradas por:

```txt
A -> A^{-1}
A -> chi A^{-1}
```

tem soma real em `V(A)`, e portanto tambem em `U(A)`.

Validacao:

```txt
validacoes/validacao_orbitas_par_misto_MA.py
resultados/validacao_orbitas_par_misto_MA.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97`.

Red team: os valores orbitais nao sao determinados apenas por tamanho da orbita, ordem de `A`, ordem de `A^2` ou classe quartica isolada. Isso bloqueia formulas rasas do tipo "valor orbital = funcao de ordem/classe". O alvo formal deve ser uma identidade para a soma orbital de `V(A)`, nao uma avaliacao individual simples de `M(A)`.

## Parametrizacao Trigonometrica da Soma Orbital

Escrevendo:

```txt
M(A) = exp(i theta_A),
A(-1) = exp(i epsilon_A),  epsilon_A em {0, pi},
V(A) = M(A)^3 / A(-1),
```

a soma orbital fica:

```txt
S_orb(A) = |Orb(A)| Re(V(A))
         = |Orb(A)| cos(3 theta_A - epsilon_A).
```

Validacao:

```txt
validacoes/validacao_parametrizacao_trig_orbital_VA.py
resultados/validacao_parametrizacao_trig_orbital_VA.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97`.

Red team: fases isoladas de `gamma(A^{-1})` ou `gamma(chi A)` nao explicam a soma orbital. A fase relevante e a fase mista:

```txt
theta_A = arg(gamma(A^{-1})gamma(chi A)).
```

Interpretacao R1: a soma orbital foi reduzida a uma forma trigonometrica exata, mas isso ainda nao e uma avaliacao fechada. O objeto dificil foi deslocado para `theta_A`.

## Momento Cubico Global das Fases Mistas

A parametrizacao orbital permite reescrever a parte generica da soma em `A` como um momento cubico global. Para:

```txt
V(A) = M(A)^3/A(-1),
M(A) = gamma(A^{-1})gamma(chi A),
```

a identidade validada e:

```txt
J = T(1) + T(chi)
    + p^(3/2)/(p-1) gamma(chi) sum_{A != 1,chi} V(A).
```

Os dois termos excepcionais satisfazem:

```txt
T(1) + T(chi) = -2/(p-1).
```

Sublema dos excepcionais. Com caracteres multiplicativos estendidos por zero:

```txt
G(1) = -1
chi(-1) = 1, pois p == 1 mod 4
J(chi,chi) = -1
J(1,chi) = -1.
```

Para `A=1`, temos `B=chi`; para `A=chi`, temos `B=1`. Substituindo na formula de `T(A)`:

```txt
T(A)=G(A^{-1})G(B^{-1})J(chi A,chi)J(chi B,chi)B(-1)
     /((p-1)G(chi)),
```

obtemos:

```txt
T(1) = -1/(p-1)
T(chi) = -1/(p-1).
```

Validacao do sublema:

```txt
validacoes/validacao_sublema_excepcionais_T1_Tchi.py
resultados/validacao_sublema_excepcionais_T1_Tchi.txt
```

Como `J=2u`, a parte generica equivale a:

```txt
p^(3/2)/(p-1) gamma(chi) sum_{A != 1,chi} V(A)
= 2u + 2/(p-1).
```

Validacao:

```txt
validacoes/validacao_momento_cubico_global_VA.py
resultados/validacao_momento_cubico_global_VA.txt
```

Status: `PASSOU` para `p = 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113`.

Interpretacao R1: a prova pode mirar a avaliacao global de `sum V(A)`, em vez de tentar fechar `arg M(A)` termo a termo. O sublema excepcional ja tem derivacao curta por identidades padrao de Gauss/Jacobi; o bloco aberto e a parte generica.

## Expansao Ortogonal da Parte Generica

Como:

```txt
V(A)=p^{-3}G(A^{-1})^3G(chi A)^3A(-1),
```

a soma em todos os caracteres `A` pode ser expandida por ortogonalidade multiplicativa. Escrevendo:

```txt
G(A^{-1})^3 = sum_{x1,x2,x3 != 0} A^{-1}(x1x2x3) psi(x1+x2+x3)
G(chi A)^3 = sum_{y1,y2,y3 != 0} chi(y1y2y3)A(y1y2y3) psi(y1+y2+y3),
```

e usando `A(-1)`, a soma em `A` impoe a restricao:

```txt
x1 x2 x3 = - y1 y2 y3.
```

Assim:

```txt
sum_A V(A)
= (p-1)/p^3
  sum_{x_i,y_i != 0, x1x2x3=-y1y2y3}
    chi(y1y2y3) psi(x1+x2+x3+y1+y2+y3).
```

Removendo os dois termos `A=1,chi`, recuperamos a parte generica:

```txt
p^(3/2)/(p-1) gamma(chi) sum_{A != 1,chi} V(A)
= 2u + 2/(p-1).
```

Validacao:

```txt
validacoes/validacao_expansao_ortogonal_sumVA.py
resultados/validacao_expansao_ortogonal_sumVA.txt
```

Status: `PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73`.

Interpretacao R1: o problema agora foi convertido para uma soma restrita por produto em seis variaveis. Ainda nao e uma avaliacao fechada, mas a dependencia de fases individuais foi removida.

## Reducao Torica da Soma Generica

Na expansao ortogonal, aplique a mudanca de variaveis:

```txt
y_i = -x_i t_i.
```

A restricao:

```txt
x1 x2 x3 = - y1 y2 y3
```

passa a ser:

```txt
t1 t2 t3 = 1.
```

Como `p == 1 mod 4`, temos `chi(-1)=1`, logo:

```txt
chi(y1 y2 y3) = chi(x1 x2 x3).
```

Para `t_i` fixo, a soma em cada `x_i` e:

```txt
sum_{x != 0} chi(x) psi(x(1-t_i))
= 0, se t_i = 1,
= chi(1-t_i) G(chi), se t_i != 1.
```

Portanto:

```txt
sum_A V(A)
= (p-1)G(chi)^3/p^3
  sum_{t1,t2 != 0, t3=(t1t2)^-1, t_i != 1}
    chi((1-t1)(1-t2)(1-t3)).
```

Validacao:

```txt
validacoes/validacao_reducao_torica_sumVA.py
resultados/validacao_reducao_torica_sumVA.txt
```

Status: `PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137`.

Interpretacao R1: a soma de seis variaveis colapsa para uma soma torica dupla de Legendre. Isso ainda nao fecha `J=2u`; o novo alvo e avaliar ou identificar geometricamente:

```txt
Q(p)=sum_{t1,t2 != 0, t3=(t1t2)^-1, t_i != 1}
       chi((1-t1)(1-t2)(1-t3)).
```

## Identificacao de Q(p) por Fibras de Legendre

Escrevendo `a=t1`, `b=t2` e `t3=(ab)^-1`, temos:

```txt
1 - (ab)^-1 = (ab-1)/(ab).
```

Como `chi(z^-1)=chi(z)` para `z != 0`, segue:

```txt
chi((1-a)(1-b)(1-(ab)^-1))
= chi(a(1-a)b(1-b)(ab-1)).
```

Os casos excluidos `a=0`, `b=0`, `a=1`, `b=1` e `ab=1` viram zeros do polinomio. Portanto a soma restrita se estende para:

```txt
Q(p)=sum_{a,b in F_p} chi(a(1-a)b(1-b)(ab-1)).
```

Fibrando em `a`:

```txt
Q(p)=sum_a chi(a(1-a)) sum_b chi(b(1-b)(ab-1)).
```

Para `a != 0`, a fibra interna e uma curva de Legendre. De fato:

```txt
b(1-b)(ab-1) = -a b(b-1)(b-a^-1).
```

Com a normalizacao:

```txt
a_v = - sum_x chi(x(x-1)(x-v)),
```

obtemos:

```txt
sum_b chi(b(1-b)(ab-1)) = -chi(a) a_{a^-1}.
```

Como `p == 1 mod 4`, isso reduz:

```txt
Q(p)
= -sum_{a != 0} chi(a(1-a))chi(a)a_{a^-1}
= -sum_{a != 0} chi(1-a)a_{a^-1}.
```

Substituindo `v=a^-1`:

```txt
chi(1-a)=chi(1-v^-1)=chi((v-1)/v)=chi(v(v-1)).
```

Logo:

```txt
Q(p) = -sum_v chi(v(v-1)) a_v = J(p) = 2u.
```

Validacao:

```txt
validacoes/validacao_Qp_superficie_legendre.py
resultados/validacao_Qp_superficie_legendre.txt
```

Status: `PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.

Interpretacao R1/R2-beta: a reducao torica nao apenas simplifica a soma generica; ela retorna exatamente ao momento linear torcido de Legendre que define `J(p)`. Isso fecha um ciclo interno da derivacao, mas ainda deve ser revisado em forma de prova limpa e com normalizacoes de sinais auditadas.

## Red Team da Cadeia `sum_A V(A) -> Q(p) -> J(p)`

A cadeia nova foi auditada em:

```txt
red_team/red_team_cadeia_sumV_Qp_J.md
```

Conclusao da auditoria: o trecho:

```txt
sum_A V(A) -> Q(p) -> J(p)
```

passou na revisao de sinal, dominio e termos excepcionais. O sinal negativo em:

```txt
Q(p)=-sum_v chi(v(v-1))a_v
```

vem da normalizacao:

```txt
a_v=-sum_x chi(x(x-1)(x-v)).
```

A auditoria tambem conclui que a soma torica `Q(p)` nao deve ser tratada como objeto novo independente: ela e uma reparametrizacao do momento linear torcido `J(p)`.

Status: manter beta. Nao promover a R3 ate redigir a prova formal independente de `J(p)=2u`, com normalizacao de `J(rho,rho)`/Jacobsthal auditada contra a literatura primaria.

## Normalizacao Quartica de `J(rho,rho)`

Para a soma de Jacobi quartica:

```txt
J(rho,rho)=sum_x rho(x)rho(1-x)=A+Bi,
```

a normalizacao classica esperada e:

```txt
A^2+B^2=p,
A == -1 mod 4.
```

No lab, a representacao usada para `u` e:

```txt
p=a^2+b^2,  a > 0 impar,  b > 0 par,
u=a^2-b^2.
```

A auditoria computacional mostra que:

```txt
A = a,  se a == 3 mod 4,
A = -a, se a == 1 mod 4,
|B|=b.
```

Logo:

```txt
Re(J(rho,rho)^2)=A^2-B^2=a^2-b^2=u,
```

e portanto:

```txt
2Re(J(rho,rho)^2)=2u.
```

O sinal de `B` depende da escolha entre os dois caracteres quarticos conjugados; ele nao afeta `Re(J(rho,rho)^2)`.

Validacao:

```txt
validacoes/validacao_normalizacao_jacobi_quartica_A_mod4.py
resultados/validacao_normalizacao_jacobi_quartica_A_mod4.txt
```

Status: `PASSOU` para `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193, 197, 229, 233, 241`.

Interpretacao R1/R2-beta: a normalizacao interna agora esta compativel com a convencao classica `A == -1 mod 4`. Ainda falta transcrever/OCRar a formula primaria exata de Katre-Rajwade/Parnami que fixa a mesma normalizacao no texto historico.

## Prova Formal Beta Consolidada

Foi criada uma versao limpa da prova beta em:

```txt
teorias/prova_formal_beta_j_2u_v1.md
```

A proposicao registrada e:

```txt
J(p)=2u
```

sob o lema beta:

```txt
J(p)=2Re(J(rho,rho)^2).
```

A parte final da avaliacao e formal:

```txt
J(rho,rho)=A+Bi,
A^2+B^2=p,
A == -1 mod 4,
Re(J(rho,rho)^2)=A^2-B^2=u.
```

Status: R2-beta. A nota nao promove o resultado para R3 porque o lema global `J(p)=2Re(J(rho,rho)^2)` ainda precisa de demonstracao simbolica completa.

## Limitacoes

- Ainda falta a prova por referencia ou derivacao completa.
- O resultado vale no escopo `p == 1 mod 4`.
- A validacao computacional nao substitui uma prova geral.
- A reducao quartica isola a formula de Jacobi esperada, mas ainda falta expandir os caracteres quarticos e provar o cancelamento dos termos nao quadraticos.
- A ponte quartica e global; uma prova por fibras em `x` foi refutada pela validacao.
- A prova por diagonais `x-y=d` tambem foi refutada; o cancelamento e mais global que essas particoes naturais.
- A rota Fourier foi validada numericamente com complexos aproximados; a demonstracao final precisa ser escrita em somas de Gauss/Jacobi exatas.
- A reducao multiplicativa ainda deixa uma soma sobre todos os caracteres `A`; falta demonstrar o colapso para caracteres quarticos.
- O caminho "somente caracteres quarticos sobrevivem" foi refutado; a prova deve explicar cancelamento de fases de muitos termos.
- A involucao `A -> chi A^{-1}` reduz a soma, mas nao torna os pares reais; ainda resta cancelamento entre orbitas.
- O grupo gerado por `A -> A^{-1}` e `A -> chi A^{-1}` explica a realidade por orbitas, mas ainda nao avalia os valores reais dessas orbitas.
- Os valores reais por orbita nao dependem apenas do tamanho da orbita; falta uma identidade mais fina de fase/traco.
- A conjugacao termo a termo reduz orbitas genericas a `4 Re(T(A))`, mas ainda nao fornece formula fechada para `Re(T(A))`.
- A unidade de fase `U(A)` nao e raiz da unidade simples; a prova precisa lidar com fases de Jacobi/Gauss.
- A decomposicao de `U(A)` foi validada numericamente e simplificada por reflexao de Gauss, mas ainda nao ha avaliacao formal do traco real.
- A forma apenas em Gauss sums nao colapsa por Hasse-Davenport quadratico direto; falta uma identidade para o par misto.
- A reflexao de Gauss reduz `U(A)` ao cubo do par misto `M(A)=gamma(A^{-1})gamma(chi A)`, mas Hasse-Davenport quadratico nao se aplica diretamente a esse par.
- As orbitas do par misto sao reais, mas seus valores nao sao determinados por invariantes simples testados.
- A parametrizacao trigonometrica orbital e exata numericamente, mas ainda depende de `arg M(A)`; nao fecha `J=2u`.
- O momento cubico global foi validado numericamente; os termos excepcionais tem sublema curto, mas ainda falta derivacao formal da parte generica `sum V(A)`.
- A expansao ortogonal remove a fase individual, mas ainda deixa uma soma restrita de seis variaveis a ser reduzida.
- A reducao torica transforma a soma restrita em uma soma dupla `Q(p)` e a validacao por fibras mostra `Q(p)=J(p)=2u`; ainda falta transformar a cadeia inteira em prova formal revisada.
- O red team da cadeia `sum_A V(A) -> Q(p) -> J(p)` passou, mas mostrou que `Q(p)` nao e uma nova avaliacao independente; a ancora final ainda e `J(p)=2u`.
- A normalizacao `J(rho,rho)=A+Bi` foi validada com `A == -1 mod 4`, mas a checagem historica ainda e parcial porque os PDFs antigos seguem sem OCR confiavel.
- A prova formal beta consolidada fecha a avaliacao de `2Re(J(rho,rho)^2)`, mas ainda depende do lema global `J(p)=2Re(J(rho,rho)^2)`.
- O lema global foi isolado como sublema Selberg/Dixon candidato em `teorias/prova_beta_lema_global_selberg_dixon_j_v1.md`; a forma passou em validacao exata, mas ainda falta prova/citacao primaria.
- A passagem da Selberg total para o locus split foi formalizada condicionalmente em `teorias/prova_beta_split_selberg_j_v1.md`: se `Se_full=conjugado(J(rho,rho)^2)`, entao `J=2Re(J(rho,rho)^2)`.

## Proximos Testes

1. Buscar ou demonstrar a avaliacao Selberg total `sum_c mu(c)chi(c(0)c(1))rho(D(c))=conjugado(J(rho,rho)^2)`.
2. Fazer OCR/transcricao seletiva adicional de Katre-Rajwade/Parnami para ancorar textualmente `J(rho,rho)=A+Bi`.
3. Depois atacar a soma linear ponderada `sum_v peso(v)a_v=-2-2u`.

## Referencias

- `teorias/prova_beta_orbitas_corretivas_c3_gamma.md`
- `validacoes/validacao_identidade_j_2u.py`
- `resultados/validacao_identidade_j_2u.txt`
- `validacoes/validacao_j_vs_phi2_p2.py`
- `resultados/validacao_j_vs_phi2_p2.txt`
- `validacoes/validacao_j_quartic_jacobi.py`
- `resultados/validacao_j_quartic_jacobi.txt`
- `validacoes/validacao_ponte_quartica_global_j.py`
- `resultados/validacao_ponte_quartica_global_j.txt`
- `validacoes/validacao_red_team_ponte_global_j.py`
- `resultados/validacao_red_team_ponte_global_j.txt`
- `validacoes/validacao_rota_fourier_ponte_j.py`
- `resultados/validacao_rota_fourier_ponte_j.txt`
- `validacoes/validacao_reducao_multiplicativa_Ht.py`
- `resultados/validacao_reducao_multiplicativa_Ht.txt`
- `validacoes/validacao_red_team_soma_A_nao_esparsa.py`
- `resultados/validacao_red_team_soma_A_nao_esparsa.txt`
- `validacoes/validacao_involucao_soma_A.py`
- `resultados/validacao_involucao_soma_A.txt`
- `validacoes/validacao_grupo_conjugacao_soma_A.py`
- `resultados/validacao_grupo_conjugacao_soma_A.txt`
- `validacoes/validacao_perfil_valores_orbitas_A.py`
- `resultados/validacao_perfil_valores_orbitas_A.txt`
- `validacoes/validacao_conjugacao_termos_A.py`
- `resultados/validacao_conjugacao_termos_A.txt`
- `validacoes/validacao_unidade_fase_ReTA.py`
- `resultados/validacao_unidade_fase_ReTA.txt`
- `validacoes/validacao_decomposicao_fase_UA.py`
- `resultados/validacao_decomposicao_fase_UA.txt`
- `validacoes/validacao_simplificacao_UA_por_gauss.py`
- `resultados/validacao_simplificacao_UA_por_gauss.txt`
- `validacoes/validacao_reflexao_gauss_mixed_pair_UA.py`
- `resultados/validacao_reflexao_gauss_mixed_pair_UA.txt`
- `validacoes/validacao_orbitas_par_misto_MA.py`
- `resultados/validacao_orbitas_par_misto_MA.txt`
- `validacoes/validacao_parametrizacao_trig_orbital_VA.py`
- `resultados/validacao_parametrizacao_trig_orbital_VA.txt`
- `validacoes/validacao_momento_cubico_global_VA.py`
- `resultados/validacao_momento_cubico_global_VA.txt`
- `validacoes/validacao_sublema_excepcionais_T1_Tchi.py`
- `resultados/validacao_sublema_excepcionais_T1_Tchi.txt`
- `validacoes/validacao_expansao_ortogonal_sumVA.py`
- `resultados/validacao_expansao_ortogonal_sumVA.txt`
- `validacoes/validacao_reducao_torica_sumVA.py`
- `resultados/validacao_reducao_torica_sumVA.txt`
- `validacoes/validacao_Qp_superficie_legendre.py`
- `resultados/validacao_Qp_superficie_legendre.txt`
- `red_team/red_team_cadeia_sumV_Qp_J.md`
- `validacoes/validacao_normalizacao_jacobi_quartica_A_mod4.py`
- `resultados/validacao_normalizacao_jacobi_quartica_A_mod4.txt`
- `teorias/prova_formal_beta_j_2u_v1.md`
- `teorias/prova_beta_lema_global_selberg_dixon_j_v1.md`
- `validacoes/validacao_sublema_selberg_dixon_j.py`
- `resultados/validacao_sublema_selberg_dixon_j.txt`
- `teorias/prova_beta_split_selberg_j_v1.md`
- `validacoes/validacao_decomposicao_split_irred_selberg_j.py`
- `resultados/validacao_decomposicao_split_irred_selberg_j.txt`
- `referencias/TRANSCRICAO_KATRE_RAJWADE_1987_JACOBSTHAL_ORDEM4.md`
- `referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf`
- `referencias/PRECEDENCIA_C5_T5.md`
