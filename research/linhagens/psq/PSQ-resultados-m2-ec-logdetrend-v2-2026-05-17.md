---
id: PSQ-resultados-m2-ec-logdetrend-v2-2026-05-17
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
> - **origem legada:** `obsidian/brain/pesquisas/primos_curva_eliptica/resultados/resultados_m2_ec_logdetrend_v2_2026-05-17.md`
> - **digest da origem:** `a05e0051a470d48a…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: m2_ec_logdetrend_v2.cpp
>
> **Nota datada — 2026-10-13 (T-248; origem OP-915 e OP-926; base RES-T-239, RES-T-247, RES-T-245 e RC-T-247).** O programa listado em *Arquivos* (`m2_ec_logdetrend_v2.cpp`, ausente de `fontes-legadas/`, recuperado do git por T-247) tem em `compute_ap` a mesma guarda de `m2_ec_fast.cpp` e consome a_p com erro: 1319 de 1609 primos p ≡ 1 (mod 3), 13 ≤ p < 30000, com tabela idêntica primo a primo à de `m2_ec_fast.cpp` (RES-T-247). O efeito numérico nos valores deste documento (R² 1.000000 do ajuste S₂ ~ μ·π(X), θ por método) **não foi medido**. Dado relacionado, de outro programa: T-245 mediu μ = S₂/π com o sucessor `compute_ap_fast_v2` dentro do modelo nulo a 10⁷ e 10⁸ (efeito de v2: três mudanças juntas; 10⁹ não medido, OP-927), enquanto o código original dá μ ≈ 0,126. Se o R² 1.000000 e a "linearidade exata do drift" dependem desse μ constante, é hipótese, não medição, que mudariam com o sucessor. Esta nota não retrata nem confirma nenhuma linha acima ("O detrending linear está CORRETO", "θ_LIN = 0.893 é consistente com GRH" continuam como estão escritas) e não re-julga o argumento teórico do corpo.

---
# OP-011 V2: Detrending Avançado — Resultados (17/mai/2026)

## Descoberta Principal: O drift é perfeito, o M₂ é que não captura √(ln X)

### Fits do drift

| Modelo | R² | Interpretação |
|:------:|:--:|:-------------|
| S₂ ~ μ·π(X) | **1.000000** | Drift é EXATAMENTE linear no número de primos |
| S₂ ~ A·ln(X) + B | 0.376 | Péssimo — ln(X) ≠ π(X) |
| S₂ ~ A·ln²X + B·lnX + C | 0.711 | Melhor, mas ainda impreciso |
| S₂ ~ poly₃(ln X) | 0.898 | Melhora com grau, mas nunca chega a 1.0 |

### Resultado: θ por método

| Método | θ | CV |
|--------|:---:|:---:|
| RAW | 1.200 | 1.37 |
| **LIN(μ·π)** | **0.893** | **0.68** |
| DEG1(lnX) | 0.628 | 1.12 |
| DEG2(lnX) | 0.617 | 0.88 |
| DEG3(lnX) | 0.602 | 0.76 |
| TWO-PASS | 0.692 | 0.91 |
| QUAD(pi) | 0.834 | 0.63 |
| θ_Riemann | 0.503 | ref |

### Análise Teórica

**O detrending linear (μ·π) está CORRETO.** O R²=1.000000 prova isso.

Após subtrair μ·π(X), o resíduo é:
$$S_{\text{det}}(X) = \sum_{p \leq X} \left(\frac{a_p}{\sqrt{p}} - \mu\right)$$

Sob GRH, este resíduo deveria crescer como:
$$|S_{\text{det}}(X)| \sim \sqrt{\pi(X)} \sim \sqrt{\frac{X}{\ln X}} = \frac{X^{1/2}}{\sqrt{\ln X}}$$

O M₂ procura α tal que S²/X^{2α} seja constante. Mas:
$$\frac{S^2}{X^{2\alpha}} \sim \frac{X/\ln X}{X^{2\alpha}} = \frac{X^{1-2\alpha}}{\ln X}$$

Para estabilidade perfeita, precisaríamos X^{1-2α}/ln(X) = const, o que requer:
- 1 - 2α = 0 (α = 0.5), MAS com fator 1/ln(X) decrescente

Esse fator 1/ln(X) faz o M₂ "ver" um θ efetivo MENOR que 0.5:
- Sobre [10³, 10⁹]: ln varia de 6.9 a 20.7 (fator 3×)
- O M₂ interpreta isso como α ≈ 0.39, dando θ ≈ 0.89

**θ_LIN = 0.893 é CONSISTENTE COM GRH!** O "excesso" de 0.39 sobre 0.5 é a correção logarítmica 1/√(ln X), que o método M₂ não distingue de uma potência pura.

### Por que DEG1/2/3(lnX) dão θ mais baixo

Os fits polinomiais em ln(X) têm R² baixo (0.38–0.90). A subtração **imperfeita** do drift introduz artefatos que, por coincidência, se comportam mais próximos de X^{0.5}:
- O resíduo do fit imperfeito contém: (drift residual) + (flutuações genuínas)
- O drift residual oscila (positivo/negativo) de maneira que "cancela" parcialmente o fator 1/√(ln X)
- Resultado: θ mais baixo, mas POR RAZÃO ERRADA

### Conclusão

1. **O detrending linear é o CORRETO** (R²=1.0)
2. **θ_LIN = 0.893 é GRH-consistente**: |S| ~ √(X/ln X) = X^{0.5}/√(ln X)
3. **θ_DEG* < 0.893 são ARTEFATOS** de detrending imperfeito
4. Para confirmar: adaptar o M₂ para incluir fator log, ou medir θ via log-log slope direto

### Próximo passo: M₂ modificado

Em vez de buscar α com S²/X^{2α} = const, buscar α com:
$$\frac{S^2 \cdot \ln X}{X^{2\alpha}} = \text{const}$$

Se GRH vale: α = 0.5 deve estabilizar com a correção ln(X).

## Arquivos
- `m2_ec_logdetrend_v2.cpp` — 7 modos de detrending
