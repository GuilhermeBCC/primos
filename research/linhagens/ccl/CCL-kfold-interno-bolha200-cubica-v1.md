---
id: CCL-kfold-interno-bolha200-cubica-v1
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/kfold_interno_bolha200_cubica_v1.md`
> - **digest da origem:** `65de65b8061c1b57…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: kfold_interno_bolha200_cubica.py

---
# K-fold Interno da Bolha X=200 V1

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao computacional: `codigos/kfold_interno_bolha200_cubica.py`
> Relatorio: `resultados/kfold_interno_bolha200_cubica_W8_2026-05-08.md`

---

## 1. Pergunta

O k-fold entre bolhas mostrou que `M2310` tinha picos altos, mas sofria com cobertura quando o treino era pequeno.

Esta validação fixa a escala em:

```text
X = 200
topo = 200^3 = 8.000.000
```

e divide a bolha em `8` janelas internas para testar estabilidade sem trocar a escala da Elevação.

---

## 2. Universo

| janela | registros | `Omega=2` | share `Omega=2` |
|---:|---:|---:|---:|
| 0 | 102768 | 24304 | 0.236494 |
| 1 | 104636 | 34203 | 0.326876 |
| 2 | 104778 | 36897 | 0.352145 |
| 3 | 104775 | 38445 | 0.366929 |
| 4 | 104783 | 39423 | 0.376235 |
| 5 | 104623 | 40284 | 0.385040 |
| 6 | 104600 | 40803 | 0.390086 |
| 7 | 104508 | 41381 | 0.395960 |

O crescimento da fração `Omega=2` por janela mostra que a bolha cúbica não é estacionária internamente.
Portanto, a estabilidade entre janelas é um teste mais forte que medir a bolha inteira de uma vez.

---

## 3. Resultado agregado

| domínio | média spread | min spread | max spread | cobertura média | vitórias |
|---|---:|---:|---:|---:|---:|
| `M210 cubico_spf` | 0.958927 | 0.843382 | 0.981859 | 0.958349 | 0 |
| `M210 quadratico_spf` | 0.941878 | 0.933078 | 0.960171 | 0.995424 | 1 |
| `M30 cubico_spf` | 0.937211 | 0.930563 | 0.950812 | 1.000000 | 0 |
| `M2310 quadratico_spf` | 0.888103 | 0.225731 | 0.999907 | 0.819086 | 6 |
| `M30 quadratico_spf` | 0.789562 | 0.769198 | 0.827894 | 1.000000 | 0 |
| `M2310 cubico_spf` | 0.085915 | 0.006485 | 0.422089 | 0.636381 | 0 |
| `M2310 cubico_classe` | -0.007795 | -0.013459 | 0.003225 | 1.000000 | 0 |

---

## 4. Interpretação

### 4.1. Melhor equilíbrio

O melhor equilíbrio entre spread, mínimo e cobertura foi:

```text
M210 cubico_spf
```

Ele teve:

```text
media spread = 0.958927
min spread = 0.843382
cobertura media = 0.958349
```

Isso sustenta `M210 cubico_spf` como principal candidato para revelar a camada própria de `zeta(3)` em bolhas com suporte suficiente.

### 4.2. Melhor cobertura

`M210 quadratico_spf` teve cobertura maior e spread quase tão alto:

```text
media spread = 0.941878
min spread = 0.933078
cobertura media = 0.995424
```

Ele é o domínio mais regular neste teste.

### 4.3. M2310

`M2310 quadratico_spf` venceu `6` dos `7` folds, mas com:

```text
min spread = 0.225731
cobertura media = 0.819086
```

Isso mostra que `M2310` tem grande poder quando há suporte, mas ainda sofre por granularidade.

`M2310 cubico_spf` não foi robusto neste desenho.

### 4.4. Classe pura

`M2310 cubico_classe` ficou negativo no agregado:

```text
media spread = -0.007795
```

Isso reforça que a geometria cúbica pura não é seletor forte da camada `Omega=2`.

---

## 5. Conclusão

A resposta atual para a camada própria de `zeta(3)` é:

| Critério | Domínio |
|---|---|
| Melhor equilíbrio geral | `M210 cubico_spf` |
| Melhor regularidade/cobertura | `M210 quadratico_spf` |
| Maior número de vitórias | `M2310 quadratico_spf` |
| Controle geométrico puro | `M2310 cubico_classe`, mas fraco |

Formulação atual:

> Para revelar a camada própria de `zeta(3)`, a Cúbica precisa ser cruzada com `SPF`. O domínio `M210 cubico_spf` é o melhor candidato atual; `M210 quadratico_spf` é o controle mais regular; `M2310 quadratico_spf` tem impacto alto, mas ainda sofre por granularidade.

---

## 6. Próxima validação

Testar uma janela maior ou suporte mínimo adaptativo:

```text
M210 cubico_spf vs M210 quadratico_spf vs M2310 quadratico_spf
```

Objetivo:

> Decidir se o controle final de `zeta(3)` deve ser cúbico em `M210` ou quadrático em `M210`.
