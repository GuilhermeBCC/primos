# Calibracao da Metrica — Controle Sato-Tate Sintetico 300k

## Autor
Guilherme Farias Lima

## Status
Resultado experimental: metrica calibrada passa no controle sintetico; CV bruto deve ser abandonado como criterio principal

## Nivel de Rigor
R1

## Hipotese
Se o CV bruto por janelas falha porque mede variancia finita do proprio estimador, entao uma metrica calibrada por realizacoes sinteticas independentes deve reconhecer o controle Sato-Tate como consistente.

## Predicao
Com `20` seeds independentes, mais amostras por janela e calibracao leave-one-seed-out:

- o CV bruto pode continuar alto;
- o z-score por janela deve ter `rms_z` medio proximo de `1`;
- a cobertura empirica q10-q90 deve ficar proxima de `0.8`.

## Validacao Computacional

```txt
[VALIDACAO]
hipotese: z-score/quantis empiricos calibram a metrica no controle Sato-Tate
arquivo_teste: obsidian/labs/curvas_elipticas_schoof/codigo/synthetic_st_control.cpp
saida_200spw: obsidian/labs/curvas_elipticas_schoof/resultados/synthetic_st_control_300k_20seeds_200spw_output_2026-05-20.txt
saida_500spw: obsidian/labs/curvas_elipticas_schoof/resultados/synthetic_st_control_300k_20seeds_500spw_output_2026-05-20.txt
entrada: MAX_P=300000, windows=10, seeds=20, samples_per_window={200,500}, sigmas={0.12,0.16,0.20,0.24,0.28}
resultado_esperado: metrica calibrada PASS em sigmas consecutivos
resultado_obtido: metrica calibrada PASS em todos os sigmas para 200 e 500 amostras/janela
status: PASSOU COMO CALIBRACAO SINTETICA
nivel_rigor: R1
observacoes: CV bruto continua falhando; nao deve ser usado como criterio principal
```

## Resultado — 200 Amostras por Janela

O CV bruto falhou em todos os sigmas:

| sigma | mean CV | sd | range | pass |
|---:|---:|---:|---:|---:|
| 0.12 | 0.7378 | 0.1961 | [0.5271, 1.2772] | 0/20 |
| 0.16 | 0.8068 | 0.2875 | [0.5014, 1.5769] | 0/20 |
| 0.20 | 0.8577 | 0.3382 | [0.4857, 1.7424] | 0/20 |
| 0.24 | 0.8979 | 0.3559 | [0.4835, 1.7962] | 0/20 |
| 0.28 | 0.9297 | 0.3588 | [0.4838, 1.8027] | 0/20 |

Mas a calibracao empirica passou em todos os sigmas:

| sigma | rms_z | q10-q90 coverage | Status |
|---:|---:|---:|---|
| 0.12 | 1.0740 | 0.8000 | PASS |
| 0.16 | 1.0747 | 0.8000 | PASS |
| 0.20 | 1.0738 | 0.8000 | PASS |
| 0.24 | 1.0707 | 0.8000 | PASS |
| 0.28 | 1.0695 | 0.8000 | PASS |

## Resultado — 500 Amostras por Janela

O CV bruto continuou falhando:

| sigma | mean CV | sd | range | pass |
|---:|---:|---:|---:|---:|
| 0.12 | 0.7397 | 0.1908 | [0.5306, 1.2514] | 0/20 |
| 0.16 | 0.8089 | 0.2825 | [0.5079, 1.5491] | 0/20 |
| 0.20 | 0.8596 | 0.3333 | [0.4947, 1.7139] | 0/20 |
| 0.24 | 0.8993 | 0.3508 | [0.4928, 1.7683] | 0/20 |
| 0.28 | 0.9304 | 0.3536 | [0.4916, 1.7765] | 0/20 |

A calibracao empirica passou novamente:

| sigma | rms_z | q10-q90 coverage | Status |
|---:|---:|---:|---|
| 0.12 | 1.0754 | 0.8000 | PASS |
| 0.16 | 1.0757 | 0.8000 | PASS |
| 0.20 | 1.0750 | 0.8000 | PASS |
| 0.24 | 1.0723 | 0.8000 | PASS |
| 0.28 | 1.0714 | 0.8000 | PASS |

## Interpretacao

O CV bruto rejeita ate o modelo gerador correto. Portanto, `CV < 0.35` nao deve mais ser criterio principal para o canal smooth explicit.

A metrica calibrada por janela funciona no controle sintetico:

```txt
z_{seed,window} = (M_{seed,window} - mean_{outros seeds,window}) / sd_{outros seeds,window}
```

e a cobertura empirica q10-q90 tambem se comporta como esperado.

## Termo Archimedeano Aditivo

No controle sintetico, o termo medio e conhecido e foi separado da variancia:

- prime powers foram centralizados, incluindo a media teorica de `k=2`;
- o envelope usado e apenas de variancia;
- nenhum termo medio foi escondido dentro do envelope.

Para aplicar em `12528.a1`, o proximo codigo deve seguir essa separacao:

```txt
observavel_normalizado(X) =
  (SE(X) - termo_medio_aritmetico(X) - termo_archimedeano_aditivo(X))
  / sqrt(variancia_teorica_ou_calibrada(X))
```

O termo archimedeano nao deve ser tratado como multiplicador de energia. Se a formula fechada ainda nao estiver pronta, a aplicacao a `12528.a1` deve usar calibracao empirica por controle sintetico pareado, nao uma nova escolha de envelope.

## Red Team

**Possivel contraexemplo:** As janelas baixas ainda tem menos amostras reais que o alvo, porque ha poucos primos nos primeiros intervalos. Em `500` amostras/janela, as primeiras contagens foram `66,116,189,295,...`.

**Risco de artefato:** Medio. A calibracao usa o mesmo gerador sintético para treinar e testar por leave-one-seed-out. Isso valida a metrica sob o nulo Sato-Tate, mas nao prova adequacao automatica a `12528.a1`.

**Metrica mede o avanco real?** Sim para calibrar o pipeline; ainda nao para validar a curva real.

**Explicacao alternativa:** A distribuicao por janela pode ser nao-gaussiana; por isso a cobertura por quantis deve acompanhar o z-score.

**Conclusao:** promover a metrica calibrada a novo criterio R1 para o proximo teste em `12528.a1`; abandonar CV bruto como criterio principal.

## Proximo Passo

Aplicar a mesma metrica calibrada a `12528.a1` em `300k`, usando controles sinteticos pareados para gerar, por janela e sigma, distribuicoes nulas de `M_window`. O criterio deve ser por z-score/quantil empirico, nao por CV bruto.
