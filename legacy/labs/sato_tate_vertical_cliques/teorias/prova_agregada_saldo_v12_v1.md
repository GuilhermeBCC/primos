# Prova agregada do saldo v12

## Autor

Guilherme Farias Lima

## Status

Proposicao validada.

## Nivel de Rigor

R3 agregado, herdando:

- `teorias/prova_orbita_61_u_final_v1.md`;
- `teorias/prova_orbitas_polinomiais_saldo_v12_v1.md`;
- `validacoes/auditoria_agregada_saldo_v12.py`.

## Hipotese Central

As cinco orbitas finais cobrem exatamente os 11 masks restantes do mapa v12 e
somam:

```txt
S_saldo_v12 = p^3 - 12p^2 + 56p - 105 - 6u.
```

## Orbitas

| Orbita | Masks | Formula |
| --- | --- | --- |
| O01 | `[0]` | `p^3 - 9p^2 + 26p - 24` |
| O02 | `[63]` | `3p - 9` |
| O03 | `[64,128,256]` | `6p - 24` |
| O04 | `[127,191,319]` | `-12 - 6u` |
| O05 | `[192,320,384]` | `-3p^2 + 21p - 36` |

Somando:

```txt
S_saldo_v12 = p^3 - 12p^2 + 56p - 105 - 6u.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_agregada_saldo_v12.py`
- Resultado: `resultados/auditoria_agregada_saldo_v12.txt`
- Status: `PASSOU`
- Controles:
  - `masks_total=11`;
  - `masks_unicos=11`;
  - soma orbital igual a soma direta;
  - 14/14 primos.

## Red Team

**Possivel contraexemplo:** sobreposicao com a cobertura v12. Esta nota fecha
apenas o saldo; a auditoria final dos 512 masks deve verificar particao total.

**Risco de artefato:** baixo para o agregado, pois todas as orbitas locais ja
foram provadas e a auditoria compara soma direta e soma por formulas.

**Conclusao:** o saldo v12 esta pronto para fechamento global dos 512 masks.

## Proximo Passo

Criar auditoria final dos 512 masks somando mapa v12 e saldo v12.
