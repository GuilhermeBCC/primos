---
id: STV-red-team-decomposicao-nucleos-x-par-grande-v1-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/red_team_decomposicao_nucleos_x_par_grande_v1_beta.md`
> - **digest da origem:** `b64a902bf157e27d…`
> - **o original declara:** *"Status: Resultado experimental forte, ainda sem prova formal."* · *"Nivel de Rigor: R2 beta."* · *"Status: `PASSOU_COMO_RED_TEAM`"*

---
# Red Team da Decomposicao `6 zero + 8A - 8A`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental forte, ainda sem prova formal.

## Nivel de Rigor

R2 beta.

## Resumo

A decomposicao dos 15 nucleos em `x` do par residual grande indicava:

```txt
6 nucleos zero + 8 nucleos iguais a A(p) + 1 nucleo excepcional -8A(p).
```

Este red team ampliou a escala para primos `p == 1 mod 4` ate `149` e verificou
as tres subidentidades:

1. os 6 nucleos zero permanecem zero;
2. os 8 nucleos residuais permanecem iguais entre si;
3. o nucleo excepcional permanece igual a `-8A(p)`.

Todas passaram.

## Validacao Computacional

- Arquivo principal: `validacoes/red_team_decomposicao_nucleos_x_par_grande.py`
- Resultado principal: `resultados/red_team_decomposicao_nucleos_x_par_grande.txt`
- Checagem auxiliar: `validacoes/checagem_A_nucleos_x_vs_u.py`
- Resultado auxiliar: `resultados/checagem_A_nucleos_x_vs_u.txt`
- Status: `PASSOU_COMO_RED_TEAM`

Primos testados:

```txt
13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149
```

## Formula Experimental para `A(p)`

A checagem auxiliar identificou:

```txt
A(p) = -6u(p) - 12.
```

Consequentemente, o nucleo excepcional vale:

```txt
-8A(p) = 48u(p) + 96.
```

Isto torna o cancelamento experimental:

```txt
8(-6u-12) + (48u+96) = 0.
```

## Red Team

**Hipotese avaliada:** a decomposicao `6 zero + 8A - 8A` poderia ser coincidencia dos quatro primos iniciais.

**Resultado:** nao foi refutada ate `p=149`.

**Risco de artefato:** medio-baixo para a igualdade experimental, porque o teste
recalcula os nucleos diretamente. Medio para a formula `A=-6u-12`, pois a
checagem auxiliar usa os valores `A(p)` salvos pelo red team em vez de
recalcular tudo no mesmo script.

**Conclusao:** promover a decomposicao para R2 beta, nao para R3.

## Limitacoes

Ainda faltam:

- prova dos 6 nucleos zero;
- prova de igualdade dos 8 nucleos residuais;
- prova do nucleo excepcional `48u+96`;
- derivacao de `A(p)=-6u(p)-12` por soma de Legendre/Jacobi.

## Proximo Passo

Atacar primeiro a classe residual comum `A(p)`. O teste minimo formal e escolher
um dos oito nucleos `A`, escrever sua soma como:

```txt
sum_{u,v} outer(u,v) * sum_x chi(kernel_x(x;u,v)),
```

e reduzir a soma interna em `x` a uma curva de Legendre ou a uma identidade
Jacobi que produza `-6u-12`.

