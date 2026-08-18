# Prova Beta da Reparametrizacao Appell do Sublema U

## Autor

Guilherme Farias Lima

## Status

Reducao beta. Nao promover para R3.

## Nivel de Rigor

R2-beta

## Resumo

O sublema Dixon/Jacobi pendente era:

```txt
U = sum_{lambda,x} B(lambda)B(1-lambda)chi(x(1-x)(lambda-x))
  = B(-1)(J(B,B)^2 + 1),
```

com `B=rho^-1` e `chi=B^2`.

Esta nota valida uma reparametrizacao que transforma `U` numa soma tipo Appell/Selberg:

```txt
U = sum_{x,y} B(x)chi(1-x) B(y)chi(1-y) B(1-xy).
```

Isto ainda nao prova o sublema, mas isola uma forma mais reconhecivel para buscar uma identidade finita de Appell/Greene/Dixon.

Atualizacao posterior: `teorias/prova_beta_appell_para_greene_2f1_v1.md` identifica a soma Appell como o momento ponderado:

```txt
U = p * sum_x B(x)chi(1-x)2F1(rho,B;rho | x).
```

## Hipotese

Se `lambda=x y`, entao o fator problematico `chi(lambda-x)` deve se combinar com `chi(x)` e transformar a soma dupla em um kernel `B(1-xy)`.

## Predicao

Para todo primo `p == 1 mod 4` testado:

```txt
sum_{lambda,x} B(lambda)B(1-lambda)chi(x(1-x)(lambda-x))
= sum_{x,y} B(x)chi(1-x) B(y)chi(1-y) B(1-xy).
```

Ambos os lados devem coincidir com:

```txt
B(-1)(J(B,B)^2 + 1).
```

## Desenvolvimento

Comece de:

```txt
U = sum_{lambda,x} B(lambda)B(1-lambda)chi(x(1-x)(lambda-x)).
```

Os termos com `x=0` sao nulos. Para `x != 0`, escreva:

```txt
lambda = x y.
```

Entao:

```txt
B(lambda) = B(x)B(y),
lambda - x = x(y-1).
```

Como `chi(x^2)=1` para `x != 0` e `chi(-1)=1` quando `p == 1 mod 4`:

```txt
chi(x(1-x)(lambda-x))
= chi(x(1-x)x(y-1))
= chi(1-x)chi(1-y).
```

Logo:

```txt
U = sum_{x,y} B(x)B(y)B(1-xy)chi(1-x)chi(1-y),
```

isto e:

```txt
U = sum_{x,y} B(x)chi(1-x) B(y)chi(1-y) B(1-xy).
```

Essa e uma soma de tipo Appell: dois pesos beta independentes e um acoplamento multiplicativo `1-xy`.

## Validacao Computacional

Arquivo:

```txt
validacoes/validacao_reparam_appell_sublema_U.py
```

Resultado:

```txt
resultados/validacao_reparam_appell_sublema_U.txt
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

**Hipotese avaliada:** a mudanca `lambda=xy` fecha a prova do sublema.

**Resultado:** nao fecha. Ela produz uma forma Appell mais simples, mas a avaliacao:

```txt
sum_{x,y} B(x)chi(1-x) B(y)chi(1-y) B(1-xy)
= B(-1)(J(B,B)^2 + 1)
```

continua pendente.

**Red team adicional de bordas:** uma checagem exploratoria em `p=13,17,29,37` mostrou que as contribuicoes `x=0`, `y=0`, `x=1`, `y=1` e `xy=1` sao todas zero na forma Appell. Portanto, o termo excepcional `+1` nao deve ser atribuido a uma borda simples desse modelo sem uma decomposicao mais fina.

**Risco de artefato:** baixo para a reparametrizacao, pois `x=0` e automaticamente nulo, e a validacao compara as duas formas com o alvo em 15 primos.

**Explicacao alternativa:** a soma Appell pode ser uma identidade classica de hipergeometria finita, talvez ja contida em transformacoes de Greene/Fuselier usadas por Dawsey-McCarthy.

**Conclusao:** manter R2-beta; a proxima tarefa deve buscar/provar a avaliacao Appell.

## Limitacoes

- A soma Appell foi identificada como momento de `2F1` em `teorias/prova_beta_appell_para_greene_2f1_v1.md`, mas esse momento ainda nao foi avaliado formalmente.
- Nao ha referencia primaria confirmada para esta normalizacao.
- A equivalencia usa `p == 1 mod 4`; para outro caso, `chi(-1)` alteraria sinais.

## Proximo Passo

Provar ou localizar a identidade:

```txt
sum_{x,y} B(x)chi(1-x) B(y)chi(1-y) B(1-xy)
= B(-1)(J(B,B)^2 + 1).
```

Rotas candidatas:

1. expressar a soma como uma funcao hipergeometrica finita de Greene/Appell em `1`;
2. aplicar uma transformacao Dixon/Saalschutz finita;
3. procurar em Fuselier 2007 ou nas transformacoes `3F2(1)` citadas por Dawsey-McCarthy.
4. avaliar o momento `p * sum_x B(x)chi(1-x)2F1(rho,B;rho | x)`.

## Referencias Internas

- `teorias/prova_beta_identidade_transformada_dixon_jacobi_v1.md`
- `validacoes/validacao_reparam_appell_sublema_U.py`
- `resultados/validacao_reparam_appell_sublema_U.txt`
- `teorias/prova_beta_appell_para_greene_2f1_v1.md`
- `validacoes/validacao_appell_para_greene_2f1.py`
- `resultados/validacao_appell_para_greene_2f1.txt`
