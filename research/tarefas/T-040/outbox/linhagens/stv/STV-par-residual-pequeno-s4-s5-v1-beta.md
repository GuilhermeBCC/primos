---
id: STV-par-residual-pequeno-s4-s5-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/par_residual_pequeno_s4_s5_v1_beta.md`
> - **digest da origem:** `a6c03408ffc7befd…`
> - **o original declara:** *"Status: Resultado experimental promissor."* · *"Nivel de Rigor: R2 beta."*

---
# Par Residual Pequeno `00b7+03ff` e a Identidade `S4/S5`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R2 beta.

## Resumo

O par residual pequeno

```txt
00b7 + 03ff
```

foi reduzido a uma identidade entre somas completas de caracteres em 4 e 5
vertices.

Defina:

```txt
S4_all(p) = sum_{|A|=4} prod_{a<b in A} chi(a-b)
S5_all(p) = sum_{|B|=5} prod_{a<b in B} chi(a-b)
```

A auditoria indica:

```txt
(p-4)S4_all(p) = 5S5_all(p).
```

Essa identidade e exatamente o cancelamento do par `00b7+03ff`.

## Origem da Identidade

Da decomposicao dos monomios:

```txt
00b7 + 03ff =
  (5*K5_monomial - soma_dos_5_K4_monomials) / 256.
```

Somando sobre todos os 5-conjuntos:

```txt
pair_sum =
  (1/256) sum_{|B|=5}
    (5*K5(B) - sum_{A subset B, |A|=4} K4(A)).
```

Como cada 4-conjunto `A` aparece em exatamente `p-4` 5-conjuntos `B`, a soma
dos termos `K4(A)` embutidos em 5-conjuntos e:

```txt
(p-4)S4_all(p).
```

Logo:

```txt
pair_sum = (1/256)(5S5_all(p) - (p-4)S4_all(p)).
```

Portanto, provar o cancelamento do par pequeno equivale a provar:

```txt
(p-4)S4_all(p) = 5S5_all(p).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_par_residual_pequeno_s4_s5.py`
- Resultado: `resultados/auditoria_par_residual_pequeno_s4_s5.txt`
- Status: `PASSOU`
- Escala: `p=13,17,29,37,41,53,61,73,89`

Resultado:

```txt
(p-4)S4_all - 5S5_all = 0
pair_sum = 0
```

em todos os primos testados.

## Red Team

- Cancelamento termo a termo: refutado; os 6 monomios individuais nao zeram.
- Cancelamento por complemento simples: refutado em teste rapido; a funcao nao
  e anti-invariante por complemento.
- Cancelamento por SRG geral: refutado no red team com Petersen, Rook(4,4) e
  Shrikhande.

## Limitacoes

Esta nota ainda nao prova a identidade global:

```txt
(p-4)S4_all = 5S5_all.
```

Ela apenas reduz o par residual pequeno a esse alvo formal e valida a igualdade
em escala finita.

## Proximo Passo

Provar a identidade `S4/S5` por uma das rotas:

1. soma de discriminantes de polinomios split squarefree;
2. dupla contagem por 4-conjuntos e soma quartica
   `sum_z chi(prod_{a in A}(z-a))`;
3. relacao ciclotomica/Jacobi ja conhecida para somas completas de
   discriminantes.

Se essa identidade for demonstrada, o par residual `00b7+03ff` fica fechado.
