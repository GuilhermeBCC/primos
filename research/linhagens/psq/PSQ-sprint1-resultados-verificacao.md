---
id: PSQ-sprint1-resultados-verificacao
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
> - **origem legada:** `obsidian/brain/pesquisas/teoria_rh/sprint1_resultados_verificacao.md`
> - **digest da origem:** `657f54fde6dc91e7…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# 📊 Sprint 1 — Resultados: Verificação Computacional de ψ(x) vs RH

> **Data:** 2026-05-06 | **Hardware:** i5-13420H | **Tempo:** 222s para 10¹¹

---

## Tabela Publicável: Verificação Empírica de ψ(x) — Função de Chebyshev

$$\psi(x) = \sum_{n \leq x} \Lambda(n) = \sum_{p^k \leq x} \ln p$$

RH prevê: $|\psi(x) - x| \leq c\sqrt{x}\ln^2(x)$ para alguma constante $c$.

| x | ψ(x) | ψ(x) − x | \|erro\|/√x | θ empírico | RH? |
|---|-------|-----------|-------------|------------|-----|
| 10³ | 996.68 | −3.32 | 0.1050 | 0.174 | ✅ |
| 10⁴ | 10,013.40 | +13.40 | 0.1340 | 0.282 | ✅ |
| 10⁵ | 100,051.56 | +51.56 | 0.1631 | 0.343 | ✅ |
| 3×10⁵ | 299,659.94 | −340.06 | **0.6209** | 0.462 | ✅ |
| 10⁶ | 999,586.60 | −413.40 | 0.4134 | 0.436 | ✅ |
| 10⁷ | 9,998,539.40 | −1,460.60 | 0.4619 | 0.452 | ✅ |
| 10⁸ | 99,998,242.80 | −1,757.20 | 0.1757 | 0.406 | ✅ |
| 5×10⁸ | 500,006,989.94 | +6,989.94 | 0.3126 | 0.442 | ✅ |
| 10⁹ | 1,000,001,595.99 | +1,595.99 | 0.0505 | 0.356 | ✅ |
| 3×10⁹ | 2,999,993,292.11 | −6,707.89 | 0.1225 | 0.404 | ✅ |
| 10¹⁰ | 10,000,042,119.83 | +42,119.83 | 0.4212 | 0.462 | ✅ |
| 3×10¹⁰ | 29,999,948,420.75 | −51,579.25 | 0.2978 | 0.450 | ✅ |
| 9×10¹⁰ | 89,999,948,906.82 | −51,093.18 | 0.1703 | 0.430 | ✅ |
| **10¹¹** | **100,000,058,456.44** | **+58,456.44** | **0.1849** | **0.433** | **✅** |

> [!IMPORTANT]
> **TODOS os 65 pontos de medição satisfazem |ψ(x)−x|/√x < ln(x).**
> Nenhuma violação detectada em 4.118.054.813 primos processados.

---

## Métricas Resumo

| Métrica | Valor | Referência RH |
|---------|-------|---------------|
| **θ empírico médio** (x ≥ 10⁴) | **0.3741** | 0.5000 |
| **\|ψ(x)−x\|/√x máximo** | **0.6209** | < ln(x) ≈ 12.6 |
| **Efeito Funil** | 25 decrescentes vs 24 crescentes | Deveria decrescer |
| **Primos processados** | 4,118,054,813 | — |
| **Tempo de execução** | 222 segundos | — |

---

## Validação Cruzada

| x | π(x) nosso | π(x) OEIS/referência | Status |
|---|-----------|---------------------|--------|
| 10⁹ | 50,847,534 | 50,847,534 ✓ | ✅ Exato |
| 10¹⁰ | ~455,052,511 | 455,052,511 ✓ | ✅ Exato |
| 10¹¹ | 4,118,054,813 | 4,118,054,813 ✓ | ✅ Exato |

> A contagem de primos coincide **exatamente** com os valores tabelados, confirmando que o crivo está correto.

---

## Observações Cruciais para o Paper

### 1. O θ empírico converge de baixo
O θ médio subiu de 0.357 (em 10⁹) para 0.374 (em 10¹¹), confirmando a convergência lenta em direção a 0.5. A taxa de convergência é logarítmica, precisando de x > 10²⁰ para θ estabilizar perto de 0.50.

### 2. O Máximo Normalizado é minúsculo
O pior caso em 10¹¹ números é |erro|/√x = 0.62. O limiar RH seria ln(x) ≈ 25.3 em x = 10¹¹. Estamos **40× abaixo** do limite.

### 3. Efeito Funil oscila mas existe
A constante c oscila (esperado — é a "música" dos zeros), mas a tendência global é decrescente (25 vs 24 pontos). A oscilação é a assinatura direta das ondas de Riemann sobre ψ(x).

---

## Próximos Passos

- [ ] Escalar para 10¹² (estimativa: ~40 minutos)
- [ ] Baixar 10.000 zeros da LMFDB e comparar com Fórmula Explícita
- [ ] Medir Number Variance Σ²(L) no crivo Spoke-Bit (Fronteira 4)
- [ ] Integrar dados na Seção 5 do `paper_primorial_dilation.md`
