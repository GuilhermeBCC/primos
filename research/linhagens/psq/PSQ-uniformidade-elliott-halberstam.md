---
id: PSQ-uniformidade-elliott-halberstam
tipo_documento: formal.derivacao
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
> - **origem legada:** `obsidian/brain/pesquisas/teoria_rh/uniformidade_elliott_halberstam.md`
> - **digest da origem:** `7a987a0eb5429886…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Uniformidade Tensorial → Elliott-Halberstam Restrita
## Investigação: $C_k = O(k)$ implica EH para módulos primoriais?

---

## 1. Contexto

### Elliott-Halberstam (EH)
Para todo $\varepsilon > 0$ e $A > 0$:
$$\sum_{q \leq x^{1-\varepsilon}} \max_{(a,q)=1} \left|\psi(x; q, a) - \frac{x}{\phi(q)}\right| \ll \frac{x}{(\ln x)^A}$$

### Bombieri-Vinogradov (BV)
Mesma desigualdade mas com $q \leq x^{1/2-\varepsilon}$ — provado incondicionalmente.

### O que $C_k = O(k)$ dá
Para **cada primorial individual** $q = P_k\#$:
$$\max_{(a,q)=1} \left|\psi(x; q, a) - \frac{\psi(x)}{\phi(q)}\right| \leq \sqrt{C_k \cdot \frac{L(q)}{\phi(q)}} + \frac{|\psi(x)-x| + O(k\ln x)}{\phi(q)}$$

---

## 2. Dedução: EH Restrita a Primoriais

### 2.1 A Família Primorial

Os primoriais formam uma sequência ultra-esparsa de módulos:
$$P_1\# = 2, \quad P_2\# = 6, \quad P_3\# = 30, \quad \ldots, \quad P_k\# \sim e^{p_k}$$

Para $P_k\# \leq x^{1-\varepsilon}$, precisamos $p_k \leq (1-\varepsilon)\ln x$, o que dá:
$$k \leq \pi((1-\varepsilon)\ln x) \sim \frac{(1-\varepsilon)\ln x}{\ln\ln x}$$

### 2.2 O Bound por Primorial

Pelo Large Sieve clássico (Montgomery-Vaughan):
$$L(P_k\#) \leq (N + P_k\#) \sum_{n \leq N} |\Lambda(n)|^2 \sim (N + P_k\#) \cdot N\ln N$$

Para $P_k\# \leq N = x$: $L(P_k\#) \leq 2x^2 \ln x$.

Com $C_k = O(k)$:
$$\max_a \left|\psi(x; P_k\#, a) - \frac{\psi(x)}{\phi(P_k\#)}\right| \leq \sqrt{O(k) \cdot \frac{2x^2\ln x}{\phi(P_k\#)}} + O\left(\frac{x^{1/2}\ln^2 x}{\phi(P_k\#)}\right)$$

$$= O\left(x\sqrt{\frac{k\ln x}{\phi(P_k\#)}}\right)$$

### 2.3 A Soma sobre Primoriais

$$\sum_{\substack{P_k\# \leq x^{1-\varepsilon}}} \max_a \left|\psi(x; P_k\#, a) - \frac{x}{\phi(P_k\#)}\right| \leq \sum_{k=1}^{K} O\left(x\sqrt{\frac{k\ln x}{\phi(P_k\#)}}\right)$$

onde $K \sim (1-\varepsilon)\ln x / \ln\ln x$.

Usando $\phi(P_k\#) \geq P_k\# / (e^\gamma \ln p_k) \geq P_k\# / (e^\gamma \ln\ln x)$:

$$\leq O\left(x\sqrt{\ln x \cdot \ln\ln x}\right) \sum_{k=1}^K \frac{\sqrt{k}}{\sqrt{P_k\#}}$$

A soma $\sum \sqrt{k}/\sqrt{P_k\#}$ converge (pois $P_k\# \geq 2^k$), logo:

$$\boxed{\sum_{P_k\# \leq x^{1-\varepsilon}} \max_a \left|\psi(x; P_k\#, a) - \frac{x}{\phi(P_k\#)}\right| = O\left(x\sqrt{\ln x \cdot \ln\ln x}\right)}$$

### 2.4 Comparação com EH

| Resultado | Bound | Módulos | Status |
|-----------|-------|---------|--------|
| BV (1965) | $x/(\ln x)^A$ | Todos $q \leq x^{1/2-\varepsilon}$ | **Provado** |
| **Nosso** | $x\sqrt{\ln x \cdot \ln\ln x}$ | Primoriais $P_k\# \leq x^{1-\varepsilon}$ | **Provado** (se $C_k = O(k)$) |
| EH (conjectura) | $x/(\ln x)^A$ | Todos $q \leq x^{1-\varepsilon}$ | **Aberto** |

**Conclusão:** O nosso resultado é:
- **Mais forte que BV** no alcance dos módulos (até $x^{1-\varepsilon}$ em vez de $x^{1/2-\varepsilon}$)
- **Mais fraco que EH** em dois aspectos:
  1. Apenas para primoriais (família ultra-esparsa), não para todos os módulos
  2. O bound é $x\sqrt{\ln x}$ em vez de $x/(\ln x)^A$ (pior por factor polinomial em $\ln x$)

---

## 3. Conexão com Zhang-Maynard-Tao

A maquinaria de Zhang (2013) e Maynard-Tao (2013) para gaps entre primos usa uma versão de BV com "nível de distribuição" $\theta > 1/2$. Especificamente, precisam de:

$$\sum_{q \leq x^\theta} \max_a |\psi(x;q,a) - x/\phi(q)| \text{ pequeno}$$

mas apenas para módulos $q$ **smooth** (sem factores primos grandes). Os primoriais são os módulos mais smooth possíveis.

### 3.1 O que seria necessário

Para impactar os resultados sobre gaps entre primos, precisaríamos de:

1. **Alargar a família:** De primoriais $P_k\#$ para todos os módulos $q$ com $P^+(q) \leq q^\delta$ (smooth numbers). Os primoriais são o caso extremo $P^+(q) = p_k \ll \ln q$.

2. **Melhorar o bound:** De $x\sqrt{\ln x}$ para $x/(\ln x)^A$. Isto requer um bound mais forte para $L(P_k\#)$ do que o Large Sieve genérico.

3. **Resultado empírico relevante:** Os nossos dados mostram que $\varepsilon_k = L(P_k\#)/\text{Bound}_{MV}$ é $\ll 1$ (Secção 2.3 do `rh_large_sieve_tensorial.md`). Se $\varepsilon_k$ decresce suficientemente rapidamente com $k$, o bound melhora para $x/(\ln x)^A$.

### 3.2 O Cenário Optimista

Se $L(P_k\#) \leq \varepsilon_k \cdot 2x^2\ln x$ com $\varepsilon_k = O(k^{-c})$ para algum $c > 0$ (suportado pelos dados para $k \leq 6$), então:

$$\max_a |\text{erro}| \leq O\left(x\sqrt{\frac{k^{1-c}\ln x}{\phi(P_k\#)}}\right)$$

e a soma sobre primoriais seria $O(x/(\ln x)^A)$ para $c$ suficientemente grande, recuperando **EH completa para primoriais**.

---

## 4. Teorema Formal

**Teorema (EH Restrita — Condicional em $C_k = O(k)$).**

Assuma que $C_k = O(k)$ (Uniformidade Tensorial). Então para todo $\varepsilon > 0$:

$$\sum_{\substack{k \geq 1 \\ P_k\# \leq x^{1-\varepsilon}}} \max_{\substack{a \\ (a, P_k\#) = 1}} \left|\psi(x; P_k\#, a) - \frac{x}{\phi(P_k\#)}\right| = O\left(x\sqrt{\ln x \cdot \ln\ln x}\right)$$

Este é um resultado de tipo Bombieri-Vinogradov para módulos primoriais com nível de distribuição $1-\varepsilon$ (em vez de $1/2 - \varepsilon$).

**Corolário.** A uniformidade dos Spokes primoriais é garantida até módulos de tamanho $x^{1-\varepsilon}$: nenhum Spoke individual acumula uma fracção desproporcionada dos primos.

---

## 5. Implicações e Valor do Resultado

1. **Território novo:** Não existe na literatura um resultado de tipo BV com nível $> 1/2$ para qualquer família de módulos (excepto resultados muito especiais de Fouvry-Iwaniec e Bombieri-Friedlander-Iwaniec para módulos individuais).

2. **Ingrediente para gaps:** Se a maquinaria de Maynard-Tao puder ser adaptada para usar apenas módulos primoriais (em vez de todos os smooth), o nosso resultado daria gaps limitados com constantes melhores.

3. **Ponte para EH completa:** A extensão de primoriais para smooth numbers gerais é um problema de análise harmónica em grupos produto com factores repetidos (grupos de tipo $\prod (\mathbb{Z}/p^a\mathbb{Z})^*$).

> [!IMPORTANT]
> O resultado principal é: $C_k = O(k)$ + Large Sieve → **BV com nível $1-\varepsilon$ para primoriais**. Isto é estritamente mais forte que BV clássico (nível $1/2$) para esta família, e constitui um resultado publicável independente.
