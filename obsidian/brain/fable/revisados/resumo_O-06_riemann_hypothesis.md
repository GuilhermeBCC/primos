---
title: Resumo O-06 — Hipótese de Riemann (leitura para Fable 5)
status: R0 — resumo de leitura, não é claim
risco_bloqueio: baixo (teoria analítica pura; sem cripto, sem ataque)
fonte_verdade: brain/REGISTRY.md (C-040..C-045, retratado C-046), brain/objetivos/obj_6_riemann_hypothesis/
---

# Resumo O-06 — Hipótese de Riemann (Framework Condicional)

> Leitura fria para o modelo Fable 5. Autocontido. Teoria analítica dos números — sem cripto,
> sem ataque, sem chaves.

## 0. ⚠️ Aviso de natureza (o mais importante deste objetivo)

RH é o tema onde a literatura mais mistura **teorema / conjectura / analogia / evidência**. A regra
central para o Fable: **classificar cada afirmação** numa destas quatro caixas, sempre.

- Este projeto tem um **framework CONDICIONAL**, não uma prova. Nada aqui prova RH.
- "Framework condicional" = *"SE (uma conjectura não provada) valer, ENTÃO RH"*. O elo que falta é
  exatamente o difícil (ver §6, §7).
- Palavras proibidas sem qualificação: "provamos RH", "demonstração", "resolvido". Use "evidência
  consistente com", "condicional a", "conjectura", "análogo a".

## 1. Em uma frase

Reformular RH em termos da **roda primorial / CRT**: estudar como o erro $\Delta(x)=\psi(x)-x$ e sua
variância em progressões aritméticas se comportam, buscando um caminho para o critério clássico de
von Koch — e sendo honesto sobre onde o caminho ainda não fecha.

## 2. Glossário

| Termo | O que significa |
|-------|-----------------|
| $\psi(x)=\sum_{n\le x}\Lambda(n)$ | Função de Chebyshev (conta primos e potências com peso $\ln p$). |
| $\Delta(x)=\psi(x)-x$ | Erro de Chebyshev. **RH ⟺ $\Delta(x)=O(x^{1/2+\varepsilon})$** (critério de von Koch). |
| Zeros de ζ, $\rho=\sigma+i\gamma$ | RH afirma que todos têm $\sigma=1/2$. |
| Nicolas / Robin | Critérios **equivalentes** a RH (teoremas clássicos). **Nicolas:** $N_k/\varphi(N_k) > e^\gamma\ln\ln N_k$ para todo primorial $N_k$. **Robin:** $\sigma(n) < e^\gamma n\ln\ln n$ para todo $n > 5040$. Funções e direções diferentes — não confundir. |
| Zeros de Odlyzko | Tabela de ~$10^5$ zeros de ζ calculados com alta precisão. |
| GUE | Estatística de matrizes aleatórias que descreve o **espaçamento dos zeros** (Montgomery–Odlyzko). |
| Berry–Keating | Conjectura de operador $\hat H=xp$ cujos autovalores seriam os zeros (Hilbert–Pólya). **Não construído.** |
| $V_q(x)$ | Variância de $\psi$ nas classes coprimas mod $q$ (o objeto central de §7). |

## 3. Estado atual: 🟢 framework condicional + laboratório de evidências

**Claims registrados (R3):** C-040 a C-045 (F-05). **Retratado:** C-046 (ver §8).

| ID | Afirmação | Caixa epistêmica |
|----|-----------|------------------|
| C-040 | Termômetro M₂: $\theta_{\text{Riemann}}(\psi-x)\approx 0.503$ em 5 décadas ($10^6$–$10^{11}$) | Evidência (consistente com $\theta=1/2$) |
| C-041 | Nicolas: 0 violações em 50.8M primos | Evidência computacional |
| C-042 | 100K zeros de Odlyzko: reconstrução espectral | Verificação |
| C-043 | $R_{\text{crivo}}=-0.034$ (assinatura GUE) | Evidência |
| C-044 | 4 Leis Termodinâmicas Primorial | Modelo (ver O-05; 4ª lei em correção, Proposta P-015) |
| C-045 | 6 equivalências de RH validadas sem violações | Verificação de equivalências conhecidas |

## 4. A cadeia de equivalências (CONDICIONAL — não é prova)

