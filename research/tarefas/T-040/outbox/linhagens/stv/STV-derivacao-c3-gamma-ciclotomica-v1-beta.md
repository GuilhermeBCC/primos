---
id: STV-derivacao-c3-gamma-ciclotomica-v1-beta
tipo_documento: sintese.nota_tecnica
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/derivacao_c3_gamma_ciclotomica_v1_beta.md`
> - **digest da origem:** `60746718cf8e847f…`
> - **o original declara:** *"Status: Hipotese tecnica / infraestrutura de precedencia."* · *"Nivel de Rigor: R1."*

---
# Derivacao Ciclotomica de c3(Gamma) v1 beta

## Autor

Guilherme Farias Lima

## Status

Hipotese tecnica / infraestrutura de precedencia.

## Nivel de Rigor

R1.

## Resumo

Esta nota separa a parte classica de `c_3(Gamma)` que pertence a linguagem de padroes quadraticos/cyclotomic numbers da parte que, na formula validada do lab, aparece como momento vertical de Legendre `T_5`.

O objetivo nao e promover uma descoberta. O objetivo e criar uma ponte auditavel entre:

1. numeros ciclotomicos e Jacobi sums da literatura;
2. contagens de padroes de diferencas quadraticas;
3. a formula beta validada para `c_3(Gamma)` via `T_5`.

## Problema

As referencias de Carlitz, Parnami-Agrawal-Rajwade e Katre-Rajwade mostram que contagens como

```txt
A_ij = #{v in F_q : chi(v)=zeta^i, chi(v+1)=zeta^j}
```

sao classicas e equivalentes a certos Jacobi sums.

Mas `c_3(Gamma)` nao conta apenas uma condicao de dois pontos. Ele conta triangulos no subgrafo induzido por:

```txt
Gamma = {v : chi(v)=1, chi(v-1)=1}.
```

Logo, para vertices `x,y,z`, a configuracao exige:

```txt
chi(x)=chi(x-1)=1
chi(y)=chi(y-1)=1
chi(z)=chi(z-1)=1
chi(x-y)=chi(x-z)=chi(y-z)=1
```

Isso e uma configuracao de diferencas quadraticas de cinco pontos fixando `0` e `1`, nao apenas um numero ciclotomico `A_ij`.

## Hipotese Central

Se `R(t)` e o indicador de quadrado nao nulo em `F_p`, entao:

```txt
R(t) = (chi(t) + chi(t)^2)/2
```

e

```txt
6 c_3(Gamma)
 = sum_{x,y,z in F_p}
   R(x)R(x-1)R(y)R(y-1)R(z)R(z-1)
   R(x-y)R(x-z)R(y-z).
```

O fator `6` aparece porque a soma conta triangulos ordenados. Os termos `R(x-y)`, `R(x-z)`, `R(y-z)` anulam automaticamente colisões.

## Predicao

Para primos `p == 1 mod 4`, a soma de indicadores acima deve coincidir exatamente com `6 c_3(Gamma)` contado diretamente.

## Criterio de Sucesso

A validacao passa se, para todos os primos testados:

```txt
ordered_indicator_sum / 6 = c3Gamma_direto = c3Gamma_formula_T5.
```

## Criterio de Fracasso

Refutar esta formalizacao se:

- a soma ordenada nao for divisivel por `6`;
- a contagem por indicadores diferir da contagem direta;
- a diferenca persistir apos corrigir convencao de `chi(0)` e `p == 1 mod 4`.

## Validacao Computacional

- Arquivo: `validacoes/validacao_c3_gamma_ciclotomica.py`
- Resultado: `resultados/validacao_c3_gamma_ciclotomica.txt`
- Status esperado: `PASSOU`
- Limite: valida identidade de indicadores, nao prova originalidade nem executa expansao simbolica completa dos `2^9` termos.

## Analise dos 512 Monomios

Como:

```txt
R(f) = (chi(f) + chi(f)^2)/2,
```

a expansao completa contem `2^9 = 512` monomios. Para auditar esses termos sem custo excessivo, foi criada uma analise por padroes de sinais dos 9 fatores:

```txt
x, x-1, y, y-1, z, z-1, x-y, x-z, y-z.
```

Arquivo:

```txt
validacoes/analise_expansao_c3_gamma_monomios.py
```

Resultado:

```txt
resultados/analise_expansao_c3_gamma_monomios.txt
```

Status: `PASSOU`.

Resumo observado para `p = 41, 53, 61, 73`:

- todos os 512 monomios foram nao nulos;
- a soma dos 512 monomios dividida por `512` recuperou exatamente a soma ordenada de indicadores;
- o termo constante domina numericamente, como esperado;
- aparecem monomios de grau alto com assinatura `vertex=4;pair=1`, `vertex=3;pair=3` e `vertex=6;pair=3` entre os maiores termos para alguns primos;
- nenhum bloco foi ainda identificado formalmente como `T_5`.

Interpretacao R1: a expansao numerica fornece um mapa para agrupamento, mas ainda nao substitui uma derivacao simbolica. O proximo passo e comparar grupos de monomios com a parte polinomial, Gaussianos/Jacobsthal, Jacobi sums classicos e o termo `T_5`.

## Comparacao com a Formula Fechada

Uma segunda analise ajustou, para cada assinatura `(vertex_degree, pair_degree)`, uma combinacao linear das features:

```txt
p^3, p^2, p, 1, u*p, u, T5.
```

Arquivo:

```txt
validacoes/analise_grupos_monomios_vs_t5.py
```

Resultado:

```txt
resultados/analise_grupos_monomios_vs_t5.txt
```

Status: `PASSOU` em amostra finita `p = 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.

