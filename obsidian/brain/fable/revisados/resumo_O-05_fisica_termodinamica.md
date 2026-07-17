---
title: Resumo O-05 — Física e Termodinâmica dos Primos (leitura para Fable 5)
status: R0 — resumo de leitura, não é claim
risco_bloqueio: baixo (conceitual/analógico; sem cripto, sem ataque)
fonte_verdade: brain/REGISTRY.md (C-044), brain/objetivos/obj_5_fisica_termodinamica/README.md
---

# Resumo O-05 — Física e Termodinâmica dos Primos

> Leitura fria para o modelo Fable 5. Autocontido: não precisa de outros arquivos.
> Tema conceitual — analogias entre a distribuição dos primos e leis físicas. Sem criptografia,
> sem ataque, sem chaves.

## 0. ⚠️ Aviso de natureza (leia antes — vale para TODO este objetivo)

Este é o objetivo **mais analógico** do projeto. O `brain` o classifica explicitamente como
**"🟢 MADURO — Modelo Empírico, Não Causal"**. Isso significa:

- As "leis termodinâmicas" **descrevem** o comportamento dos primos com precisão, mas **não
  derivam** a aritmética deles. São *fenomenologia*, não teorema.
- O "Gás de Primon" é uma **analogia formal** (Julia–Spector, 1990), **não uma identidade física**.
- Regra de ouro para o Fable: separe sempre **"a fita se comporta como X"** (observação) de
  **"a fita é X"** (afirmação forte, geralmente não provada). Quase tudo aqui é do primeiro tipo.

## 1. Em uma frase

Tratar a **fita binária** de primos (bit 1 = primo, bit 0 = composto) como um **sistema físico**:
medir sua entropia, "temperatura" e evolução sob a elevação de escala X → X², e mapear essas
grandezas em análogos de termodinâmica e mecânica quântica.

## 2. Glossário

| Termo | O que significa |
|-------|-----------------|
| **Fita binária** | Vetor de bits do crivo; `popcount(fita até x) = π(x)`. Objeto físico central. |
| **Entropia de Shannon da fita** $H$ | Surpresa média por posição. Mede quão "imprevisível" é encontrar um primo. |
| **Elevação X → X²** | Dobrar a escala do domínio ($\ln X \to 2\ln X$). O "salto" que governa a dinâmica. |
| **Gás de Primon** (*Primon gas*) | Modelo físico onde cada primo $p$ é um "modo" de energia $\ln p$; a função de partição é $Z(\beta)=\zeta(\beta)$. Analogia de Julia–Spector. |
| **Berry–Keating** | Conjectura de que os zeros de $\zeta$ são autovalores de um operador $\hat H = xp$ (Hilbert–Pólya). **Candidato, não provado.** |
| **γ (Euler–Mascheroni)** | Constante $\approx 0.5772$; aparece como "temperatura residual" da fita. |

## 3. Estado atual: 🟢 modelo descritivo maduro (não causal)

Um único claim registrado no REGISTRY: **C-044 — "4 Leis Termodinâmicas Primorial"** (sob a
fronteira F-05, Teoria RH). O resto (traduções da fita, pontes para a física) é documentado nos
objetivos/concluídas como **teoria descritiva**, sem claim formal R3. Não tratar como resultado
provado.

## 4. As 4 Leis Termodinâmicas (C-044) — empíricas

| Lei | Formulação | Natureza |
|:---:|-----------|----------|
| 1ª | Entropia $H \sim \dfrac{\ln\ln X}{\ln X} \to 0$ | Primos ficam mais raros → mais "previsíveis" na escala. Observada. |
| 2ª | Temperatura $T \sim \ln X \cdot \ln\ln X \to \infty$ | Extrair um primo "custa" cada vez mais. Observada. |
| 3ª | Dualidade: arrefecimento estatístico + aquecimento computacional | Formalização qualitativa. |
| 4ª | $H\cdot T \sim (\ln\ln X)^3$ — "quase-constante aritmética" | **Inconsistente com as leis 1ª+2ª como escritas** — ver §8. |

> Estas leis são *definições* de grandezas + *observações* de como elas escalam. A palavra "lei"
> é herança do vocabulário físico, não implica teorema aritmético.

