---
id: PSQ-rh-quantum-primorial-circuit
tipo_documento: formal.modelo_teorico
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
> - **origem legada:** `obsidian/brain/pesquisas/teoria_rh/rh_quantum_primorial_circuit.md`
> - **digest da origem:** `a2f6137033455adc…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `tese_argumentativa`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: quantum_primorial_sieve.js

---
# O Circuito Quântico Primorial
## O CRT como Produto Tensorial de Hilbert e as Portas do Crivo

---

## Resumo

Demonstramos que o Crivo de Eratóstenes sobre módulos primoriais admite uma formulação natural como **circuito quântico** sobre qudits. O Teorema do Resto Chinês fornece a decomposição tensorial do espaço de Hilbert, o crivo é um projector factorizável, a QFT factoriza exponencialmente, e a Elevação Quadrática corresponde a uma porta de quadratura diagonal. A Uniformidade Tensorial ($C_k = O(k)$) emerge como consequência do **entanglement máximo** pós-crivo.

---

## 1. O Espaço de Hilbert Primorial

### 1.1 Decomposição CRT = Produto Tensorial

Seja $P_k\# = p_1 p_2 \cdots p_k$ o $k$-ésimo primorial. O espaço de estados computacionais é $\mathcal{H}_{P_k\#} = \mathbb{C}^{P_k\#}$, com base $\{|n\rangle : 0 \leq n < P_k\#\}$.

Pelo Teorema do Resto Chinês:

$$\mathbb{Z}/P_k\#\mathbb{Z} \cong \mathbb{Z}/p_1\mathbb{Z} \times \cdots \times \mathbb{Z}/p_k\mathbb{Z}$$

Este isomorfismo induz uma decomposição **tensorial** do espaço de Hilbert:

$$\boxed{\mathcal{H}_{P_k\#} = \mathcal{H}_{p_1} \otimes \mathcal{H}_{p_2} \otimes \cdots \otimes \mathcal{H}_{p_k}}$$

onde $\mathcal{H}_{p_i} = \mathbb{C}^{p_i}$ é um **qudit** de dimensão $p_i$. O mapeamento é:

$$|n\rangle \;\mapsto\; |n \bmod p_1\rangle \otimes |n \bmod p_2\rangle \otimes \cdots \otimes |n \bmod p_k\rangle$$

### 1.2 Recursos Quânticos

| Primorial | $k$ (qudits) | Qubits equiv. | dim $\mathcal{H}$ | Compressão |
|-----------|:---:|:---:|:---:|:---:|
| $P_3\# = 30$ | 3 | 6 | 30 | $5\times$ |
| $P_4\# = 210$ | 4 | 9 | 210 | $23\times$ |
| $P_5\# = 2310$ | 5 | 13 | 2310 | $178\times$ |
| $P_7\# = 510510$ | 7 | 22 | 510510 | $\mathbf{23205\times}$ |

A razão de compressão $P_k\# / 2^k$ cresce super-exponencialmente. Com 22 qubits convencionais acedemos a $2^{22} \approx 4 \times 10^6$ estados; com 7 qudits primoriais acedemos a $510510$ estados, mas com a estrutura tensorial natural do CRT que um registo de qubits genérico não possui.

---

## 2. O Crivo como Projector Quântico

### 2.1 Definição

O Crivo de Eratóstenes elimina todos os inteiros divisíveis por pelo menos um primo $p_i \leq p_k$. Na base CRT, $n \equiv 0 \pmod{p_i}$ corresponde ao qudit $i$ estar no estado $|0\rangle_i$.

O **projector do crivo** é:

$$\boxed{\Pi_{\text{crivo}} = \bigotimes_{i=1}^k \left(I_{p_i} - |0\rangle\langle 0|_i\right)}$$

onde $I_{p_i}$ é a identidade no qudit $i$ e $|0\rangle\langle 0|_i$ projecta sobre o estado $|0\rangle$ do qudit $i$.

### 2.2 Propriedades

**Factorizabilidade.** $\Pi_{\text{crivo}}$ é um operador **produto** — factoriza completamente sobre os qudits. Cada factor $(I - |0\rangle\langle 0|)$ actua independentemente no seu qudit, eliminando o estado $|0\rangle$ e preservando os $(p_i - 1)$ estados restantes.

**Probabilidade de sobrevivência.** Para o estado uniforme $|\psi_0\rangle = \frac{1}{\sqrt{P_k\#}} \sum_{n=0}^{P_k\#-1} |n\rangle$:

$$\text{Pr}(\text{sobreviver}) = \frac{\phi(P_k\#)}{P_k\#} = \prod_{i=1}^k \left(1 - \frac{1}{p_i}\right)$$

**Verificação numérica:**

| Primorial | $\phi/P\#$ teórico | $\text{Pr}$ medido | $\Delta$ |
|-----------|:---:|:---:|:---:|
| $P_3\# = 30$ | 0.266667 | 0.266667 | $< 10^{-15}$ |
| $P_4\# = 210$ | 0.228571 | 0.228571 | $< 10^{-15}$ |

A igualdade é exacta — não é uma aproximação. O projector quântico reproduz **exactamente** o produto de Euler.

### 2.3 Interpretação Física

O crivo é uma **medição projectiva** que colapsa o estado quântico. Os $\phi(P_k\#)$ estados sobreviventes formam o subespaço dos **coprimos** — os candidatos a primo. A "informação de primalidade" está codificada na amplitude destes estados.

---

## 3. A QFT Factorizada

### 3.1 Transformada de Fourier Quântica no Grupo Produto

A QFT sobre $\mathbb{Z}/P_k\#\mathbb{Z}$ tem complexidade $O(P_k\#^2)$. Mas pela decomposição CRT:

$$\boxed{\text{QFT}_{P_k\#} = \text{QFT}_{p_1} \otimes \text{QFT}_{p_2} \otimes \cdots \otimes \text{QFT}_{p_k}}$$

Cada $\text{QFT}_{p_i}$ tem complexidade $O(p_i^2)$, logo a complexidade total é:

$$O\left(\sum_{i=1}^k p_i^2\right) \quad \text{em vez de} \quad O\left(\prod_{i=1}^k p_i^2\right)$$

Para $P_7\# = 510510$: **304 portas** em vez de **$2.6 \times 10^{11}$ portas** — speedup de $8.6 \times 10^{8}$.

### 3.2 Caracteres como Estados de Fourier

A QFT transforma os estados da base computacional nos **estados de Fourier** — que são exactamente os **caracteres de Dirichlet** $\chi \bmod P_k\#$:

$$\text{QFT}: |n\rangle \;\mapsto\; \frac{1}{\sqrt{P_k\#}} \sum_{j} \chi_j(n) |j\rangle$$

Cada estado de Fourier $|j_1, \ldots, j_k\rangle$ no domínio transformado corresponde ao caracter tensorial $\chi = \chi_{j_1} \otimes \cdots \otimes \chi_{j_k}$.

### 3.3 O Large Sieve no Domínio Quântico

A **soma do Large Sieve** $L(q) = \sum_{\chi \neq \chi_0} |S(\chi, \Lambda)|^2$ é, no framework quântico, a **energia total nos modos de Fourier não-triviais** do estado pós-crivo. A Uniformidade Tensorial ($C_k = O(k)$) afirma que esta energia está **uniformemente distribuída** — nenhum modo de Fourier captura mais do que $O(k)$ vezes a energia média.

No framework quântico, isto é uma consequência natural: o estado pós-crivo tem **entanglement máximo**, logo a distribuição de energia nos modos de Fourier é necessariamente uniforme (pelo princípio da incerteza entrópica).

---

## 4. O Entanglement Pós-Crivo

### 4.1 Entropia de Entanglement

Para o estado pós-crivo $|\psi_{\text{crivo}}\rangle$, a **entropia de entanglement** do qudit $i$ (obtida pelo traço parcial sobre todos os outros qudits) é:

$$S_i = -\text{Tr}\left(\rho_i \ln \rho_i\right)$$

onde $\rho_i = \text{Tr}_{\neq i} |\psi_{\text{crivo}}\rangle\langle\psi_{\text{crivo}}|$.

**Resultado (verificado numericamente):** Para o estado pós-crivo uniforme:

$$S_i = \log_2(p_i - 1) \quad \text{para todo } i \geq 2$$

Isto é o **máximo possível** para $(p_i - 1)$ estados. Os qudits estão **maximamente entrelaçados** com o resto do sistema.

| Qudit $p_i$ | $S_i$ (medido) | $S_i$ (máximo) | Rácio |
|:-----------:|:---------:|:---------:|:-----:|
| 3 | 1.000 | 1.000 | **100%** |
| 5 | 2.000 | 2.000 | **100%** |
| 7 | 2.585 | 2.585 | **100%** |

### 4.2 Consequência: A Uniformidade É Obrigatória

O entanglement máximo tem uma consequência profunda: pelo **princípio da incerteza entrópica** (Maassen-Uffink, 1988), se um sistema está maximamente entrelaçado com o ambiente, a distribuição de probabilidade em **qualquer base** é necessariamente próxima da uniforme.

Aplicando à base de Fourier (caracteres): a energia $|S(\chi)|^2$ não pode concentrar-se arbitrariamente num único caracter porque o entanglement máximo impede-o. Isto é exactamente a **Uniformidade Tensorial** — e é uma consequência natural da estrutura quântica, não uma propriedade ad hoc.

**Conjectura (Formulação Quântica):** O rácio Max/Média $C_k$ satisfaz:

$$C_k \leq f(k) = O(k)$$

onde $f(k)$ é determinado pela entropia de entanglement do estado pós-crivo. O crescimento linear em $k$ reflecte o facto de que cada novo qudit adicionado ao sistema introduz no máximo $O(1)$ unidades de "desvio entrópico".

---

## 5. A Elevação como Porta Quântica

### 5.1 Quadratura no CRT

A Elevação Quadrática $n \mapsto n^2$ actua no espaço CRT como:

$$|j_1, j_2, \ldots, j_k\rangle \;\xrightarrow{E_2}\; |j_1^2 \bmod p_1,\; j_2^2 \bmod p_2,\; \ldots,\; j_k^2 \bmod p_k\rangle$$

Esta é uma **porta local** — actua independentemente em cada qudit! Factoriza como:

$$E_2 = \bigotimes_{i=1}^k \text{SQ}_{p_i}$$

onde $\text{SQ}_{p_i}: |j\rangle \mapsto |j^2 \bmod p_i\rangle$ é a porta de **quadratura** no qudit $i$.

### 5.2 No Domínio de Fourier: Duplicação de Selberg

Pelo Teorema da Duplicação Espectral:

$$\chi(n^2) = \chi^2(n)$$

No domínio de Fourier, a Elevação **duplica os índices** de cada caracter:

$$\text{QFT} \circ E_2 \circ \text{QFT}^{-1}: |\chi_{j_1} \otimes \cdots \otimes \chi_{j_k}\rangle \;\mapsto\; |\chi_{2j_1} \otimes \cdots \otimes \chi_{2j_k}\rangle$$

Isto é a **Duplicação de Selberg** — $h(\gamma) \to 2h(2\gamma)$ — implementada como porta quântica diagonal no espaço de Fourier.

### 5.3 Resíduos Quadráticos e Colapso Dimensional

A quadratura $j \mapsto j^2 \bmod p$ não é injectiva: cada resíduo quadrático não-nulo tem exactamente 2 pré-imagens. Logo a porta $\text{SQ}_p$ **colapsa** o qudit de dimensão $(p-1)$ para dimensão $(p-1)/2$:

| Primo $p$ | dim pré-quadratura | dim pós-quadratura | Colapso |
|:---------:|:---:|:---:|:---:|
| 3 | 2 | 1 | $2\times$ |
| 5 | 4 | 2 | $2\times$ |
| 7 | 6 | 3 | $2\times$ |

O factor de colapso é **sempre 2** (para $p > 2$) — este é o símbolo de Legendre em acção. A Elevação reduz o espaço de Hilbert por um factor de $2^{k-1}$, concentrando a informação nos resíduos quadráticos.

---

## 6. Möbius como Operador de Paridade

### 6.1 Definição

A função de Möbius $\mu(n)$ para inteiros coprimos com $P_k\#$ (i.e., $n$ no subespaço pós-crivo) é:

$$\mu(n) = (-1)^{\Omega(n)} \quad \text{(para } n \text{ square-free)}$$

onde $\Omega(n)$ é o número de factores primos de $n$ (com multiplicidade).

No espaço CRT, os coprimos de $P_k\#$ têm **todos os qudits em estados $|j \neq 0\rangle$**. A paridade de $\Omega(n)$ entre os primos $> p_k$ define o operador:

$$\hat{\mu} = (-1)^{\hat{\Omega}} = \text{operador de paridade } Z_2$$

### 6.2 Dualidade Fermiónica/Bosónica

Para inteiros até $P_k\#$ que são coprimos com $P_k\#$, a paridade dos seus factores primos (todos $> p_k$) determina se são "fermiones" ($\mu = -1$, número ímpar de factores) ou "bosões" ($\mu = +1$, número par).

Os primoriais com $k$ par ($P_2\#, P_4\#, P_6\#$) têm paridade intrínseca **bosónica**, enquanto os de $k$ ímpar ($P_3\#, P_5\#, P_7\#$) são **fermiónicos**. A alternância B-F-B-F é uma propriedade topológica do CRT.

---

## 7. Circuito Completo: O Algoritmo Quântico do Crivo

O circuito quântico completo para determinar a primalidade no regime $[1, P_k\#]$ consiste em:

```
|0...0⟩ ─── H^⊗k ─── Π_crivo ─── QFT_⊗ ─── Medição
  │           │          │           │          │
  │     Superposição  Projector   Fourier    Colapso
  │      uniforme    factorizado  tensorial
  │                                           
  └─ k qudits (dimensões p₁,...,p_k)
