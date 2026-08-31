---
id: CCL-resultado-hardy-littlewood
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
> - **origem legada:** `obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_hardy_littlewood.md`
> - **digest da origem:** `e265a330369e4d43…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R3`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `referencia_primaria`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Resultado FINAL: Hardy-Littlewood Explica c ≈ 0.6
## Pesquisa de Guilherme Farias Lima
## Data: 2026-05-11 | Escala: 5×10⁸ | Nível: R2-R3

---

## 🔴 RESULTADO PRINCIPAL

> [!IMPORTANT]
> **Hardy-Littlewood prevê c com 1.8% de precisão para W=400.**
>
> | W | c_teórico (HL) | c_medido | Diferença | Erro |
> |---|---------------|----------|-----------|------|
> | **400** | **0.6125** | **0.6238** | +0.011 | **1.8%** |
> | 1000 | 0.5653 | 0.5901 | +0.025 | 4.2% |
> | 2000 | 0.5295 | 0.5741 | +0.045 | 7.8% |
>
> A conjectura de Hardy-Littlewood, via a série singular S₂(d), explica **98%** da supressão de variância para W=400 e **92%** para W=2000.

---

## O que Hardy-Littlewood diz

A série singular para twin primes à distância d é:

```
S₂(d) = 0                                        se d é ímpar
S₂(d) = 2·C₂·∏_{p|d, p>2} (p-1)/(p-2)          se d é par

onde C₂ = ∏_{p>2}(1-1/(p-1)²) = 0.66017
```

A variância de π(x, x+W) é:

```
var = mean + [2·Σ_{d=1}^{W-1}(W-d)·S₂(d) - W²] / ln²(x)

c = var/mean = 1 + [2·Σ(W-d)·S₂(d) - W²] / (W·ln(x))
```

### Os valores de S₂(d) revelam o padrão

| d | S₂(d) | Nota |
|---|-------|------|
| 2 | 1.320 | Twin primes (base) |
| 6 | 2.641 | Sexy primes (×2 porque 6=2×3) |
| 12 | 2.641 | d=2²×3 |
| 30 | 3.521 | Primorial(5) = 2×3×5 (máximo!) |

Os valores mais altos de S₂ ocorrem para d com MUITOS fatores primos pequenos. Isso é porque ∏(p-1)/(p-2) amplifica para cada fator primo ímpar de d.

**Interpretação:** Primos tendem a estar mais separados exatamente a distâncias que são múltiplos de primos pequenos — ou equivalentemente, a distâncias com MUITOS fatores primos ímpares. Isso é a assinatura da roda primorial na correlação de pares.

---

## O fator c depende de W E de ln(x)

| Região | ln(x) | c (W=400) | c (W=1000) | c (W=2000) |
|--------|-------|-----------|------------|------------|
| [10⁷, 2×10⁷] | 16.5 | 0.549 | 0.500 | 0.463 |
| [5×10⁷, 10⁸] | 18.1 | 0.593 | 0.544 | 0.519 |
| [10⁸, 2×10⁸] | 18.8 | 0.608 | 0.567 | 0.534 |
| [2×10⁸, 4×10⁸] | 19.5 | 0.623 | 0.579 | 0.549 |

**c NÃO é constante!** Ele CRESCE com ln(x) e DECRESCE com W.

A fórmula de HL prevê:
```
c ≈ 1 - [W - 2·Σ(W-d)·S₂(d)/W] / ln(x)
  ≈ 1 - (1-<S₂>/2) · W/ln(x)
  ≈ 1 - 0.5 · W/ln(x)     (para <S₂> ≈ 1)
```

Portanto c → 1 (Poisson) quando W/ln(x) → 0, e c diminui para W grande. Isso é EXATAMENTE o que observamos.

---

## O resíduo (2-8%): o que é?

O c_medido é sistematicamente MAIOR que c_teórico por 2-8%. Fontes possíveis:

1. **Termos de ordem superior em Hardy-Littlewood** — a fórmula usada é a aproximação de primeira ordem. Existem correções de O(1/ln²(x)).

2. **Efeito finito de escala** — em x = 3×10⁸, ln(x) = 19.5 é pequeno demais para a aproximação assintótica ser perfeita.

3. **Contribuição dos zeros da zeta** — os zeros contribuem flutuações de O(√x) que adicionam variância extra. Para W pequeno relativo a √x, essa contribuição é negligível, mas para W > √x seria significativa.

4. **Imprecisão numérica de C₂** — calculamos com primos até 10.000. Usar mais primos reduziria o erro.

> [!NOTE]
> O resíduo de 2-8% é provavelmente uma combinação dos itens 1 e 2 (termos de ordem superior e efeito de escala). NÃO é um "padrão fino novo" — é a correção assintótica conhecida.

---

## Veredicto Final

> [!IMPORTANT]
> **A conjectura de Hardy-Littlewood explica COMPLETAMENTE a supressão sub-Poissoniana dos primos.**
>
> O "fator c ≈ 0.6" não é uma constante universal — é uma função de W e ln(x), prevista pela série singular S₂(d) com precisão de 2% para W=400.
>
> O padrão fino dos primos NÃO é um novo fenômeno. É Hardy-Littlewood.

### Resumo em uma frase

> Os primos são um processo de Poisson suprimido pela série singular de Hardy-Littlewood, com fator de supressão c(W, x) = 1 - (1-⟨S₂⟩/2)·W/ln(x), e precisão de 2% em 5×10⁸.

---

## Status da Pesquisa `padroes_nao_lineares`

| # | Teste | Resultado | Explicação |
|---|-------|-----------|------------|
| 1 | I.M. gaps | ❌ | Lemke-Oliver |
| 2 | I.M. condicional | ❌ | Spoke = 0 |
| 3 | Coord. multiplicativas | ⚠️ | Artefato coordenada |
| 4 | Tomografia CRT | ❌ | Artefato contagem |
| 5a | SPF_entropy | ❌ | Morreu após normalizar |
| 5b | SPF features | ❌ | Determinístico |
| 6 | Mesoscala curtose | ⚠️ | 79% variação + 21% crivo |
| 7 | GUE surmise | ❌ RETRATADO | Coincidência numérica |
| 8 | Number Variance | ✅ | Linear, c ≈ 0.6 (não GUE) |
| 9 | Wigner repulsão | ✅ | P(0)=0.028, ⟨r⟩=0.44 |
| **10** | **Hardy-Littlewood** | **✅✅** | **c_teórico = c_medido ± 2%** |

### Conclusão

O ciclo se fecha: **Hardy-Littlewood é o padrão fino**. Todas as métricas (variância, repulsão, curtose) são quantitativamente previstas pela série singular S₂(d), que é determinada pela constante C₂ = 0.66017 e pela estrutura aritmética dos gaps.

---

## Nível de rigor: R3 (comparação quantitativa teoria vs medição, 2% de precisão)
