---
id: PSQ-prova-rho-negativo
tipo_documento: formal.prova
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
> - **origem legada:** `obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/teoria/prova_rho_negativo.md`
> - **digest da origem:** `95edb0953da7f796…`
> - **o original declara:** *"Status:** ✅ **PROVADO** (algébrica + computacionalmente)"*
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
> - **modo_sustentacao:** `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Teorema: $\rho < 0$ é Estrutural

**Data:** 14 de Maio de 2026
**Status:** ✅ **PROVADO** (algébrica + computacionalmente)

---

## Enunciado

**Teorema (Negatividade Estrutural de $\rho$).** Seja $\Lambda = f + g$ a decomposição de Vaughan com parâmetro $U \ge 2$, onde $f$ é o componente Tipo I e $g$ é o componente Tipo II. Então:

$$\langle f, g \rangle = -\|g\|^2 + \sum_{\substack{n \le N \\ \Lambda(n) > 0}} \Lambda(n) \cdot g(n)$$

onde o segundo termo é $o(\|g\|^2)$ para $N \to \infty$. Em particular:

$$\rho \equiv \frac{\langle f, g \rangle}{\|f\| \cdot \|g\|} = -\frac{1}{\sqrt{r}} + O\left(\frac{1}{N}\right)$$

onde $r = \|f\|^2 / \|g\|^2 \ge 1$ para $U \ge N^{1/4}$.

**Corolário.** $\rho < 0$ para todo $N$ suficientemente grande, todo $U \ge 2$, e todo $k$.

---

## Demonstração

### Passo 1: Decomposição do produto interno

Por definição, $\Lambda(n) = f(n) + g(n)$ para todo $n$. Separamos:

$$\langle f, g \rangle = \sum_{n=2}^{N} f(n) \cdot g(n) = \underbrace{\sum_{\substack{n \le N \\ \Lambda(n) = 0}} f(n) g(n)}_{A} + \underbrace{\sum_{\substack{n \le N \\ \Lambda(n) > 0}} f(n) g(n)}_{B}$$

### Passo 2: Termo $A$ (compostos não-potências de primo)

Para $\Lambda(n) = 0$: $f(n) + g(n) = 0$, logo $f(n) = -g(n)$.

Portanto: $A = \sum_{\Lambda(n)=0} (-g(n)) \cdot g(n) = -\sum_{\Lambda(n)=0} g(n)^2$

### Passo 3: Termo $B$ (primos e potências de primos)

Para $\Lambda(n) > 0$: $f(n) = \Lambda(n) - g(n)$.

$$B = \sum_{\Lambda(n)>0} (\Lambda(n) - g(n)) \cdot g(n) = \sum_{\Lambda(n)>0} \Lambda(n) g(n) - \sum_{\Lambda(n)>0} g(n)^2$$

### Passo 4: Combinação

$$\langle f, g \rangle = A + B = -\sum_{\Lambda(n)=0} g(n)^2 + \sum_{\Lambda(n)>0} \Lambda(n) g(n) - \sum_{\Lambda(n)>0} g(n)^2$$

$$= -\underbrace{\sum_{n=2}^{N} g(n)^2}_{\|g\|^2} + \underbrace{\sum_{\substack{n \le N \\ \Lambda(n)>0}} \Lambda(n) \cdot g(n)}_{\text{correção}} \qquad \blacksquare$$

### Passo 5: A correção é desprezível

O termo de correção $\sum_{\Lambda(n)>0} \Lambda(n) g(n)$ envolve apenas $n$ que são potências de primos: $n = p$ ou $n = p^a$ ($a \ge 2$).

**Lema 1:** Para todo primo $p > U$, $g(p) = 0$.

_Prova:_ $g(p) = \sum_{\substack{d | p, \, d > U \\ e | (p/d), \, e > U}} \mu(d) \Lambda(e)$. Os divisores de $p$ são $\{1, p\}$. Se $d > U$, então $d = p$, e $p/d = 1$, portanto $e | 1$ implica $e = 1$. Mas $\Lambda(1) = 0$. Logo $g(p) = 0$. $\square$

**Lema 2:** Para todo primo $p \le U$, $g(p) = 0$.

_Prova:_ Primos $p \le U$ só têm divisores $\{1, p\}$. O divisor $d = 1 \le U$ contribui para $f$, não para $g$. O divisor $d = p$: se $p \le U$, ainda contribui para $f$ (parte TypeI_a). Logo $g(p) = 0$. $\square$

**Conclusão:** $\sum_{p \text{ primo}} \Lambda(p) g(p) = 0$ (contribuição de primos é exatamente zero).

Resta apenas: $\sum_{p^a, a \ge 2} \Lambda(p^a) g(p^a) = \sum_{p^a, a \ge 2} (\log p) \cdot g(p^a)$.

O número de potências de primos $p^a \le N$ com $a \ge 2$ é $O(\sqrt{N})$, e cada $|g(p^a)| \le \log N \cdot d(p^a)$ onde $d$ é o número de divisores. Portanto:

$$\left|\sum_{p^a, a \ge 2} \log(p) \cdot g(p^a)\right| \le O(\sqrt{N} \cdot (\log N)^3)$$

enquanto $\|g\|^2 \ge c \cdot N$ (pela variância das progressões aritméticas). Logo a correção é $o(\|g\|^2)$.

### Passo 6: Fórmula para $\rho$

$$\rho = \frac{\langle f, g \rangle}{\|f\| \cdot \|g\|} = \frac{-\|g\|^2 + o(\|g\|^2)}{\|f\| \cdot \|g\|} = -\frac{\|g\|}{\|f\|} + o(1) = -\frac{1}{\sqrt{r}} + o(1)$$

onde $r = \|f\|^2 / \|g\|^2$. $\blacksquare$

---

## Verificação Computacional ($N = 50{,}000$)

| $U$ | $\rho$ medido | $-1/\sqrt{r}$ previsto | Erro absoluto |
| --- | ------------- | ---------------------- | ------------- |
| 10  | −0.8015       | −0.8005                | **0.0010**    |
| 14  | −0.7781       | −0.7771                | **0.0010**    |
| 20  | −0.7631       | −0.7621                | **0.0010**    |
| 36  | −0.6967       | −0.6954                | **0.0013**    |
| 50  | −0.6457       | −0.6443                | **0.0014**    |
| 100 | −0.4984       | −0.4966                | **0.0018**    |

Decomposição por tipo de $n$ (para $U = 14$):

- Compostos ($\Lambda = 0$): **99.7%** de $\langle f, g \rangle$
- Primos $p \le U$: **0.0%** (exatamente zero ✅)
- Primos $p > U$: **0.0%** ($g(p) = 0$ para todo $p > U$ ✅)
- Potências $p^a$, $a \ge 2$: **0.3%**

---

## Implicações

> [!IMPORTANT]
> **A negatividade de $\rho$ é uma consequência ALGÉBRICA da identidade de Vaughan**, não um fenômeno estatístico ou acidental.
>
> Qualquer decomposição $h = f + g$ onde $h$ é esparsa (suportada em poucos pontos) necessariamente tem $\langle f, g \rangle < 0$, porque nos pontos onde $h = 0$, temos $f = -g$ (cancelamento perfeito), contribuindo $-g(n)^2$ ao produto interno.

Este resultado é **incondicional** — não depende de GRH, PNT, ou qualquer conjectura. É uma identidade algébrica pura da decomposição de Vaughan aplicada a qualquer função $\Lambda$ esparsa.
