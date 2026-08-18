# Documento de Encerramento — A Rota Primorial para a Hipótese de Riemann

> ## 🔴 NÃO É UM PAPER. NÃO SUBMETER.
>
> **Status:** 📕 **LINHA ENCERRADA** (2026-07-20, decisão do Guilherme).
> **Tipo:** documento **interno** de encerramento. Não é submissão; não tem versão LaTeX; não terá.
> **Autor:** Guilherme Farias Lima.
>
> **Por quê:** a varredura de literatura ([`literatura_17.md`](literatura_17.md)) mostrou que o teorema-âncora
> desta linha — o no-go de Parseval — **já é conhecido**. O objeto é a **variância de Hooley**; Fiorilli–Martin
> (arXiv 2008.05837) enunciam a mesma identidade como *"Parseval's identity"* e usam "bound ⟹ GRH" como passo
> de rotina, para módulo fixo. E o Teorema 1.2 deles é **mais forte** que o nosso, incondicionalmente.
> Sem teorema próprio, não há paper de pesquisa. Encerrar é a leitura honesta.
>
> **O que este documento passa a ser:** o registro de *por que* a rota primorial/CRT foi abandonada,
> com as verificações que fizemos. Serve para não repetir o caminho — e para dar contexto a quem
> reencontrar essas ideias no brain.

## O que sobreviveu ao encerramento

Nem tudo morreu com a linha. Continuam válidos, **como claims no REGISTRY**:

| claim | o que é | vale porque |
|---|---|---|
| **C-108** | muro $M_2$-EC verificado (obstrução) | verificação própria; **não localizada na literatura** — a peça mais original |
| **C-109** | no-go de Parseval | prova correta + validação numérica nossas; **sem** pretensão de novidade |
| **C-110** | CUN Forte refutada | red team próprio, refutação limpa (24×→3892×) |
| **C-111** | redução condicional $x^{2/3}$ | teorema condicional correto, com escopo honesto |
| **C-041/C-042** + exp01–05 | Nicolas a $\ln N=2\times10^7$; teste espectral do resíduo | verificação computacional em escala |

O **teste espectral** (`exp03`) e a **decomposição do coeficiente 2** (`exp05`) seguem sendo os melhores
artefatos técnicos produzidos aqui — ambos honestamente rotulados como *verificação da fórmula explícita*,
não como resultados novos.

## Se algum dia for reaberto

O único fio com chance de virar algo é o **C-108**: um estimador $M_2$ para $L(E,s)$ que **subtraia a diagonal**
$\sum a_p^2/p$ e meça só o termo fora-da-diagonal. Antes de investir, checar se o muro já está descrito na
literatura de Sato-Tate/momentos — não foi checado.

---

<details>
<summary><b>Conteúdo original do esqueleto (preservado para referência histórica — não atualizado após o encerramento)</b></summary>

## Título de trabalho *(obsoleto)*

*"Structural Limits of a Primorial Approach to the Riemann Hypothesis: A No-Go Theorem, an Obstruction Map,
and Honest Computational Evidence."*

## Abstract (rascunho)

Reformulações da RH via a roda primorial / Teorema Chinês do Resto são atraentes porque a decorrelação exata
do CRT sugere controle sobre a variância de $\psi(x)$. Mostramos que essa promessa tem um **limite estrutural**:
para um módulo (primorial) fixo $q$, a variância de $\psi$ nas classes reduzidas satisfaz uma identidade de
Parseval que a decompõe em $|\psi(x)-x|^2$ **mais** somas de caracteres — de modo que controlá-la é *equivalente*
a RH $\wedge$ GRH(mod $q$), **estritamente mais forte** que RH. Como a mudança de base resíduos↔caracteres é
unitária, nenhuma reorganização primorial pode reduzir a variância total (Teorema 1, "no-go"). Catalogamos então
as pontes que herdam essa obstrução — o termômetro $M_2$ para $L(E,s)$ (que mede variância trivial $O(X/\ln X)$,
não os zeros) e a Ponte Tensorial BTT (que vive inteira no setor não-principal e nunca toca $\psi(x)-x$) — e
apresentamos a evidência computacional que a rota **de fato** entrega: verificação das equivalências de Nicolas,
Robin, Li e da fórmula explícita em escalas de $10^9$–$10^{11}$. Concluímos separando o que a peneira primorial
**pode** (evidência quantitativa, framework condicional) do que ela **não pode** (fechar o gap de circularidade).

---

## Estrutura (seções)

