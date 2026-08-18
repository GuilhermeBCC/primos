# LOG_PESQUISA — Relacao Quadrado-Primo

> Autoria da pesquisa: Guilherme Farias Lima.  
> Frente criada para investigar a relacao entre quadrados, primos, `6/pi^2`, `pi^2/6` e dominios intrinsecos.

---

## 2026-05-09 — Contribuicao tecnica inicial

### Objetivo

Registrar a contribuicao tecnica da frente `dominios_primoriais_amplos` para a nova frente `relacao_quadrado_primo`.

### Arquivos criados

- `contribuicao_codex_v1.md`
- `codigos/validar_contribuicao_codex_quadrado_primo.py`
- `resultados/validacao_contribuicao_codex_quadrado_primo_2026-05-09.md`

### Resultado

Status: passou e gerou relatorio.

### Conclusao

`pi^2/6` nao foi tratado como seletor direto de primos. A formulacao mais sustentada e que `6/pi^2` normaliza o fundo squarefree, e `Q2310` aparece como dominio intrinseco equilibrado para observar estabilidade dos primos pos-`24000`.

---

## 2026-05-09 — Q2310 separando primos, squarefree compostos e nao-squarefree

### Objetivo

Testar `Q2310` separando `primos`, `squarefree compostos` e `nao-squarefree`, para medir o que vem do fundo `6/pi^2` e o que e exclusivo dos primos.

### Arquivos criados

- `q2310_primos_squarefree_v1.md`
- `codigos/testar_q2310_primos_squarefree.py`
- `resultados/q2310_primos_squarefree_2026-05-09.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/relacao_quadrado_primo/codigos/testar_q2310_primos_squarefree.py
```

### Resultado

Status: passou e gerou relatorio.

### Resultado medio pos-24000

| comparacao | TV media | TV max |
|---|---:|---:|
| primos vs squarefree total | 0.006768 | 0.009363 |
| primos vs squarefree compostos | 0.010021 | 0.013688 |
| primos vs nao-squarefree | 0.024334 | 0.030508 |
| squarefree compostos vs nao-squarefree | 0.024487 | 0.031484 |

### Densidade squarefree em U2310

| medida pos-24000 | esperado condicionado | erro abs |
|---:|---:|---:|
| 0.977762788 | 0.977756019 | 0.000006770 |

### Interpretacao

- `Q2310` captura principalmente o fundo squarefree.
- `Primos` e `squarefree compostos` ficam proximos.
- `Nao-squarefree` se afasta mais.
- O residuo mais forte nesta escala foi pequeno: classe `2011` com `+0.000210` e classe `331` com `-0.000216`.
- A assinatura propria dos primos esta no residuo pequeno `primos - squarefree compostos`.

### Proxima acao

Medir se o vetor residual `primos - squarefree compostos` permanece estavel em escalas maiores e se projeta de modo coerente `Q30 <- Q210 <- Q2310 <- Q30030`.

---

## 2026-05-09 — Residual primo-squarefree em Q30 <- Q210 <- Q2310 <- Q30030

### Objetivo

Medir se o vetor residual `primos - squarefree compostos` permanece estavel em janelas maiores e se projeta coerentemente entre dominios quadraticos primoriais.

### Arquivos criados

- `residual_projecoes_qprimorial_v1.md`
- `codigos/testar_residual_projecoes_qprimorial.py`
- `resultados/residual_projecoes_qprimorial_2026-05-09.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/relacao_quadrado_primo/codigos/testar_residual_projecoes_qprimorial.py
```

### Protocolo

| parametro | valor |
|---|---:|
| limite | 20.000.000 |
| corte | 24.000 |
| janela | 2.000.000 |
| dominios | Q30, Q210, Q2310, Q30030 |

### Resultado de projecao em U30030

| projecao | erro de projecao | retencao de sinal |
|---|---:|---:|
| Q30030 -> Q2310 | 0.000000000000 | 0.249684 |
| Q2310 -> Q210 | 0.000000000000 | 0.259376 |
| Q210 -> Q30 | 0.000000000000 | 0.564788 |
| Q30030 -> Q210 | 0.000000000000 | 0.064762 |
| Q30030 -> Q30 | 0.000000000000 | 0.036577 |

### Resultado de estabilidade intrinseca

| dominio | TV total | TV media janela | distancia media ao total | cos media |
|---|---:|---:|---:|---:|
| Q30 | 0.000128 | 0.000290 | 0.000238 | 0.400000 |
| Q210 | 0.000193 | 0.001153 | 0.001130 | 0.232346 |
| Q2310 | 0.000777 | 0.004663 | 0.004655 | 0.159100 |
| Q30030 | 0.003171 | 0.013952 | 0.013524 | 0.224779 |

### Interpretacao

- A projecao modular `Q30 <- Q210 <- Q2310 <- Q30030` e coerente no universo comum `U30030`.
- A maior parte do residual fino de `Q30030` se cancela ao projetar para dominios menores.
- A estabilidade por janelas maiores ainda nao foi confirmada: a distancia media ao vetor total fica proxima da amplitude media de cada janela.
- `Q2310` permanece melhor como dominio-base do fundo quadratico.
- `Q30030` deve ser tratado como lupa local para micro-assinaturas, nao como base primaria nesta escala.

### Conclusao

A linha `residual primos - squarefree compostos` deve ser mantida como camada secundaria de analise. Ela nao substitui o papel de `Q2310` como dominio equilibrado para a frente `dominios_primoriais_amplos`.