O total dos 512 monomios ajustou exatamente:

```txt
p^3 - 54p^2 + 866p - 3579 + 12u*p - 228u + 15T5.
```

Isto coincide com:

```txt
3072 c_3(Gamma)
 = p^3 - 54p^2 + 866p - 3579 + 12u(p-19) + 15T5.
```

Na amostra finita, apenas tres assinaturas tiveram coeficiente de `T5` nao nulo:

```txt
vertex=4;pair=3: T5_coef=6
vertex=5;pair=2: T5_coef=6
vertex=6;pair=2: T5_coef=3
```

Somando os coeficientes: `6 + 6 + 3 = 15`, exatamente o coeficiente global de `T5`.

Interpretacao R1: o termo Legendre parece concentrado em grupos de monomios com muitos fatores de vertices e pares. Isso e uma pista forte para a derivacao simbolica, mas ainda nao e prova, pois o ajuste foi verificado em amostra finita.

## Validacao Direta do Bloco Candidato T5

Para reduzir o risco de que o ajuste por assinatura fosse apenas artefato de regressao, foi criada uma validacao direta do bloco candidato:

```txt
validacoes/validacao_bloco_t5_assinaturas.py
```

O script testa, em primos independentes ate `193`, se:

```txt
S_T5 := S(vertex=4;pair=3) + S(vertex=5;pair=2) + S(vertex=6;pair=2)
      = 15T5 - 42u - 84.
```

Tambem testa se o complemento dos 512 monomios fica sem `T5`:

```txt
S_complemento
 = p^3 - 54p^2 + 866p - 3495 + 12u*p - 186u.
```

Resultado:

```txt
resultados/validacao_bloco_t5_assinaturas.txt
status_global: PASSOU
```

Interpretacao R1: esta e uma evidencia experimental mais forte de que o bloco `T5` esta concentrado nessas tres assinaturas. Ainda nao e prova simbolica.

## Monomios Individuais Candidatos ao Bloco T5

Uma terceira analise ajustou cada um dos 512 monomios individualmente contra a mesma base:

```txt
p^3, p^2, p, 1, u*p, u, T5.
```

Arquivo:

```txt
validacoes/analise_monomios_individuais_vs_t5.py
```

Resultado:

```txt
resultados/analise_monomios_individuais_vs_t5.txt
```

Status: `PASSOU` na amostra finita `p = 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`.

Resultado principal:

- todos os 512 monomios ajustaram exatamente na base testada;
- exatamente 15 monomios tiveram coeficiente `T5` nao nulo;
- cada um desses 15 monomios teve coeficiente `T5=1`;
- a soma dos coeficientes e `15`, recuperando o termo global `15T5`.

Os 15 monomios candidatos sao:

```txt
x*y*y-1*z*z-1*x-y*x-z
x-1*y*y-1*z*z-1*x-y*x-z
x*x-1*y*y-1*z*z-1*x-y*x-z
x*x-1*y*z*z-1*x-y*y-z
x*x-1*y-1*z*z-1*x-y*y-z
x*x-1*y*y-1*z*z-1*x-y*y-z
x*x-1*y*y-1*z*x-z*y-z
x*x-1*y*y-1*z-1*x-z*y-z
x*x-1*y*y-1*z*z-1*x-z*y-z
x*x-1*y-1*z*x-y*x-z*y-z
x-1*y*y-1*z*x-y*x-z*y-z
x*x-1*y*z-1*x-y*x-z*y-z
x*y*y-1*z-1*x-y*x-z*y-z
x-1*y*z*z-1*x-y*x-z*y-z
x*y-1*z*z-1*x-y*x-z*y-z
```