### 1. Introdução: a promessa primorial e o gap de circularidade
- O apelo: CRT decorrelaciona exatamente (OFF_k=0, C-002); parece controlar a variância de $\psi$.
- O gap de circularidade (O-06): o Lema da Rigidez assume $\Delta\psi\le O(X^{1/2}\ln^2X)$ — que **é** RH.
- Tese do paper: o gap não é contingente; há um teorema de obstrução por trás.

### 2. ~~Teorema-âncora~~ → **Preliminares: a obstrução conhecida**  *(**C-109**)*

> 🚨 **REBAIXADA em 2026-07-20 pela varredura de literatura** ([`literatura_17.md`](literatura_17.md)).
> O objeto é a **variância de Hooley**; a identidade é enunciada como *"Parseval's identity"* e a
> consequência "bound ⟹ GRH" é **passo de rotina do §2 de Fiorilli–Martin** (arXiv 2008.05837), que
> observa funcionar bem para módulo fixo. **Não é contribuição nossa.** A §2 passa a ser preliminar
> com atribuição integral (Hooley; BDH; Fiorilli–Martin; Keating–Rudnick), e o **coração do paper
> passa a ser a §3** (mapa de obstruções, ancorado em C-108). Ver §6 de `literatura_17.md` para as
> duas opções editoriais — incluindo a de **não submeter como paper de pesquisa**.

> ✅ **Prova completa escrita: [`theorem1_proof.md`](theorem1_proof.md)** (R4) — enunciado, prova, Corolários 1–3,
> validação numérica e parágrafo de originalidade. O resumo abaixo é o do blueprint.

**Teorema 1 (No-Go da variância primorial).** Seja $q$ fixo e
$V_q(x)=\sum_{a\bmod q}^{*}\big|\psi(x;q,a)-\tfrac{x}{\varphi(q)}\big|^2$. Então, por ortogonalidade de caracteres,
vale a identidade **exata**
$$V_q(x)=\frac{\big(\Delta(x)-\delta_q(x)\big)^2}{\varphi(q)}+\frac{1}{\varphi(q)}\sum_{\chi\neq\chi_0}|\psi(x,\chi)|^2,
\qquad \Delta(x)=\psi(x)-x,\quad \delta_q(x)=\!\!\sum_{p\mid q,\ p^m\le x}\!\!\log p=O_q(\log x).$$
> ⚠️ **Correção do blueprint** (feita ao escrever a prova): a versão anterior era
> $\tfrac{1}{\varphi(q)}|\Delta|^2+\dots+O_q(\log^2x)$. Isso é **impreciso** — o termo cruzado
> $2\Delta\delta_q/\varphi(q)$ só é $O(\log^2 x)$ se $\Delta$ já for pequeno (o que é o que se quer provar).
> Com $(\Delta-\delta_q)^2$ a identidade é exata e **sem termo de erro**. Usar esta forma no paper.

Logo $V_q(x)\ll x(\log x)^B$ (para $q$ fixo) $\iff$ **RH $\wedge$ GRH(mod $q$)** — estritamente mais forte que RH.
A mudança de base resíduos↔caracteres é **unitária**; nenhuma reorganização primorial pode reduzir a variância
total (Parseval preserva a norma $L^2$). Em particular, $\sigma_{\text{eff}}(\text{PRIM})=\sigma_{\text{eff}}(\text{GEN})$
(observado empiricamente) é **forçado**.

- **Corolário:** a rota "controlar $V_q$ de um primorial fixo → RH via von Koch" **contém** RH; não a alcança.
- **Quantitativo** (`experiments/exp04_parseval_identity.js`, $x=10^6$): a fração de $V_q$ no termo $\chi_0$ — o
  único que enxerga RH — **colapsa** com o primorial: **6.98%** ($q=30$) → **0.325%** ($210$) → **0.016%** ($2310$).
  Quase toda a variância vive nos caracteres não principais: controlar $V_q$ é controlar $\varphi(q)-1$ funções $L$.
  É GRH disfarçada, com RH como resíduo de medida desprezível.
- **Originalidade (§17):** a identidade e o BDH são **clássicos** (Davenport; Barban–Davenport–Halberstam).
  A contribuição é *aplicá-los* para diagnosticar a conjectura primorial — declarar isso explicitamente.
- Base no brain: derivação em `labs/arquitetura_cientifica_2026` (§O-06) e `pesquisas/ponte_mat_cs/`.

### 3. Mapa de obstruções: as pontes que herdam o muro