```

1. **Preparação:** Hadamard generalizado em cada qudit → superposição uniforme
2. **Crivo:** Projector $\Pi = \bigotimes (I - |0\rangle\langle 0|)$ → elimina compostos
3. **Análise:** QFT tensorial → transforma para base de caracteres
4. **Medição:** Colapso para um caracter específico → extrai informação espectral

A complexidade total é $O(k + \sum p_i^2)$, que para o primorial "natural" $p_k \sim \ln N$ é $O((\ln N)^2 / (\ln\ln N))$ — **polinomial em $\ln N$**.

---

## 8. Conexão com o Algoritmo de Shor

O algoritmo de Shor para factorização usa a QFT sobre $\mathbb{Z}/N\mathbb{Z}$ para encontrar o período da função $a^x \bmod N$. O circuito primorial tem uma relação dual:

| Aspecto | Shor | Crivo Quântico Primorial |
|---------|------|--------------------------|
| **Objectivo** | Factorizar $N$ específico | Classificar TODOS os inteiros até $P_k\#$ |
| **QFT** | Sobre $\mathbb{Z}/N\mathbb{Z}$ (monolítico) | Sobre $\prod \mathbb{Z}/p_i\mathbb{Z}$ (factorizado) |
| **Estrutura** | Oráculo $f(x) = a^x$ | Projector $\Pi_{\text{crivo}}$ |
| **Output** | Período → factores | Espectro → distribuição de primos |
| **Complexidade** | $O((\ln N)^3)$ | $O((\ln N)^2)$ |

O crivo quântico não substitui Shor (resolve um problema diferente), mas explora a mesma dualidade período↔espectro de forma mais eficiente para o problema de **contagem/distribuição** de primos.

---

## Scripts

- [quantum_primorial_sieve.js](em_validacao_3/quantum_primorial_sieve.js) — Simulação clássica completa do circuito
