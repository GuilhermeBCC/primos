---
id: STV-fatores-residuo-ge5-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/fatores_residuo_ge5_c4_gamma_v1.md`
> - **digest da origem:** `b0be1de2a667f8a6…`
> - **o original declara:** *"Status: Diagnostico computacional."* · *"Nivel de Rigor: R1/R2 computacional local."* · *"Status: `PASSOU`."*

---
# Fatores simples do residuo `R_ge5`

## Autor

Guilherme Farias Lima

## Status

Diagnostico computacional.

## Nivel de Rigor

R1/R2 computacional local.

## Resumo

Esta nota testa se o residuo

```txt
R_ge5 = M4 - (C0 + L_total + B2 + B3 + B4)
```

tem fator simples universal antes da classificacao dos termos de grau 5.

## Hipotese

Se a remocao dos graus `0..4` revelou uma borda estrutural, entao algum fator
`p-a`, par `(p-a)(p-b)` ou normalizacao constante deve dividir todas as linhas
nao nulas de `R_ge5`.

## Predicao

A auditoria deve separar:

- gcd global dos residuos nao nulos;
- gcd por sinal;
- gcd por `c4=0` e `c4!=0`;
- fatores `p-a`, pares e potencias de `2`/`3` que passam ou falham.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_fatores_residuo_ge5_c4_gamma.py`
- Comando: `python validacoes/auditoria_fatores_residuo_ge5_c4_gamma.py`
- Resultado: `resultados/auditoria_fatores_residuo_ge5_c4_gamma.txt`
- CSV: `resultados/fatores_residuo_ge5_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: gcd global, por sinal e por `c4=0/naozero` igual a `24`; nenhum
  fator `p-a` ou par `(p-a)(p-b)` passa em todas as linhas nao nulas.

## Red Team

- Contraexemplo simples: fator aceito por causa de linhas de residuo zero, mas
  falhando em linhas nao nulas.
- Risco de artefato: interpretar gcd de subgrupo como fator universal.
- Explicacao alternativa: divisibilidade por constante pode vir da escala
  `24*2^14`, nao de estrutura aritmetica.
- Conclusao: se nao houver fator universal, classificar grau 5 por orbitas.

## Limitacoes

Divisibilidade nao deriva formulas de grau 5 e nao valida `X_k` ou `W_3`.