Interpretacao R1: a prova simbolica agora pode focar nesses 15 termos, em vez de nos 512 monomios. A simetria por permutacao dos vertices `x,y,z` sugere que eles formam orbitas pequenas sob `S_3`, mas isso ainda precisa ser formalizado.

## Orbitas S3 dos 15 Monomios T5

Uma analise combinatoria agrupou os 15 monomios candidatos sob as permutacoes das variaveis `x,y,z`.

Arquivo:

```txt
validacoes/analise_orbitas_15_monomios_t5.py
```

Resultado:

```txt
resultados/analise_orbitas_15_monomios_t5.txt
```

Status: `PASSOU`.

Os 15 monomios se fecham sob `S_3` e se decompoem em 4 orbitas:

```txt
orbita_1: tamanho 3
representante: x*y*y-1*z*z-1*x-y*x-z

orbita_2: tamanho 3
representante: x-1*y*y-1*z*z-1*x-y*x-z

orbita_3: tamanho 3
representante: x*x-1*y*y-1*z*z-1*x-y*x-z

orbita_4: tamanho 6
representante: x*x-1*y-1*z*x-y*x-z*y-z
```

Interpretacao R1: a reducao de 15 termos para 4 representantes torna a prova simbolica mais tratavel. Esta analise valida apenas a simetria combinatoria dos candidatos; ainda nao prova que a soma das orbitas e `15T5 - 42u - 84`.

## Decomposicao por Orbitas e Correcao sem T5

Uma validacao posterior separou o suporte `T5` puro da correcao ciclotomica que aparece no bloco agregado das tres assinaturas.

Arquivo:

```txt
validacoes/analise_orbitas_t5_vs_formula.py
```

Resultado:

```txt
resultados/analise_orbitas_t5_vs_formula.txt
```

Status: `PASSOU`.

As 4 orbitas dos 15 monomios explicam exatamente:

```txt
orbita_1 = 3T5
orbita_2 = 3T5
orbita_3 = 3T5
orbita_4 = 6T5
```

Logo:

```txt
soma_15_monomios = 15T5.
```

Isto corrige uma expectativa inicial forte demais: os termos `-42u - 84` nao pertencem aos 15 monomios com coeficiente `T5` nao nulo. Eles aparecem nos outros 21 monomios das mesmas tres assinaturas agregadas:

```txt
correcao_sem_T5 = -42u - 84.
```

Assim, o agregado das tres assinaturas candidatas satisfaz experimentalmente:

```txt
soma_36_monomios = 15T5 - 42u - 84.
```

Interpretacao R1: a prova simbolica deve ser dividida em duas partes independentes:

1. provar que os 15 monomios em 4 orbitas produzem `15T5`;
2. provar que os 21 monomios restantes das mesmas assinaturas produzem `-42u - 84`.

Esta separacao reduz o risco de misturar termo Legendre vertical com correcao ciclotomica classica.

## Orbitas dos 21 Monomios Corretivos

Os 21 monomios corretivos sem `T5` tambem foram agrupados por `S_3`.

Arquivo:

```txt
validacoes/analise_orbitas_21_corretivos.py
```

Resultado:

```txt
resultados/analise_orbitas_21_corretivos.txt
```

Status: `PASSOU`.

Eles se fecham em 5 orbitas:

```txt
orbita_corretiva_1: tamanho 6, formula -24 - 12u
orbita_corretiva_2: tamanho 6, formula -24 - 12u
orbita_corretiva_3: tamanho 3, formula -12 - 6u
orbita_corretiva_4: tamanho 3, formula -12 - 6u
orbita_corretiva_5: tamanho 3, formula -12 - 6u
```

Portanto:

```txt
soma_21_corretivos = -84 - 42u.
```

Interpretacao R1: a parte corretiva parece completamente ciclotomica/Gaussiana, sem `T5`, e se reduz a 5 representantes de orbitas. A prova simbolica da correcao pode ser atacada por identidades quadraticas/Jacobsthal, independentemente da prova do suporte `15T5`.

## Reparametrizacao da Orbita Corretiva 3

A primeira reparametrizacao foi feita para a orbita corretiva 3:

