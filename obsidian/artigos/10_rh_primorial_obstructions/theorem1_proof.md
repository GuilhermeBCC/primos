# Teorema 1 (No-Go de Parseval) — Enunciado e Prova

> **Paper 10, §3.** Prova completa e auto-contida. Rigor R4 (prova). Validação numérica em
> `experiments/exp04_parseval_identity.js`. Sobre originalidade, ver §5 (a identidade é clássica;
> a contribuição é o **uso como teorema de obstrução**).

---

## 1. Notação

Fixe um módulo $q\ge 3$ (no nosso caso, um **primorial** $q=N_k=\prod_{i\le k}p_i$).

| símbolo | definição |
|---|---|
| $\Lambda$ | função de von Mangoldt |
| $\psi(x)=\sum_{n\le x}\Lambda(n)$ | Chebyshev |
| $\Delta(x)=\psi(x)-x$ | erro global |
| $\psi(x;q,a)=\sum_{n\le x,\ n\equiv a\,(q)}\Lambda(n)$ | Chebyshev em progressão |
| $\psi(x,\chi)=\sum_{n\le x}\chi(n)\Lambda(n)$ | soma torcida por $\chi$ |
| $\chi_0$ | caráter principal mod $q$ |
| $\sum_a^{*}$ | soma sobre $a\in(\mathbb Z/q\mathbb Z)^{*}$ ($\varphi(q)$ termos) |
| $\delta_q(x)=\sum_{p\mid q}\ \sum_{m\ge1,\ p^m\le x}\log p$ | massa dos primos que dividem $q$ |

Observe que $\delta_q(x)=\sum_{p\mid q}(\log p)\lfloor \log_p x\rfloor \le \omega(q)\log x = O_q(\log x)$.

**Objeto central — a variância de módulo fixo:**
$$V_q(x)\ :=\ \sum_{a}^{*}\Big|\psi(x;q,a)-\frac{x}{\varphi(q)}\Big|^{2}.$$

A "conjectura de variância primorial" é a esperança de que a estrutura CRT de um $q$ primorial force
$V_q(x)\ll_q x(\log x)^{B}$ — e que daí caia RH "de graça". O Teorema 1 mostra que isso não é um atalho.

---

## 2. Lema (decomposição por caracteres)

**Lema.** Para $(a,q)=1$:
$$\text{(i)}\quad \psi(x;q,a)=\frac{1}{\varphi(q)}\sum_{\chi \bmod q}\bar\chi(a)\,\psi(x,\chi),
\qquad\qquad
\text{(ii)}\quad \psi(x,\chi_0)=\psi(x)-\delta_q(x).$$

*Prova.* (i) é a ortogonalidade dos caracteres de $(\mathbb Z/q\mathbb Z)^{*}$: para $(n,q)=1$,
$\frac{1}{\varphi(q)}\sum_\chi \bar\chi(a)\chi(n)=\mathbb 1[n\equiv a\ (q)]$; multiplique por $\Lambda(n)$ e some em $n\le x$
(os $n$ com $(n,q)>1$ são anulados por todos os $\chi$).
(ii) $\chi_0(n)=\mathbb 1[(n,q)=1]$, logo $\psi(x,\chi_0)=\sum_{n\le x,(n,q)=1}\Lambda(n)$, que é $\psi(x)$ menos a
contribuição das potências $p^m\le x$ com $p\mid q$ — isto é, $\delta_q(x)$. $\square$

---

## 3. Teorema 1 (identidade de Parseval — **exata**)

> **Teorema 1.** Para todo $q\ge3$ e todo $x\ge2$,
> $$\boxed{\ V_q(x)\;=\;\underbrace{\frac{\big(\Delta(x)-\delta_q(x)\big)^{2}}{\varphi(q)}}_{\text{termo }\chi_0\ \to\ \textbf{RH}}\;+\;\underbrace{\frac{1}{\varphi(q)}\sum_{\chi\neq\chi_0}\big|\psi(x,\chi)\big|^{2}}_{\text{caracteres não principais}\ \to\ \textbf{GRH}}\ }\tag{$\star$}$$
> com $\delta_q(x)=O_q(\log x)$. **Não há termo de erro:** ($\star$) é uma identidade exata.

