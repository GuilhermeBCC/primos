# Prova agregada das assinaturas extremas (1,0) e (5,0)

## Autor

Guilherme Farias Lima

## Status

Proposicao validada.

## Nivel de Rigor

R3 para os agregados `(1,0)` e `(5,0)`, herdando as provas locais R3 de
`teorias/prova_orbitas_10_50_extremos_v1.md` e a auditoria de contabilidade
em `validacoes/auditoria_agregada_10_50.py`.

## Hipotese Central

As quatro orbitas extremas provadas localmente cobrem exatamente os blocos
completos de assinaturas `(1,0)` e `(5,0)`, sem sobreposicao e sem masks de
outra assinatura.

## Definicoes

| Bloco | Orbitas | Masks | Formula |
| --- | --- | --- | --- |
| `(1,0)` | O01/O02 | `[1,4,16]`, `[2,8,32]` | `-6p^2 + 42p - 72` |
| `(5,0)` | O01/O02 | `[31,55,61]`, `[47,59,62]` | `6p - 42` |

## Desenvolvimento

Das provas locais:

```txt
O10_01 = -3p^2 + 21p - 36
O10_02 = -3p^2 + 21p - 36
O50_01 = 3p - 21
O50_02 = 3p - 21
```

Logo:

```txt
S_(1,0) = -6p^2 + 42p - 72
S_(5,0) = 6p - 42
S_(1,0) + S_(5,0) = -6p^2 + 48p - 114
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_agregada_10_50.py`
- Resultado: `resultados/auditoria_agregada_10_50.txt`
- Status: `PASSOU`
- Controles:
  - `masks10_unicos=6`;
  - `masks50_unicos=6`;
  - `masks_combinados_unicos=12`;
  - `signature10_ok=True`;
  - `signature50_ok=True`.

## Red Team

**Possivel contraexemplo:** sobreposicao com blocos ja cobertos no mapa v11.
Isso nao e decidido por esta prova agregada; deve ser checado no mapa v12.

**Risco de artefato:** baixo para a soma agregada, pois a auditoria confere
somas orbitais, soma direta por assinatura e soma combinada.

**Explicacao alternativa:** a diferenca quadratica-linear nao e uma simetria
aritmetica nova; e consequencia das provas locais dos representantes.

**Conclusao:** os blocos `(1,0)` e `(5,0)` estao prontos para incorporacao ao
mapa global v12.

## Limitacoes

Esta nota nao prova nada sobre os 11 masks restantes esperados apos v12:
`(0,0)`, `(0,1)`, `(0,2)`, `(6,0)` e `(6,1)`.

## Proximo Passo

Atualizar o mapa global para v12, esperando cobertura `501/512` e saldo `11`.
