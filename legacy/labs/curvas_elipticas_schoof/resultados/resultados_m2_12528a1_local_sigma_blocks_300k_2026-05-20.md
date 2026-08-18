# Resultado — M2 12528.a1 Local Sigma Sweep com Blocos 300k

## Autor
Guilherme Farias Lima

## Status
Anomalia forte em paridade / Falhou holdout por blocos

## Nivel de Rigor
R1

## Hipotese
Se a melhora em `sigma=0.20` era estrutural e nao ajuste de largura, entao sigmas proximos deveriam passar em holdouts por paridade e tambem em holdouts por blocos contiguos.

## Predicao
No run `lmfdb_12528a1 300000 300000 10`, pelo menos `3` sigmas consecutivos em `{0.12,0.16,0.20,0.24,0.28}` deveriam passar (`CV < 0.35`) nos dois tipos de holdout:

- paridade: odd->even e even->odd;
- blocos contiguos: low->high e high->low.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: estabilidade local de sigma sobrevive a paridade e blocos contiguos
arquivo_teorico: obsidian/labs/curvas_elipticas_schoof/resultados/resultados_m2_12528a1_sigma_sweep_300k_2026-05-20.md
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_300k_local_sigma_blocks_output_2026-05-20.txt
entrada: perfil=lmfdb_12528a1, MAX_P=300000, windows=10 adaptive, sigmas={0.12,0.16,0.20,0.24,0.28}
resultado_esperado: >=3 sigmas consecutivos passam em paridade e blocos
resultado_obtido: paridade passa em 4 sigmas consecutivos; blocos passam em 0 sigmas
status: FALHOU CRITERIO COMBINADO
nivel_rigor: R1
observacoes: efeito depende do split por paridade e nao generaliza por blocos contiguos
```

## Resultado — Holdout por Paridade

| sigma | theta global | CV global | theta odd->even | CV odd->even | theta even->odd | CV even->odd | Status |
|---:|---:|---:|---:|---:|---:|---:|---|
| 0.12 | 0.8533 | 0.5719 | 0.9712 | 0.2950 | 0.7169 | 0.2055 | Passou |
| 0.16 | 0.8463 | 0.6772 | 0.9853 | 0.2263 | 0.7031 | 0.2517 | Passou |
| 0.20 | 0.8447 | 0.7647 | 1.0024 | 0.1761 | 0.6831 | 0.2676 | Passou |
| 0.24 | 0.8428 | 0.8429 | 1.0181 | 0.2247 | 0.6543 | 0.2778 | Passou |
| 0.28 | 0.8399 | 0.9131 | 1.0216 | 0.4041 | 0.6142 | 0.3003 | Falhou |

**Criterio de paridade:** passou com `4` sigmas consecutivos.

## Resultado — Holdout por Blocos Contiguos

Blocos: `low=[1,5]`, `high=[6,10]`.

| sigma | theta low->high | CV low->high | theta high->low | CV high->low | Status |
|---:|---:|---:|---:|---:|---|
| 0.12 | 0.9554 | 0.4970 | 0.9546 | 0.3395 | Falhou |
| 0.16 | 0.9768 | 0.6353 | 0.9463 | 0.3506 | Falhou |
| 0.20 | 1.0224 | 0.7143 | 0.9341 | 0.3574 | Falhou |
| 0.24 | 1.0749 | 0.7545 | 0.9207 | 0.3618 | Falhou |
| 0.28 | 1.1000 | 0.7861 | 0.9058 | 0.3643 | Falhou |

**Criterio de blocos:** falhou com `0` sigmas passando.

**Criterio combinado:** falhou.

## Sanity Check

- Ground truth LMFDB: `22/22 PASS`.
- Primos processados: `25997`.
- Eventos suaves: `26120`.
- Janelas: `10 adaptive`.
- Cada split usou `5` janelas de teste.

## Red Team

**Possivel contraexemplo:** O split low->high falha em todos os sigmas, com CV de `0.4970` a `0.7861`.

**Risco de artefato:** Alto se a conclusao usar apenas paridade. A alternancia odd/even mistura escalas baixas e altas, o que pode esconder drift temporal.

**Metrica mede o avanco real?** Sim para robustez de generalizacao entre blocos de escala. O metodo nao passou.

**Explicacao alternativa:** A janela suave com sigmas pequenos estabiliza a alternancia entre janelas, mas nao extrapola de escalas baixas para altas.

**Conclusao:** nao escalar e nao promover. A anomalia e real no split por paridade, mas falha no teste mais duro.

## Anomalia Detectada

**Contexto:** sigmas locais ao redor de `0.20`.

**O que era esperado:** se o efeito fosse estrutural, paridade e blocos deveriam passar.

**O que foi observado:** paridade passa de `0.12` a `0.24`, mas blocos falham em todos os sigmas.

**Por que isso e estranho:** a mesma funcao-teste suave parece estavel quando treino/teste misturam escalas, mas nao quando teste exige transferencia de uma faixa contigua para outra.

**Teste para distinguir bug de fenomeno:** usar detrend derivado apenas do bloco baixo e verificar explicitamente o drift residual no bloco alto; tambem testar normalizacao local por energia da janela suave.

**Nivel:** Anomalia significativa, nao validada.

## Proximo Passo

Parar a escala. O proximo passo deve ser diagnosticar o drift entre blocos: imprimir media, variancia e energia de `SE(X)` por janela/sigma antes do scan de theta. Se o drift de bloco dominar, a formula explicita suavizada precisa de normalizacao de energia ou termo archimedeano/gamma antes de novo teste M2.