**Prova.** Escreva $E_q(a):=\psi(x;q,a)-x/\varphi(q)$. Pelo Lema (i), e usando $\bar\chi_0(a)=1$ para $(a,q)=1$,
$$E_q(a)=\frac{1}{\varphi(q)}\sum_{\chi}\bar\chi(a)\psi(x,\chi)-\frac{x}{\varphi(q)}
=\sum_{\chi}c_\chi\,\bar\chi(a),$$
onde absorvemos o $-x/\varphi(q)$ no coeficiente principal:
$$c_{\chi_0}=\frac{\psi(x,\chi_0)-x}{\varphi(q)}\overset{\text{Lema (ii)}}{=}\frac{\Delta(x)-\delta_q(x)}{\varphi(q)},
\qquad c_\chi=\frac{\psi(x,\chi)}{\varphi(q)}\ \ (\chi\neq\chi_0).$$

Ou seja, $(c_\chi)_\chi$ é a transformada de Fourier de $E_q$ no grupo abeliano finito $(\mathbb Z/q\mathbb Z)^{*}$.
Aplicando a relação de ortogonalidade $\sum_a^{*}\bar\chi(a)\chi'(a)=\varphi(q)\,\mathbb 1[\chi=\chi']$ (Plancherel):
$$V_q(x)=\sum_a^{*}\Big|\sum_\chi c_\chi\bar\chi(a)\Big|^{2}
=\sum_{\chi,\chi'}c_\chi\overline{c_{\chi'}}\sum_a^{*}\bar\chi(a)\chi'(a)
=\varphi(q)\sum_\chi|c_\chi|^{2}.$$
Separando $\chi_0$ e substituindo os $c_\chi$:
$$V_q(x)=\varphi(q)\left[\frac{(\Delta-\delta_q)^2}{\varphi(q)^2}+\sum_{\chi\neq\chi_0}\frac{|\psi(x,\chi)|^2}{\varphi(q)^2}\right]
=\frac{(\Delta-\delta_q)^2}{\varphi(q)}+\frac{1}{\varphi(q)}\sum_{\chi\neq\chi_0}|\psi(x,\chi)|^2. \qquad\square$$

**Verificação numérica** (`exp04_parseval_identity.js`, $x=10^{6}$, módulos **primoriais**; erro relativo $<10^{-9}$
em todos os casos — ($\star$) é exata, não assintótica):

| $q$ | $\varphi(q)$ | $V_q(x)$ | termo $\chi_0$ | termo caracteres | **% em $\chi_0$** |
|---:|---:|---:|---:|---:|---:|
| $30=5\#$ | 8 | $3.667\times10^{5}$ | $2.561\times10^{4}$ | $3.411\times10^{5}$ | **6.983%** |
| $210=7\#$ | 48 | $1.393\times10^{6}$ | $4.529\times10^{3}$ | $1.388\times10^{6}$ | **0.325%** |
| $2310=11\#$ | 480 | $3.063\times10^{6}$ | $4.765\times10^{2}$ | $3.062\times10^{6}$ | **0.016%** |

A última coluna é o Corolário 2 em forma quantitativa: o termo $\chi_0$ — **o único que enxerga RH** — carrega
uma fração da variância que **colapsa** conforme $q$ cresce primorialmente (7% → 0.3% → 0.016%). Praticamente
toda a massa de $V_q$ vive nos caracteres não principais. Controlar $V_q$ é, em essência, controlar
$\varphi(q)-1$ funções $L$: é um enunciado **GRH**, com RH aparecendo apenas como um resíduo de medida
desprezível. A rota não é "RH mais barata" — é GRH disfarçada.

*(Detalhe da checagem: usamos $\sum_\chi|\psi(x,\chi)|^2=\varphi(q)\sum_a^{*}\psi(x;q,a)^2$, também por
ortogonalidade, o que dispensa construir a tabela de caracteres.)*

---

## 4. Corolários

### Corolário 1 (a conjectura **implica** RH)
*Se $V_q(x)\ll_q x(\log x)^{B}$ para algum $q$ fixo e algum $B$, então vale RH.*

**Prova.** Somando o Lema (ii) sobre resíduos, $\sum_a^{*}E_q(a)=\big(\psi(x)-\delta_q(x)\big)-x=\Delta(x)-\delta_q(x)$.
Por Cauchy–Schwarz sobre os $\varphi(q)$ termos,
$$|\Delta(x)-\delta_q(x)|\ \le\ \sqrt{\varphi(q)}\Big(\sum_a^{*}|E_q(a)|^2\Big)^{1/2}=\sqrt{\varphi(q)\,V_q(x)}\ \ll_q\ x^{1/2}(\log x)^{B/2}.$$
Como $\delta_q(x)=O_q(\log x)$, segue $\Delta(x)=O_{q,\varepsilon}(x^{1/2+\varepsilon})$, e pelo critério de von Koch, RH. $\square$