```txt
x*x-1*y*y-1*x-y*x-z*y-z
x*x-1*z*z-1*x-y*x-z*y-z
y*y-1*z*z-1*x-y*x-z*y-z
```

Arquivo:

```txt
validacoes/validacao_reparam_orbita_corretiva_3.py
```

Resultado:

```txt
resultados/validacao_reparam_orbita_corretiva_3.txt
```

Status: `PASSOU`.

Para o representante:

```txt
S = sum_{x,y,z} chi(x(x-1)y(y-1)(x-y)(x-z)(y-z))
```

a soma completa em `z` usa:

```txt
sum_z chi((z-x)(z-y)) = -1, se x != y.
```

Mas a expansao dos indicadores contem fatores `chi(f)^2` para os fatores nao selecionados. Nesta orbita, isso tambem exclui `z=0,1`. Portanto a soma interna correta e:

```txt
sum_{z != 0,1} chi((z-x)(z-y))
  = -1 - chi(xy) - chi((x-1)(y-1)).
```

O controle ingenuo sem essas restricoes validou:

```txt
J = sum_{x,y} chi(x(x-1)y(y-1)(x-y)) = 2u
representante_ingenuo = -2u
orbita_ingenua = -6u
```

A soma monomial correta validou:

```txt
representante_restrito = -4 - 2u
orbita_corretiva_3 = -12 - 6u.
```

Interpretacao R1: esta e a primeira reducao estrutural de uma orbita corretiva. Ela mostra que o termo constante `-12` vem de bordas excluidas por `chi^2`, nao do nucleo Jacobsthal `J=2u`. A prova formal restante deve justificar `J=2u` por Jacobi/Jacobsthal e tratar os termos de borda.

## Reparametrizacao da Orbita Corretiva 4

A orbita corretiva 4 tem representante:

```txt
x*x-1*y*z*x-y*x-z*y-z
```

Arquivo:

```txt
validacoes/validacao_reparam_orbita_corretiva_4.py
```

Resultado:

```txt
resultados/validacao_reparam_orbita_corretiva_4.txt
```

Status: `PASSOU`.

Aqui a troca `y=xv` transforma a soma cubica em `z` em traco de Legendre:

```txt
sum_z chi(z(z-x)(z-xv)) = -chi(x)a_v.
```

Depois de aplicar as restricoes dos fatores `chi^2`, a soma do representante se separa em:

```txt
parte_linear_em_a_v = -2 - 2u
borda = -2
representante = -4 - 2u
orbita_corretiva_4 = -12 - 6u.
```

Interpretacao R1: embora a reparametrizacao passe por tracos de Legendre, a contribuicao e linear em `a_v` e colapsa para uma expressao ciclotomica em `u`; nao aparece `T5`. A prova formal deve explicar a identidade linear `sum_v peso(v)a_v = -2 - 2u` e a borda constante `-2`.

## Reparametrizacao da Orbita Corretiva 5

A orbita corretiva 5 tem representante:

```txt
x*x-1*y-1*z-1*x-y*x-z*y-z
```

Arquivo:

```txt
validacoes/validacao_reparam_orbita_corretiva_5.py
```

Resultado:

```txt
resultados/validacao_reparam_orbita_corretiva_5.txt
```

Status: `PASSOU`.

Com `X=x-1`, `Y=y-1`, `Z=z-1`, o representante vira:

```txt
chi((X+1) X Y Z (X-Y)(X-Z)(Y-Z)).
```

Esta e a forma transladada da orbita corretiva 4. A troca `Y=Xv` leva a mesma decomposicao:

```txt
parte_linear_em_a_v = -2 - 2u
borda = -2
representante = -4 - 2u
orbita_corretiva_5 = -12 - 6u.
```

Interpretacao R1: as orbitas corretivas 4 e 5 compartilham a mesma estrutura por translacao em torno de `0` e `1`. Ambas passam por uma soma linear em `a_v`, mas o resultado final e ciclotomico de ordem baixa, sem termo `T5`.

## Reparametrizacao da Orbita Corretiva 1

A orbita corretiva 1 tem representante:

```txt
x*x-1*y*y-1*z*x-y*x-z
```

Arquivo:

```txt
validacoes/validacao_reparam_orbita_corretiva_1.py
```

Resultado:

```txt
resultados/validacao_reparam_orbita_corretiva_1.txt
```

Status: `PASSOU`.

Com `y=xv` e `z=xt`, a soma interna em `x` fica:

