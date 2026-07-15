# Resultado — M2 12528.a1 Formula Explicita Suavizada 300k

## Autor
Guilherme Farias Lima

## Status
Falhou robustez fora da amostra

## Nivel de Rigor
R1

## Hipotese
Se o cutoff abrupto `p^k <= X` estava mascarando o lado aritmetico da formula explicita, entao uma janela suave em `log(n/X)` aplicada aos termos da derivada logaritmica deveria reduzir o CV e generalizar em holdout.

## Predicao
No run `lmfdb_12528a1 300000 300000 10`, o canal `SMOOTH EXPLICIT LOG-WINDOW` deveria atingir `CV < 0.35` nos dois splits de holdout, com pelo menos `4` janelas de teste por split.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: formula explicita suavizada em log(n/X) melhora M2 EC fora da amostra
arquivo_teorico: obsidian/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_300k_smooth_explicit_output_2026-05-19.txt
entrada: perfil=lmfdb_12528a1, MAX_P=300000, windows=10 adaptive, sigma=0.35
resultado_esperado: ambos holdouts smooth com CV < 0.35 e >=4 janelas de teste
resultado_obtido: smooth global CV=1.0062; holdout odd->even CV=0.7842; holdout even->odd CV=0.3599
status: FALHOU ROBUSTEZ
nivel_rigor: R1
observacoes: um split ficou perto do limiar, mas o split inverso falhou; bad primes ainda nao modelados explicitamente
```

## Implementacao

Foi testada a soma localizada:

```txt
SE(X) = Σ_n c_n exp(-0.5 * (log(n/X)/sigma)^2)
sigma = 0.35
c_{p^k} = b_{p^k} log(p) / p^{k/2}
b_p = a_p
b_{p^k} = a_p b_{p^{k-1}} - p b_{p^{k-2}}
```

O canal usa eventos de primos bons e suas potencias. Nesta versao R1, fatores locais de bad primes ainda nao foram modelados.

## Resultado

| Canal | theta_EC | CV | Status |
|---|---:|---:|---|
| smooth explicit global | 0.8316 | 1.0062 | Falhou |
| smooth holdout odd->even | 0.9661 | 0.7842 | Falhou |
| smooth holdout even->odd | 0.5086 | 0.3599 | Inconclusivo/proximo do limiar, mas nao passa |

## Sanity Check

- Ground truth LMFDB: `22/22 PASS`.
- Primos processados: `25997`.
- Eventos suaves: `26120`.
- `sigma = 0.35`.
- Media das amostras suaves: `+44.3765449134`.
- Tempo `a_p`: `212.0s`.
- Janelas: `10 adaptive`.
- Cada split de holdout usou `5` janelas de teste.

## Red Team

**Possivel contraexemplo:** O split `odd->even` falha com `CV=0.7842`, embora use o mesmo observavel suave e o mesmo numero de janelas.

**Risco de artefato:** Medio. A suavizacao remove o cutoff abrupto, mas a escolha de `sigma=0.35` ainda e parametro experimental.

**Metrica mede o avanco real?** Parcial. Mede estabilidade por janelas, mas a interpretacao espectral depende da funcao-teste correta.

**Explicacao alternativa:** O split `even->odd` perto do limiar pode refletir alinhamento acidental entre a janela gaussiana e a geometria das janelas adaptativas.

**Conclusao:** nao escalar. A suavizacao e promissora apenas como direcao metodologica, nao como resultado validado.

## Anomalia Detectada

**Contexto:** canal suave em `log(n/X)` com `sigma=0.35`.

**O que era esperado:** os dois holdouts deveriam estabilizar se o cutoff abrupto fosse o problema principal.

**O que foi observado:** um split ficou quase no limiar (`CV=0.3599`), mas o inverso falhou (`CV=0.7842`) e o global ficou pior (`CV=1.0062`).

**Por que isso e estranho:** a suavizacao melhora a leitura em uma direcao, mas nao de forma simetrica; isso sugere dependencia de parametrizacao ou de blocos especificos.

**Teste para distinguir bug de fenomeno:** variar `sigma` de modo pre-registrado (`0.20`, `0.35`, `0.50`, `0.70`) e exigir que ambos splits passem em pelo menos uma faixa estavel de sigmas, nao em um unico valor.

**Nivel:** Anomalia leve/promissora, mas nao validada.

## Proximo Passo

Antes de qualquer escala maior, implementar sensibilidade a `sigma` e holdout por blocos contiguos. Criterio: ambos splits com `CV < 0.35` em pelo menos dois sigmas adjacentes.
