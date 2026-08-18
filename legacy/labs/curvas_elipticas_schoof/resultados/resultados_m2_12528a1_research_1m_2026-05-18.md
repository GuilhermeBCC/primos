# Resultado — M2 12528.a1 Research 1M

## Autor
Guilherme Farias Lima

## Status
Inconclusivo

## Nivel de Rigor
R1

## Hipotese
Se a instabilidade observada em `100000` e `300000` for principalmente efeito de escala curta, entao o modo `research` com `MAX_P=1000000` deve reduzir o CV para abaixo de `0.35` ou mostrar tendencia clara de estabilizacao.

## Predicao
O run `lmfdb_12528a1 research` deve manter ground truth `22/22 PASS`, processar `78498` primos ate `10^6` e produzir CV menor que `0.35` ou pelo menos menor que o CV de `300000` (`0.5447`).

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: research 1M estabiliza CV do M2 para 12528.a1
arquivo_teorico: obsidian/labs/curvas_elipticas_schoof/LOG_PESQUISA.md
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_research_1m_output_2026-05-18.txt
entrada: perfil=lmfdb_12528a1, modo=research, MAX_P=1000000
resultado_esperado: ground truth 22/22 PASS; CV < 0.35 ou tendencia clara
resultado_obtido: 22/22 PASS; 78498 primos; S2=-7.83; tempo=1490.1s; theta_EC=0.8167 com CV=0.6104
status: FALHOU critério de estabilizacao; INCONCLUSIVO para theta_eff
nivel_rigor: R1
observacoes: aumentar escala sem novo detrend/janelas nao estabilizou o termometro
```

## Comparacao de Escalas

| Escala | Modo | Primos | Tempo | S2 | Drift medio | theta_EC | CV |
|---:|---|---:|---:|---:|---:|---:|---:|
| 100000 | smoke | 9592 | 70.6s | -21.66 | -0.00225860 | 0.3275 | 0.7577 |
| 300000 | custom | 25997 | 213.7s | 79.89 | 0.00307313 | 0.6857 | 0.5447 |
| 1000000 | research | 78498 | 1490.1s | -7.83 | -0.00009978 | 0.8167 | 0.6104 |

## Red Team

**Possivel contraexemplo:** O valor `theta_EC=0.8167` pode ser efeito de drift residual e janela final parcial `[500K,5M]`, nao comportamento assintotico.

**Risco de artefato:** Alto para `theta_EC`, baixo para ground truth e contagem C++.

**Metrica mede o avanco real?** Parcial. O teste mede que o motor escala ate `10^6`; nao mede ainda o expoente assintotico de forma confiavel.

**Explicacao alternativa:** O detrend por media global `mu*pi(x)` e fraco para esta L-function. O sinal muda de sinal entre escalas e a janela final tem apenas `91` amostras, inflando a variancia.

**Conclusao:** nao rodar escalas maiores como proximo passo direto. Primeiro corrigir detrend e protocolo de janelas.

## Anomalia Detectada

**Contexto:** comparacao `100k -> 300k -> 1M`.

**O que era esperado:** CV cair monotonicamente ou ficar abaixo de `0.35`.

**O que foi observado:** CV caiu de `0.7577` para `0.5447`, mas subiu para `0.6104` em `1M`; `theta_EC` subiu continuamente `0.3275 -> 0.6857 -> 0.8167`.

**Por que isso e estranho:** Mais escala deveria reduzir variabilidade se o detrend e as janelas estivessem capturando o regime correto.

**Possiveis explicacoes:**
1. Drift residual nao removido pela media global.
2. Janela `[500K,5M]` parcial e com poucos pontos distorce o CV.
3. O perfil `12528.a1` tem comportamento de rank/sinal funcional que exige detrend via termo explicito da L-function, nao detrend linear.

**Teste para distinguir bug de fenomeno:** repetir `1M` com janelas adaptativas iguais em contagem de amostras e detrend local/rolling; comparar CV com o run atual.

**Nivel:** Anomalia significativa.

## Proximo Passo Recomendado

Antes de aumentar para alem de `1M`, implementar um dos controles:

1. **Janelas adaptativas no research:** 5 janelas logaritmicas ate `MAX_P`, evitando janela final vazia/parcial.
2. **Detrend local:** subtrair media por janela em vez de media global.
3. **Comparacao lado a lado:** global detrend vs local detrend no mesmo output.

Critério de sucesso do proximo teste: CV menor que `0.35` ou queda monotônica consistente em `100k`, `300k`, `1M`.