O framework central:
```
RH  ⟺  von Koch (Δ(x)=O(√x·polylog))  ⟺  SNR linear  ⟺  s_c = 2
```
As equivalências à esquerda (RH ⟺ von Koch) são **teorema clássico**. As da direita (SNR, $s_c=2$)
são a **reformulação do projeto** — úteis como linguagem, mas **não** fecham RH sozinhas.

## 5. Evidências computacionais (caixa "evidência", NÃO "prova")

Verificações que são **consistentes com** RH mas **não a provam** (RH é sobre TODOS os infinitos zeros):

| Equivalência | Escala | Resultado |
|-------------|:------:|-----------|
| Nicolas (primoriais $N_k$, $k\le 50.8\text{M}$) | $10^9$ | 0 violações |
| Robin ($n>5040$) | $10^8$ | 0 violações (as 26 exceções clássicas $\le 5040$ são previstas pelo teorema) |
| Bound de $\psi(x)$ | $10^{11}$ | $\|\psi-x\|/\sqrt{x}\le 0.457$ |
| Fórmula explícita (100K zeros) | $10^6$ | erro 0.003 |
| Li ($n=1..100$) | 100K zeros | $\lambda_n>0$ |
| Discriminação Re=0.5 vs 0.6 | 100K zeros | Re=0.5 vence 1286× |

> ⚠️ Verificação finita **nunca** prova RH. Um contraexemplo poderia estar além da escala testada.

## 6. O Gap de Circularidade (a honestidade central)

O ponto onde o framework **não fecha**, documentado pelo próprio projeto:

> O "Lema da Rigidez" assume $\Delta\psi \le O(X^{1/2}\ln^2 X)$ — mas **isso é exatamente RH**. O CRT
> prova alcance mecânico até $X^2$, mas **não** controla a variância estatística a $O(X^{1/2})$.

**O que falta:** provar — **sem usar RH** — que a inclusão-exclusão do CRT restringe a variância de
$\psi(X)$ a $o(X^\sigma)$ para todo $\sigma>1/2$. É o único elo que tornaria o framework incondicional.

## 7. A conjectura da variância + por que o caminho de módulo fixo está FECHADO

**Teorema condicional (correto):** se, para **um** primorial fixo $q=P_k\#$,
$V_q(x)=\sum_{a}^{*}|\psi(x;q,a)-x/\varphi(q)|^2 \ll x(\log x)^B$, então RH segue (Cauchy-Schwarz + von Koch).

**Mas (identidade clássica de Parseval sobre caracteres — Davenport):**
$$V_q(x)=\frac{1}{\varphi(q)}\,\Delta(x)^2+\frac{1}{\varphi(q)}\sum_{\chi\neq\chi_0}|\psi(x,\chi)|^2+O_q(\log^2 x).$$
A variância **contém $\Delta(x)^2$ como parcela**. Logo o bound exige simultaneamente **RH** (termo $\chi_0$)
**e GRH** para as $L(s,\chi)$ mod $q$ (termos $\chi\neq\chi_0$). **A conjectura é ≥ RH — não um atalho
para RH.** Fechar isso por variância de $q$ fixo é *mais difícil* que RH, não menos.

> Isto explica um dado empírico do projeto que parecia decepcionante — $\sigma_{\text{eff}}(\text{PRIM})=
> \sigma_{\text{eff}}(\text{GEN})=0.43$ (o primorial não dá vantagem): a mudança de base resíduos↔caracteres
> é **unitária** (Parseval preserva a norma $L^2$), então a estrutura primorial **não pode** alterar a
> variância total. O dado confirmou um teorema, não uma falha.
>
> **Nota de originalidade (§17):** a identidade de Parseval e o teorema de Barban–Davenport–Halberstam
> são **clássicos**. A contribuição do projeto é *aplicá-los* para diagnosticar a conjectura — não são
> resultados novos.

## 8. O que NÃO usar (retratado ou heurístico — evitar repetir)

- ❌ **C-046 / R-03:** "CLT → |π−li| limitado → RH". RETRATADO — $\pi-\text{li}$ é dominado pelos zeros,
  não pelo Teorema Central do Limite. Não reabrir.
- ❌ **R-11 (Duplicação de Selberg):** era listada como "preprint pronto", mas é **identidade trivial de
  Fourier** (substituição de variável em 2 linhas), sem resultado aritmético novo. Não citar como resultado.
