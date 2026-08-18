# Resultado — M2 12528.a1 Global vs Local Detrend 300k

## Autor
Guilherme Farias Lima

## Status
Inconclusivo / Red Team de Detrend

## Nivel de Rigor
R1

## Hipotese
Se o CV alto do M2 para `12528.a1` for causado principalmente por drift global mal subtraido, entao o detrend local por janela deve reduzir o CV em relacao ao detrend global no mesmo run.

## Predicao
No run `lmfdb_12528a1 300000`, o CV do detrend local deveria ser menor que `0.5447`, que era o CV global observado no experimento 300k anterior.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: detrend local por janela reduz CV do M2 para 12528.a1
arquivo_teorico: obsidian/labs/curvas_elipticas_schoof/LOG_PESQUISA.md
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_300k_global_local_output_2026-05-18.txt
entrada: perfil=lmfdb_12528a1, MAX_P=300000, janelas adaptativas, detrend global e local
resultado_esperado: CV(local) < CV(global)
resultado_obtido: CV(global)=0.5447; CV(local)=0.7302
status: FALHOU para detrend local simples; motor PASSOU
nivel_rigor: R1
observacoes: local detrend piorou em 300k; nao usar como proxima promocao
```

## Resultado

| Detrend | theta_EC | CV |
|---|---:|---:|
| Global | 0.6857 | 0.5447 |
| Local por janela | 0.6476 | 0.7302 |

## Comparacao com Smoke 100k

| Escala | Global theta | Global CV | Local theta | Local CV |
|---:|---:|---:|---:|---:|
| 100000 | 0.3275 | 0.7577 | 0.9685 | 0.4056 |
| 300000 | 0.6857 | 0.5447 | 0.6476 | 0.7302 |

## Red Team

**Possivel contraexemplo:** O detrend local melhora artificialmente em `100k`, mas falha em `300k`.

**Risco de artefato:** Alto. O ajuste local por janela remove parte do sinal junto com o drift e depende fortemente da escala.

**Metrica mede o avanco real?** Parcial. Ela mede estabilidade relativa entre janelas, mas nao distingue drift real de sinal espectral.

**Explicacao alternativa:** A media local por janela e um detrend agressivo demais em escala curta e instavel demais em escala intermediaria.

**Conclusao:** refutar a versao simples de detrend local por janela. Proximo teste deve usar detrend estrutural/rolling ou janelas com mesmo numero de amostras.

## Anomalia Detectada

**Contexto:** comparacao global vs local em `MAX_P=300000`.

**O que era esperado:** queda de CV no local detrend.

**O que foi observado:** CV subiu de `0.5447` para `0.7302`.

**Por que isso e estranho:** Se o problema fosse apenas drift global, o ajuste local deveria estabilizar as janelas.

**Possiveis explicacoes:**
1. O drift nao e linear em `pi(x)`.
2. O local detrend remove sinal espectral junto com drift.
3. As janelas adaptativas ainda nao controlam numero efetivo de amostras/residuos.

**Teste para distinguir bug de fenomeno:** implementar detrend rolling/suavizado ou regressao em funcao de `log(x)` e comparar contra global/local no mesmo run.

**Nivel:** Anomalia significativa.

## Proximo Passo

Nao repetir local detrend simples. Implementar um terceiro canal:

```txt
raw cumulative S2
global: S2 - mu*pi(x)
log-drift: S2 - (a*pi(x) + b*pi(x)/log(x))
```

Critério: CV menor que `0.35` em `300k` antes de rodar novo `1M`.
