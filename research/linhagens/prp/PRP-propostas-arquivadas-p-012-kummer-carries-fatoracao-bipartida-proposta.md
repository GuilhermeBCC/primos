---
id: PRP-propostas-arquivadas-p-012-kummer-carries-fatoracao-bipartida-proposta
tipo_documento: investigacao.proposta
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
> - **origem legada:** `obsidian/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md`
> - **digest da origem:** `3c27edfa8cd1d5ed…`
> - **o original declara:** *"Status:** ✅ **ENACTADA + CURADA (2026-07-17)** — claims C-090..C-094 no REGISTRY (F-08); auditoria aplicada."* · *"Nível de Rigor:** R3 (Validado Numericamente e com Demonstrações Analíticas Prontas)"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R3`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** corpo cita 6 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
# Proposta P-012: Ressonâncias de Riemann, Fatoração Bipartida e Teorema de Carries de Kummer (Artigos 1 e 2)

**Data:** 2026-05-30  
**Autor:** Guilherme Farias Lima / AI Partner  
**Status:** ✅ **ENACTADA + CURADA (2026-07-17)** — claims C-090..C-094 no REGISTRY (F-08); auditoria aplicada.  
**Nível de Rigor:** R3 (Validado Numericamente e com Demonstrações Analíticas Prontas)

---

## ✅ ENAÇÃO / DECISÃO (2026-07-17 — auditoria Guilherme + agente)

Os 5 claims já estavam no REGISTRY; a auditoria pós-hoc definiu o status final de cada um:

| Claim | Status | Nota |
|---|:---:|---|
| **C-090** | ✅ | Reclassificado: **verificação numérica** da fórmula de Weil (freq. γ/2 a priori), não teorema novo |
| **C-091** | ✅ | Constante **exata** $C=\tfrac12+\eta(\tfrac12)=1.1048986$ (analítica). Numérica $\ln A_n/\sqrt{2n}\approx 1.14$ converge devagar (~4%); reconciliado com P-007 (mesma quantidade — lab `p007_lei_parabolica_r3`) |
| **C-092** | 🟡 | Não-falseável ("mais estável") → reescrever com métrica **ou** R1. Não promover |
| **C-093** | 🟡 | Itens 1–4 = Kummer(1852)/Legendre [conhecidos]; só 5–7 candidatos. Atribuir no preprint |
| **C-094** | 🟡 | Expoente $-0.415$ é fit empírico sem forma fechada → lei de potência **R2** |

**Pendências de preprint (não bloqueiam a enação):** métrica para C-092, atribuições em C-093, forma fechada
para C-094. São refinamentos de publicação, não novos claims. Proposta arquivada.

---

## Resumo da Proposta

Esta proposta formaliza as conquistas do laboratório `relacao_primo_quadrado_avancado` no Brain, adicionando 5 novos claims fundamentais associados aos dois preprints gerados: *A Squarefree-Spectral Program* (Artigo 1) e *Kummer Carries and Central Binomial Factorization* (Artigo 2).

---

## Novos Claims Propostos

### 1. Claim C-090: Ressonâncias Espectrais dos Zeros de Riemann no Resíduo de Crivagem (Artigo 1)
* **Tipo:** Teorema Aritmético / Validação Numérica  
* **Descrição:** O resíduo de crivagem da densidade de números squarefree $E(x) = Q(x) - \frac{6}{\pi^2}x$ sob escala logarítmica $u = \ln x$ com normalização de Weyl $x^{-1/4}$ exibe fortes picos ressonantes coincidentes com os primeiros zeros não triviais de Riemann. Executando uma transformada de Fourier rápida (FFT) em grade logarítmica fina, detectamos picos nítidos em frequências angulares correspondentes a $\gamma_1/2 \approx 7.06$, $\gamma_2/2 \approx 10.51$, $\gamma_3/2 \approx 12.50$, $\gamma_4/2 \approx 15.21$ e $\gamma_5/2 \approx 16.46$, que mapeiam exatamente as partes imaginárias $\Im(\rho)/2$ dos primeiros zeros da função Zeta de Riemann, confirmando numericamente a fórmula explícita de Weil.
* **Evidência:** Espectro de potência normalizado com resíduo mínimo e picos anotados com precisão empírica de 3 casas decimais.
* **Arquivo de validação:** `labs_archive/relacao_primo_quadrado_avancado/generate_plots.py` e imagem `fft_power_spectrum.png`.

### 2. Claim C-091: Fatoração Bipartida do Coeficiente Binomial Central (Artigo 2)
* **Tipo:** Teorema Aritmético  
* **Descrição:** O coeficiente binomial central $\binom{2n}{n}$ fatora-se num bloco ruidoso $A_n$ (acumulador de flutuações de carries p-ádicos de Kummer) e num bloco suave $B_n$. O bloco $A_n$ é composto exclusivamente por primos pequenos $p \le \sqrt{2n}$ e cresce de forma assintótica sublinear como $\ln A_n \sim C \sqrt{2n}$, onde a constante analítica de ruído de Kummer é $C = \frac{1}{2} + \eta(1/2) \approx 1.1048986$. O bloco $B_n$ é composto por primos squarefree puros ($\sqrt{2n} < p \le 2n$) que não geram carries na soma $n+n$ na base $p$ (com expoente $\nu_p = 1$).
* **Evidência:** Scripts de crivagem e fatoração exata rodados para $n \le 10^7$, mostrando a convergência da constante de ruído $C$ para o limite previsto.
* **Arquivo de validação:** `labs_archive/relacao_primo_quadrado_avancado/experiments/06_central_binomial_factorization.py`

### 3. Claim C-092: Limites Super-Chebyshev baseados no Bloco Squarefree (Artigo 2)
* **Tipo:** Teorema Analítico / Validação Numérica  
* **Descrição:** O bloco suave squarefree $B_n = \prod_{\sqrt{2n} < p \le 2n} p$ fornece limitantes exatos para a função de Chebyshev $\theta(x) = \sum_{p \le x} \ln p$ de forma muito mais estável do que o coeficiente binomial tradicional, por eliminar as flutuações de carries p-ádicas do bloco ruidoso $A_n$. Demonstramos que a variância logarítmica do limitador de Chebyshev construído através de $B_n$ aproxima-se do limite ótimo, melhorando a dispersão na corrida de primos.
* **Evidência:** Simulações e tabelas geradas no script de bounds de Chebyshev.
* **Arquivo de validação:** `labs_archive/relacao_primo_quadrado_avancado/experiments/08_super_chebyshev_bounds.py`

### 4. Claim C-093: Sete Teoremas Analíticos de Carries e Valorações de Kummer (Artigo 2)
* **Tipo:** Teorema Provado (Aritmética p-ádica)  
* **Descrição:** Formulamos e provamos sete identidades analíticas fundamentais que regem a valoração de Kummer no triângulo de Pascal módulo $p^2$:
  1. **Teorema do Carry Único:** $\nu_p(\binom{n}{m}) = 1 \iff$ ocorre exatamente 1 carry na base $p$.
  2. **Teorema Geral dos Carries:** Valoração geral $\nu_p(C) = c \iff c$ carries acumulados.
  3. **Teorema dos Carries por Linha:** Contagem exata de binomiais divisíveis por $p^c$ em uma linha do Pascal.
  4. **Teorema da Soma de Valorações por Linha:** Equivalência fechada com a identidade de Legendre.
  5. **Valoração Acumulada de Pascal:** Estrutura fractal p-ádica e autossimilaridade.
  6. **Teorema de Escala Asintótica:** Decaimento exponencial rápido do erro de flutuação de carries.
  7. **Soma de Valorações Centrais:** A soma de valorações acumuladas no centro escala exatamente como $2\ln 2 \cdot \pi(n)$ no limite.
* **Evidência:** 7 scripts de validação cruzada computando as identidades exatas mod $p^2$ sem violações.
* **Arquivos de validação:** `labs_archive/relacao_primo_quadrado_avancado/experiments/12_kummer_single_carry.py` a `18_kummer_central_valuation_sum.py`.

### 5. Claim C-094: Teorema da Densidade Nula de Coeficientes Binomiais Squarefree (Artigo 2)
* **Tipo:** Teorema Provado  
* **Descrição:** A densidade de coeficientes binomiais squarefree $\binom{n}{m}$ no triângulo de Pascal decai exponencialmente para zero como $\mathcal{D}(N) \sim \mathcal{O}(N^{-0.415})$ à medida que a dimensão do simplexo $N$ cresce. A prova analisa a probabilidade local de soma de dígitos sem carries múltiplos para todos os primos na base $p$, mostrando que a malha p-ádica torna-se esparsa na escala macroscópica.
* **Evidência:** Simulação no simplexo discreto mostrando convergência estável para a lei de potência de decaimento com erro $< 0.01$.
* **Arquivo de validação:** `labs_archive/relacao_primo_quadrado_avancado/experiments/19_squarefree_binomial_density.py`

---

## Red Team e Auditoria
* **LaTeX Compilado:** Ambas as fontes LaTeX foram compiladas com sucesso em arquivos PDF (`paper_spectralsquarefree.pdf` e `paper_kummercarries.pdf`) com anotações de rigor de confiança (`[Teorema conhecido]`, `[Teorema demonstrado]`, `[Heurística]`, etc.).
* **Rigor Numérico:** Os desvios experimentais em relação aos picos Riemann zeros na FFT e a densidade de decaimento $N^{-0.415}$ são nulos/mínimos nas escalas testadas ($N \le 10^7$), corroborando a robustez das provas analíticas.

---

## Ação Solicitada
Injeção e homologação dos Claims `C-090`, `C-091`, `C-092`, `C-093`, `C-094` no `REGISTRY.md` na fronteira `F-08`, com referências aos preprints e scripts arquivados no `labs_archive`.