- ⚠️ **Argumento de "pombos" ($N^\sigma \le \sqrt N\ln N$)** em `sintese_caminho_rh_2026.md`: é **heurística
  física, não prova**. O lado direito ("flutuação da roda $\le \sqrt N\ln N$") é justamente $\sqrt{V_q}$ =
  a conjectura não provada (= GRH). O argumento assume o consequente. Marcar como R0.
- ⚠️ **"R hermitiano ⟹ zeros reais" (Berry–Keating, Passo A):** analogia. O operador de reflexão tem
  autovalores $\pm 1$, não os $\gamma$ de ζ. Ninguém construiu o operador de Hilbert–Pólya.

## 9. Pontes físicas (caixa "analogia")

Berry–Keating ($\hat H=xp$ ↔ dilatação $X\to X^2$), gás de Primon ($Z(\beta)=\zeta(\beta)$): são
**analogias formais** (conexão com O-05), sugestivas mas **sem poder de prova**. Úteis para intuição,
perigosas se tratadas como mecanismo.

## 10. O que está em aberto (onde o Fable pode pensar)

- **O sub-lema não-circular (o crux):** existe alguma via — que **não seja** variância de $q$ fixo (§7 a
  fecha) — para controlar a variância de $\psi$ sem assumir RH? O único respiro incondicional conhecido é
  o **averaging sobre muitos $q$** (Barban–Davenport–Halberstam), mas ele **não isola** um módulo, então não
  alimenta von Koch. **Pergunta honesta para o Fable:** há uma terceira via, ou o averaging é a barreira real?
- **Colheita segura (independe do crux):** um paper de **evidência computacional honesta** — Nicolas + Robin
  + $\psi(x)$ + fórmula explícita + o **resultado negativo** (a identidade de Parseval como obstrução limpa
  ao atalho primorial). Resultado negativo rigoroso vale mais que positivo frágil.

## 11. Conexões

- **O-05 (física):** a termodinâmica dos primos é a "manifestação térmica" dos zeros; RH seria a equação
  de estado. Berry–Keating é o elo (analogia).
- **O-01 (geração):** a fita binária fornece os dados de $\psi(x)$, Nicolas etc. em escala.

## 12. Verificação de corretude (ground truth — sempre checar primeiro)

Programas de RH devem reproduzir, antes de qualquer interpretação:

```
Primeiros zeros não triviais (parte imaginária γ):
  γ₁ = 14.134725...   γ₂ = 21.022040...   γ₃ = 25.010858...
|ψ(x) − x| / √x deve OSCILAR sem divergir (consistente com σ=1/2):
  ~0.04 a ~0.50 na faixa 10³–10⁸
Nicolas (CORRETO): N_k/φ(N_k) > e^γ·lnln(N_k) para primoriais N_k = 2·3·5·…·p_k
  verificado: 0 violações até k=148933 (p=1999993); margem em k=148933: +0.0025
Robin  (CORRETO): σ(n) < e^γ·n·lnln(n) para n > 5040
  verificado: 0 violações em 5040 < n ≤ 10⁵; 26 exceções clássicas em n ≤ 5040
```

> ⚠️ **Correção de enunciado (bug documental, não de código):** a formulação antiga
> "Nicolas: σ(n) > e^γ·n·lnln(n)" — herdada de `fronteiras/F-05_teoria_rh.md` — mistura a função
> de Robin com a direção de Nicolas e **falha em 99.97% dos inteiros** (primeira violação: n=7).
> O código de C-041 (`frente_a_nicolas.cpp`) testou a razão correta (log: "ratio = 1.01 (>1)");
> só o texto estava errado. Corrigir também no F-05.
>
> **Cautela numérica em Nicolas:** a margem encolhe como $\sim c/\sqrt{\ln N_k}$ (em k≈1.5×10⁵ já
> é só 0.0025). Em k=50.8M use produto compensado (Kahan) para $\ln N_k$ e reporte a **margem
> mínima**, não só "0 violações" — margem positiva e decaindo na taxa prevista é evidência muito
> mais informativa que o booleano.

Se os zeros tabelados ou o bound de $\psi$ não baterem, o programa está errado — **nenhuma conclusão sobre
RH é válida antes disso.** Corretude vem antes de interpretação.
