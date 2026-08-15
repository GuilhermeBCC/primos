---
id: STV-primeiro-termo-constante-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/primeiro_termo_constante_c4_gamma_v1.md`
> - **digest da origem:** `d580e18c11f93fe3…`
> - **o original declara:** *"Status: Derivacao local de termo bruto."* · *"Nivel de Rigor: R2 computacional/formal local."*

---
# Primeiro Termo Bruto de `c_4(Gamma_e)`: Termo Constante

## Autor

Guilherme Farias Lima

## Status

Derivacao local de termo bruto.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Isolar o primeiro termo da expansao de indicadores de `c_4(Gamma_e)` sem usar
regressao, `W_3`, `3F2` ou newforms.

O termo escolhido e o termo constante da expansao. Ele e matematicamente simples,
mas fixa o ponto mais importante antes dos termos aritmeticos: o dominio correto
e as bordas removidas.

## Definicoes

Fixe a aresta `e={0,1}` de `P_p`. Para quatro vertices ordenados:

```txt
(x1,x2,x3,x4)
```

o dominio ancorado e:

```txt
D_4(p) = {(x1,x2,x3,x4) in F_p^4 :
          xi notin {0,1},
          xi != xj para i != j}.
```

No dominio `D_4(p)`, todos os fatores abaixo sao nao nulos:

```txt
xi,
xi-1,
xi-xj.
```

Defina os 14 fatores quadraticos:

```txt
xi, xi-1        para i=1..4       (8 fatores)
xi-xj           para 1<=i<j<=4    (6 fatores)
```

Entao o contador ordenado de 4-cliques em `Gamma_e` satisfaz:

```txt
24 c_4(Gamma_e)
  = sum_{D_4(p)} prod_f (1+chi(f))/2.
```

Equivalentemente, na escala inteira:

```txt
M_4(p) = 24 * 2^14 * c_4(Gamma_e)
       = sum_{D_4(p)} prod_f (1+chi(f)).
```

## Termo Constante

Ao expandir:

```txt
prod_f (1+chi(f)),
```

o termo constante escolhe `1` em todos os 14 fatores. Logo sua contribuicao na
escala `M_4` e:

```txt
C_0(p) = |D_4(p)|.
```

Como `D_4(p)` escolhe quatro elementos ordenados distintos de `F_p \ {0,1}`:

```txt
C_0(p) = (p-2)(p-3)(p-4)(p-5).
```

Na escala nao ordenada original:

```txt
C_0^{c4}(p) = (p-2)(p-3)(p-4)(p-5) / (24 * 2^14).
```

Este termo geralmente e racional quando isolado. Apenas a soma completa dos
`2^14` termos produz o inteiro `c_4(Gamma_e)`.

## Hipotese

Se o dominio e as bordas estao corretos, a enumeracao direta de `D_4(p)` deve
coincidir com:

```txt
(p-2)(p-3)(p-4)(p-5).
```

## Predicao

Ao comparar contra a tabela bruta de S1-238:

```txt
M_4(p) = 24 * 2^14 * c_4(Gamma_e)
```

deve ser inteiro, e o termo constante deve aparecer como uma parcela de escala
comparavel, mas nao como explicacao de `c_4(Gamma_e)`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_primeiro_termo_constante_c4_gamma.py`
- Resultado: `resultados/auditoria_primeiro_termo_constante_c4_gamma.txt`
- Entrada: `resultados/tabela_bruta_c4_gamma_k6.csv`
- Status esperado: `PASSOU`

## Red Team

**Hipotese avaliada:** o termo constante esta corretamente normalizado.

**Possivel contraexemplo:** esquecer as bordas `xi=0,1` ou as diagonais
`xi=xj` produziria `p^4` ou `(p-2)^4`, ambos errados.

**Risco de artefato:** baixo para o termo constante; medio para extrapolar sua
relevancia aritmetica.

**Metrica mede o avanco real?** Sim para dominio/bordas; nao para `W_3`.

**Explicacao alternativa:** o termo constante e apenas volume combinatorio.

**Conclusao:** manter como primeiro bloco de normalizacao, nao como invariante.

## Limitacoes

1. Nao e termo aritmetico.
2. Nao mapeia para `X_k`.
3. Nao valida `W_3`.
4. Nao separa os demais `2^14-1` termos.

## Proximo Passo

Derivar uma familia de termos lineares, por exemplo:

```txt
sum_{D_4(p)} chi(x1)
```

e auditar suas bordas antes de atacar termos com pares `xi-xj`.
