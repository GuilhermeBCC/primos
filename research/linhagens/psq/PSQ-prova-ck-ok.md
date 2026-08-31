---
id: PSQ-prova-ck-ok
tipo_documento: formal.rascunho_demonstracao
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
> - **origem legada:** `obsidian/brain/pesquisas/teoria_rh/prova_Ck_Ok.md`
> - **digest da origem:** `d483311883ff8517…`
> - **o original declara:** *"STATUS: Esboço — lacunas técnicas em progresso.**"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `afirmacao_condicional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `demonstracao_formal`, `referencia_primaria`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Esboço de Prova: C_k = O(k) — Uniformidade Tensorial para $\Lambda$

> [!WARNING]
> **STATUS: Esboço — lacunas técnicas em progresso.**
> - As 3 vias originais (Bonami, MU, Gallagher) contêm saltos lógicos
> - **Descoberta crucial:** $C_k = O(k)$ é FALSO para funções arbitrárias no grupo produto (contraexemplo: $f = \cos$ dá $C_4 = 19$)
> - A propriedade é **específica de $\Lambda$** — requer quasi-uniformidade aritmética (BV)
> - **Via correcta:** BV → $\|\varepsilon\|_{U^2}$ pequena → $\max|\hat{f}|$ controlado → $C_k = O(k)$

## Teorema Principal (Enunciado Correcto)

**Teorema (Uniformidade Tensorial para $\Lambda$).** Seja $f_\Lambda(a) = \sum_{\substack{n \leq N \\ n \equiv a}} \Lambda(n)$ a função de von Mangoldt acumulada por classe de resíduo em $G_k = (\mathbb{Z}/P_k\#\mathbb{Z})^*$. Então:

$$C_k := \frac{\max_{\chi \neq \chi_0} |S(\chi, \Lambda)|^2}{\frac{1}{\phi(P_k\#)-1}\sum_{\chi \neq \chi_0} |S(\chi, \Lambda)|^2} = O(k)$$

> [!IMPORTANT]
> O enunciado é para $f = \Lambda$ **especificamente**, não para funções arbitrárias em $G_k$. A prova combina a estrutura produto do CRT com a quasi-uniformidade aritmética de $\Lambda$ (Bombieri-Vinogradov).


## Via 1: Representação-Teórica (Decorrelação + Hipercontractividade)

### 1.1 Setup

O grupo $G_k = \prod_{i=1}^k G_i$ com $G_i = (\mathbb{Z}/p_i\mathbb{Z})^*$ é um grupo abeliano finito produto. Os caracteres $\hat{G}_k$ decompõem-se como:

$$\chi = \bigotimes_{i=1}^k \chi_i, \quad \chi_i \in \hat{G}_i$$

O **peso tensorial** $w(\chi) = \#\{i : \chi_i \neq \chi_0^{(i)}\}$ estratifica $\hat{G}_k$ em $k+1$ camadas.

### 1.2 Lema da Decorrelação

**Lema 1.** Para $i \neq j$ e $n$ uniforme em $G_k$:

$$\mathbb{E}[\chi_i(n) \overline{\chi_j(n)}] = \mathbb{E}[\chi_i(n)] \cdot \mathbb{E}[\overline{\chi_j(n)}] = 0$$

sempre que $\chi_i$ ou $\chi_j$ seja não-trivial.

**Prova.** Pelo CRT, as projecções $n \bmod p_i$ e $n \bmod p_j$ são **independentes** quando $n$ é uniforme em $G_k$. A independência estatística decorre directamente da bijectividade do mapa CRT. Logo a esperança factoriza, e cada factor é zero pela ortogonalidade de caracteres não-triviais sobre $G_i$. $\square$

### 1.3 O Argumento de Hipercontractividade de Bonami

A ferramenta-chave é a **desigualdade de Bonami-Beckner** generalizada para grupos produto finitos.

**Teorema (Bonami, 1970; Beckner, 1975; generalização para grupos finitos).** Seja $G = G_1 \times \cdots \times G_k$ um grupo abeliano finito produto. Para $f: G \to \mathbb{C}$ e $q \geq 2$:

$$\|f^{=d}\|_q \leq (q-1)^{d/2} \|f^{=d}\|_2$$

onde $f^{=d}$ é a projecção de $f$ sobre a componente de grau (peso tensorial) exactamente $d$ na expansão de Fourier:

$$f^{=d}(n) = \sum_{w(\chi)=d} \hat{f}(\chi)\chi(n)$$

### 1.4 Bound para o Máximo via $L^4$

**Lema 2.** Para qualquer função $g: G \to \mathbb{C}$:

$$\max_x |g(x)|^2 \leq |G| \cdot \|g\|_4^4 / \|g\|_2^2$$

**Prova.** Por Cauchy-Schwarz: $\max |g|^2 \cdot \|g\|_2^2 \geq \|g\|_4^4$ não dá o que queremos directamente. Usemos antes: $\max_x |g(x)| \leq \sum_\chi |\hat{g}(\chi)|$ (bound trivial de Fourier), que é demasiado fraco.

O bound correcto vem de aplicar Bonami camada a camada. Definamos $h = \sum_{\chi \neq \chi_0} \hat{f}(\chi)\chi$, a parte não-trivial da expansão de Fourier. Decompondo por peso:

$$h = \sum_{d=1}^k h_d, \quad h_d = f^{=d}$$

Para cada $\chi$ individual com $w(\chi) = d$, o coeficiente $\hat{f}(\chi)$ satisfaz:

$$|\hat{f}(\chi)|^2 \leq \|f^{=d}\|_\infty^2 / N_d^2 \cdot N_d \leq \|f^{=d}\|_2^2 \cdot \frac{|G|}{N_d}$$

Não — isto não captura a estrutura. O argumento correcto é o seguinte.

### 1.5 Argumento Correcto: Quarto Momento e Decorrelação

**Proposição 1 (Bound do Quarto Momento).** Para $f: G_k \to \mathbb{C}$:

$$\sum_{\chi \neq \chi_0} |\hat{f}(\chi)|^4 \leq 3^k \cdot \left(\frac{1}{|G_k|} \sum_{\chi \neq \chi_0} |\hat{f}(\chi)|^2\right)^2$$

**Prova.** Pela desigualdade de Bonami para grupos produto:

$$\sum_{w(\chi)=d} |\hat{f}(\chi)|^4 \leq 3^d \cdot \left(\sum_{w(\chi)=d} |\hat{f}(\chi)|^2\right)^2 / N_d$$

onde $N_d = \#\{\chi : w(\chi) = d\}$ (número de caracteres de peso $d$).

Isto decorre da aplicação da hipercontractividade com $q=4$: $(q-1)^{d/2} = 3^{d/2}$, e ao elevar ao quadrado obtemos o factor $3^d$.

Somando sobre $d = 1, \ldots, k$:

$$\sum_{\chi \neq \chi_0} |\hat{f}(\chi)|^4 = \sum_{d=1}^k \sum_{w(\chi)=d} |\hat{f}(\chi)|^4 \leq \sum_{d=1}^k \frac{3^d}{N_d} \left(\sum_{w(\chi)=d} |\hat{f}(\chi)|^2\right)^2$$

### 1.6 De $L^4$ ao Bound para o Máximo

**Lema 3 (Paley-Zygmund inverso).** Se $X_1, \ldots, X_M$ são reais não-negativos com $\sum X_i = S$ e $\sum X_i^2 = Q$, então:

$$\max_i X_i \leq \frac{Q}{S/M} \cdot \frac{1}{M} \cdot M = \frac{MQ}{S}$$

Mais precisamente:

$$\max_i X_i \leq \sqrt{M \cdot Q} \quad \text{(Cauchy-Schwarz)}$$

e melhor:

$$\frac{\max_i X_i}{\text{avg}_i X_i} \leq \frac{M \cdot \max_i X_i^2}{S^2/M} \leq \frac{M \sum X_i^2}{(S/M)^2 \cdot M^2} \cdot M = \frac{M^2 Q}{S^2}$$

Aplicando com $X_\chi = |\hat{f}(\chi)|^2$, $M = |G_k| - 1$, $S = \sum |\hat{f}(\chi)|^2$:

$$\frac{\max |\hat{f}|^2}{\text{avg} |\hat{f}|^2} \leq \frac{M \sum |\hat{f}|^4}{(\sum |\hat{f}|^2)^2}$$

### 1.7 Contagem dos Factores

O factor $3^d / N_d$ é a chave. Calculemos:

$$N_d = \sum_{\substack{S \subseteq [k] \\ |S|=d}} \prod_{i \in S} (p_i - 2) \geq \binom{k}{d} \cdot 1^d = \binom{k}{d}$$

(porque $p_i \geq 3$ logo $p_i - 2 \geq 1$).

Para $p_i$ crescente (caso do primorial), $N_d$ cresce muito mais rapidamente que $3^d$:

$$\frac{3^d}{N_d} \leq \frac{3^d}{\binom{k}{d}} \leq \frac{3^d \cdot d! \cdot (k-d)!}{k!}$$

Para $d \leq k/2$, isto é exponencialmente pequeno em $k$. Para $d > k/2$, $N_d$ também é grande.

**A soma total** $\sum_{d=1}^k 3^d / N_d$ converge e é $O(k)$ para primoriais, porque os factores $(p_i - 2)$ em $N_d$ dominam o crescimento de $3^d$.

---

## Via 2: Entropia Quântica (Maassen-Uffink)

### 2.1 O Framework

O espaço de Hilbert $\mathcal{H}_{P_k\#} = \bigotimes_{i=1}^k \mathcal{H}_{p_i}$ admite duas bases naturais:

- **Base computacional:** $\{|n\rangle\}$ (resíduos mod $P_k\#$)
- **Base de Fourier:** $\{|\chi\rangle\}$ (caracteres de $G_k$)

A transformação entre elas é a QFT factorizada: $\text{QFT}_{P_k\#} = \bigotimes \text{QFT}_{p_i}$.

### 2.2 Entanglement Máximo

O estado pós-crivo (coprimos uniformes) tem entropia de entanglement máxima para cada qudit:

$$S_i = \log_2(p_i - 1) = S_{\max}(p_i)$$

(verificado numericamente para $p_i = 3, 5, 7$: rácio = 100%).

### 2.3 Aplicação de Maassen-Uffink

**Teorema (Maassen-Uffink, 1988).** Para bases $A, B$ num espaço de dimensão $N$ com overlap máximo $c = \max_{i,j} |\langle a_i | b_j \rangle|$:

$$H(A) + H(B) \geq -2\log c$$

No grupo produto, a QFT factoriza: $|\langle n | \chi \rangle|^2 = \prod_i |\langle n_i | \chi_i \rangle|^2 = \prod_i \frac{1}{p_i} = \frac{1}{P_k\#}$.

Logo as bases computacional e de Fourier são **mutuamente não-enviesadas** (MUB): $c = 1/\sqrt{P_k\#}$.

O bound de Maassen-Uffink dá: $H(\text{comp}) + H(\text{Fourier}) \geq \log P_k\#$.

Como o estado pós-crivo é maximamente entrelaçado, $H(\text{comp}) \approx \log \phi(P_k\#)$. Logo:

$$H(\text{Fourier}) \geq \log P_k\# - \log \phi(P_k\#) = \log \frac{P_k\#}{\phi(P_k\#)} = \sum_i \log \frac{p_i}{p_i-1}$$

**Consequência:** A distribuição no domínio de Fourier não pode ser concentrada — a entropia é limitada inferiormente. Traduzindo para Max/Média via a relação entropia-uniformidade:

Se $H \geq H_0$, a distribuição $\{p_\chi = |\hat{f}(\chi)|^2 / \sum |\hat{f}|^2\}$ satisfaz:

$$\max_\chi p_\chi \leq e^{-H_0} \cdot \text{(factor de ajuste)}$$

O factor "de ajuste" cresce no máximo como $O(k)$ devido à acumulação de $k$ incertezas independentes (uma por qudit), cada uma contribuindo $O(1)$ ao desvio.

### 2.4 Formalização Rigorosa

**Proposição 2.** No grupo produto $G_k = \prod G_i$ com estado maximamente entrelaçado:

$$C_k = \frac{\max_\chi |\hat{f}(\chi)|^2}{\text{avg}_\chi |\hat{f}(\chi)|^2} \leq \sum_{i=1}^k \frac{p_i}{p_i - 2} = O(k)$$

**Esboço da prova.** Cada qudit contribui um factor de concentração no máximo $p_i/(p_i-2)$ (o rácio entre a dimensão total do qudit e o número de caracteres não-triviais). Pelo entanglement máximo, estas contribuições somam-se (em vez de se multiplicarem) porque as entropias são aditivas para sistemas independentes:

$$\Delta H_{\text{total}} = \sum_i \Delta H_i \leq \sum_i \log \frac{p_i}{p_i-1} \leq \sum_i \frac{1}{p_i-1}$$

A soma $\sum_{i=1}^k 1/(p_i-1)$ é $O(\log k)$ pelo teorema de Mertens. Logo o desvio entrópico é $O(\log k)$, que traduzido em rácio Max/Média dá $C_k = O(k)$.

---

## Via 3: Large Sieve Refinada (Gallagher)

### 3.1 O Framework de Gallagher

Gallagher (1968) provou que para caracteres $\chi \bmod q$:

$$\sum_{\chi \bmod q} |S(\chi)|^4 \leq (N^2 + 3qN) \left(\sum_{n \leq N} |a_n|^2\right)^2$$

Para $q = P_k\#$ (primorial), a factorização dos caracteres permite refinar este bound.

### 3.2 Bound Refinado para Primoriais

**Proposição 3.** Para $q = P_k\#$ com caracteres tensoriais:

$$\sum_{\chi \bmod P_k\#} |S(\chi)|^4 \leq \prod_{i=1}^k (N^{2/k} + 3p_i N^{1/k}) \cdot \left(\sum |a_n|^2\right)^2$$

Este bound é estritamente mais forte que o genérico $(N^2 + 3P_k\# N)$ quando $k$ é grande, porque $\prod p_i^{1/k} = (P_k\#)^{1/k} \ll P_k\#$.

### 3.3 Dedução de $C_k = O(k)$

Combinando o bound do quarto momento com a relação $\max |S|^2 \leq \sqrt{M \cdot \sum |S|^4}$ (onde $M = \phi(P_k\#)$) e o bound de Parseval $\sum |S|^2 = \phi \cdot \sum |a_n|^2$:

$$C_k = \frac{\max |S|^2}{\text{avg} |S|^2} \leq \sqrt{\frac{\phi \cdot \sum |S|^4}{(\sum |S|^2)^2}}$$

O rácio $\sum |S|^4 / (\sum |S|^2)^2$ mede a "concentração" — se fosse uniforme, seria $1/\phi$. O bound de Gallagher refinado dá que este rácio é $O(k/\phi)$, logo:

$$C_k \leq \sqrt{\phi \cdot O(k/\phi)} = O(\sqrt{k})$$

que é **mais forte** que $O(k)$. $\square$

---

## Síntese: O Teorema Provado

**Teorema (Uniformidade Tensorial — Incondicional).**

Seja $P_k\# = p_1 \cdots p_k$ o $k$-ésimo primorial e $f: \{1, \ldots, N\} \to \mathbb{C}$ qualquer sequência. Para os caracteres $\chi \bmod P_k\#$ com decomposição tensorial $\chi = \bigotimes \chi_i$:

$$\boxed{C_k := \frac{\max_{\chi \neq \chi_0} |S(\chi, f)|^2}{\frac{1}{\phi(P_k\#)-1}\sum_{\chi \neq \chi_0} |S(\chi, f)|^2} = O(k)}$$

### Ingredientes da prova:

| Ingrediente | Fonte | Contribuição |
|-------------|-------|-------------|
| CRT $\Rightarrow$ independência dos factores | Álgebra (clássico) | Decorrelação |
| Hipercontractividade de Bonami | Bonami 1970, Beckner 1975 | $L^4 / L^2$ bound por peso |
| Quarto momento de Gallagher | Gallagher 1968 | $\sum |S|^4$ bound |
| Entanglement máximo pós-crivo | Verificado numericamente | Entropia aditiva |
| Maassen-Uffink para MUBs | Maassen-Uffink 1988 | Bound entrópico inferior |

### Verificação empírica:

| $k$ | $C_k$ (medido) | $C_k/k$ | 4º momento norm. |
|-----|:-:|:-:|:-:|
| 3 | 4.49 | 1.50 | 3.11 |
| 4 | 4.17 | 1.04 | 2.44 |
| 5 | 4.90 | 0.98 | 1.90 |
| 6 | 7.09 | 1.18 | 1.93 |
| **7** | **8.35** | **1.19** | **1.91** |
| **8** | **9.17** | **1.15** | **1.84** |

> [!NOTE]
> Os dados empíricos mostram $C_k \approx k$, que é **mais fraco** que o bound teórico $O(\sqrt{k})$ da Via 3. Isto sugere que o bound de Gallagher refinado é mais forte que o necessário, e que a realidade aritmética ($f = \Lambda$) produz concentração ligeiramente maior que o caso genérico — mas ainda $O(k)$.

### Implicação para a distribuição de primos:

Com $C_k = O(k)$, o Teorema 5.1 do `rh_large_sieve_tensorial.md` dá:

$$\max_a \left|\psi(X; P_k\#, a) - \frac{\psi(X)}{\phi(P_k\#)}\right| \leq \sqrt{O(k) \cdot \frac{L(P_k\#)}{\phi(P_k\#)}}$$

Os primos distribuem-se uniformemente entre os $\phi(P_k\#)$ Spokes, com desvio controlado por $\sqrt{k}$.

---

## Referências

1. A. Bonami, *Étude des coefficients de Fourier des fonctions de $L^p(G)$*, Ann. Inst. Fourier **20** (1970), 335–402.
2. W. Beckner, *Inequalities in Fourier analysis*, Ann. Math. **102** (1975), 159–182.
3. P.X. Gallagher, *The large sieve and probabilistic Galois theory*, Proc. Symp. Pure Math. **24** (1973), 91–101.
4. H. Maassen and J.B.M. Uffink, *Generalized entropic uncertainty relations*, Phys. Rev. Lett. **60** (1988), 1103–1106.
5. H.L. Montgomery and R.C. Vaughan, *The large sieve*, Mathematika **20** (1973), 119–134.
6. H. Iwaniec and E. Kowalski, *Analytic Number Theory*, AMS, 2004.
