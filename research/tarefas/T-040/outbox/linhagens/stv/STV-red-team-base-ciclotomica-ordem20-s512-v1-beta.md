---
id: STV-red-team-base-ciclotomica-ordem20-s512-v1-beta
tipo_documento: avaliacao.red_team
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/red_team_base_ciclotomica_ordem20_s512_v1_beta.md`
> - **digest da origem:** `9b6627ebae64f3fc…`
> - **o original declara:** *"Status: Resultado experimental negativo local."* · *"Nivel de rigor: R1."*

---
# Red Team - Base Ciclotomica de Ordem 20 para `S_512`

Autor intelectual da frente: Guilherme Farias Lima.

Status: Resultado experimental negativo local.

Nivel de rigor: R1.

## Problema

Como os artigos principais de Dickson 1935 ainda nao estao textualmente
disponiveis no lab, a frente precisava de um teste computacional para medir se
a rota de precedencia por ciclotomia de ordem composta `20` parece plausivel.

## Hipotese Testada

Se a formula local:

```txt
S_512=p^3 - 54p^2 + 866p - 3579 + 12u_p p - 228u_p + 15T5(p)
```

for apenas uma reescrita linear simples de constantes ciclotomicas historicas
de ordem `20`, entao no subdominio:

```txt
p == 1 mod 20
```

deve existir uma combinacao linear estavel de agregados gerador-invariantes de
`A_ij` de ordem `20` que ajuste `T5` ou `S_512` e continue valida fora da
amostra de treino.

## Metodo

Para evitar falso positivo por excesso de variaveis:

1. os `400` valores `A_ij` foram reduzidos a `18` orbitas;
2. as orbitas agregam as simetrias ciclotomicas usuais e a mudanca de gerador
   por unidades modulo `20`;
3. foram usados `43` primos `p == 1 mod 20`, de `41` ate `2441`;
4. treino: `25` primos;
5. teste: `18` primos;
6. modelos testados:

```txt
T5 ~ orbitas(A_ij)
S_512 ~ orbitas(A_ij)
S_512 ~ orbitas(A_ij) + 1,p,p^2,p^3,u_p,u_p p
```

## Validacao Computacional

Arquivo:

```txt
validacoes/auditoria_s512_base_ciclotomica_ordem20.py
```

Resultado:

```txt
resultados/auditoria_s512_base_ciclotomica_ordem20.txt
```

Resumo:

```txt
primos_1_mod_20: 43
orbitas_ordem20: 18
train_size: 25
```

Resultados dos modelos:

```txt
T5_por_Aij_orbitas:
  ajuste_exato_treino: False

S512_por_Aij_orbitas:
  ajuste_exato_treino: False

S512_por_Aij_orbitas_mais_polinomio_u:
  ajuste_exato_treino: False
```

## Conclusao

Classificacao:

```txt
REFUTADO_NESTE_MODELO
```

A rota linear gerador-invariante:

```txt
orbitas de A_ij de ordem 20 -> T5/S_512
```

nao mostrou compressao exata nem mesmo na amostra de treino.

## Red Team

**Possivel contraexemplo:** o proprio treino com `25` linhas refuta os tres
modelos lineares testados.

**Risco de artefato:** baixo para a conclusao restrita, porque a base foi
reduzida para evitar mais colunas do que linhas.

**Risco de benchmark injusto:** medio. Uma formula historica pode usar somas
de Jacobi `R(m,n)`, produtos, escolhas de gerador ou constantes nao lineares,
nao apenas agregados lineares de `A_ij`.

**Metrica mede o avanco real?** Parcial. Mede plausibilidade de uma reescrita
linear simples, nao precedencia historica completa.

**Explicacao alternativa:** Dickson pode conter uma formula em outra base
ciclotomica ou nao linear que este teste nao captura.

**Conclusao:** manter a rota Dickson como bibliograficamente aberta, mas
rebaixar a rota linear simples de ordem `20` como improvavel.

## Limitacoes

1. O teste e restrito a `p == 1 mod 20`.
2. O teste nao le os artigos `T` e `D` de Dickson 1935.
3. O teste nao exclui formulas nao lineares em somas de Jacobi.
4. A refutacao vale apenas para a base agregada testada.

## Proximo Passo

Retomar a revisao de `S_512` com menos dependencias beta e red team de
normalizacao, ou obter acesso textual aos artigos `T` e `D` se a trilha de
precedencia Dickson precisar ser fechada historicamente.
