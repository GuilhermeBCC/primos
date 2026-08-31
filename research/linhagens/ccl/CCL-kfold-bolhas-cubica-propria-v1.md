---
id: CCL-kfold-bolhas-cubica-propria-v1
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/kfold_bolhas_cubica_propria_v1.md`
> - **digest da origem:** `c94b33b23a9b7c92…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: kfold_bolhas_cubica_propria.py

---
# K-fold por Bolhas da Cubica Propria V1

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao computacional: `codigos/kfold_bolhas_cubica_propria.py`
> Relatorio: `resultados/kfold_bolhas_cubica_propria_MAX10000000_2026-05-08.md`

---

## 1. Pergunta

Depois de identificar que:

```text
cubica_propria = sobreviventes de X^3 com Omega=2
```

o passo seguinte foi testar se os domínios que pareciam fortes continuam funcionando fora da bolha onde foram medidos.

O domínio `produto` foi excluído, porque usa cofactor e separa primos herdados pelo atalho `cofactor=1`.

---

## 2. Protocolo

Bolhas:

| X | topo `X^3` | registros | `Omega=2` | share `Omega=2` |
|---:|---:|---:|---:|---:|
| 20 | 8000 | 1366 | 367 | 0.268668 |
| 47 | 103823 | 14424 | 4523 | 0.313575 |
| 100 | 1000000 | 120759 | 42286 | 0.350169 |
| 200 | 8000000 | 835471 | 295740 | 0.353980 |

Folds temporais:

| Treino | Teste |
|---|---:|
| `20` | `47` |
| `20,47` | `100` |
| `20,47,100` | `200` |

Domínios comparados:

```text
quadratico_classe
cubico_classe
quadratico_spf
cubico_spf
```

---

## 3. Resultado agregado

| domínio | média spread | min spread | max spread | cobertura média | vitórias |
|---|---:|---:|---:|---:|---:|
| `M30 quadratico_spf` | 0.790413 | 0.757765 | 0.828188 | 0.988792 | 1 |
| `M2310 quadratico_spf` | 0.660974 | 0.000000 | 0.991479 | 0.628515 | 1 |
| `M30 cubico_spf` | 0.628078 | 0.017623 | 0.936502 | 0.907561 | 0 |
| `M210 quadratico_spf` | 0.622852 | -0.020160 | 0.958892 | 0.888369 | 0 |
| `M210 cubico_spf` | 0.605095 | -0.026333 | 0.973955 | 0.814084 | 0 |
| `M2310 cubico_spf` | 0.339769 | -0.000557 | 0.998509 | 0.539833 | 1 |

Classes puras:

| domínio | média spread |
|---|---:|
| `M2310 cubico_classe` | 0.008861 |
| `M210 cubico_classe` | 0.005001 |
| `M30 cubico_classe` | 0.004004 |
| `M30 quadratico_classe` | 0.002084 |
| `M210 quadratico_classe` | 0.001712 |
| `M2310 quadratico_classe` | -0.003735 |

---

## 4. Leitura

### 4.1. Resultado robusto

O resultado mais estável do k-fold foi:

```text
M30 quadratico_spf
```

Ele não teve o maior pico, mas manteve:

```text
min spread = 0.757765
cobertura media = 0.988792
```

Isso indica que, para generalização entre bolhas pequenas e médias, uma geometria menos granular com `SPF` pode ser mais robusta que um domínio mais refinado.

### 4.2. Resultado de alto impacto

`M2310 quadratico_spf` e `M2310 cubico_spf` atingiram spreads quase máximos nas bolhas maiores, mas sofreram em folds iniciais:

```text
M2310 quadratico_spf: min spread = 0.000000
M2310 cubico_spf: min spread = -0.000557
```

Isso reforça o alerta: `M2310` tem impacto alto, mas precisa de suporte suficiente por célula.

### 4.3. Classes puras

As classes puras permaneceram fracas em todos os folds.
O melhor domínio puro foi `M2310 cubico_classe`, com média `0.008861`.

Portanto:

> A geometria cúbica pura existe e é mensurável, mas a separação forte da camada própria `Omega=2` aparece quando a geometria é condicionada por `SPF`.

---

## 5. Conclusão

A resposta atual para estabilidade é:

| Critério | Domínio |
|---|---|
| Mais estável no k-fold | `M30 quadratico_spf` |
| Melhor candidato compacto em bolhas maiores | `M210 cubico_spf` |
| Maior impacto com suporte suficiente | `M2310 quadratico_spf` / `M2310 cubico_spf` |
| Melhor geometria pura | `M2310 cubico_classe`, mas com spread pequeno |

Formulação atual:

> A camada própria de `zeta(3)` não é revelada fortemente por classes puras. O sinal robusto vem da interação entre geometria primorial e `SPF`. A granularidade alta de `M2310` pode vencer em bolhas grandes, mas `M30/M210` são mais estáveis quando o treino é pequeno.

---

## 6. Próxima validação

Criar um k-fold com bolhas maiores ou janelas artificiais dentro de `X=200`, mantendo suporte mínimo por célula.

Objetivo:

```text
separar robustez real de efeito de suporte baixo
```