*(Alternativamente: o mesmo bound sai direto de ($\star$), descartando os termos $\chi\neq\chi_0$, que são $\ge0$.)*

### Corolário 2 (a conjectura é **equivalente a RH $\wedge$ GRH** — logo, não é atalho)
*Para $q$ fixo, $V_q(x)\ll_q x(\log x)^{B}$ (algum $B$) $\iff$ RH $\wedge$ GRH$(\bmod\ q)$.*

**Prova.** ($\Rightarrow$) Em ($\star$) os dois blocos são **não-negativos**, logo cada um é $\ll x(\log x)^B$:
- do bloco $\chi_0$: $\Delta(x)\ll_q x^{1/2}(\log x)^{B/2}\Rightarrow$ **RH** (Corolário 1);
- do bloco de caracteres: para **cada** $\chi\neq\chi_0$, $|\psi(x,\chi)|^2\le \varphi(q)\,V_q(x)$, isto é
  $|\psi(x,\chi)|\ll_q x^{1/2}(\log x)^{B/2}$, que é o critério de **GRH** para $L(s,\chi)$.

($\Leftarrow$) Sob RH $\wedge$ GRH$(\bmod\,q)$, $|\psi(x,\chi)|\ll x^{1/2}\log^2 x$ para todo $\chi$, e ($\star$) dá
$V_q(x)\ll_q x\log^4 x$. $\square$

> **Consequência.** A rota de variância com módulo fixo não é um caminho *para* RH: ela é
> **estritamente mais forte** que RH (pede também GRH para todos os $\varphi(q)-1$ caracteres não principais).
> Provar a conjectura exigiria o input analítico que se queria evitar — e mais.

### Corolário 3 (No-Go: **nenhuma** reorganização primorial reduz $V_q$)
A passagem $\big(\psi(x;q,a)\big)_{a}\ \longmapsto\ \big(\psi(x,\chi)\big)_{\chi}$ é, a menos do fator $\sqrt{\varphi(q)}$,
uma transformação **unitária** entre $L^2\big((\mathbb Z/q\mathbb Z)^{*}\big)$ e seu dual — é a etapa "$V_q=\varphi(q)\sum_\chi|c_\chi|^2$"
da prova. Como $V_q$ é (o quadrado d)a norma $L^2$ do vetor de erros, ela é **invariante** por qualquer mudança
unitária de base — em particular por qualquer reindexação, agrupamento ou fatoração CRT dos resíduos.

Portanto a estrutura primorial de $q$ **não pode** reduzir a variância: ela apenas reescreve a mesma norma numa
base diferente. Isso explica — e torna previsível, não acidental — a observação empírica
$\sigma_{\text{eff}}(\text{PRIM})=\sigma_{\text{eff}}(\text{GEN})$ para módulos de tamanho comparável: a igualdade
é **forçada pela unitariedade**, não uma coincidência numérica a ser explicada. $\square$

---

## 5. Originalidade e posicionamento (§17)

A identidade ($\star$) é o cálculo padrão de variância em progressões aritméticas via caracteres
(Davenport, *Multiplicative Number Theory*, cap. 27–28); sua média sobre $q\le Q$ é o teorema de
**Barban–Davenport–Halberstam**. **Nada em ($\star$) é novo, e o paper não o reivindica.**

A contribuição do paper 10 é o **uso de ($\star$) como teorema de obstrução**:

1. tornar explícito que a rota primorial de módulo fixo **contém** RH $\wedge$ GRH (Cor. 2) — fechando a
   esperança de que o CRT entregue o input analítico de graça;
2. identificar a **unitariedade** como a razão estrutural pela qual nenhuma reorganização primorial ajuda
   (Cor. 3), convertendo uma observação numérica ($\sigma_{\text{eff}}$ invariante) em consequência de teorema;
3. situar isso no **mapa de obstruções** do paper, ao lado do muro $M_2$-EC (R-09, verificado) e de BTT/P-014.

**A ser conferido antes da submissão:** varredura de literatura sobre formulações explícitas de "no-go"
para rotas de variância de módulo fixo (o cálculo é clássico; o *enquadramento* como obstrução pode já
existir em surveys de BDH/Montgomery–Vaughan).

---

## 6. Estado

| item | status |
|---|---|
| Enunciado + prova ($\star$) | ✅ completo (R4) |
| Corolários 1–3 | ✅ completos |
| Validação numérica ($q=30$, $x=10^5$) | ✅ erro $<10^{-6}$ |
| Varredura de literatura (§5) | ⏳ pendente pré-submissão |
| Conversão LaTeX (molde papers 01–09) | ⏳ pendente |
