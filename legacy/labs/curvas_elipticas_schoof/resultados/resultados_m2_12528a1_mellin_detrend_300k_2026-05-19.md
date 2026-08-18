# Resultado — M2 12528.a1 Explicit/Mellin Detrend 300k

## Autor
Guilherme Farias Lima

## Status
Falhou robustez fora da amostra

## Nivel de Rigor
R1

## Hipotese
Se o residuo de `S2(X)` contem uma componente de baixa frequencia governada pelos zeros ja validados de `L(E,s)`, entao um detrend com frequencias fixas da formula explicita/Mellin deve reduzir o CV e generalizar em holdout por janelas.

## Predicao
No run `lmfdb_12528a1 300000 300000 10`, o canal `EXPLICIT/MELLIN DETREND` deveria atingir `CV < 0.35` nos dois splits de holdout, com pelo menos `4` janelas de teste por split.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: canal explicit/Mellin com zeros pre-registrados melhora M2 EC fora da amostra
arquivo_teorico: obsidian/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_300k_mellin_detrend_output_2026-05-19.txt
entrada: perfil=lmfdb_12528a1, MAX_P=300000, windows=10 adaptive
resultado_esperado: ambos holdouts Mellin com CV < 0.35 e >=4 janelas de teste
resultado_obtido: Mellin global CV=0.4780; holdout odd->even CV=1.8609; holdout even->odd CV=1.6024
status: FALHOU ROBUSTEZ
nivel_rigor: R1
observacoes: melhora global insuficiente e nao generaliza fora da amostra
```

## Implementacao

O canal testado usou uma base pre-registrada:

```txt
S2 ≈ a*pi(x) + b*pi(x)/log(x)
     + Σ sqrt(x/log x) * [c_gamma cos(gamma*u) + d_gamma sin(gamma*u)]
u = log(x/sqrt(N))
N = 12528
```

As `16` frequencias `gamma` vieram dos zeros validados para `12528.a1` em `zeros_LE_v10.cpp`. Os coeficientes foram ajustados por minimos quadrados regularizados; a validacao relevante foi feita por holdout de janelas.

## Resultado

| Canal | theta_EC | CV | Status |
|---|---:|---:|---|
| global detrend | 0.6244 | 0.6620 | Falhou |
| local detrend | 0.9666 | 0.4076 | Falhou |
| log detrend | 0.5022 | 0.9611 | Falhou |
| explicit/Mellin global | 0.7839 | 0.4780 | Falhou |
| holdout log odd->even | 0.8220 | 0.3024 | Passa isoladamente |
| holdout log even->odd | 0.3806 | 0.9629 | Falhou |
| holdout Mellin odd->even | 1.1000 | 1.8609 | Falhou |
| holdout Mellin even->odd | 0.3000 | 1.6024 | Falhou |

## Sanity Check

- Ground truth LMFDB: `22/22 PASS`.
- Primos processados: `25997`.
- Tempo `a_p`: `299.3s`.
- Janelas: `10 adaptive`.
- Cada split de holdout usou `5` janelas de teste.

## Red Team

**Possivel contraexemplo:** O proprio holdout e contraexemplo: os coeficientes ajustados em uma paridade de janelas nao transportam para a outra.

**Risco de artefato:** Alto no ajuste global; controlado parcialmente pelo holdout, que reprovou o metodo.

**Metrica mede o avanco real?** Sim para robustez de detrend; nao resolve por si a escolha da estatistica correta de M2 EC.

**Explicacao alternativa:** A base de zeros baixos e flexivel o bastante para reduzir variacao dentro da amostra, mas nao captura o termo aritmetico correto da formula explicita para esta soma.

**Conclusao:** nao usar este canal como justificativa para escalar. A hipotese especifica foi enfraquecida/refutada em R1.

## Anomalia Detectada

**Contexto:** canal explicit/Mellin em `300k`.

**O que era esperado:** se os zeros baixos controlassem o drift residual, os dois holdouts teriam CV baixo.

**O que foi observado:** o CV global caiu para `0.4780`, mas os holdouts ficaram acima de `1.6`.

**Por que isso e estranho:** a presenca de frequencias corretas nao basta; ou a estatistica `S2` nao corresponde ao lado aritmetico correto da formula explicita, ou o peso/amplitude usado esta errado.

**Teste para distinguir bug de fenomeno:** abandonar `S2=Σa_p/sqrt(p)` como objeto primario e implementar uma soma do tipo derivada logaritmica com pesos de Mangoldt/Euler powers.

**Nivel:** Anomalia significativa.

## Proximo Passo

Nao escalar este canal. A proxima tentativa deve construir a soma aritmetica da formula explicita de `L(E,s)`, incluindo pesos de log e potencias de primos, em vez de tentar detrendar `Σa_p/sqrt(p)` por regressao.
