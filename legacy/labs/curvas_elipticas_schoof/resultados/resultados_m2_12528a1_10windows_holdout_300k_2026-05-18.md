# Resultado — M2 12528.a1 Holdout 300k com 10 Janelas

## Autor
Guilherme Farias Lima

## Status
Falhou robustez fora da amostra

## Nivel de Rigor
R1

## Hipotese
Se o detrend logaritmico estrutural generaliza, entao o ajuste treinado em metade das janelas adaptativas deve reduzir o CV nas janelas nao usadas no treino.

## Predicao
No run `lmfdb_12528a1 300000 300000 10`, ambos os splits de holdout deveriam produzir `CV < 0.35` com pelo menos 4 janelas de teste.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: holdout com 10 janelas valida ou refuta a generalizacao do detrend logaritmico
arquivo_teorico: obsidian/labs/curvas_elipticas_schoof/LOG_PESQUISA.md
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_300k_10windows_holdout_output_2026-05-18.txt
entrada: perfil=lmfdb_12528a1, MAX_P=300000, windows=10 adaptive, holdout odd/even
resultado_esperado: ambos splits com CV < 0.35 e >=4 janelas de teste
resultado_obtido: odd->even CV=0.3024 com 5 janelas; even->odd CV=0.9629 com 5 janelas
status: FALHOU ROBUSTEZ
nivel_rigor: R1
observacoes: o split bom nao se reproduz no split inverso; nao ha suporte para novo 1M por este protocolo
```

## Resultado

| Canal | theta_EC | CV | Status |
|---|---:|---:|---|
| global detrend | 0.6244 | 0.6620 | Falhou |
| local detrend | 0.9666 | 0.4076 | Falhou |
| log detrend | 0.5022 | 0.9611 | Falhou |
| holdout odd->even | 0.8220 | 0.3024 | Passa isoladamente |
| holdout even->odd | 0.3806 | 0.9629 | Falhou |

## Sanity Check

- Ground truth LMFDB: `22/22 PASS`.
- Primos processados: `25997`.
- Tempo `a_p`: `216.7s`.
- Janelas: `10 adaptive`.
- Cada split de holdout usou `5` janelas de teste.

## Red Team

**Possivel contraexemplo:** O split inverso (`even->odd`) usa a mesma escala, mesmo numero de janelas e mesmo modelo, mas falha com `CV=0.9629`.

**Risco de artefato:** Medio. A versao anterior tinha buffers fixos para 7 janelas; o codigo foi corrigido para vetores dimensionados por `NW` antes deste run.

**Metrica mede o avanco real?** Sim para a pergunta de generalizacao fora da amostra. O criterio exigia ambos splits com CV baixo.

**Explicacao alternativa:** O detrend logaritmico simples captura parte de uma geometria de janelas especifica, mas nao modela o drift estrutural de forma simetrica.

**Conclusao:** nao rodar novo `1M` baseado neste detrend. A hipotese permanece como exploracao R1 e falha o criterio de robustez.

## Anomalia Detectada

**Contexto:** rerun `300k` com `10` janelas adaptativas.

**O que era esperado:** se o CV alto era apenas fragilidade do holdout de 5 janelas, os dois splits deveriam ficar estaveis com 10 janelas.

**O que foi observado:** um split passa (`CV=0.3024`) e o split inverso falha (`CV=0.9629`).

**Por que isso e estranho:** a assimetria por paridade das janelas sugere que o drift residual nao esta sendo removido por uma estrutura global simples.

**Teste para distinguir bug de fenomeno:** derivar o drift a partir da estrutura da L-function/Mellin ou usar uma parametrizacao pre-registrada e testar em holdout por blocos contiguos, nao apenas paridade.

**Nivel:** Anomalia significativa.

## Proximo Passo

Antes de gastar novo `1M`, abandonar o detrend empirico simples como criterio de escala. O proximo teste deve usar um drift derivado da estrutura da L-function/Mellin ou um holdout mais forte com modelo pre-registrado e blocos contiguos.
