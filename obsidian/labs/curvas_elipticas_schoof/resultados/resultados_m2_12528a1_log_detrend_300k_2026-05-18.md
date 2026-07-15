# Resultado — M2 12528.a1 Log Detrend 300k

## Autor
Guilherme Farias Lima

## Status
Refutado para o criterio definido

## Nivel de Rigor
R1

## Hipotese
Se o drift residual do M2 para `12528.a1` tiver componente logaritmica simples, entao o detrend estrutural

```txt
S2 - (a*pi(x) + b*pi(x)/log(x))
```

deve reduzir o CV abaixo de `0.35` em `MAX_P=300000`, antes de novo run `1M`.

## Predicao
No run `lmfdb_12528a1 300000`, o canal `LOG STRUCTURAL DETREND` deve apresentar `CV < 0.35` ou pelo menos melhorar o CV global `0.5447`.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: detrend logaritmico estrutural reduz CV do M2 para 12528.a1
arquivo_teorico: obsidian/labs/curvas_elipticas_schoof/LOG_PESQUISA.md
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_300k_log_detrend_output_2026-05-18.txt
entrada: perfil=lmfdb_12528a1, MAX_P=300000, global/local/log detrend
resultado_esperado: CV(log) < 0.35
resultado_obtido: CV(log)=0.5734; theta_EC(log)=0.6028
status: FALHOU criterio; nao rodar 1M ainda
nivel_rigor: R1
observacoes: log detrend ficou pior que global e melhor que local; ainda instavel
```

## Resultado

Fit:

```txt
S2 ~= a*pi(x) + b*pi(x)/log(x)
a = +0.0696537098
b = -0.8548079466
```

Comparacao:

| Canal | theta_EC | CV |
|---|---:|---:|
| Global | 0.6857 | 0.5447 |
| Local janela | 0.6476 | 0.7302 |
| Log estrutural | 0.6028 | 0.5734 |

## Red Team

**Possivel contraexemplo:** O termo `pi(x)/log(x)` nao captura o drift real da L-function; pode apenas redistribuir residuos.

**Risco de artefato:** Alto para interpretacao de theta; baixo para reproducibilidade do motor.

**Metrica mede o avanco real?** Sim para o criterio operacional de CV; nao para prova assintotica.

**Explicacao alternativa:** O drift pode depender da equacao funcional/zeros baixos/rank, nao de uma correcao logaritmica simples em `pi(x)`.

**Conclusao:** refutar este canal logaritmico simples como proximo passo imediato.

## Anomalia Detectada

**Contexto:** comparacao global/local/log no mesmo run `300k`.

**O que era esperado:** `CV(log) < 0.35`.

**O que foi observado:** `CV(log)=0.5734`, pior que global `0.5447`.

**Por que isso e estranho:** A correcao log deveria atacar o drift residual observado, mas nao estabilizou as janelas.

**Possiveis explicacoes:**
1. Modelo de drift errado.
2. Fit global superajusta extremos e prejudica janelas intermediarias.
3. O observavel `S2=sum a_p/sqrt(p)` precisa de termo vindo da forma integral/Mellin, nao de regressao em `pi(x)`.

**Teste para distinguir bug de fenomeno:** comparar detrend por regressao em `log(X)` usando janelas/holdout, ou derivar o termo de drift via coeficientes da L-function antes de nova escala.

**Nivel:** Anomalia significativa.

## Proximo Passo

Nao rodar novo `1M` ainda. Proximo caminho recomendado:

1. separar dados em treino/teste por janelas e verificar se qualquer detrend melhora CV fora da janela usada no fit;
2. testar drift estrutural derivado da transformada de Mellin/termo de rank em vez de regressao empirica;
3. se for regressao, usar holdout: ajustar em janelas impares e medir CV nas pares.
