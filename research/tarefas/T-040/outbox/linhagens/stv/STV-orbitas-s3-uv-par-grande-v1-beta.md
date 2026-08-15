---
id: STV-orbitas-s3-uv-par-grande-v1-beta
tipo_documento: formal.contraexemplo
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/orbitas_s3_uv_par_grande_v1_beta.md`
> - **digest da origem:** `655799aec712f5e0…`
> - **o original declara:** *"Status: Resultado experimental negativo."* · *"Nivel de Rigor: R1."* · *"Status: `REFUTOU_ESTRATEGIA_LOCAL_S3`"*

---
# Orbitas `S_3` das Fibras `uv` do Par Residual Grande

## Autor

Guilherme Farias Lima

## Status

Resultado experimental negativo.

## Nivel de Rigor

R1.

## Resumo

A parametrizacao `u=y/x`, `v=z/x` separou a soma afim do par residual grande em
15 nucleos internos em `x`. O passo seguinte testou se o cancelamento global
ocorre localmente nas orbitas da acao `S_3` que permuta os tres vertices moveis
`x,y,z`.

O resultado foi negativo: as orbitas `S_3` simples nao zeram localmente.

## Acao Testada

As seis permutacoes de `(x,y,z)` induzem as seguintes transformacoes em
`(u,v)`:

```txt
(u,v)
(v,u)
(1/u, v/u)
(v/u, 1/u)
(u/v, 1/v)
(1/v, u/v)
```

Cada par `(u,v)` valido foi agrupado pela orbita gerada por essas
transformacoes.

## Validacao Computacional

- Arquivo: `validacoes/orbitas_s3_uv_par_grande.py`
- Resultado: `resultados/orbitas_s3_uv_par_grande.txt`
- Status: `REFUTOU_ESTRATEGIA_LOCAL_S3`

Resumo:

```txt
p= 13 orbitas=  19 total=0 nonzero_orbits= 17 max_abs_orbit= 384
p= 17 orbitas=  35 total=0 nonzero_orbits= 35 max_abs_orbit= 480
p= 29 orbitas= 117 total=0 nonzero_orbits=107 max_abs_orbit= 720
p= 37 orbitas= 199 total=0 nonzero_orbits=175 max_abs_orbit=1728
```

## Interpretacao

O cancelamento global do par residual grande permanece verdadeiro nas escalas
testadas, mas nao se explica por somas locais sobre orbitas `S_3` de `(u,v)`.

Isto elimina a rota mais simples:

```txt
fixar (u,v) -> somar em x -> agrupar por S3 -> zero local
```

## Limitacoes

O resultado nao refuta uma prova por:

- classes anharmonicas maiores;
- razao cruzada envolvendo tambem os pontos fixos `0,1`;
- troca de ordem da soma;
- identidade de soma dupla em `u,v`.

## Proximo Passo

Testar agrupamentos projetivos maiores. O candidato minimo e usar uma
invariante de razao cruzada para pares de pontos moveis em relacao a `0,1`,
ou agrupar orbitas pela acao anharmonica gerada por:

```txt
t, 1-t, 1/t, 1/(1-t), t/(t-1), (t-1)/t.
```

O criterio de sucesso deve ser mais fraco que "orbita `S_3` zera": procurar
blocos que reduzam o numero de somas nao nulas ou revelem uma variavel
univariada.

