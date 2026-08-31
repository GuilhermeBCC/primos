---
id: CCL-ajuste-suporte-adaptativo-zeta3-v1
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/20_comparativos_validacoes/ajuste_suporte_adaptativo_zeta3_v1.md`
> - **digest da origem:** `9af44de1cb5bc575…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: ajuste_suporte_adaptativo_zeta3.py

---
# Ajuste de Suporte Adaptativo zeta(3) V1

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao computacional: `codigos/ajuste_suporte_adaptativo_zeta3.py`
> Relatorio: `resultados/ajuste_suporte_adaptativo_zeta3_W8_2026-05-08.md`

---

## 1. Pergunta

Depois do k-fold interno da bolha `X=200`, restavam três candidatos:

```text
M210 cubico_spf
M210 quadratico_spf
M2310 quadratico_spf
```

O objetivo foi testar suportes mínimos diferentes para decidir se o controle final de `zeta(3)` deve priorizar:

- impacto estatístico máximo;
- compacidade;
- cobertura;
- estabilidade mínima entre janelas.

---

## 2. Score robusto

Foi usado:

```text
score_robusto = media_spread * max(min_spread, 0) * cobertura_media
```

Esse score penaliza:

- domínio que tem pico alto, mas mínimo baixo;
- domínio que cobre pouca massa da bolha;
- domínio que inverte ou zera em algum fold.

---

## 3. Melhor ajuste por domínio

| domínio | min_total | média spread | min spread | cobertura média | células médias | score robusto |
|---|---:|---:|---:|---:|---:|---:|
| `M2310 quadratico_spf` | 3 | 0.998401 | 0.996389 | 0.960606 | 6581.9 | 0.955607 |
| `M210 cubico_spf` | 10 | 0.978960 | 0.975945 | 0.998468 | 760.3 | 0.953947 |
| `M210 quadratico_spf` | 10 | 0.941802 | 0.933078 | 1.000000 | 288.0 | 0.878775 |

---

## 4. Interpretação

### 4.1. Ótimo estatístico

O melhor score robusto foi:

```text
M2310 quadratico_spf, min_total=3
```

Ele teve:

```text
media spread = 0.998401
min spread = 0.996389
cobertura media = 0.960606
score robusto = 0.955607
```

Este é o melhor ajuste estatístico dentro da bolha `X=200`.

### 4.2. Ótimo compacto

`M210 cubico_spf, min_total=10` ficou praticamente empatado:

```text
score robusto = 0.953947
```

Mas usa muito menos células médias:

```text
M2310 quadratico_spf: 6581.9 células
M210 cubico_spf:       760.3 células
```

Isso torna `M210 cubico_spf` o melhor ajuste compacto.

### 4.3. Controle regular

`M210 quadratico_spf, min_total=10` manteve cobertura total:

```text
cobertura media = 1.000000
```

Mas com score inferior:

```text
score robusto = 0.878775
```

Ele segue como controle regular, mas não como melhor domínio para `zeta(3)`.

---

## 5. Conclusão

A resposta agora é dupla:

| Critério | Domínio ótimo |
|---|---|
| Ótimo estatístico | `M2310 quadratico_spf`, `min_total=3` |
| Ótimo compacto | `M210 cubico_spf`, `min_total=10` |
| Controle regular | `M210 quadratico_spf`, `min_total=10` |

Formulação atual:

> Para a camada própria de `zeta(3)`, o melhor ajuste estatístico é `M2310 quadratico_spf`; o melhor ajuste compacto e conceitualmente alinhado à Cúbica é `M210 cubico_spf`.

---

## 6. Próxima decisão

Se o objetivo for **máxima separação**, usar:

```text
M2310 quadratico_spf, min_total=3
```

Se o objetivo for **domínio interpretável e compacto para teoria**, usar:

```text
M210 cubico_spf, min_total=10
```

Próxima validação recomendada:

```text
rodar os dois controles em uma bolha maior ou em uma janela externa
para testar extrapolação fora de X=200.
```
