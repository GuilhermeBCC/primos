# Prova agregada das 12 orbitas de maior risco

## Autor

Guilherme Farias Lima

## Status

Proposicao validada no escopo `p == 1 mod 4`, `p` primo.

## Nivel de Rigor

R3.

## Resumo

Esta nota consolida as 12 orbitas de maior risco do complemento das 512 masks:

```txt
(4,2): 9 orbitas, 45 masks
(5,3): 2 orbitas, 6 masks
(6,3): 1 orbita, 1 mask
```

O bloco agregado de 52 masks vale:

```txt
S_risco_52(p) = 45p - 315 + 2u p - 44u
              = 45(p-7) + 2u(p-22).
```

Aqui `p=A^2+B^2`, `A` impar, `B` par, e `u=A^2-B^2`.

## Tabela de Orbitas

| ID | Assinatura | Rep | Tamanho | Formula orbital | Prova |
| --- | --- | ---: | ---: | --- | --- |
| O01 | `(4,2)` | 207 | 6 | `6p-42` | `prova_orbitas_4_2_bloco_p7_v1.md` |
| O02 | `(4,2)` | 215 | 3 | `3p-21` | `prova_orbitas_4_2_bloco_p7_v1.md` |
| O03 | `(4,2)` | 219 | 6 | `12p-48` | `prova_orbitas_4_2_polinomiais_restantes_v1.md` |
| O04 | `(4,2)` | 221 | 6 | `-24-12u` | `prova_orbitas_4_2_u_restantes_v1.md` |
| O05 | `(4,2)` | 222 | 6 | `6p-42` | `prova_orbitas_4_2_bloco_p7_v1.md` |
| O06 | `(4,2)` | 235 | 3 | `3p-21` | `prova_orbitas_4_2_bloco_p7_v1.md` |
| O07 | `(4,2)` | 237 | 6 | `6p-42` | `prova_orbitas_4_2_bloco_p7_v1.md` |
| O08 | `(4,2)` | 238 | 6 | `-24-12u` | `prova_orbitas_4_2_u_restantes_v1.md` |
| O09 | `(4,2)` | 252 | 3 | `9p-27` | `prova_orbitas_4_2_polinomiais_restantes_v1.md` |
| O10 | `(5,3)` | 479 | 3 | `-12-6u` | `prova_orbitas_5_3_479_495_v1.md` |
| O11 | `(5,3)` | 495 | 3 | `-12-6u` | `prova_orbitas_5_3_479_495_v1.md` |
| O12 | `(6,3)` | 511 | 1 | `2up-8u` | `prova_mask511_completa_v1.md` |

## Soma Agregada

Somando as partes polinomiais:

```txt
(6+3+12+6+3+6+9)p = 45p,
-(42+21+48+42+21+42+27+24+24+12+12) = -315.
```

Somando as partes em `u`:

```txt
(-12-12-6-6-8)u + 2up = 2up - 44u.
```

Logo:

```txt
S_risco_52(p) = 45p - 315 + 2up - 44u.
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_agregada_12_orbitas_risco.py`
- Resultado: `resultados/auditoria_agregada_12_orbitas_risco.txt`
- Status: `PASSOU`

A auditoria verifica:

1. cobertura exata de 52 masks;
2. ausencia de duplicatas;
3. assinaturas esperadas `(4,2)`, `(5,3)`, `(6,3)`;
4. valor de cada orbita pela formula provada;
5. soma direta das 52 masks no dominio restrito `D`;
6. formula agregada `45p-315+2up-44u`.

## Red Team

**Possivel contraexemplo:** fora de `p == 1 mod 4`, as provas por permutacao e
involucao podem mudar sinal. O escopo permanece `p == 1 mod 4`.

**Risco de artefato:** o bloco usa o dominio restrito `D` do refino por
sign-patterns. A auditoria recompila a soma direta nesse dominio e compara com
a formula agregada.

**Risco de overclaim:** esta nota nao prova as 476 masks complementares; prova
apenas as 52 masks de maior risco priorizadas em S1-70/S1-71.

**Conclusao:** promover o bloco das 12 orbitas de maior risco a R3.

## Limitacoes

- Ainda falta classificar/provar as outras 424 masks do complemento.
- A nota agrega provas ja existentes; nao substitui os detalhes locais de cada
  orbita.

## Proximo Passo

Escolher a proxima classe do complemento: `triangulo_de_diferencas_com_bordas`
ou `momentos_lineares_e_bordas`, priorizando classes que reutilizem a tabela de
componentes ja provada.
