---
id: STV-decomposicao-nucleos-x-par-grande-v1-beta
tipo_documento: estudo.relatorio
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/decomposicao_nucleos_x_par_grande_v1_beta.md`
> - **digest da origem:** `5d4c197ed60df223…`
> - **o original declara:** *"Status: Resultado experimental promissor."* · *"Nivel de Rigor: R1."* · *"Status: `PASSOU_COMO_DECOMPOSICAO`"*

---
# Decomposicao por Nucleos em `x` do Par Residual Grande

## Autor

Guilherme Farias Lima

## Status

Resultado experimental promissor.

## Nivel de Rigor

R1.

## Resumo

A parametrizacao `u=y/x`, `v=z/x` reduziu a soma afim do par residual grande a
15 nucleos em `x`, formados por subconjuntos de:

```txt
x, 1-x, 1-ux, 1-vx.
```

Esta validacao decompôs a soma total por nucleo. O resultado revelou uma
estrutura mais forte do que o esperado:

- 6 nucleos zeram em todos os primos testados;
- 8 nucleos possuem exatamente o mesmo vetor residual `A(p)`;
- 1 nucleo excepcional possui o vetor `-8A(p)`.

Assim, nos primos testados, o cancelamento global tem a forma:

```txt
8A(p) - 8A(p) = 0.
```

## Hipotese

Se o cancelamento do par residual grande nao ocorre por fibras `(u,v)` nem por
classes anharmonicas simples, entao ele pode ocorrer apos decompor a soma pelos
nucleos internos em `x`.

## Predicao

A soma dos 15 nucleos deve recompor o zero global, e a tabela de nucleos deve
identificar quais partes sao realmente residuais.

## Validacao Computacional

- Arquivo: `validacoes/decomposicao_nucleos_x_par_grande.py`
- Resultado: `resultados/decomposicao_nucleos_x_par_grande.txt`
- Entrada: `p=13,17,29,37`
- Status: `PASSOU_COMO_DECOMPOSICAO`

Resumo:

```txt
nucleos=15
zero_kernels=6
nonzero_kernels=9
totais_por_primo=(0, 0, 0, 0)
```

## Classes Efetivas

### Classe zero

Os seguintes nucleos zeraram em todos os primos testados:

```txt
1-ux
1-vx
1-x
1-ux*1-vx
1-x*1-ux
1-x*1-vx
```

### Classe residual comum `A(p)`

Oito nucleos deram o mesmo vetor:

```txt
A(p)=(-42, 78, -138, 198)
```

para `p=(13,17,29,37)`:

```txt
x
x*1-ux
x*1-vx
x*1-x
x*1-ux*1-vx
x*1-x*1-ux
x*1-x*1-vx
x*1-x*1-ux*1-vx
```

### Nucleo excepcional `-8A(p)`

O nucleo:

```txt
1-x*1-ux*1-vx
```

deu:

```txt
(336, -624, 1104, -1584) = -8A(p).
```

## Interpretacao

O cancelamento global do par grande nao e uma soma desorganizada de 15 nucleos.
Nas escalas testadas, ele reduz a uma identidade entre uma classe residual
comum e um nucleo excepcional:

```txt
8 * classe_residual_comum + nucleo_excepcional = 0.
```

Isso sugere que o proximo alvo formal nao deve ser a soma completa de 90
termos, mas sim:

1. provar que os 6 nucleos zero realmente zeram;
2. provar que os 8 nucleos residuais comuns sao iguais;
3. provar que o nucleo excepcional vale `-8` vezes a classe comum.

## Red Team

- Possivel artefato: a igualdade dos vetores pode valer apenas nos quatro
  primos testados.
- Controle executado: a soma por nucleos recompôs exatamente a soma global
  zero.
- Risco remanescente: ainda falta ampliar a escala e produzir uma derivacao
  simbolica das igualdades entre nucleos.

## Limitacoes

Esta nota nao prova o par residual grande. Ela identifica a decomposicao
experimental que torna a prova mais atacavel.

## Proximo Passo

Red-teamar a igualdade entre nucleos em escala maior e, em seguida, tentar
provar as tres classes efetivas por somas de Legendre em `x`.

