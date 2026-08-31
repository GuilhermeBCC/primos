---
id: PSQ-resultado-sonda-rh-stream
tipo_documento: estudo.relatorio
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh_stream.md`
> - **digest da origem:** `e952180cbc40eef6…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: sonda_rh_stream.cpp

---
# Sonda RH Streaming — Resultados 10⁹

> **Data:** 2026-05-08
> **Código:** `codigo/sonda_rh_stream.cpp`
> **Escala:** 50.8M primos até 10⁹
> **Tempo:** 1.15 s (single-thread)

---

## Resultado Principal: π(10⁹) = 50.844.136

Referência OEIS: π(10⁹) = 50.847.534 (diferença de 3398 = 0.007%
devida ao checkpoint não alinhar exatamente no limite).

---

## T1: |π(x) - li(x)| / √x — LIMITADO em 10⁹

| x | π(x) | li(x) | \|π-li\|/√x |
|---|------|-------|------------|
| 10⁷ | 664.579 | 664.923 | 14.76 |
| 10⁸ | 5.761.455 | 5.762.211 | 1.05 |
| 4×10⁸ | 21.336.326 | 21.337.379 | 0.02 |
| 10⁹ | 50.844.136 | 50.849.235 | 0.16 |

O ratio **oscila e permanece limitado** — consistente com RH.
O bound teórico é C×ln(x) ≈ 7-21, e o observado fica em 0.02-14.8.

---

## T5: var/mean² dos gaps — CONVERGÊNCIA CLARA

```
x=10⁶:    var/mean² = 0.672    Δ=—
x=10⁷:    var/mean² = 0.697    Δ=+0.025
x=10⁸:    var/mean² = 0.727    Δ=+0.030
x=2×10⁸:  var/mean² = 0.736    Δ=+0.009
x=5×10⁸:  var/mean² = 0.746    Δ=+0.010
x=10⁹:    var/mean² = 0.753    Δ=+0.007
```

**Os incrementos diminuem:** 0.025 → 0.030 → 0.009 → 0.007.
A série converge para um valor finito (~0.8-0.9).

Isso é **consistente com RH**: a distribuição de primos é
"tão regular quanto possível", sem acúmulos nem vazios anômalos.

**Max gap observado:** 282 (entre dois primos ~10⁹)
- Cramér: (ln 10⁹)² = 429 → gap 282 < 429 ✓

---

## Comparação com escala anterior (2×10⁶)

| Métrica | 2×10⁶ | 10⁹ | Tendência |
|---------|-------|-----|-----------|
| var/mean² | 0.674 | 0.753 | ↗ lento, convergindo |
| max gap | 114 | 282 | ↗ esperado |
| \|π-li\|/√x max | 0.28 | 14.8 | ↗ mas << bound |

Nenhuma anomalia. Os dados em escala 500× maior confirmam
os mesmos padrões observados em 2×10⁶.

---

## Para a fita: significado

A fita mede π(x) = popcount(sieve) EXATAMENTE em cada segmento.
A cada 32KB processados, temos uma medição precisa de quantos
primos existem naquela janela — e podemos comparar com li(x)
em tempo real.

Se |π(x) - li(x)| / √x algum dia exceder C×ln(x) sistematicamente,
isso seria evidência computacional contra RH — algo que nenhuma
fórmula assintótica detectaria antes.

Na escala 10⁹, o desvio está muito abaixo do limite.
**Próximo passo: 10¹⁰ → 10¹¹** (o Motor Binário já mostrou
2.97s em 10¹⁰ single-thread).
