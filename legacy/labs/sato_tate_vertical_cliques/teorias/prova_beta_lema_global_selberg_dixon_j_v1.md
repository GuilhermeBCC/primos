# Prova Beta do Lema Global por Selberg/Dixon Finito

## Autor

Guilherme Farias Lima

## Status

Prova beta condicional. Nao promover para R3.

Atualizacao de red team: a interpretacao Selberg/Dixon e estrutural, mas nao e prova direta via a Selberg sum total padrao sobre polinomios monicos. A soma do lab vive no locus split.

## Nivel de Rigor

R2-beta

## Resumo

Esta nota isola a ponte global

```txt
J(p)=2Re(J(rho,rho)^2)
```

como uma avaliacao finita do tipo Selberg/Dixon para uma soma dupla com fator diagonal `x-y`.

O ganho desta sessao nao e uma prova final: e a identificacao formal do sublema exato que falta demonstrar ou citar.

## Problema

Para `p == 1 mod 4`, seja `chi` o caractere quadratico de `F_p` e `rho` um caractere quartico com `rho^2=chi`.

Defina:

```txt
J_p = sum_{x,y in F_p} chi(x(1-x)y(1-y)(x-y)).
```

Como `chi(-1)=1`, esta e a mesma soma que aparece com `x(x-1)y(y-1)`.

O alvo e provar:

```txt
J_p = J(rho,rho)^2 + J(rho^-1,rho^-1)^2.
```

Como `J(rho^-1,rho^-1)=conjugado(J(rho,rho))`, isto equivale a:

```txt
J_p = 2Re(J(rho,rho)^2).
```

## Hipotese Central

Se a soma dupla

```txt
S(A,B,C) = sum_{x,y} A(x)A(1-x)B(y)B(1-y)C(x-y)
```

for avaliada no caso degenerado `A=B=C=chi`, entao a avaliacao se decompõe nos dois caracteres quarticos que quadram para `chi`:

```txt
S(chi,chi,chi)=J(rho,rho)^2 + J(rho^-1,rho^-1)^2.
```

## Predicao

A igualdade deve passar exatamente, em inteiros gaussianos, para varios primos `p == 1 mod 4`.

## Criterio de Sucesso

A hipotese recebe suporte R2-beta se:

1. `J_p` direto coincide com a soma dos dois quadrados conjugados;
2. a parte imaginaria da soma dos quadrados conjugados e zero;
3. o valor tambem coincide com `2u`, onde `p=a^2+b^2`, `a` impar, `b` par, `u=a^2-b^2`;
4. a nota nao esconder que falta a prova/citacao do teorema de avaliacao.

## Criterio de Morte

Abandonar esta rota se:

1. a igualdade falhar para algum primo `p == 1 mod 4`;
2. uma referencia primaria mostrar que o teorema aplicavel exige condicoes que excluem o caso `A=B=C=chi`;
3. a avaliacao correta incluir termos excepcionais que a formula acima omite.

Numero maximo de tentativas antes de pivotar: 2.

Sinal minimo para continuar: uma prova publicada de Selberg/Dixon finito aplicavel, ou derivacao local completa por Jacobi/Gauss.

Custo estimado de continuar: medio.

## Desenvolvimento

### 1. Reescrita como soma de Selberg finita

Como `chi(-1)=1`:

```txt
chi(x(x-1)y(y-1)(x-y))
= chi(x(1-x)y(1-y)(x-y)).
```

Portanto:

```txt
J_p = sum_{x,y} chi(x)chi(1-x)chi(y)chi(1-y)chi(x-y).
```

Esta e uma soma dupla com dois pesos de beta finita e um fator de Vandermonde `x-y`. Estruturalmente, ela e o caso `n=2` de uma integral de Selberg finita degenerada.

### 2. Avaliacao candidata

O candidato exato e:

```txt
J_p = J(rho,rho)^2 + J(rho^-1,rho^-1)^2.
```

Aqui:

```txt
J(rho,rho)=sum_x rho(x)rho(1-x).
```

O segundo termo e o conjugado do primeiro porque `rho^-1=conjugado(rho)`:

```txt
J(rho^-1,rho^-1)^2 = conjugado(J(rho,rho)^2).
```

Logo:

```txt
J_p = 2Re(J(rho,rho)^2).
```

### 3. Relação com a soma separavel `S4`

A soma separavel usada nas validacoes anteriores e:

```txt
S4 = sum_{x,y} rho(x(1-x)y(1-y)).
```

Ela separa:

```txt
S4 = (sum_x rho(x(1-x)))^2 = J(rho,rho)^2.
```

