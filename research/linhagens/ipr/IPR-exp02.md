---
id: IPR-exp02
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp02_tcg_vs_random_20seeds_resultado.md`
> - **digest da origem:** `1589c77e0539947d…`
> - **o original declara:** *"status: PASSOU"* · *"Status: PASSOU"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exp02_tcg_vs_random_20seeds.js

---
# Exp02 - TCG vs Random com 20 Seeds

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor

## Nivel de Rigor

R2

## Validacao

```txt
[VALIDACAO]
hipotese: TCG_n tem mais cliques e perfil d_k mais rico que G(n,p_edge) com mesma densidade de arestas.
arquivo_teorico: hipoteses/H5_indexacao_combinadic_cliques.md
arquivo_teste: codigo/exp02_tcg_vs_random_20seeds.js
entrada: n=10,15,20,25,30,35,40; seeds=20
resultado_esperado: zTotal > 2 na maioria das escalas e omega(TCG_n)=pi(n)+1 nos checks.
resultado_obtido: 5/7 escalas com zTotal > 2.
status: PASSOU
nivel_rigor: R2
```

## Ground Truth

Status: PASSOU

## Resultados por Escala

| n | p_edge | omega TCG | <omega rand> +/- sigma | cliques TCG | <cliques rand> +/- sigma | range rand | ratio | zTotal |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 10 | 0.6889 | 5 | 4.95 +/- 0.76 | 116 | 116.8 +/- 46.5 | [59, 216] | 0.993 | -0.02 |
| 15 | 0.6762 | 7 | 6.30 +/- 0.73 | 616 | 425.3 +/- 129.5 | [260, 830] | 1.448 | 1.47 |
| 20 | 0.6684 | 9 | 7.05 +/- 0.60 | 3232 | 1130.9 +/- 259.6 | [769, 1626] | 2.858 | 8.09 |
| 25 | 0.6633 | 10 | 7.80 +/- 0.77 | 11168 | 3133.8 +/- 843.2 | [1969, 4753] | 3.564 | 9.53 |
| 30 | 0.6368 | 11 | 8.05 +/- 0.69 | 31232 | 5219.4 +/- 1304.0 | [3500, 8414] | 5.984 | 19.95 |
| 35 | 0.6437 | 12 | 8.75 +/- 0.55 | 89856 | 13537.4 +/- 3536.5 | [8641, 22664] | 6.638 | 21.58 |
| 40 | 0.6269 | 13 | 8.75 +/- 0.55 | 214272 | 19522.0 +/- 5853.6 | [11636, 31730] | 10.976 | 33.27 |

## Perfil por k

### n=10

| k | count TCG | <count random> +/- sigma | z | density ratio |
|---:|---:|---:|---:|---:|
| 1 | 10 | 10.0 +/- 0.0 | 0.00 | 1.000 |
| 2 | 31 | 31.9 +/- 3.7 | -0.23 | 0.973 |
| 3 | 42 | 41.6 +/- 15.2 | 0.03 | 1.010 |
| 4 | 26 | 24.9 +/- 18.5 | 0.06 | 1.046 |
| 5 | 6 | 6.8 +/- 8.8 | -0.10 | 0.876 |
| 6 | 0 | 0.7 +/- 1.5 | -0.48 | 0.000 |

### n=15

| k | count TCG | <count random> +/- sigma | z | density ratio |
|---:|---:|---:|---:|---:|
| 1 | 15 | 15.0 +/- 0.0 | 0.00 | 1.000 |
| 2 | 71 | 70.8 +/- 4.6 | 0.04 | 1.003 |
| 3 | 159 | 139.8 +/- 25.3 | 0.76 | 1.137 |
| 4 | 192 | 128.4 +/- 47.2 | 1.35 | 1.495 |
| 5 | 128 | 56.6 +/- 38.7 | 1.84 | 2.259 |
| 6 | 44 | 12.1 +/- 15.5 | 2.05 | 3.636 |
| 7 | 6 | 1.4 +/- 3.3 | 1.42 | 4.444 |
| 8 | 0 | 0.1 +/- 0.3 | -0.32 | 0.000 |

### n=20

| k | count TCG | <count random> +/- sigma | z | density ratio |
|---:|---:|---:|---:|---:|
| 1 | 20 | 20.0 +/- 0.0 | 0.00 | 1.000 |
| 2 | 127 | 125.2 +/- 4.9 | 0.37 | 1.014 |
| 3 | 405 | 323.4 +/- 37.8 | 2.16 | 1.252 |
| 4 | 758 | 383.1 +/- 91.1 | 4.11 | 1.979 |
| 5 | 886 | 215.1 +/- 88.6 | 7.57 | 4.119 |
| 6 | 655 | 55.9 +/- 40.2 | 14.91 | 11.728 |
| 7 | 297 | 6.7 +/- 11.8 | 24.51 | 44.662 |
| 8 | 75 | 0.6 +/- 2.5 | 30.27 | 125.000 |
| 9 | 8 | 0.1 +/- 0.2 | 35.55 | 160.000 |

### n=25

| k | count TCG | <count random> +/- sigma | z | density ratio |
|---:|---:|---:|---:|---:|
| 1 | 25 | 25.0 +/- 0.0 | 0.00 | 1.000 |
| 2 | 199 | 198.4 +/- 5.4 | 0.10 | 1.003 |
| 3 | 794 | 662.5 +/- 57.4 | 2.29 | 1.198 |
| 4 | 1874 | 1036.2 +/- 199.6 | 4.20 | 1.809 |
| 5 | 2817 | 803.4 +/- 296.2 | 6.80 | 3.507 |
| 6 | 2775 | 325.2 +/- 213.9 | 11.45 | 8.533 |
| 7 | 1784 | 72.5 +/- 82.1 | 20.84 | 24.624 |
| 8 | 719 | 9.1 +/- 16.3 | 43.65 | 79.011 |
| 9 | 164 | 0.6 +/- 1.2 | 132.42 | 298.182 |
| 10 | 16 | 0.0 +/- 0.0 | Infinity | NA |

### n=30

| k | count TCG | <count random> +/- sigma | z | density ratio |
|---:|---:|---:|---:|---:|
| 1 | 30 | 30.0 +/- 0.0 | 0.00 | 1.000 |
| 2 | 277 | 275.3 +/- 8.7 | 0.20 | 1.006 |
| 3 | 1285 | 1025.3 +/- 98.1 | 2.65 | 1.253 |
| 4 | 3571 | 1739.5 +/- 337.5 | 5.43 | 2.053 |
| 5 | 6449 | 1430.1 +/- 469.9 | 10.68 | 4.509 |
| 6 | 7859 | 585.5 +/- 303.2 | 23.99 | 13.424 |
| 7 | 6527 | 120.0 +/- 97.3 | 65.85 | 54.369 |
| 8 | 3640 | 12.2 +/- 15.8 | 229.67 | 299.588 |
| 9 | 1301 | 0.6 +/- 1.1 | 1183.26 | 2365.455 |
| 10 | 268 | 0.0 +/- 0.0 | Infinity | NA |
| 11 | 24 | 0.0 +/- 0.0 | Infinity | NA |

### n=35

| k | count TCG | <count random> +/- sigma | z | density ratio |
|---:|---:|---:|---:|---:|
| 1 | 35 | 35.0 +/- 0.0 | 0.00 | 1.000 |
| 2 | 383 | 386.1 +/- 7.5 | -0.41 | 0.992 |
| 3 | 2088 | 1787.2 +/- 115.5 | 2.61 | 1.168 |
| 4 | 6795 | 3897.9 +/- 571.3 | 5.07 | 1.743 |
| 5 | 14417 | 4244.8 +/- 1175.1 | 8.66 | 3.396 |
| 6 | 20865 | 2380.6 +/- 1100.9 | 16.79 | 8.765 |
| 7 | 21003 | 696.3 +/- 490.7 | 41.38 | 30.166 |
| 8 | 14698 | 102.8 +/- 103.4 | 141.17 | 142.907 |
| 9 | 7000 | 5.8 +/- 8.8 | 792.54 | 1217.391 |
| 10 | 2156 | 0.1 +/- 0.2 | 9641.70 | 43120.000 |
| 11 | 385 | 0.0 +/- 0.0 | Infinity | NA |
| 12 | 30 | 0.0 +/- 0.0 | Infinity | NA |

### n=40

| k | count TCG | <count random> +/- sigma | z | density ratio |
|---:|---:|---:|---:|---:|
| 1 | 40 | 40.0 +/- 0.0 | 0.00 | 1.000 |
| 2 | 489 | 491.7 +/- 13.0 | -0.21 | 0.995 |
| 3 | 2968 | 2464.7 +/- 199.1 | 2.53 | 1.204 |
| 4 | 10800 | 5638.9 +/- 972.4 | 5.31 | 1.915 |
| 5 | 25860 | 6260.3 +/- 1979.1 | 9.90 | 4.131 |
| 6 | 42828 | 3492.4 +/- 1828.7 | 21.51 | 12.263 |
| 7 | 50310 | 987.4 +/- 788.5 | 62.55 | 50.955 |
| 8 | 42243 | 137.2 +/- 157.6 | 267.10 | 308.006 |
| 9 | 25150 | 8.3 +/- 13.4 | 1881.06 | 3030.120 |
| 10 | 10339 | 0.1 +/- 0.2 | 46237.19 | 206780.000 |
| 11 | 2778 | 0.0 +/- 0.0 | Infinity | NA |
| 12 | 436 | 0.0 +/- 0.0 | Infinity | NA |
| 13 | 30 | 0.0 +/- 0.0 | Infinity | NA |

## Gaps Combinadic no TCG

| n | k | cliques | gap medio | range gap | entropia/max | gaps unicos |
|---:|---:|---:|---:|---:|---:|---:|
| 10 | 2 | 31 | 1.467 | [1, 4] | 0.2316 | 3 |
| 10 | 3 | 42 | 2.878 | [1, 11] | 0.3922 | 7 |
| 15 | 2 | 71 | 1.486 | [1, 4] | 0.2064 | 4 |
| 15 | 3 | 159 | 2.873 | [1, 22] | 0.3138 | 12 |
| 20 | 2 | 127 | 1.500 | [1, 4] | 0.1652 | 3 |
| 20 | 3 | 405 | 2.817 | [1, 36] | 0.2525 | 17 |
| 25 | 2 | 199 | 1.510 | [1, 4] | 0.1677 | 4 |
| 25 | 3 | 794 | 2.899 | [1, 50] | 0.2300 | 22 |
| 30 | 2 | 277 | 1.572 | [1, 4] | 0.1601 | 4 |
| 30 | 3 | 1285 | 3.159 | [1, 66] | 0.2250 | 30 |
| 35 | 2 | 383 | 1.555 | [1, 5] | 0.1557 | 5 |
| 35 | 3 | 2088 | 3.136 | [1, 84] | 0.2027 | 29 |
| 40 | 2 | 489 | 1.596 | [1, 6] | 0.1512 | 5 |
| 40 | 3 | 2968 | 3.329 | [1, 98] | 0.1989 | 39 |

## Red Team

- Possivel contraexemplo: o excesso de cliques pode ser explicado por heterogeneidade de graus do TCG_n, nao por uma estrutura de enderecos combinadic.
- Risco de artefato: baixo para contagens exatas em n<=40 por ground truth K4 e omega(TCG_n)=pi(n)+1; medio para interpretacao estatistica por usar apenas G(n,p).
- Benchmark injusto: parcial, porque G(n,p) preserva densidade de arestas mas nao sequencia de graus.
- Metrica mede o avanco real? Parcial. Conta riqueza de cliques, mas ainda nao isola a causa aritmetica.
- Conclusao: manter como R2 se PASSOU; proximo teste deve usar controle com sequencia de graus preservada.

## Limitacoes

- Comparacao usa G(n,p) Erdos-Renyi; nao controla sequencia de graus.
- n<=40; ainda nao testa regime assintotico.
- Gaps analisados apenas para k=2 e k=3 do TCG_n.

## Proximo Teste

Comparar TCG_n contra configuracao aleatoria que preserve a sequencia de graus, para separar efeito de coprimalidade de efeito de hubs como o vertice 1 e os primos grandes.