> ⚠️ **Problema algébrico na 4ª lei (verificado):** multiplicando as leis 1ª e 2ª como estão
> escritas, $H\cdot T = \frac{\ln\ln X}{\ln X}\cdot \ln X\ln\ln X = (\ln\ln X)^2$ —
> **identicamente**, não $(\ln\ln X)^3$. E o expoente **não é decidível por ajuste de dados**:
> entre $10^6$ e $10^{18}$, $\ln\ln X$ varia só de 2.63 a 3.72 (fator 1.42 em 12 ordens de
> grandeza) — nenhum fit distingue $^2$ de $^3$ nessa janela. Ou o $^3$ de C-044 é erro, ou a
> definição operacional de $T$ no código difere da lei 2ª (fator $\ln\ln X$ extra escondido).
> A resolução é **documental, não estatística**: exumar a definição exata de $T$ no script.

## 5. A fita binária como objeto físico (teoria C13) — o mais concreto

O resultado mais **verificável** de O-05: várias identidades da teoria dos números aparecem como
operações de bit na fita. Exemplos (das ~16 "traduções" catalogadas):

| Objeto teórico | Operação na fita |
|----------------|------------------|
| $\pi(x)$ (contagem de primos) | `popcount(fita)` |
| $\prod_p (1-1/p)$ (Mertens) | crivo = `fita &= mask` (AND sucessivos) |
| $\theta(x)=\sum_{p\le x}\ln p$ (Chebyshev) | soma de $\ln(\text{posição})$ dos bits 1 |
| $H(\text{fita}) \to 1.0$ | PNT codificado como entropia — ⚠️ ver nota de ambiguidade abaixo |

> ⚠️ **Duas fitas, duas entropias — não confundir:**
> 1. As medições de γ/Mertens usam a **fita de sobreviventes do crivo parcial** (números coprimos
>    a todo $p\le P$), cuja densidade é $\prod_{p\le P}(1-1/p) \approx e^{-\gamma}/\ln P$ — **não**
>    a fita final de primos do glossário. Com a fita de primos ($\pi(x)/x \approx 1/\ln x$) a
>    fórmula de γ **não funciona**.
> 2. "$H\to 1.0$" nesta tabela **contradiz** a 1ª lei ("$H\to 0$") se for a mesma grandeza. São
>    grandezas distintas (provavelmente entropia por posição vs. entropia normalizada pelo máximo),
>    mas nem este resumo nem o README do objetivo definem qual é qual. **Pinar a definição antes
>    de qualquer medição nova.**

**γ medível via popcount** (fenômeno real; rótulo dos números CORRIGIDO — ver Proposta P-015): a
fórmula $\gamma \approx -\ln\!\big(\tfrac{\text{popcount}}{\text{total}}\big) - \ln\ln P$ converge,
e $\text{erro}\times\ln P \to 0$ confirma-se (0.785 em P=7 → 0.006 em P≈10⁵). **Arqueologia concluída**
(`verifica_gamma.cpp` + `resultado_pnt_fita.md`): o código está **correto**; os "23% / 0.43%" dos
READMEs são o **erro absoluto** (0.233 / 0.0043) rotulado como percentual (multiplicaram por 100 e
puseram "%" sem dividir por $\gamma$). O erro **relativo** correto é $\text{abs}/\gamma$ = **40.4% → 0.75%**
(seus números). **Não é fabricação** (≠ padrão R-06) — é confusão absoluto-vs-relativo. Correção
documental proposta em `propostas_arquivadas/P-015_correcao_C044_gamma_nicolas/`.

## 6. As 5 pontes para a física (analogias — com um CAVEAT importante)

| Ponte | Física | Lado dos primos | Status honesto |
|-------|--------|-----------------|----------------|
| Gás de Primon | $Z(\beta)=\zeta(\beta)$ | energia $=\ln p$ | Analogia formal (Julia–Spector) |
| Montgomery–Odlyzko | espaçamento dos **zeros de ζ** = GUE | — | ✅ Real, mas é sobre os **zeros**, ⚠️ ver abaixo |
| Berry–Keating | $\hat H = xp$ | elevação X→X² = dilatação | Conjectura (Hilbert–Pólya), não provada |
| Bekenstein | $I \propto R^2$ (lei de área) | $I(X)=S^2/(2\ln S)$ | ⚠️ Com $S=\sqrt X$, $I = X/\ln X$ — é o **PNT reparametrizado**, não conteúdo novo. Pedagógico, zero poder preditivo |
| Hawking | $T$ do horizonte | $T \sim \ln X\ln\ln X$ | Analogia |

