# Auditoria do Observavel M2 EC — 300k

## Autor
Guilherme Farias Lima

## Status
Auditoria metodologica: pipeline atual nao esta calibrado para interpretar o canal smooth explicit

## Nivel de Rigor
R1

## Hipotese
Se o bloqueio do canal `SMOOTH EXPLICIT` for causado por uma omissao simples do observavel, entao uma das correcoes auditadas deve estabilizar o CV:

1. incluir fatores locais ruins `p | N`;
2. separar envelope dependente de `X`/gamma;
3. validar o pipeline contra um controle sintetico Sato-Tate calibrado.

## Predicao

- Fatores locais ruins devem alterar materialmente `SE(X)` se forem a causa do drift.
- Um envelope teorico deve reduzir CV fora da amostra sem scan de `alpha`.
- O controle sintetico Sato-Tate deve passar em 20 seeds se a metrica/envelope estiver calibrada.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: auditoria do observavel identifica se o bloqueio vem de bad primes, envelope ou pipeline
arquivo_teste_1: obsidian/labs/curvas_elipticas_schoof/codigo/m2_schoof.cpp
saida_1: obsidian/labs/curvas_elipticas_schoof/resultados/m2_12528a1_300k_observable_audit_output_2026-05-20.txt
arquivo_teste_2: obsidian/labs/curvas_elipticas_schoof/codigo/synthetic_st_control.cpp
saida_2: obsidian/labs/curvas_elipticas_schoof/resultados/synthetic_st_control_300k_20seeds_output_2026-05-20.txt
entrada: MAX_P=300000, windows=10 adaptive, sigmas={0.12,0.16,0.20,0.24,0.28}
ground_truth: LMFDB 12528.a1 Frobenius traces 22/22 PASS
resultado_obtido: bad primes têm impacto pequeno; envelopes v0/v1 falham; controle Sato-Tate 20 seeds falha
status: BLOQUEADO METODOLOGICAMENTE
nivel_rigor: R1
observacoes: nao ha base para novo 1M; primeiro calibrar a metrica em controle sintetico
```

## Auditoria 1 — Fatores Locais Ruins

Para `N=12528`, os primos ruins detectados foram:

| p | local_ap | eventos adicionados |
|---:|---:|---:|
| 2 | 0 | 0 |
| 3 | 0 | 0 |
| 29 | +1 | 3 |

Resumo:

```txt
bad_local_primes=3 bad_local_events=3
base_events=26120 with_bad_events=26123
```

Impacto no smooth:

| sigma | mean_abs delta | max_abs delta |
|---:|---:|---:|
| 0.12 | 0.004653 | 0.116091 |
| 0.16 | 0.006324 | 0.116101 |
| 0.20 | 0.007965 | 0.116105 |
| 0.24 | 0.009546 | 0.116108 |
| 0.28 | 0.011059 | 0.116109 |

Interpretação: fatores locais ruins estavam incompletos, mas nesta escala o impacto numerico e pequeno demais para explicar CVs da ordem de `0.5` a `1.1`.

## Auditoria 2 — Envelope Gamma/X

Dois envelopes pre-registrados ja foram testados:

```txt
v0(X,sigma) = sqrt(X log(X) sigma)
v1(X,sigma) = sqrt(X log(X / (sqrt(N)/(2*pi))) sigma)
```

Resultado:

```txt
envelope_v0 combined criterion >=3 consecutive => FAIL (run=0)
envelope_v1 combined criterion >=3 consecutive => FAIL (run=0)
```

Interpretação: envelope multiplicativo simples nao resolve. O termo archimedeano provavelmente nao deve entrar apenas como reescala de variancia; se relevante, precisa ser separado como termo medio/aditivo da formula explicita.

## Auditoria 3 — Controle Sintetico Sato-Tate

Foi criado `synthetic_st_control.cpp` para testar o pipeline sem Schoof e sem a curva real. O controle usa:

- `20` seeds/realizacoes independentes;
- angulos Sato-Tate por rejeicao deterministica;
- prime powers centralizados, incluindo media teorica de `k=2`;
- envelope teorico por `X` calculado por soma de variancias dos eventos.

Resultado:

| sigma | mean CV | sd | range | pass |
|---:|---:|---:|---:|---:|
| 0.12 | 0.7377 | 0.1971 | [0.5266, 1.2964] | 0/20 |
| 0.16 | 0.8057 | 0.2887 | [0.4968, 1.5911] | 0/20 |
| 0.20 | 0.8556 | 0.3401 | [0.4783, 1.7518] | 0/20 |
| 0.24 | 0.8957 | 0.3578 | [0.4756, 1.8022] | 0/20 |
| 0.28 | 0.9278 | 0.3606 | [0.4769, 1.8062] | 0/20 |

Critério:

```txt
mean_cv + sd_cv < 0.35 ou pass_count >= 16/20
```

Status: falhou em todos os sigmas.

## Red Team

**Possivel contraexemplo:** O controle sintetico pode estar usando envelope teorico incompleto para prime powers, ou o CV por apenas `10` janelas pode ser severo demais para um processo com alta variancia finita.

**Risco de artefato:** Alto. A falha do controle sintetico mostra que o pipeline atual pode produzir falso negativo ate quando a lei geradora e conhecida.

**Metrica mede o avanco real?** Ainda nao. Enquanto o controle Sato-Tate falhar, CV do canal smooth explicit nao deve ser usado como evidencia contra ou a favor da curva real.

**Explicacao alternativa:** A estatistica por janela de `d(X)^2` tem variancia finita grande; talvez precise de mais amostras por janela, outro agregador robusto, bootstrap por amostras, ou janela teorica formulada no dominio logaritmico com normalizacao integral exata.

**Conclusao:** Bloqueio metodologico. Nao escalar para `1M`; calibrar o pipeline em modelo sintetico primeiro.

## Proximo Passo

1. Substituir o criterio de CV por janela por um teste calibrado no controle sintetico: por exemplo, quantis empiricos de 20+ seeds ou z-score por janela.
2. Testar se aumentar amostras por janela no controle sintetico reduz CV antes de tocar na curva real.
3. Derivar o termo archimedeano como componente aditiva da formula explicita, nao como envelope multiplicativo simples.
4. So depois aplicar o pipeline calibrado novamente a `12528.a1`.
