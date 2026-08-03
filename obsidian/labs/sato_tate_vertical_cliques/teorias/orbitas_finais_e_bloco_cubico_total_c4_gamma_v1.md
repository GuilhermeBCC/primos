# Orbitas Finais e Bloco Cubico Total de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Resultado local para o bloco cubico completo.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Fechar as tres orbitas cubicas restantes de S1-247 e consolidar o grau 3 inteiro
da expansao de:

```txt
M4(p)=24*2^14*c_4(Gamma_e).
```

Esta nota nao usa `X_k`, `W_3`, regressao, `3F2` ou formas modulares.

## Orbitas Finais

```txt
C3_04: A10*A20*A30, tamanho 8
C3_16: E12*E13*E14, tamanho 4
C3_17: E12*E13*E23, tamanho 4
```

As formulas locais sao:

```txt
C3_04 = 3(p-3)(p-5),
C3_16 = -6(p-5),
C3_17 = -6(p-5).
```

Logo o subtotal final e:

```txt
S3_final = 8*C3_04 + 4*C3_16 + 4*C3_17
         = 24(p-5)^2.
```

## Bloco Cubico Total

Somando os blocos anteriores:

```txt
S3_48 = 48(p-5)(5p-23),
S3_24 = 24(5p^2-60p+175),
S3_12 = -12(p-5)(p^2-11p+52),
S3_final = 24(p-5)^2.
```

Obtemos:

```txt
B3(p) = -12p^3 + 576p^2 - 5268p + 13440.
```

Assim, os `binom(14,3)=364` termos cubicos estao fechados como polinomio. Isso
nao implica fechamento de `M4`, pois graus `4+` continuam abertos.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_orbitas_finais_e_bloco_cubico_total_c4_gamma.py`
- Resultado: `resultados/auditoria_orbitas_finais_e_bloco_cubico_total_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** fechar o grau 3 por soma simbolica sem auditar as
orbitas finais poderia esconder erro de multiplicidade, especialmente em
classes pequenas com estabilizador grande.

**Risco de artefato:** medio-baixo. A auditoria usa soma direta em `D4`,
reducoes de fibra e recomposicao por subtotais.

**Metrica mede o avanco real?** Sim para o grau 3 da expansao de `M4`. Nao mede
graus `4+`, nao valida `X_k` e nao valida `W_3`.

**Explicacao alternativa:** o grau 3 inteiro ser polinomial sugere que o
primeiro conteudo aritmetico, se existir nessa expansao, deve estar em graus
`4+`.

**Conclusao:** o bloco cubico total deve ser usado como novo prefixo
combinatorio, nao como evidencia modular.

## Limitacoes

1. Graus `4+` continuam abertos.
2. A comparacao `C0+L+B2+B3` contra `M4` ainda nao foi refeita.
3. Nao ha evidencia positiva para `X_k` ou `W_3`.

## Proximo Passo

Comparar o novo prefixo:

```txt
C0 + L_total + B2 + B3
```

contra `M4` bruto e medir o novo residuo de graus `>=4`.
