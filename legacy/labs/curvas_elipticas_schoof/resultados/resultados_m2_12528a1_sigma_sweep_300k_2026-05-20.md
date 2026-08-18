# Resultado — M2 12528.a1 Sigma Sweep Smooth Explicit 300k

## Autor
Guilherme Farias Lima

## Status
Anomalia promissora isolada / Falhou criterio adjacente

## Nivel de Rigor
R1

## Hipotese
Se a formula explicita suavizada em `log(n/X)` captura estrutura real, entao a melhora de CV deve ser estavel para uma faixa de larguras `sigma`, nao apenas para um valor isolado.

## Predicao
No run `lmfdb_12528a1 300000 300000 10`, ambos os holdouts deveriam passar (`CV < 0.35`) em pelo menos dois sigmas adjacentes dentre `{0.20, 0.35, 0.50, 0.70}`.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: sigma sweep evita ajuste por tentativa na formula explicita suavizada
arquivo_teorico: obsidian/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_300k_sigma_sweep_output_2026-05-20.txt
entrada: perfil=lmfdb_12528a1, MAX_P=300000, windows=10 adaptive, sigmas={0.20,0.35,0.50,0.70}
resultado_esperado: ambos holdouts CV < 0.35 em pelo menos dois sigmas adjacentes
resultado_obtido: sigma=0.20 passou isoladamente; sigmas 0.35, 0.50, 0.70 falharam
status: FALHOU CRITERIO ADJACENTE
nivel_rigor: R1
observacoes: sigma=0.20 e anomalia promissora, mas nao validacao robusta
```

## Resultado

| sigma | theta global | CV global | theta odd->even | CV odd->even | theta even->odd | CV even->odd | Status |
|---:|---:|---:|---:|---:|---:|---:|---|
| 0.20 | 0.8447 | 0.7647 | 1.0024 | 0.1761 | 0.6831 | 0.2676 | Passa holdouts |
| 0.35 | 0.8316 | 1.0062 | 0.9661 | 0.7842 | 0.5086 | 0.3599 | Falhou |
| 0.50 | 0.7927 | 1.0236 | 0.8874 | 0.9652 | 0.3312 | 0.4536 | Falhou |
| 0.70 | 0.7345 | 0.8406 | 0.8252 | 0.7980 | 0.5137 | 0.6192 | Falhou |

**Criterio pre-registrado:** ambos holdouts com `CV < 0.35` em pelo menos dois sigmas adjacentes.

**Resultado do criterio:** `FAIL`.

## Sanity Check

- Ground truth LMFDB: `22/22 PASS`.
- Primos processados: `25997`.
- Eventos suaves: `26120`.
- Sigmas testados no mesmo run: `0.20`, `0.35`, `0.50`, `0.70`.
- Tempo `a_p`: aproximadamente `212s`.
- Janelas: `10 adaptive`.
- Cada split de holdout usou `5` janelas de teste.

## Red Team

**Possivel contraexemplo:** Os tres sigmas maiores falham; portanto o sucesso de `0.20` pode ser ajuste acidental da largura da janela.

**Risco de artefato:** Medio/alto. O valor `0.20` pode estar explorando uma escala local especifica das janelas adaptativas.

**Metrica mede o avanco real?** Parcial. Holdout mede generalizacao por paridade de janelas, mas ainda falta holdout por blocos contiguos e variacao da malha.

**Explicacao alternativa:** `sigma=0.20` pode reduzir mistura entre escalas e evitar drift de longo alcance, mas tambem pode isolar ruido local de modo conveniente.

**Conclusao:** manter como anomalia promissora R1; nao escalar ainda.

## Anomalia Detectada

**Contexto:** varredura pre-registrada de `sigma`.

**O que era esperado:** uma faixa estavel de sigmas passando, caso o efeito fosse estrutural.

**O que foi observado:** apenas `sigma=0.20` passou nos dois holdouts.

**Por que isso e estranho:** o menor sigma testado separa o sinal em uma escala muito local; isso pode indicar que o observavel correto e local em `log(n/X)`, mas tambem pode ser selecao de largura.

**Teste para distinguir bug de fenomeno:** testar sigmas finos ao redor de `0.20` de forma pre-registrada, por exemplo `{0.12,0.16,0.20,0.24,0.28}`, e trocar o holdout para blocos contiguos.

**Nivel:** Anomalia significativa/promissora.

## Proximo Passo

Nao rodar escala maior. Fazer um teste de estabilidade local ao redor de `sigma=0.20` com holdout por blocos contiguos. Criterio: pelo menos `3` sigmas consecutivos com ambos splits `CV < 0.35`, e sem depender apenas de paridade odd/even.
