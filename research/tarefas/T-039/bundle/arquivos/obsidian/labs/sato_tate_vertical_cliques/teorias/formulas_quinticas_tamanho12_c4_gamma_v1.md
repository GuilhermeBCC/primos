# Formulas Quinticas de Tamanho 12 em c4(Gamma)

## Autor

Guilherme Farias Lima

## Status

Resultado experimental R2 local.

## Nivel de Rigor

R2 computacional local.

## Resumo

As 4 orbitas quinticas de tamanho 12 de `M4 = 24*2^14*c4(Gamma_e)` tambem fecham em familias de borda e `u_p`. Nenhum termo `T5` foi observado nesta camada.

## Familias

```txt
1 orbita : 2(p-4)(p-5)
1 orbita : -6(p-5)
2 orbitas: 4u_p - 2p + 22
```

## Subtotal

A soma dos representantes e:

```txt
2(p-4)(p-5) - 6(p-5) + 2(4u_p - 2p + 22)
= 2p^2 - 28p + 8u_p + 114.
```

Multiplicando pelo tamanho orbital 12:

```txt
S5_12 = 24(p^2 - 14p + 4u_p + 57).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_quinticas_tamanho12_c4_gamma.py`
- Resultado: `resultados/auditoria_quinticas_tamanho12_c4_gamma.txt`
- Tabela: `resultados/formulas_quinticas_tamanho12_c4_gamma.csv`
- Status: `PASSOU`

## Red Team

**Possivel contraexemplo:** um primo maior pode quebrar uma formula individual.

**Risco de artefato:** moderado; o resultado e ajuste exato com auditoria computacional, nao prova formal.

**Metrica mede o avanco real?** Sim para a camada de tamanho 12; nao mede o grau 5 completo.

**Conclusao:** manter como R2 e consolidar `48+24+12`.

## Limitacoes

Nao ha prova simbolica. Restam orbitas de tamanho `8`, `6` e `4`. Esta camada nao valida `X_k`, `T5` como necessario, nem `W_3`.

## Proximo Passo

Consolidar `S5_48_24_12` e depois atacar as orbitas pequenas restantes.
