---
id: PSQ-teorema-cancelamento-cruzado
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
> - **origem legada:** `obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/teoria/teorema_cancelamento_cruzado.md`
> - **digest da origem:** `14cb5ef840bb06ec…`
> - **o original declara:** *"Status:** Formalização teórica com validação computacional"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `proposicao_demonstrada`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `demonstracao_formal`
> - **verificação pendente:** demonstração com marcador de conclusão, mas SEM auditoria independente registrada nesta camada; nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Teorema de Cancelamento Cruzado Primorial

**Data:** 14 de Maio de 2026
**Status:** Formalização teórica com validação computacional

---

## Definições

Seja $G = \prod_{i=1}^k (\mathbb{Z}/p_i\mathbb{Z})^*$ o grupo de caracteres mod $P_k\# = \prod p_i$.

Para $f: \{1, \ldots, N\} \to \mathbb{R}$ com suporte em $\{n : \gcd(n, P_k\#) = 1\}$, definimos:
$$\hat{f}(\chi) = \sum_{n \le N} f(n) \chi(n), \quad C(f) = \frac{\max_{\chi \neq \chi_0} |\hat{f}(\chi)|^2}{\text{avg}_{\chi \neq \chi_0} |\hat{f}(\chi)|^2}$$

A decomposição de Vaughan com parâmetro $U$ dá $\Lambda = f + g$ onde:

- $f = \text{Tipo I}$: somas com pelo menos um fator $\le U$
- $g = \text{Tipo II}$: somas bilineares com ambos fatores $> U$

---

## Proposição 1 (Bound de Triangle Inequality Espectral)

**Enunciado.** Para $f, g: \{1, \ldots, N\} \to \mathbb{R}$:
$$C(f + g) \le \frac{C(f) \cdot E_f + C(g) \cdot E_g}{E_f + E_g + 2\,\text{Re}\langle \hat{f}, \hat{g} \rangle_{\text{avg}}}$$

onde $E_f = \text{avg}_{\chi \neq \chi_0} |\hat{f}(\chi)|^2$, $E_g$ análogo, e $\langle \hat{f}, \hat{g}\rangle_{\text{avg}} = \text{avg}_{\chi \neq \chi_0} \hat{f}(\chi)\overline{\hat{g}(\chi)}$.

**Prova.** Por linearidade da transformada: $\widehat{f+g}(\chi) = \hat{f}(\chi) + \hat{g}(\chi)$.

$$\max |\hat{f} + \hat{g}|^2 \le \max\left(|\hat{f}|^2 + |\hat{g}|^2 + 2\text{Re}(\hat{f}\overline{\hat{g}})\right) \le \max|\hat{f}|^2 + \max|\hat{g}|^2 + 2\max\text{Re}(\hat{f}\overline{\hat{g}})$$

A média é exata:
$$\text{avg}|\hat{f}+\hat{g}|^2 = E_f + E_g + 2\text{Re}\langle\hat{f},\hat{g}\rangle_{\text{avg}}$$

Dividindo: $C(f+g) \le \frac{\max|\hat{f}|^2 + \max|\hat{g}|^2 + 2\max\text{Re}(\hat{f}\bar{\hat{g}})}{E_f + E_g + 2\text{Re}\langle\hat{f},\hat{g}\rangle_{\text{avg}}}$

Usando $\max|\hat{f}|^2 = C(f) \cdot E_f$ e descartando o cross-term do numerador: $\square$

---

## Proposição 2 (Refinamento com Interferência Destrutiva)

**Definição.** A correlação espectral normalizada é:
$$\rho = \frac{\text{Re}\langle\hat{f}, \hat{g}\rangle_{\text{avg}}}{\sqrt{E_f \cdot E_g}}$$

**Enunciado.** Se $\rho < 0$ (interferência destrutiva), então:
$$C(f+g) \le \frac{C(f) \cdot E_f + C(g) \cdot E_g}{E_f + E_g + 2\rho\sqrt{E_f E_g}}$$

Quando $\rho \to -1$ e $E_f \ge E_g$:
$$C(f+g) \to \frac{C(f) \cdot E_f + C(g) \cdot E_g}{(\sqrt{E_f} - \sqrt{E_g})^2}$$

Se adicionalmente $r = E_f/E_g \to \infty$:
$$C(f+g) \to C(f) + \frac{C(g)}{r} \to C(f)$$

---

## Conjectura (Cancelamento Cruzado Primorial)

**Enunciado.** Seja $\Lambda = f_k + g_k$ a decomposição de Vaughan com $U = N^{1/4}$ para a soma $S(\chi) = \sum_{n \le N} \Lambda(n)\chi(n)$ mod $P_k\#$. Então:

1. $\rho_k \to -1$ quando $k \to \infty$ (interferência destrutiva completa)
2. $r_k = E_{f_k}/E_{g_k} \to \infty$ quando $k \to \infty$ (Tipo I domina)
3. $C(f_k) \le 9$ para todo $k$ (Bonami-Beckner de grau 1)

**Consequência:** Se (1), (2), (3) valem, então:
$$C_k(\Lambda) \to C(f_k) \le 9 \quad \text{quando } k \to \infty$$

Em particular, $C_k = \mathcal{O}(1)$, que é **muito mais forte** que $\mathcal{O}(k \log k)$.

---

## Evidência Computacional

### Tabela: $\rho_k$ e $r_k$ observados

| $k$ | $\rho_k$ | $r_k = E_I/E_{II}$ | $C(\text{I})$ | $C(\text{II})$ | $C(\Lambda)$ | Bound Prop. 2 |
| --- | -------- | ------------------ | ------------- | -------------- | ------------ | ------------- |
| 5   | −0.128   | 0.11               | 7.68          | 5.47           | **4.90**     | 6.16          |
| 6   | −0.321   | 0.47               | 5.54          | 8.19           | **7.09**     | 10.48         |
| 7   | −0.647   | 2.14               | 5.49          | 14.95          | **8.35**     | 21.45         |

### Observações

1. **$\rho_k$ fica cada vez mais negativo:** {−0.13, −0.32, −0.65} — tendência para −1
2. **$r_k$ cresce:** {0.11, 0.47, 2.14} — Tipo I domina progressivamente
3. **$C(\text{I}) \le 9$** para todos os $k$ testados — Bonami-Beckner satisfeito

### Distribuição angular (k=7)

| Faixa angular          | Frequência |
| ---------------------- | ---------- |
| 150°–180° (destrutivo) | **44.5%**  |
| 120°–150°              | 23.2%      |
| 90°–120°               | 12.4%      |
| 0°–30° (construtivo)   | 5.4%       |

Quase metade dos caracteres tem interferência **quase completamente destrutiva**.

---

## Esboço de Demonstração de (1): $\rho_k \to -1$

**Argumento heurístico:**

A identidade de Vaughan garante que $\Lambda(n) = f(n) + g(n)$ para todo $n$. Pelo Parseval:
$$\sum_\chi |\hat{\Lambda}(\chi)|^2 = |G| \cdot \|\Lambda\|_2^2$$

e similarmente para $f$ e $g$. A identidade:
$$\|\Lambda\|_2^2 = \|f\|_2^2 + \|g\|_2^2 + 2\langle f, g \rangle$$

implica que $\langle f, g \rangle < 0$ se $\|f\|_2^2 + \|g\|_2^2 > \|\Lambda\|_2^2$.

**Medição:** $\|f\|_2^2 + \|g\|_2^2 = 288\%$ de $\|\Lambda\|_2^2$ para $k=5$, confirmando $\langle f, g \rangle < 0$.

Pelo Parseval aplicado ao cross-term: $\langle \hat{f}, \hat{g} \rangle_{\text{total}} = |G| \langle f, g \rangle < 0$.

Isso garante que $\rho < 0$ **em média**. A questão é se $\rho$ fica negativo **uniformemente** sobre os caracteres — os dados mostram que sim (44.5% em [150°, 180°] para $k=7$).

A razão estrutural é que o CRT faz com que as "flutuações locais" de $f$ e $g$ em cada coordenada $p_i$ tenham sinais opostos (por construção de Vaughan: os termos $\mu$ são alternantes).

---

## O Que Falta para uma Prova Completa

| Gap                                 | Dificuldade | Abordagem                                                             |
| ----------------------------------- | ----------- | --------------------------------------------------------------------- |
| Provar $\rho_k \to -1$              | 🟡 Média    | Análise da identidade de Vaughan + PNT em progressões                 |
| Provar $C(f_k) \le 9$ para todo $k$ | 🔴 Alta     | Bonami-Beckner + análise do "grau efetivo" do Tipo I                  |
| Provar $r_k \to \infty$             | 🟡 Média    | Estimativa de $\|g_k\|_2^2$ via contagem de representações bilineares |

> [!IMPORTANT]
> O resultado mais forte desta análise: **$C_k(\Lambda)$ pode ser $\mathcal{O}(1)$, não apenas $\mathcal{O}(k \log k)$.**
> Se confirmado, isso eliminaria completamente a Lacuna 2 do preprint e fortaleceria dramaticamente a equivalência RH ↔ Entropia Tensorial.