```txt
sum_x chi(x(x-1)(xv-1))
  - chi((1/t)(1/t-1)(v/t-1)).
```

A soma completa e:

```txt
sum_x chi(x(x-1)(xv-1)) = -chi(v)a_{1/v}.
```

O segundo termo e a borda removida por `z-1 != 0`, isto e, `x != 1/t`.

A validacao encontrou a mesma decomposicao dos representantes das orbitas 4 e 5:

```txt
parte_linear_em_a_{1/v} = -2 - 2u
borda = -2
representante = -4 - 2u
orbita_corretiva_1 = -24 - 12u.
```

Interpretacao R1: a orbita 1, apesar de ter tamanho 6, nao introduz uma nova constante nem um termo `T5`; ela e seis copias simetricas de um representante com a mesma decomposicao linear/borda observada nas orbitas 4 e 5.

## Reparametrizacao da Orbita Corretiva 2

A orbita corretiva 2 tem representante:

```txt
x*x-1*y*y-1*z-1*x-y*x-z
```

Arquivo:

```txt
validacoes/validacao_reparam_orbita_corretiva_2.py
```

Resultado:

```txt
resultados/validacao_reparam_orbita_corretiva_2.txt
```

Status: `PASSOU`.

Ela e a companheira da orbita 1 obtida trocando o fator selecionado `z` por `z-1`. Com `y=xv` e `z=xt`, a soma interna em `x` envolve:

```txt
(x-1)(xv-1)(xt-1).
```

A validacao confirmou:

```txt
parte_cubica = -2 - 2u
borda = -2
representante = -4 - 2u
orbita_corretiva_2 = -24 - 12u.
```

Tambem confirmou:

```txt
mesma_decomposicao_da_orbita_1 = True.
```

Interpretacao R1: a orbita 2 nao e uma copia literal da orbita 1, mas e equivalente no nivel da reparametrizacao e da decomposicao `parte cubica + borda`. Com isso, as 5 orbitas corretivas ja possuem formulas-alvo reparametrizadas.

## Red Team

**Possivel contraexemplo:** colisões `x=y`, `x=z`, `y=z` poderiam contaminar a soma.

**Resposta:** `R(0)=0`, logo `R(x-y)`, `R(x-z)` e `R(y-z)` anulam colisões.

**Risco de artefato:** usar `(1+chi(t))/2` em vez de `R(t)` incluiria indevidamente zeros, especialmente `v=0,1`.

**Explicacao alternativa:** a formula `c_3(Gamma)/T_5` pode ser uma identidade classica de character sums escrita em outra linguagem. Esta nota nao resolve isso; ela apenas mostra onde a linguagem ciclotomica basica deixa de ser suficiente.

**Conclusao:** manter beta. Proximo passo e tentar expandir/algebrizar a soma para isolar quais termos reduzem a Jacobi sums/cyclotomic numbers e quais termos reorganizam como `T_5`.

## Relacao com Precedencia

- `A_ij` de Parnami-Agrawal-Rajwade e Katre-Rajwade cobre condicoes simultaneas `chi(v)` e `chi(v+1)`.
- `Gamma` e exatamente uma condicao desse tipo para um vertice.
- `c_3(Gamma)` adiciona tres condicoes entre pares de vertices, portanto sai da tabela `A_ij` simples.
- A parte potencialmente nova do lab, se houver, esta na reorganizacao dessa configuracao multivariada como momento vertical `T_5`, nao no uso de indicadores quadraticos.

## Proximos Testes

1. Reparametrizar os 4 representantes de orbitas e provar que sua soma equivale a `15T5`.
2. Provar formalmente as identidades auxiliares `J=2u`, `sum_v peso(v)a_v=-2-2u` e as somas cubicas em `v,t` por linguagem ciclotomica/Jacobsthal.
3. Provar que o complemento reduz a termos polinomiais e Gaussianos/Jacobsthal.
4. Repetir a mesma metodologia para o caso condicionado de `c_6` antes de qualquer comparacao modular.
5. Antes de `c_6/W_3`, repetir o mesmo processo para evitar classificar termo ciclotomico classico como residuo modular novo.

## Referencias

- `referencias/PRECEDENCIA_C5_T5.md`
- `referencias/parnami_agrawal_rajwade_1982_jacobi_sums_cyclotomic_numbers.pdf`
- `referencias/katre_rajwade_1985_complete_cyclotomic_problem_prime_modulus.pdf`
- `referencias/katre_rajwade_1987_sign_ambiguity_cyclotomic_order4_jacobsthal.pdf`
