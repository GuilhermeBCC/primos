---
id: STV-termos-lineares-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/termos_lineares_c4_gamma_v1.md`
> - **digest da origem:** `4d26c4692ef50ba6…`
> - **o original declara:** *"Status: Derivacao local de termos lineares."* · *"Nivel de Rigor: R2 computacional/formal local."*

---
# Termos Lineares de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Derivacao local de termos lineares.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Derivar e auditar os 14 termos lineares da expansao:

```txt
M4(p)=24*2^14*c_4(Gamma_e)
     = sum_{D4} prod_f (1+chi(f)).
```

Esta etapa nao usa regressao, `W_3`, `3F2`, orbitas `X_k` ou newforms.

## Dominio

O dominio ordenado e:

```txt
D4 = {(x1,x2,x3,x4) in F_p^4 :
      xi notin {0,1},
      xi != xj para i != j}.
```

Os 14 fatores sao:

```txt
xi, xi-1        para i=1..4       (8 fatores ancorados)
xi-xj           para 1<=i<j<=4    (6 fatores internos)
```

## Classe Linear A: Termos Ancorados

Para um termo `chi(x1)`, fixe `x1`. As outras tres coordenadas podem ser
escolhidas ordenadamente de `F_p \ {0,1,x1}`:

```txt
(p-3)(p-4)(p-5)
```

vezes. Portanto:

```txt
sum_{D4} chi(x1)
  = (p-3)(p-4)(p-5) * sum_{x in F_p\{0,1}} chi(x).
```

Como:

```txt
sum_{x in F_p} chi(x) = 0,
chi(0)=0,
chi(1)=1,
```

temos:

```txt
sum_{x in F_p\{0,1}} chi(x) = -1.
```

Logo:

```txt
L_anchor(p) = -(p-3)(p-4)(p-5).
```

O mesmo vale para `chi(xi)` e `chi(xi-1)`, pois `p == 1 mod 4` implica
`chi(-1)=1` e:

```txt
sum_{x in F_p\{0,1}} chi(x-1) = -1.
```

Ha 8 termos ancorados. A soma linear ancorada total e:

```txt
L_anchor_total(p) = -8(p-3)(p-4)(p-5).
```

## Classe Linear B: Termos Internos

Para `chi(x1-x2)`, fixe o par ordenado `(x1,x2)` em `F_p\{0,1}`. As outras duas
coordenadas podem ser escolhidas ordenadamente de `F_p \ {0,1,x1,x2}`:

```txt
(p-4)(p-5)
```

vezes. Assim:

```txt
sum_{D4} chi(x1-x2)
  = (p-4)(p-5) * sum_{x,y in F_p\{0,1}, x!=y} chi(x-y).
```

Como `chi(0)=0`, podemos incluir `x=y`. Para cada `x`:

```txt
sum_{y in F_p\{0,1}} chi(x-y)
  = -chi(x)-chi(x-1).
```

Somando em `x in F_p\{0,1}`:

```txt
sum_x -chi(x)-chi(x-1) = 2.
```

Logo:

```txt
L_pair(p) = 2(p-4)(p-5).
```

Ha 6 termos internos. A soma linear interna total e:

```txt
L_pair_total(p) = 12(p-4)(p-5).
```

## Soma Linear Total

Na escala `M4`, a contribuicao de todos os termos lineares e:

```txt
L_total(p) = -8(p-3)(p-4)(p-5) + 12(p-4)(p-5)
           = -4(p-4)(p-5)(2p-9).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_termos_lineares_c4_gamma.py`
- Resultado: `resultados/auditoria_termos_lineares_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** erro de orientacao em `chi(xi-xj)` poderia trocar
sinal se `p != 1 mod 4`; por isso o escopo fica restrito a `p == 1 mod 4`.

**Risco de artefato:** baixo para termos lineares, medio se a conclusao for
extrapolada para termos de grau maior.

**Metrica mede o avanco real?** Sim para as classes lineares; nao para `W_3`.

**Explicacao alternativa:** sao bordas de dominio, nao nova estrutura modular.

**Conclusao:** termos lineares fechados como bloco combinatorio.

## Limitacoes

1. Nao valida `W_3`.
2. Nao mapeia para `X_k`.
3. Nao resolve termos quadraticos ou maiores.
4. Nao separa parte modular.

## Proximo Passo

Derivar os termos quadraticos mais simples:

```txt
sum_{D4} chi(x1)chi(x2)
sum_{D4} chi(x1)chi(x1-1)
sum_{D4} chi(x1-x2)chi(x3-x4)
```

separando classes por tipo de incidencia entre fatores.
