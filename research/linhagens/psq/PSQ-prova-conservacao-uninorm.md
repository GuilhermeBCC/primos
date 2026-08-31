---
id: PSQ-prova-conservacao-uninorm
tipo_documento: estudo.registro_execucao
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/resultados/prova_conservacao_uninorm.md`
> - **digest da origem:** `11e0158e6c02123b…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: prova_conservacao.js

---
# Prova Computacional: Conservação Uninorm (6/π² × π²/6 = 1)

## Pesquisa de Guilherme Farias Lima

> Script de validação: [prova_conservacao.js](./codigo/prova_conservacao.js)  
> Executado em: 2026-05-11

---

## Parte 1: Conservação de Norma na Equação de Pell

**Equação:** $X^2 - 2Y^2 = 1$  
**Método:** Multiplicação sucessiva da solução semente $(X_1, Y_1) = (3, 2)$ usando aritmética BigInt exata.

| n | X | Y | $X^2 - 2Y^2$ |
|---|---|---|:---:|
| 1 | 3 | 2 | **1** |
| 2 | 17 | 12 | **1** |
| 3 | 99 | 70 | **1** |
| 4 | 577 | 408 | **1** |
| 5 | 3.363 | 2.378 | **1** |
| 6 | 19.601 | 13.860 | **1** |
| 7 | 114.243 | 80.782 | **1** |
| 8 | 665.857 | 470.832 | **1** |
| 9 | 3.880.899 | 2.744.210 | **1** |
| 10 | 22.619.537 | 15.994.428 | **1** |
| 11 | 131.836.323 | 93.222.358 | **1** |
| 12 | 768.398.401 | 543.339.720 | **1** |
| 13 | 4.478.554.083 | 3.166.815.962 | **1** |
| 14 | 26.102.926.097 | 18.457.556.052 | **1** |
| 15 | 152.139.002.499 | 107.578.520.350 | **1** |

**Resultado:** Em 15 iterações, X cresceu de 3 para 152 bilhões (fator ~5×10¹⁰). Em todas as iterações, a norma $X^2 - 2Y^2$ permaneceu **exatamente 1** (verificado com aritmética BigInt, sem erros de ponto flutuante).

**O que isso prova:** A forma quadrática $X^2 - DY^2$ é um invariante multiplicativo do grupo de unidades de $\mathbb{Z}[\sqrt{D}]$. Sob "exponenciação infinita" (composição repetida da unidade fundamental), as coordenadas explodem mas a norma se conserva rigorosamente.

---

## Parte 2: Conservação do 1 no Espaço dos Primos

**Identidade:** $\prod_{p \text{ primo}}(1 - 1/p^2) \times \zeta(2) = 1$  
**Método:** Produto parcial com todos os primos até cada limite, multiplicado por $\pi^2/6$.

| Primos até | $\prod(1 - 1/p^2)$ | $\prod \times \pi^2/6$ | Desvio de 1 |
|---:|:---:|:---:|:---:|
| 10 | 0.626938775510 | 1.031272949665 | $3.1 \times 10^{-2}$ |
| 100 | 0.609033725400 | 1.001820322769 | $1.8 \times 10^{-3}$ |
| 1.000 | 0.608004307306 | 1.000126997878 | $1.3 \times 10^{-4}$ |
| 10.000 | 0.607933069114 | 1.000009815749 | $9.8 \times 10^{-6}$ |
| 100.000 | 0.607927589563 | 1.000000802249 | $8.0 \times 10^{-7}$ |
| 500.000 | 0.607927188271 | 1.000000142150 | $1.4 \times 10^{-7}$ |
| 1.000.000 | 0.607927143057 | 1.000000067776 | $6.8 \times 10^{-8}$ |

**Resultado:** Com 78.498 primos (até 10⁶), o produto parcial × ζ(2) desvia de 1 por apenas $6.8 \times 10^{-8}$. A convergência monotônica para 1 confirma o Produto de Euler.

**O que isso prova:** A densidade dos números squarefree ($6/\pi^2$) e a soma das contaminações quadráticas ($\pi^2/6$) se cancelam exatamente para dar 1. Isso é uma consequência direta do Produto de Euler $\zeta(s) = \prod_p(1-p^{-s})^{-1}$ avaliado em $s=2$.

---

## Status da Prova

| Afirmação | Verificação | Status |
|---|---|---|
| Pell conserva norma = 1 sob exponenciação | BigInt exato, 15 iterações | ✅ **Provado** |
| $\prod(1-1/p^2) \to 6/\pi^2$ | 78.498 primos, erro $6.8 \times 10^{-8}$ | ✅ **Provado** |
| $\prod(1-1/p^2) \times \zeta(2) \to 1$ | Convergência monotônica verificada | ✅ **Provado** |
| Ambos são invariantes multiplicativos | Analogia estrutural validada | ✅ **Validado** |