Assim, a avaliacao Selberg/Dixon candidata implica:

```txt
J_p = S4 + conjugado(S4).
```

Isto explica por que a ponte e global: o fator `x-y` nao e removido ponto a ponto; ele e avaliado pela soma dupla inteira.

## Validacao Computacional

- Arquivo: `validacoes/validacao_sublema_selberg_dixon_j.py`
- Resultado: `resultados/validacao_sublema_selberg_dixon_j.txt`
- Status: `PASSOU`
- Entrada: `p = 5, 13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149`
- Limite da validacao: valida a forma do sublema, mas nao demonstra o teorema de avaliacao.

Resumo da saida:

```txt
status: PASSOU
limite: valida a forma do sublema; falta citar ou demonstrar a avaliacao Selberg/Dixon finita
```

## Red Team

**Hipotese avaliada:** `J_p` e uma avaliacao Selberg/Dixon finita que se decompõe nos dois caracteres quarticos sobre `chi`.

**Possivel contraexemplo:** primos `p == 1 mod 4` maiores ou uma escolha diferente de caractere quartico poderiam revelar termo excepcional. A validacao cobre 16 primos, mas nao prova universalidade.

**Risco de artefato:** baixo para a igualdade numerica testada, porque a validacao usa inteiros gaussianos exatos. Medio para a interpretacao "Selberg/Dixon", pois ainda falta referencia ou derivacao formal.

**Risco de benchmark injusto:** nao aplicavel; nao ha benchmark.

**Metrica mede o avanco real?** Parcial. A metrica confirma o sublema candidato, mas o avanco matematico real exige prova.

**Explicacao alternativa:** a identidade pode ser uma forma classica de Jacobsthal/ciclotomia de ordem 4, nao necessariamente melhor descrita como Selberg/Dixon.

**Conclusao:** manter beta; usar como mapa para buscar referencia ou derivar o teorema.

## Originalidade

Nao ha alegacao de originalidade. A forma da soma sugere precedencia em:

- integrais finitas de Selberg/Dixon;
- identidades de Jacobi sums;
- somas de Jacobsthal/ciclotomia de ordem 4.

Nao consegui verificar nesta sessao uma referencia primaria que enuncie exatamente esta avaliacao.

## Red Team Adicional: Selberg Total versus Locus Split

Referencia auditada:

```txt
referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md
```

Validacao:

```txt
validacoes/red_team_selberg_split_vs_full.py
resultados/red_team_selberg_split_vs_full.txt
```

Resultado:

```txt
status: FALHOU_COMO_PROVA_DIRETA
```

Conclusao: a Selberg sum total em quadraticos monicos nao coincide diretamente com `J_p`. Na amostra testada:

```txt
Se_full != J_p,
2 Se_split_unordered = J_p.
```

Portanto, qualquer prova baseada em Evans/Patterson precisa de uma etapa adicional: separar o locus split dos quadraticos irredutiveis, ou provar diretamente a versao split-Selberg.

## Limitacoes

- Falta demonstracao formal da avaliacao `S(chi,chi,chi)`.
- Falta referencia primaria especifica para o caso degenerado `A=B=C=chi`.
- O nome "Selberg/Dixon" e classificacao estrutural beta, nao citacao confirmada para a versao split.
- A Selberg sum total padrao sobre polinomios monicos falha como prova direta do lema do lab.
- A prova por fibras, diagonais e involucao simples ja foi refutada; nao usar essas rotas como se fossem prova.

## Proximos Testes

1. Buscar ou transcrever uma identidade finita de Selberg/Dixon aplicavel especificamente ao locus split.
2. Provar internamente `2Se_split_unordered=J(rho,rho)^2+J(rho^-1,rho^-1)^2`.
3. Se a referencia nao aparecer, formular a prova local como lema independente com todos os termos excepcionais.

## Referencias Internas

- `teorias/prova_formal_beta_j_2u_v1.md`
- `teorias/prova_beta_j_2u.md`
- `validacoes/validacao_sublema_selberg_dixon_j.py`
- `resultados/validacao_sublema_selberg_dixon_j.txt`
- `validacoes/validacao_ponte_quartica_global_j.py`
- `resultados/validacao_ponte_quartica_global_j.txt`
- `validacoes/validacao_red_team_ponte_global_j.py`
- `resultados/validacao_red_team_ponte_global_j.txt`
- `referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md`
- `validacoes/red_team_selberg_split_vs_full.py`
- `resultados/red_team_selberg_split_vs_full.txt`
