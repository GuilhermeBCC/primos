# Resultado — M2 12528.a1 Holdout 300k

## Autor
Guilherme Farias Lima

## Status
Inconclusivo / Falhou generalizacao robusta

## Nivel de Rigor
R1

## Hipotese
Se o detrend logaritmico estrutural generaliza, entao um ajuste treinado em algumas janelas deve reduzir o CV nas janelas nao usadas no fit.

## Predicao
No run `lmfdb_12528a1 300000`, os dois splits de holdout deveriam produzir CV menor que `0.35` em janelas de teste suficientes.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: holdout por janelas valida detrend logaritmico fora da amostra
arquivo_teorico: obsidian/labs/curvas_elipticas_schoof/LOG_PESQUISA.md
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_300k_holdout_output_2026-05-18.txt
entrada: perfil=lmfdb_12528a1, MAX_P=300000, holdout odd/even windows
resultado_esperado: CV holdout < 0.35 com janelas de teste suficientes
resultado_obtido: odd->even CV=0.0003 com apenas 2 janelas; even->odd CV=0.4825 com 3 janelas
status: INCONCLUSIVO para odd->even; FALHOU para even->odd
nivel_rigor: R1
observacoes: split com 2 janelas e fragil; split com 3 janelas nao passa
```

## Resultado

| Split | Treino | Teste | theta_EC | CV | Janelas teste | Status |
|---|---|---|---:|---:|---:|---|
| odd->even | 1,3,5 | 2,4 | 0.7698 | 0.0003 | 2 | Inconclusivo/fragil |
| even->odd | 2,4 | 1,3,5 | 1.0213 | 0.4825 | 3 | Falhou |

## Red Team

**Possivel contraexemplo:** O resultado excelente do split odd->even usa apenas duas janelas de teste; CV com dois pontos nao e evidencia robusta.

**Risco de artefato:** Alto.

**Metrica mede o avanco real?** Parcial. Mede generalizacao fora da amostra, mas precisa de pelo menos 3 janelas de teste para ser minimamente interpretavel.

**Explicacao alternativa:** O modelo logaritmico ajusta a geometria das janelas usadas no treino, mas nao generaliza para o split inverso.

**Conclusao:** nao validar o detrend logaritmico. O holdout refuta a generalizacao robusta nesta escala.

## Anomalia Detectada

**Contexto:** holdout por janelas em `MAX_P=300000`.

**O que era esperado:** ambos splits teriam CV baixo se o modelo fosse estrutural.

**O que foi observado:** um split parece perfeito mas tem apenas duas janelas; o split inverso falha.

**Por que isso e estranho:** Generalizacao real deveria ser menos dependente da paridade das janelas.

**Possiveis explicacoes:**
1. Poucas janelas para holdout confiavel.
2. Drift nao modelado por `pi(x)+pi(x)/log(x)`.
3. Janelas extremas dominam o fit.

**Teste para distinguir bug de fenomeno:** aumentar numero de janelas adaptativas para 8 ou 10 mantendo `MAX_P=300000`, permitindo holdout com mais janelas de teste sem aumentar escala.

**Nivel:** Anomalia significativa.

## Proximo Passo

Antes de novo `1M`, alterar o protocolo para `10` janelas adaptativas em `300k` e repetir holdout. Criterio: ambos splits com pelo menos 4 janelas de teste e CV < `0.35`.