**3.1. O termômetro $M_2$ não transfere de $\zeta$ para $L(E,s)$** *(**C-108** — obstrução verificada, não evidência)*
- Estimador: $S(X)=\sum_{p\le X}a_p/\sqrt p$, detrend, expoente $\theta$ (R-09/R-10 retratados).
- **Mecanismo verificado (2026-07-17):** $\mathrm{Var}(S)$ é dominada pela diagonal $\sum a_p^2/p\sim X/\ln X$
  (Sato-Tate; razão medida $\approx1.09$, ordem-invariante). Logo $\theta\to 0.5^-$ ($\approx0.44$) **com ou sem GRH**.
- ⛔ **NÃO entra como evidência de GRH.** Entra como obstrução: a linha crítica em $\mathrm{Re}(s)=1$ e a ausência
  de drift exato subtraível impedem isolar o sinal. (Ref.: `labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md`.)
- *Subproduto que sobrevive:* a engine sêxtupla 60× (C-107) — nota de rodapé, não resultado do paper.

**3.2. A Ponte Tensorial (BTT) é uma redução condicional, não um caminho não-circular** *(**C-110**, **C-111**)*
- $\mathrm{Var}_a$ é centrada em $\psi(x)/\varphi(q)$ → **remove o caráter principal por construção** → a ponte vive
  em $\chi\neq\chi_0$ e **nunca toca $\Delta(x)=\psi(x)-x$** (coerente com o Teorema 1).
- Escopo honesto: enunciado com o fator $\sqrt{\varphi(q)}$ correto; CUN **in-regime só até $k\le 5$**; bound
  condicional $x^{2/3}$ no regime $q\le x^{1/3}$; **CUN Forte refutada**; **Tensorial Cancellation refutada
  pointwise** (razão até 62×) — ⛔ não "promissora".

### 4. O que a peneira primorial ENTREGA: evidência computacional  *(o lado positivo, honesto)*

Verificações **consistentes com** RH (não provas — RH é sobre infinitos zeros):

| Equivalência | Escala | Resultado | Claim |
|---|:---:|---|:---:|
| Nicolas ($N_k/\varphi(N_k)>e^\gamma\ln\ln N_k$) | $10^9$ (50.8M primos) | 0 violações + **curva de margem** (OP-022) | C-041 |
| Robin ($\sigma(n)<e^\gamma n\ln\ln n$, $n>5040$) | $10^8$ | 0 violações (26 exceções $\le5040$ previstas) | C-045 |
| $\theta_{M_2}(\psi-x)$ | $10^6$–$10^{11}$ | $\approx0.503$ (5 décadas) | C-040 |
| Fórmula explícita (100K zeros) | $10^6$ | erro 0.003 | C-042 |
| Li ($\lambda_n>0$), Re=0.5 vs 0.6 | 100K zeros | Re=0.5 vence 1286× | C-045 |

- **Estrela da seção — GERADA + VALIDADA (OP-022, `experiments/nicolas_margin.js`):** a margem de Nicolas
  $X_n = N_k/\varphi(N_k) - e^\gamma\ln\theta(p_k)$ é **> 0 em todos os 1.27M primoriais** até $\ln N=2\times10^7$
  (0 violações). Medimos a **lei completa** (não só o expoente): $X_n \approx \dfrac{2e^\gamma}{\sqrt{\ln N_k}}$ —
  a constante normalizada $X_n\sqrt{\ln N}/e^\gamma \to 2.0005$ (0.025% no endpoint), o que reconcilia o expoente
  ½ com os slopes locais de ~0.508 (coeficiente ainda decaindo).
  - ⚠️ **Não é novidade (§17):** $X_n$ é a sequência-margem **clássica de Nicolas** (Nicolas 1983; arXiv 1012.3613).
    A lei $\sim c/\sqrt{\ln N}$ é largamente **determinística** (contabilidade de Mertens + $\theta(x)-x$); o
    coeficiente $2$ provavelmente sai daí — **citar Nicolas antes de reivindicar**. Contribuição nossa: a
    **verificação computacional em escala** ($10^7$) e o uso como **2º termômetro de ½ independente do $M_2$**.
  - **Conteúdo-RH (o que blinda a estrela):** NÃO é o expoente/lei (determinístico), e sim **(i)** as 0 violações
    e **(ii)** o **resíduo** $X_n - 2e^\gamma/\sqrt{\ln N}$ permanecer **limitado** — um zero em $\sigma>1/2$ faria
    o termo $(\ln N)^{\sigma-1}$ eventualmente dominar o colchão $2e^\gamma(\ln N)^{-1/2}$. Detalhe + validação:
    `experiments/nicolas_margin_resultado.md`.

