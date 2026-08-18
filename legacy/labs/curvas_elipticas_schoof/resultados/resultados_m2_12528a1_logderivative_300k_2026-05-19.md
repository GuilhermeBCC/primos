# Resultado — M2 12528.a1 Log-Derivative Euler-Power 300k

## Autor
Guilherme Farias Lima

## Status
Falhou robustez fora da amostra

## Nivel de Rigor
R1

## Hipotese
Se o bloqueio do M2 EC vinha do uso incompleto de `S2 = Σ a_p/sqrt(p)`, entao uma soma inspirada na derivada logaritmica da L-function, incluindo potencias de primos dos fatores de Euler, deveria reduzir o CV e generalizar em holdout.

## Predicao
No run `lmfdb_12528a1 300000 300000 10`, o canal `LOG-DERIVATIVE EULER-POWER` deveria atingir `CV < 0.35` nos dois splits de holdout, com pelo menos `4` janelas de teste por split.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: soma log-derivative com Euler powers melhora M2 EC fora da amostra
arquivo_teorico: obsidian/labs/curvas_elipticas_schoof/resultados/auditoria_m2_ec_2026-05-19.md
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_completa: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_300k_logderivative_output_2026-05-19.txt
entrada: perfil=lmfdb_12528a1, MAX_P=300000, windows=10 adaptive
resultado_esperado: ambos holdouts log-derivative com CV < 0.35 e >=4 janelas de teste
resultado_obtido: log-derivative global CV=0.6563; holdout odd->even CV=0.9030; holdout even->odd CV=0.8954
status: FALHOU ROBUSTEZ
nivel_rigor: R1
observacoes: prime powers foram incluidos para primos bons; bad primes foram ignorados neste teste exploratorio
```

## Implementacao

Foi testada a soma normalizada:

```txt
LD(X) = Σ_{p^k <= X} b_{p^k} log(p) / p^{k/2}
b_p = a_p
b_{p^k} = a_p b_{p^{k-1}} - p b_{p^{k-2}}
```

Essa recorrencia representa `alpha_p^k + beta_p^k` para primos de boa reducao. Neste teste R1, os bad primes foram excluidos do canal `LD` em vez de modelar seus fatores locais.

## Resultado

| Canal | theta_EC | CV | Status |
|---|---:|---:|---|
| global detrend sobre S2 | 0.6244 | 0.6620 | Falhou |
| explicit/Mellin sobre S2 | 0.7839 | 0.4780 | Falhou |
| log-derivative global | 0.7353 | 0.6563 | Falhou |
| LD holdout odd->even | 1.0632 | 0.9030 | Falhou |
| LD holdout even->odd | 0.3000 | 0.8954 | Falhou |

## Sanity Check

- Ground truth LMFDB: `22/22 PASS`.
- Primos processados: `25997`.
- `LD_norm = 674.98`.
- Eventos de prime powers `k>=2`: `126`.
- Tempo `a_p`: `217.2s`.
- Janelas: `10 adaptive`.
- Cada split de holdout usou `5` janelas de teste.

## Red Team

**Possivel contraexemplo:** Ambos os holdouts do canal log-derivative falham com `CV≈0.9`, apesar de usarem a mesma recorrencia local dos fatores de Euler.

**Risco de artefato:** Medio. A implementacao de prime powers bons e simples, mas os fatores locais ruins ainda nao foram modelados.

**Metrica mede o avanco real?** Parcial. Mede estabilidade do observavel entre janelas, mas ainda nao prova que o observavel e a versao correta da formula explicita.

**Explicacao alternativa:** A normalizacao por `p^{k/2}` pode ter transformado o objeto em outra random walk ponderada por `log(p)`, preservando variancia trivial em vez de isolar zeros.

**Conclusao:** nao escalar. O observavel log-derivative normalizado, nesta forma, nao resolve o bloqueio M2 EC.

## Anomalia Detectada

**Contexto:** canal `LOG-DERIVATIVE EULER-POWER` em `300k`.

**O que era esperado:** incluir potencias de primos deveria aproximar melhor o lado aritmetico da formula explicita.

**O que foi observado:** o CV global nao melhora e os holdouts falham nos dois sentidos.

**Por que isso e estranho:** a recorrencia local esta matematicamente alinhada aos fatores de Euler bons, mas a metrica M2 continua dominada por drift/variancia de janela.

**Teste para distinguir bug de fenomeno:** implementar uma versao com suavizacao compacta da formula explicita, em vez de cutoff abrupto `p^k <= X`, e incluir fatores locais dos bad primes.

**Nivel:** Anomalia significativa.

## Proximo Passo

A proxima tentativa nao deve ser nova regressao nem nova escala. O teste mais limpo e trocar o cutoff abrupto por uma funcao-teste suave da formula explicita, por exemplo uma janela gaussiana em `log(n/X)`, e medir estabilidade em centros `X` por blocos de holdout.
