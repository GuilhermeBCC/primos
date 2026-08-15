---
id: STV-orbitas-3f2-mapa-v1-beta
tipo_documento: formal.definicoes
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/orbitas_3f2_mapa_v1_beta.md`
> - **digest da origem:** `6d8497c355f597cf…`
> - **o original declara:** *"Status: Infraestrutura de validacao, nao descoberta."* · *"Nivel de Rigor: R1."*

---
# Mapa de Orbitas 3F2 v1 beta

## Autor

Guilherme Farias Lima

## Status

Infraestrutura de validacao, nao descoberta.

## Nivel de Rigor

R1.

## Objetivo

Construir uma implementacao local da acao de orbitas de McCarthy-Springfield sobre os indices de termos hipergeometricos `3F2` que aparecem em formulas de `K_4(G_k(q))`.

Esta infraestrutura sera usada no futuro para comprimir termos de somas `3F2` antes de qualquer comparacao com `W_3(p)` ou formas modulares.

## Contexto

Dawsey-McCarthy 2020 reduzem `K_4(G_k(q))` a somas de termos:

```txt
3F2(t | 1)_{q,k},  t in X_k.
```

McCarthy-Springfield 2024 mostram que transformacoes conhecidas de `3F2( . | 1)` geram uma acao de grupo maior sobre `X_k`, com grupo isomorfo a `S5`, reduzindo o numero de representantes de orbitas.

## Definicao de X_k

```txt
X_k = {(t1,t2,t3,t4,t5) in (Z/kZ)^5 :
       t1,t2,t3 != 0,
       t4,t5 notin {t1,t2,t3},
       t1+t2+t3 != t4+t5}.
```

## Transformacoes implementadas

A validacao implementa os mapas:

```txt
T1(t1,t2,t3,t4,t5) = (t2-t4, t1-t4, t3-t4, -t4, t5-t4)
T2(t1,t2,t3,t4,t5) = (t1, t1-t4, t1-t5, t1-t2, t1-t3)
T3(t1,t2,t3,t4,t5) = (t2-t4, t2, t2-t5, t2-t1, t2-t3)
T4(t1,t2,t3,t4,t5) = (t1, t2, t5-t3, t1+t2-t4, t5)
T5(t1,t2,t3,t4,t5) = (t1, t4-t2, t3, t4, t1+t3-t5)
T6(t1,t2,t3,t4,t5) = (t4-t1, t2, t3, t4, t2+t3-t5)
T7(t1,t2,t3,t4,t5) = (t4-t1, t4-t2, t3, t4, t4+t5-t1-t2)
T8(t1,t2,t3,t4,t5) = (t1, t3, t2, t5, t4)
```

McCarthy-Springfield mostram que Dawsey-McCarthy usam `T_k = <T1,...,T7>` e que a inclusao de `T8` amplia a acao para:

```txt
G_k = <T_k, T8>
```

O primeiro rascunho do script aplicava apenas `T1`, `T2`, `T8` e falhou em `k=2`, porque a definicao de `X_k` estava incompleta. A versao validada aplica a restricao `t4,t5 notin {t1,t2,t3}` e calcula o fechamento por `T1..T8`.

## Validacao

- Script: `validacoes/validacao_orbitas_3f2.py`
- Resultado: `resultados/validacao_orbitas_3f2.txt`

O teste compara:

```txt
k    |X_k|    orbitas esperadas G_k
2    1        1
3    12       1
4    93       6
5    424      12
6    1425     33
7    3876     63
8    9037     131
```

Resultado de 2026-06-08: `status_global: PASSOU`.

## Criterio de Sucesso

Passar se `|X_k|` e o numero de orbitas calculado coincidirem com a tabela de McCarthy-Springfield 2024 para `k=2..8`.

## Limites

- Esta validacao nao avalia valores numericos de `3F2`.
- Esta validacao nao prova modularidade.
- Esta validacao nao desbloqueia `c_6/W_3` sozinha.
- Para uso futuro em `c_6/W_3`, sera necessario mapear os termos internos da formula do lab para indices exatamente no formato `X_k`.

## Red Team

Possivel falha: os geradores implementados podem reproduzir a tabela para `k<=8` por coincidencia, mas divergir em `k` maior. Mitigacao futura: calcular ordem do grupo gerado como permutacao de `X_k`, comparar com a formula fechada de Burnside e validar representantes contra valores numericos de `3F2`.

Conclusao: infraestrutura aprovada apenas como R1.
