---
id: STV-defeito-r5-r4-razao-cruzada-v1-beta
tipo_documento: formal.derivacao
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/defeito_r5_r4_razao_cruzada_v1_beta.md`
> - **digest da origem:** `a48e4bd93b6d74fa…`
> - **o original declara:** *"Status: Resultado experimental promissor."* · *"Nivel de Rigor: R2 beta."*

---
# Defeito de `R5=(p-4)R4` por Classes de Razao Cruzada

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2 beta.

## Resumo

A identidade afim

```txt
R5(p) = (p-4)R4(p)
```

foi refinada por uma decomposicao em classes anharmonicas de razao cruzada.
O defeito

```txt
D(u,v)=K4(u,v)(Q(u,v)-(p-4))
```

nao zera ponto a ponto, mas a validacao indica que ele zera em cada classe
anharmonica do 4-conjunto `{0,1,u,v}`.

Isso troca o alvo de prova: em vez de provar apenas uma soma global, basta
provar uma identidade por orbitas de razao cruzada.

## Definicoes

Para `u,v` distintos e fora de `{0,1}`, defina:

```txt
K4(u,v)=chi(u*v*(u-1)*(v-1)*(u-v))
```

e

```txt
Q(u,v)=sum_{w fora de {0,1,u,v}} chi(w*(w-1)*(w-u)*(w-v)).
```

Entao:

```txt
R5-(p-4)R4 = sum_{u,v} K4(u,v)(Q(u,v)-(p-4)).
```

Para o 4-conjunto `{0,1,u,v}`, considere sua classe anharmonica de razao
cruzada, isto e, a orbita gerada por:

```txt
lambda
1-lambda
1/lambda
1-1/lambda
1/(1-lambda)
lambda/(lambda-1)
```

## Hipotese Localizada

Para cada classe anharmonica `O`, a soma do defeito restrita aos pares
ordenados `(u,v)` cujo 4-conjunto `{0,1,u,v}` tem classe `O` satisfaz:

```txt
sum_{classe(u,v)=O} K4(u,v)(Q(u,v)-(p-4)) = 0.
```

Se essa identidade por classe for provada, entao `R5=(p-4)R4` segue por soma
sobre as classes.

## Validacao Computacional

- Arquivo: `validacoes/analise_defeito_r5_r4_por_razao_cruzada.py`
- Resultado: `resultados/analise_defeito_r5_r4_por_razao_cruzada.txt`
- Status: `PASSOU_COMO_ESTRUTURA_LOCALIZADA`
- Escala: primos `p == 1 mod 4`, `13 <= p <= 149`

Resultado observado:

```txt
defeito_global = 0
classes_com_defeito_nao_zero = 0
```

em todos os primos testados.

## Red Team

- `Q(u,v)` nao e constante; essa rota local simples ja foi refutada.
- O cancelamento nao ocorre ponto a ponto em `(u,v)`.
- O novo sinal positivo e mais fino que a soma global, mas ainda nao e prova.
- A classificacao por razao cruzada depende da implementacao da orbita
  anharmonica; por isso o proximo passo deve derivar a formula explicitamente.

## Limitacoes

Esta nota nao demonstra a identidade por classe. Ela apenas mostra que o
defeito parece localizar exatamente nas classes anharmonicas ate `p=149`.

Tambem nao estabelece precedencia historica; a estrutura pode estar relacionada
a somas de Selberg sobre corpos finitos, somas de Evans/Greene, ou moduli de
quarticas via razao cruzada.

## Proximo Passo

Derivar uma expressao fechada para:

```txt
D_O = sum_{classe(u,v)=O} K4(u,v)(Q(u,v)-(p-4))
```

em termos de um representante `lambda` da classe anharmonica. O primeiro alvo
formal e provar que a soma sobre as seis transformacoes anharmonicas de
`lambda` cancela.

## Refinamento Posterior

A nota `teorias/parametrizacao_classe_razao_cruzada_r5_r4_v1_beta.md`
refinou este alvo: a validacao indica que cada `lambda` fixo ja zera
separadamente, sem precisar somar a orbita anharmonica inteira.

## Referencias Relacionadas

- Ronald Evans, "A character sum for root system G_2", Proc. Amer. Math. Soc.
  114 (1992), 627-635. DOI: `10.1090/S0002-9939-1992-1073525-1`.
- Ronald Evans e William A. Root, "Conjectures for Selberg character sums",
  J. Ramanujan Math. Soc. 3 (1988), 111-128.
- Samuel J. Patterson, "Selberg Sums: A New Perspective", in *From Arithmetic
  to Zeta-Functions*, Springer, 2016. DOI: `10.1007/978-3-319-28203-9_21`.