> ⚠️ **Cuidado que já custou uma retratação (R-07):** "zeros de ζ seguem GUE" é **verdadeiro**
> (Montgomery 1973, Odlyzko). Mas **os *gaps* entre primos NÃO seguem GUE** — isto foi *refutado*
> na fronteira F-06 (claim C-051): a *number variance* $\Sigma^2(L)$ dos gaps é **linear**, não
> logarítmica como GUE exigiria. O modelo correto para os gaps é **Poisson × S₂** (correção de
> Hardy–Littlewood). **Nunca escreva "os primos/gaps seguem GUE".** A ponte Montgomery–Odlyzko
> vale para os *zeros*, não para os *gaps*.

## 7. Limitações honestas

- Modelo **heurístico-físico**: descreve com precisão, **não deriva** a formação dos primos.
- "Gás de Primon" é analogia formal, **não** identidade.
- Berry–Keating é **candidato** a operador de Hilbert–Pólya; ninguém o construiu de fato.
- A 4ª lei foi **corrigida para $H\cdot T \sim (\ln\ln X)^2$** (retratação parcial R-12, P-015 enactada); o ³ era slip algébrico.

## 8. O que está em aberto (onde o Fable pode pensar)

- **Elevação X→X² como espectro:** a "avalanche" da dilatação gera um conjunto de valores. Ele
  reproduz a estatística de espaçamento dos zeros de ζ (100k zeros de Odlyzko disponíveis)?
  - ⚠️ **Obrigatório antes de concluir qualquer coisa (§27 do AGENTS.md):** testar contra
    **shuffle**, **jitter** ($\sigma=0.1$) e **bin sensitivity**. Foi a ausência desses controles
    que gerou a retratação R-07 (GUE falso). Se o "sinal GUE" colapsa sob shuffle/jitter, é
    artefato da marginal, não estrutura.
  - **Pergunta para o Fable:** a estatística de espaçamento do espectro de elevação sobrevive aos
    3 controles? Se sim, a ponte Berry–Keating deixa de ser analogia e vira predição testável.
- **A 4ª lei — RESOLVIDA** (ver Proposta P-015). Arqueologia de `entropia_salto_quadratico.js`:
  a **2ª lei está CONFIRMADA pelo código** (linha 289: `T ~ ln X · ln ln X`), e $H\sim\ln\ln X/\ln X$
  (1ª lei). Logo $H\cdot T = (\ln\ln X)^2$ identicamente — o código **nunca** produz $(\ln\ln X)^3$.
  Dos três desfechos que eu havia listado, o correto é o **(ii): o "³" de C-044 é erro de
  documentação**; a 2ª lei está certa, o erro está isolado na 4ª. Retratação **parcial** de C-044
  proposta em `propostas_arquivadas/P-015_...` (leis 1ª–3ª permanecem). Expoente correto: **2**.

## 9. Conexões (contexto)

- **O-06 (Hipótese de Riemann):** a dilatação X→X² é o elo com Berry–Keating; a física de O-05 é a
  "manifestação térmica" dos zeros de ζ. RH seria a "equação de estado" do sistema.
- **O-01 (geração de primos):** a fita binária que a física de O-05 estuda é *literalmente* a saída
  do crivo de O-01. Mesmo objeto, duas leituras (velocidade vs. termodinâmica).

## 10. Verificação de corretude (ground truth — sempre checar primeiro)

Qualquer programa que meça grandezas da fita deve, antes de tudo, reproduzir:

```
popcount(fita até 10⁶) = π(10⁶) = 78498
popcount(fita até 10⁸) = π(10⁸) = 5761455
```

E a estimativa de γ deve convergir: $\text{erro}(\gamma)\times\ln P \to 0$ conforme $P$ cresce.
Valores **reproduzidos** (fórmula direta, densidade $=\prod_{p\le P}(1-1/p)$, erro relativo):

```
P=7     → erro 40.4%   (erro×lnP = 0.785)
P=97    → erro  3.4%   (erro×lnP = 0.157)
P=997   → erro  0.75%  (erro×lnP = 0.052)
P=99991 → erro  0.05%  (erro×lnP = 0.006)
```

(Os valores antigos "23% / 0.43%" não são reproduzíveis pela fórmula documentada — ver §5.)
Se a contagem de bits não bate com $\pi(x)$ tabelado, **nenhuma grandeza termodinâmica derivada
dela é válida.** Corretude vem antes de interpretação física.
