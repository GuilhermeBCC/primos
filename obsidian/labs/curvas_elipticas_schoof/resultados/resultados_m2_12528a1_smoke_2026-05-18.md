# Resultado — M2 12528.a1 Smoke

## Autor
Guilherme Farias Lima

## Status
Resultado Experimental / Smoke Test

## Nivel de Rigor
R1

## Hipotese
Se `m2_schoof.cpp` usar perfis nomeados, normalizacao modular e ground truth embutido, entao o perfil `lmfdb_12528a1` deve rodar em C++ sem travamento e sem divergencia dos tracos fundamentais antes de executar o M2.

## Predicao
O programa deve:

- validar `22/22` tracos de Frobenius contra ground truth LMFDB para `12528.a1`;
- processar primos ate `MAX_P=100000`;
- produzir tabela M2 de smoke com janelas adaptativas;
- nao promover `theta_eff` se a variabilidade for alta.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: m2_schoof.cpp roda 12528.a1 em C++ com ground truth e perfis
arquivo_teorico: obsidian/labs/curvas_elipticas_schoof/LOG_PESQUISA.md
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_smoke_output_2026-05-18.txt
entrada: perfil=lmfdb_12528a1, modo=smoke, MAX_P=100000
resultado_esperado: ground truth 22/22 PASS; execucao sem travamento; M2 classificado como smoke
resultado_obtido: 22/22 PASS; 9592 primos; S2=-21.66; tempo=70.6s; theta_EC=0.3275 com CV=0.7577
status: PASSOU para engenharia; INCONCLUSIVO para conclusao espectral
nivel_rigor: R1
observacoes: CV alto; theta_eff de smoke nao deve ser promovido
```

## Ambiente

```txt
Compilador: WinLibs GCC 15.2.0
Binario: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof_validation.exe
Comando: m2_schoof_validation.exe lmfdb_12528a1 smoke
```

## Resultado

```txt
[GROUND_TRUTH] 22/22 PASS
Total: 9592 primes, S2=-21.66
Tempo a_p: 70.6s
Drift μ = -0.00225860 per primo
α=-0.1725 -> θ_EC=0.3275 (CV=0.7577)
```

## Red Team

**Possivel contraexemplo:** O valor `theta_EC=0.3275` pode ser artefato das janelas adaptativas em escala curta.

**Risco de artefato:** Alto para `theta_eff`, baixo para ground truth e reproducibilidade C++.

**Metrica mede o avanco real?** Parcial. Mede reproducibilidade do motor C++; nao mede ainda a tendencia assintotica.

**Explicacao alternativa:** O CV alto indica que as janelas ainda nao estabilizaram; a estimativa pode refletir escala pequena e drift residual.

**Conclusao:** manter como R1 smoke test. Nao promover claim espectral.

## Anomalias

**Contexto:** `m2_schoof.cpp lmfdb_12528a1 smoke`.

**O que era esperado:** Validacao curta do motor e uma tabela M2 diagnostica.

**O que foi observado:** Ground truth passou, mas `theta_EC=0.3275` veio com `CV=0.7577`.

**Por que isso e estranho:** O valor de theta fica abaixo do esperado heuristico `0.5`, mas a instabilidade entre janelas e grande demais para interpretar como fenomeno.

**Teste para distinguir bug de fenomeno:** rodar modo `research` ou custom `MAX_P` maior, mantendo ground truth e registrando CV por escala.

**Nivel:** Anomalia leve para engenharia; significativa para interpretacao espectral.

## Proximo Teste

Rodar:

```bat
obsidian\labs\curvas_elipticas_schoof\codigo\m2_schoof_validation.exe lmfdb_12528a1 research
```

ou um custom intermediario:

```bat
obsidian\labs\curvas_elipticas_schoof\codigo\m2_schoof_validation.exe lmfdb_12528a1 300000
```