- **Teste espectral do resíduo — GERADO E BLINDADO (`experiments/exp03_spectral_residual.js`):** o espectro de
  potência do resíduo (em $u=\ln x$) tem **picos exatamente nos zeros de ζ**: γ₁ (75×), γ₂ (24×), γ₃ (12×), com
  os **dois maiores picos de todo o espectro** em γ₁ (Δ=0.02) e γ₂ (Δ=0.03) e amplitude decaindo $\sim1/\gamma$
  (fórmula explícita). **Controle §27 (embaralhamento) colapsa os picos** (75→2.1, 24→0.3, 12→2.8) → sinal real,
  não artefato de detrend. **O resíduo da margem É os zeros** — o termômetro vira teste **espectral** e conecta a
  §4 ao C-042. Framing (§17): verificação da fórmula explícita (Riemann–von Mangoldt) num objeto novo, não teorema.
  Detalhe: `experiments/exp03_spectral_resultado.md`. **→ §4 pronta para congelar.**

### 5. Discussão: o que pode e o que não pode
- **Pode:** framework condicional (RH ⟺ von Koch ⟺ $s_c=2$), evidência quantitativa, um teorema de obstrução citável.
- **Não pode:** fechar o gap de circularidade — o Teorema 1 mostra que a rota de $L^2$ sobre resíduos é $\ge$ RH.
  Momentos mais altos seguem $\ge$ GRH; o único respiro incondicional (BDH) é uma média sobre $q$, que não alimenta von Koch.
- **Honestidade de método:** o próprio ciclo que produziu este paper inclui refutações com critério de morte
  pré-registrado (M₂-EC/R-09, Tensorial pointwise, extrapolação P-007) — resultado negativo é o material, não o refugo.

### 6. Conclusão
A estrutura primorial é **necessária mas não suficiente** para a RH: ela reorganiza a variância (unitariamente),
não a cria. O valor está no diagnóstico limpo do limite e na evidência — não numa prova.

---

## Cortes editoriais (o que NÃO entra) — decididos por Guilherme

- ❌ O $\theta=0.41$–$0.44$ do M₂-EC como evidência de GRH (só como obstrução).
- ❌ Tensorial Cancellation como "promissora" (entra como refutada pointwise).
- ❌ Linguagem de "prova" / "resolvido" — é framework condicional + obstrução.

## Fontes no brain (rastreio)

> **Regra (Guilherme, 2026-07-20): o paper cita apenas CLAIMS do REGISTRY** — nunca propostas.
> Toda a matéria-prima deste paper foi enactada em 20/jul; a fila de propostas está zerada.

| seção | claims que a sustentam |
|---|---|
| §2 — Teorema 1 (no-go de Parseval) | **C-109** (R4, prova em `theorem1_proof.md`) |
| §3.1 — obstrução M₂-EC | **C-108** (muro R-09 verificado); R-09/R-10 (retrações, §3) |
| §3.2 — BTT como redução condicional | **C-111** (bound condicional, enunciado corrigido) + **C-110** (CUN Forte refutada) |
| §4 — evidência computacional | **C-040**–**C-045** (F-05); curva de Nicolas = OP-022 (ROADMAP) |
| rodapé — engine sêxtupla | **C-107** |

Proveniência (histórico, **não citável no paper**): P-009 e P-014 → `propostas_arquivadas/`, cada uma com seu
bloco de encerramento apontando para os claims que geraram.

## Pendências antes de submeter (não bloqueiam o esqueleto)
1. ✅ **Feito** — curva de margem de Nicolas (OP-022) + lei completa + **teste espectral** do resíduo (§4 congelada).
2. ✅ **Feito** — prova completa do Teorema 1: [`theorem1_proof.md`](theorem1_proof.md) (Cor. 1–3, validada
   numericamente em 3 primoriais; corrigiu a forma do enunciado — ver ⚠️ na §2).
3. ⏳ Converter para LaTeX no molde dos papers 01–09 — **BLOQUEADO** até a decisão editorial abaixo.
4. ✅ **Feito** — varredura de literatura: [`literatura_17.md`](literatura_17.md). **Resultado negativo para a §2:**
   o teorema é conhecido (Fiorilli–Martin). 🔴 **Decisão pendente do Guilherme:** (a) reenquadrar como relato de
   programa negativo com a §3/C-108 no centro, ou (b) não submeter e manter como documento interno de
   encerramento da linha. **Não converter para LaTeX antes disso.**

</details>
