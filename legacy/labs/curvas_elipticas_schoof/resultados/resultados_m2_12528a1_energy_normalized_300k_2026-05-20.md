# Resultado — Smooth Explicit Energy-Normalized 300k

## Autor
Guilherme Farias Lima

## Status
Resultado experimental: normalizacao por energia de treino nao passou no holdout por blocos

## Nivel de Rigor
R1

## Hipotese
Se o CV alto do canal `SMOOTH EXPLICIT LOG-WINDOW` estiver medindo principalmente mudanca de escala de energia entre treino e teste, entao normalizar o observavel com media e energia estimadas apenas no treino deve reduzir o CV nos blocos contiguos.

## Predicao
Ao aplicar

```txt
d(X) = (SE(X) - mean_train) / sqrt(E_train[(SE - mean_train)^2])
```

esperamos que os dois holdouts por blocos contiguos passem com `CV < 0.35` em pelo menos `3` sigmas consecutivos.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: normalizacao por energia de treino separa escala de energia da flutuacao espectral
arquivo_teorico: obsidian/labs/curvas_elipticas_schoof/resultados/resultados_m2_12528a1_smooth_drift_diagnostics_300k_2026-05-20.md
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_300k_energy_normalized_output_2026-05-20.txt
entrada: perfil=lmfdb_12528a1, MAX_P=300000, windows=10 adaptive, sigmas={0.12,0.16,0.20,0.24,0.28}
ground_truth: LMFDB 12528.a1 Frobenius traces 22/22 PASS
resultado_esperado: normalized block criterion PASS em >=3 sigmas consecutivos
resultado_obtido: normalized parity PASS em 4 sigmas; normalized block FAIL em 0 sigmas; combined FAIL
status: FALHOU O CRITERIO PRINCIPAL
nivel_rigor: R1
observacoes: a normalizacao centrada por energia de treino nao altera os CVs quando o scan mantem alpha livre, pois a escala constante e absorvida por alpha
```

## Resultado

| sigma | parity odd->even CV | parity even->odd CV | block low->high CV | block high->low CV | Status |
|---:|---:|---:|---:|---:|---|
| 0.12 | 0.2950 | 0.2055 | 0.4970 | 0.3395 | PARITY_ONLY |
| 0.16 | 0.2263 | 0.2517 | 0.6353 | 0.3506 | PARITY_ONLY |
| 0.20 | 0.1761 | 0.2676 | 0.7143 | 0.3574 | PARITY_ONLY |
| 0.24 | 0.2247 | 0.2778 | 0.7545 | 0.3618 | PARITY_ONLY |
| 0.28 | 0.4041 | 0.3003 | 0.7861 | 0.3643 | FAIL |

```txt
normalized parity criterion >=3 consecutive => PASS (run=4)
normalized block criterion >=3 consecutive => FAIL (run=0)
normalized combined criterion >=3 consecutive => FAIL (run=0)
```

## Interpretacao

A normalizacao por energia estimada apenas no treino nao resgatou o teste por blocos. O resultado e numericamente igual ao canal smooth nao normalizado porque o protocolo ainda escaneia um expoente/amplitude livre `alpha`; multiplicar todos os residuos do teste por uma constante de treino nao muda o CV das medias por janela apos o melhor `alpha`.

Portanto, este teste nao apoia a hipotese de que uma normalizacao escalar de energia resolve o bloqueio. O problema restante parece ser transferencia de estrutura entre escalas, nao apenas escala global do observavel.

## Red Team

**Possivel contraexemplo:** O split `high -> low` em `sigma=0.12` fica perto do limiar (`CV=0.3395`), mas o split inverso `low -> high` falha (`CV=0.4970`).

**Risco de artefato:** Alto se interpretarmos `PARITY_ONLY` como sucesso. Paridade mistura janelas baixas e altas nos dois lados; blocos contiguos testam transferencia real de escala.

**Metrica mede o avanco real?** Parcial. O CV e util para detectar instabilidade entre janelas, mas com `alpha` livre ele e invariante a normalizacoes escalares constantes por split.

**Explicacao alternativa:** O observavel `SE(X)` precisa de reponderacao dependente de `X` derivada da formula explicita, termo archimedeano/gamma ou normalizacao por variancia local pre-registrada; uma constante de treino nao remove drift estrutural.

**Conclusao:** manter como R1/falhou criterio principal. Nao escalar para `1M` com este canal.

## Anomalia Detectada

**Contexto:** teste `SMOOTH EXPLICIT ENERGY-NORMALIZED` em `300k`.

**O que era esperado:** se energia de treino explicasse a falha, os CVs dos blocos deveriam cair.

**O que foi observado:** os CVs normalizados ficaram iguais aos CVs sem normalizacao.

**Por que isso e estranho:** confirma que a normalizacao escalar nao muda a metrica quando o scan tem amplitude/expoente livre.

**Teste para distinguir artefato de fenomeno:** fixar `alpha` antes da normalizacao ou trocar para uma normalizacao dependente de `X`/janela derivada teoricamente, com parametros estimados apenas no treino.

**Nivel:** Anomalia metodologica significativa.

## Proximo Passo

Não repetir normalizacao escalar com `alpha` livre. O proximo teste deve remover essa invariancia, por exemplo:

1. Fixar `alpha` pre-registrado e medir se a energia centrada melhora CV fora da amostra.
2. Derivar envelope esperado da formula explicita/gamma e aplicar peso dependente de `X`.
3. Testar normalizacao local por janela apenas se ela for tratada como diagnostico, nao como evidencia espectral, porque usa informacao do proprio teste.
