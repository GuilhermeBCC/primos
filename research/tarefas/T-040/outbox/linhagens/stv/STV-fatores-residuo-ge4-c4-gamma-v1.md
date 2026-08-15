---
id: STV-fatores-residuo-ge4-c4-gamma-v1
tipo_documento: investigacao.pre_registro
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/fatores_residuo_ge4_c4_gamma_v1.md`
> - **digest da origem:** `78480a398e92ea17…`
> - **o original declara:** *"Status: Diagnostico computacional local."* · *"Nivel de Rigor: R1/R2 computacional local."*

---
# Fatores Simples do Residuo `R_ge4`

## Autor

Guilherme Farias Lima

## Status

Diagnostico computacional local.

## Nivel de Rigor

R1/R2 computacional local.

## Objetivo

Testar se o residuo:

```txt
R_ge4 = M4 - (C0+L_total+B2+B3)
```

tem algum fator simples de borda antes de expandir os `binom(14,4)=1001`
termos quarticos.

Esta nota nao usa `X_k`, `W_3`, regressao, `3F2` ou formas modulares.

## Hipotese

Se o fechamento do grau 3 removeu a parte polinomial dominante, entao poderia
aparecer algum fator de borda universal, como:

```txt
p-a
```

ou pares:

```txt
(p-a)(p-b).
```

## Predicao

A auditoria deve classificar quais fatores passam em todas as linhas nao nulas
de `R_ge4`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_fatores_residuo_ge4_c4_gamma.py`
- Resultado: `resultados/auditoria_fatores_residuo_ge4_c4_gamma.txt`
- CSV: `resultados/fatores_residuo_ge4_c4_gamma.csv`
- Status esperado: `PASSOU` como diagnostico

## Red Team

**Possivel contraexemplo:** zeros iniciais de `R_ge4` podem mascarar fator falso.

**Controle:** a auditoria separa linhas totais e linhas com residuo nao nulo.

**Risco de artefato:** medio. O teste so ve divisibilidade, nao deriva o grau 4.

**Conclusao permitida:** se nenhum fator de borda passa, nao usar normalizacao
por `(p-a)` ou `(p-a)(p-b)` antes da classificacao quartica.

## Limitacoes

1. Nao deriva termos quarticos.
2. Nao prova ausencia de estrutura.
3. Nao valida `X_k` nem `W_3`.

## Proximo Passo

Classificar termos quarticos por incidencia ou ampliar a tabela bruta se a
normalizacao fina exigir mais primos.
