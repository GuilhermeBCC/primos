# Orbitas Pequenas e Bloco Quintico Total em c4(Gamma)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R2 local.

## Nivel de Rigor

R2 computacional local.

## Resumo

As 6 orbitas quinticas finais de tamanhos `8`, `6` e `4` cobrem os ultimos `34` termos de grau 5 em `M4 = 24*2^14*c4(Gamma_e)`. Elas tambem fecham em `p,u_p`, sem termo `T5` observado.

Combinando essas orbitas com `S5_48_24_12`, o bloco quintico total e:

```txt
B5 = 12(p^2 u_p + 58p^2 - 33p u_p - 1198p + 264u_p + 4912).
```

## Familias Finais

```txt
1 orbita : 2u_p(p-4)(p-5)
2 orbitas: 4u_p - 2p + 22
3 orbitas: -6(p-5)
```

## Subtotal Pequeno

```txt
S5_small = 12(p^2u_p - 9p u_p - 10p + 24u_p + 62).
```

## Bloco Quintico Total

Somando com:

```txt
S5_48_24_12 = 24(29p^2 - 12p u_p - 594p + 120u_p + 2425)
```

obtemos:

```txt
B5 = S5_48_24_12 + S5_small
   = 12(p^2 u_p + 58p^2 - 33p u_p - 1198p + 264u_p + 4912).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_pequenas_e_bloco_quintico_total_c4_gamma.py`
- Resultado: `resultados/auditoria_orbitas_pequenas_e_bloco_quintico_total_c4_gamma.txt`
- Tabela: `resultados/orbitas_pequenas_e_bloco_quintico_total_c4_gamma.csv`
- Status: `PASSOU`

## Anomalia Detectada

Mesmo apos cobrir todos os `2002` termos quinticos, nenhum termo `T5` foi necessario. O primeiro conteudo aritmetico da camada de grau 5 e `u_p`, nao o momento vertical `T5`.

## Red Team

**Possivel contraexemplo:** um primo maior pode quebrar uma formula individual.

**Risco de artefato:** moderado; o bloco total e composicional a partir de subtotais R2 e nao uma prova por fibras.

**Metrica mede o avanco real?** Sim para fechar experimentalmente `B5`; nao prova simbolicamente a formula.

**Conclusao:** manter como R2. O proximo gate e comparar o prefixo `P5` contra `M4` bruto.

## Limitacoes

Esta nota nao prova `B5` por fibras, nao faz soma direta dos `2002` termos em uma unica auditoria, nao valida `X_k` nem `W_3`.

## Proximo Passo

Comparar `P5=C0+L+B2+B3+B4+B5` contra `M4` bruto e medir o novo residuo `R_ge6`.
