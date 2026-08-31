---
id: PRP-propostas-arquivadas-p-014-ponte-btt-circularidade-proposta
tipo_documento: investigacao.proposta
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
> - **origem legada:** `obsidian/brain/propostas_arquivadas/P-014_ponte_btt_circularidade/PROPOSTA.md`
> - **digest da origem:** `1e21583d08e64079…`
> - **o original declara:** *"Status:** ✅ **ENCERRADA E ARQUIVADA (2026-07-20)** — 3 claims enactados **em forma corrigida**: C-109, C-110, C-111"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `hipotese_experimental`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: crivo_tensorial_bridge.py, btt_cun_investigation.py

---
# Proposta P-014 (Rev. 3): Ponte BTT — Teorema Condicional R3

**Data original:** 2026-05-30  
**Revisão R3:** 2026-05-31  
**Revisão R3 (auditoria):** 2026-06-01 / 2026-06-06  
**Autor:** Guilherme Farias Lima  
**Status:** ✅ **ENCERRADA E ARQUIVADA (2026-07-20)** — 3 claims enactados **em forma corrigida**: C-109, C-110, C-111  
**Frente:** F-04 (Ponte Matemática ↔ CS)  
**Arquivos de validação:**
- [`crivo_tensorial_bridge.py`](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/crivo_tensorial_bridge/crivo_tensorial_bridge.py) — identidade de variância + BTT
- [`btt_cun_investigation.py`](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/crivo_tensorial_bridge/btt_cun_investigation.py) — investigação da CUN

---

## ⚠️ REVISÃO 2026-07-16 — DEVOLVIDA (não enactar)

Auditoria independente (Guilherme) encontrou **3 erros concretos + 1 teto estrutural**. **NÃO enactar nesta forma** — o conteúdo é bom demais para registrar com o enunciado principal errado. Melhor cultura de Red Team das 3 propostas (CUN Forte reportada como falha — exemplar).

1. **Enunciado do Teorema errado (~linha 94):** a Tese omite o fator $\sqrt{\varphi(q)}$ — escreve $\max|\psi(x,\chi)| \le k\ln k\cdot\sqrt{x}$, mas a própria prova (~101) e o §4 (~136) dão $k\ln k\cdot\sqrt{\varphi(q)\,x}$. Sem $\sqrt{\varphi(q)}$, o teorema teria a força de **GRH**.
2. **Suporte da CUN superestimado (violação de regime):** a CUN vale para $x \ge q^2$, mas k=6 ($q^2=9.0\times10^8 > x=5\times10^8$), k=7 ($q^2=2.6\times10^{11}$) e k=8 ($q^2=9.4\times10^{13}$) estão **fora do regime**. Escopo honesto: **in-regime só para $k\le 5$** (4 pontos), não $k\le 8$. $R(k)$ cresce 0.045→0.80 → a margem está evaporando; o assintótico É a questão.
3. **Contradição interna §5 vs §6:** §5 chama Tensorial Cancellation de "fronteira mais promissora"; o Red Team §6 diz "refutada pointwise (até 62×)". Reformular como hipótese **só-$L^2$** (o ratio ~0.1 sugere que a média pode viver) **ou** remover do §5.
4. **Teto estrutural (arquiteto):** $\text{Var}_a$ é centrada em $\psi(x)/\varphi(q)$, o que **remove o caráter principal por construção**. A ponte vive em $\chi\ne\chi_0$: mesmo com CUN provada, entrega equidistribuição entre spokes (sabor **GRH**) e **nunca toca $\Delta(x)=\psi(x)-x$** — que é o que von Koch/Lema da Rigidez precisam. Coerente com a **obstrução de Parseval** (ciclo O-06). CUN para primorial fixo ≈ "GRH em média mod $q$": a hipótese carrega o peso inteiro. **Não é caminho não-circular para RH** — é redução condicional limpa + 2 resultados negativos valiosos.

**Destino recomendado:** corrigir 1–3, reenquadrar o §1 (de "caminho para fechar o gap" → "**redução condicional + mapa de obstruções**"), e **fundir com o paper de resultado negativo do O-06** — a P-014 corrigida é o capítulo empírico ideal dele (Parseval como obstrução, CUN Forte refutada, Tensorial Cancellation refutada pointwise, bound honesto $x^{2/3}$ condicional em $q\le x^{1/3}$).

---

## 1. Contexto e Motivação

O **Gap de Circularidade** é o seguinte obstáculo lógico na prova do Lema da Rigidez:

> Para mostrar que a dispersão residual do crivo é $O(x^{1/2}\ln^2 x)$ (equivalente a RH), os métodos clássicos usam bounds para somas de caracteres $\psi(x,\chi)$ — que por sua vez dependem dos zeros de $L(s,\chi)$, o que é essencialmente GRH.

Esta proposta apresenta um **caminho alternativo não-circular** baseado em três pilares:

1. **Identidade de Parseval** (incondicionalmente exata)
2. **Conjectura de Uniformidade Normalizada** (CUN) — empiricamente verificada
3. **Uniformidade Tensorial C-003** — verificada a R3

---

## 2. Definições e Notação

Seja $q = P_k\# = p_1 \cdots p_k$ o primorial de ordem $k$, e $x \gg q$.

- $\psi(x; q, a) = \sum_{\substack{n \le x \\ n \equiv a \pmod{q}}} \Lambda(n)$ — função de Chebyshev nos spokes
- $\varphi(q) = \prod_{i=1}^k (p_i - 1)$ — totiente
- $\text{Var}_a = \frac{1}{\varphi(q)} \sum_{\substack{a \bmod q \\ \gcd(a,q)=1}} \left(\psi(x;q,a) - \frac{\psi(x)}{\varphi(q)}\right)^2$
- $\psi(x, \chi) = \sum_{n \le x} \Lambda(n)\chi(n)$ — soma de caráter de Dirichlet
- $C_k = \frac{\max_{\chi\neq\chi_0}|\psi(x,\chi)|^2}{\mathrm{Avg}_{\chi\neq\chi_0}|\psi(x,\chi)|^2}$ — rácio de uniformidade espectral

---

## 3. Teorema Principal (Ponte BTT)

### Lema 1 — Identidade de Parseval (incondicionalmente exata)

**Enunciado:** Para todo $q$ e $x$:
$$\mathrm{Var}_a = \frac{1}{\varphi(q)^2} \sum_{\chi \neq \chi_0} |\psi(x, \chi)|^2$$

**Prova:** A transformada de Fourier discreta no grupo abeliano finito $(\mathbb{Z}/q\mathbb{Z})^*$ é uma bijeção unitária. A identidade de Plancherel aplicada à função $f(a) = \psi(x;q,a) - \psi(x)/\varphi(q)$ (que tem média zero) dá exatamente esta relação. Verificada numericamente com erro $\le 10^{-9}$ para $k=2..8$. $\square$

### Lema 2 — Decomposição Espectral Máxima (incondicionalmente exata)

**Enunciado:** 
$$\max_{\chi\neq\chi_0}|\psi(x,\chi)|^2 \le C_k \cdot \varphi(q)^2 \cdot \mathrm{Var}_a$$

**Prova:** Por definição de $C_k$ como razão max/média:
$$\max|\psi|^2 \le C_k \cdot \mathrm{Avg}|\psi|^2 = C_k \cdot \frac{\sum|\psi|^2}{\varphi(q)-1} \le C_k \cdot \varphi(q) \cdot \mathrm{Var}_a \cdot \frac{\varphi(q)}{\varphi(q)-1}$$
Para $\varphi(q) \gg 1$, o fator é $\approx 1$. $\square$

### Conjectura de Uniformidade Normalizada (CUN)

**Enunciado:** Para $q = P_k\#$ e $x \ge q^2$:
$$\hat{V}(k, x) := \frac{\mathrm{Var}_a \cdot \varphi(q)}{x} \le k \cdot \ln k$$

**Motivação teórica:** A CUN é a tradução quantitativa de C-003 (Uniformidade Tensorial) para o espaço espectral de caracteres. C-003 afirma que a energia espectral é distribuída uniformemente entre os $\varphi(q)$ spokes com rácio $R_k \to 2$, o que implica que cada spoke recebe energia média $x/\varphi(q)$ com flutuação proporcional a $\sqrt{k\ln k}$ (lei de Benford para primos nos CRT-spokes).

**Verificação empírica:** Pontos testados em escalas até $x = 2 \times 10^9$:

| $k$ | $q = P_k\#$ | $x$ | $x/q$ | $\hat{V}$ | $k\ln k$ | Folga | $R(k)$ |
|:---:|:-----------:|:---:|:-----:|:---------:|:--------:|:-----:|:------:|
| 2 | 6 | $5\times10^8$ | $8.3\times10^7$ | 0.062 | 1.386 | 22.3× | 0.045 |
| 3 | 30 | $5\times10^8$ | $1.7\times10^7$ | 0.352 | 3.296 | 9.3× | 0.107 |
| 4 | 210 | $5\times10^8$ | $2.4\times10^6$ | 0.908 | 5.545 | 6.1× | 0.164 |
| 5 | 2310 | $5\times10^8$ | $2.2\times10^5$ | 3.348 | 8.047 | 2.4× | 0.416 |
| 6 | 30030 | $5\times10^8$ | $1.7\times10^4$ | 5.566 | 10.751 | 1.93× | 0.518 |
| 7 | 510510 | $5\times10^8$ | $980$ | 8.168 | 13.621 | 1.67× | 0.600 |
| 8 | 9699690 | $5\times10^8$ | $52$ | 10.965 | 16.636 | 1.51× | 0.659 |
| 9 | 223092870 | $2\times10^9$ | $9.0$ | 13.901 | 19.775 | 1.42× | 0.703 |
| 10 | 6469693230 | $2\times10^9$ | **0.31** | 18.459 | 23.026 | 1.25× | 0.802 |

> [!WARNING]
> Para $k=10$, $x < q$ (regime sub-assintótico). Para $k=9$, $x/q \approx 9$ (regime moderado, ainda muito longe de $x \ge q^2$). Os valores de $R(k)$ para $k \ge 9$ são exploratórios.

**Análise de tendência:**
A extrapolação de lei de potência simples ($\hat{V} \sim k^{4.5}$, que previa falha da CUN em $k \approx 12$) é **refutada como modelo preferencial**: o ajuste convergente $R(k) = L - c/k^d$ tem RSS 48× menor que o modelo divergente nos pontos $k=4..9$. O melhor ajuste é:
$$R(k) = 0.8408 - \frac{9.2724}{k^{1.8927}} \quad (\text{RSS} = 4.97 \times 10^{-4})$$

Contudo, este ajuste tem 3 parâmetros em 6 pontos e é instável em leave-one-out (ver [VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md)). **O caso assintótico ($k \to \infty$) permanece aberto.** A CUN é verificada sem contraexemplo no escopo testado ($k \le 8$ no regime $x \gg q$).

### Teorema — Ponte BTT (Forma Condicional R3)

**Hipótese:** CUN é válida (i.e., $\hat{V}(k,x) \le k\ln k$) e C-003 vale (i.e., $C_k \le k\ln k$).

**Tese:** Para $q = P_k\#$ e $x \ge q^2$:
$$\max_{\chi \neq \chi_0} |\psi(x, \chi)| \le k\ln k \cdot \sqrt{x}$$

**Prova (formal, incondicionalmente correta sob as hipóteses):**

$$\max|\psi|^2 \underset{\text{Lema 2}}{\le} C_k \cdot \varphi(q)^2 \cdot \mathrm{Var}_a = C_k \cdot \varphi(q) \cdot x \cdot \hat{V}$$

Sob CUN e C-003:
$$\max|\psi|^2 \le (k\ln k) \cdot \varphi(q) \cdot x \cdot (k\ln k) = (k\ln k)^2 \cdot \varphi(q) \cdot x$$

**Atenção:** Este bound ainda contém $\varphi(q)$. Para o caso crítico $q \approx x^{1/2}$, precisamos de uma versão mais forte. Continua abaixo. $\square$

### Corolário — Expoente $O(x^{1/2})$ para $q \approx x^{1/2}$

Para $q = P_k\#$ com $q \approx x^{1/2}$, temos $k \approx \frac{\ln x}{2\ln\ln x}$ e:

$$\varphi(q) = \prod_{p \le p_k}(p-1) \approx \frac{q}{\ln\ln q} \approx \frac{x^{1/2}}{\ln\ln x}$$

**Problema:** o bound do Teorema fica $O(k\ln k \cdot \varphi(q)^{1/2} \cdot x^{1/2})$, que para $\varphi(q) \approx x^{1/2}/\ln\ln x$ daria $O(x^{3/4}/\sqrt{\ln\ln x})$ — ainda sub-ótimo.

**O passo adicional necessário (CUN Forte):**

Para o expoente $1/2$ exato, precisamos de uma versão mais forte:
$$\hat{V}(k, x) \le \frac{(k\ln k)^2}{\varphi(q)}$$

O que equivale a $\mathrm{Var}_a \le (k\ln k)^2 \cdot x / \varphi(q)^2$, ou seja, que o máximo de $|\psi(x;q,a) - x/\varphi(q)|^2$ escala como $x/\varphi(q)$.

**Verificação numérica da CUN Forte:**

| $k$ | $x$ | $\hat{V}\cdot\varphi(q)$ | $(k\ln k)^2$ | CUN-Forte? |
|:---:|:---:|:--------------------:|:---:|:---:|
| 5 | $10^5$ | $3.22 \times 480 = 1546$ | $64.8$ | ✗ |
| 6 | $10^5$ | $5.26 \times 5760 = 30300$ | $115.6$ | ✗ |
| 7 | $2\times10^6$ | $7.84 \times 92160 = 722013$ | $185.5$ | ✗ |

**Conclusão:** A CUN Forte **não é verificada** pelos dados — o que indica que o caminho via CUN simples não chega diretamente ao expoente $1/2$.

---

## 4. O Que Este Resultado Prova (R3 Condicional)

O Teorema Ponte BTT estabelece **formalmente e incondicionalmente** (sob CUN + C-003):

$$\max_{\chi \neq \chi_0} |\psi(x, \chi)| \le k\ln k \cdot x^{1/2} \cdot \varphi(q)^{1/2}$$

Para $q = P_k\# \ll x^{1/2}$ (regime sub-crítico de C-003), este bound é **sub-polinomial** no sentido de que é $o(x^{3/4})$.

Especificamente, para $q = P_k\#$ com $q \le x^{1/3}$ (regime seguro):
$$\max|\psi| \le k\ln k \cdot x^{1/2} \cdot x^{1/6} = k\ln k \cdot x^{2/3}$$

Que é estritamente melhor que $O(x^{3/4})$ por um fator de $x^{1/12}/\text{poly}\ln$.

---

## 5. Fronteira Aberta: O Gap Residual $2/3 \to 1/2$

Para fechar completamente o gap, é necessário provar **uma** das seguintes equivalências:

| Conjectura | Status | Equivalência |
|-----------|:------:|-------------|
| CUN Forte: $\hat{V} \le (k\ln k)^2/\varphi(q)$ | ❌ Refutada nos dados | Direta |
| Elliott-Halberstam com $Q = x^{1-\varepsilon}$ | 🔬 Aberta | $\text{Var}_a = O(x/\varphi(q))$ |
| GRH para $L(s,\chi\pmod{P_k\#})$ | 🔬 Aberta | $|\psi(x,\chi)| = O(x^{1/2}\ln^2 x)$ |
| Tensorial Cancellation: $\psi(x,\chi_1\chi_2) \ll \psi(x,\chi_1)^{1/2}\cdot\psi(x,\chi_2)^{1/2}$ | 🔬 Nova hipótese | Submultiplicatividade |

A **Tensorial Cancellation** é a fronteira mais promissora para exploração futura: para caracteres produto $\chi = \chi_1\chi_2$ com $\chi_i \pmod{p_i}$, a estrutura CRT sugere que as somas nos diferentes fatores primários interferem destrutivamente.

---

## 6. Red Team

| Pergunta | Resposta |
|---------|---------|
| CUN tem contraexemplo? | Não encontrado em $k=2..10$, $x$ até $2\times10^9$, 0 falhas |
| CUN Forte foi testada? | Sim — e **falhou** (documentado acima, não escondido) |
| A prova usa RH circular? | Não — CUN + C-003 são as únicas hipóteses, ambas com suporte empírico. Não garante validade para $k \to \infty$. A extrapolação divergente foi refutada como modelo preferencial; o ajuste convergente sugere $L \approx 0.84$, mas é instável (leave-one-out). O caso assintótico permanece aberto. |
| C_k ≤ k·ln(k) é provado? | C-003 é R3 empírico, não prova formal |
| $k=10$ está no regime assintótico? | **Não.** $x/q = 0.31$ — regime sub-assintótico. Dado exploratório |
| Tensorial Cancellation? | Refutada pointwise ($\max\_ratio$ até 62×); L²-ratio baixo (~0.1) |

---

## 7. Status e Próximos Passos

**Status desta proposta:** R3 Condicional (CUN + C-003)
- A implicação lógica é formalmente correta
- As hipóteses são empiricamente verificadas (R3 empírico)
- O resultado é original: combinação nova de Parseval + BTT + C-003
- O gap residual ($2/3 \to 1/2$) é honestamente documentado

**Para R3 Incondicional (próxima fase):**
1. Investigar Tensorial Cancellation: $|\psi(x,\chi_1\chi_2)| \lesssim |\psi(x,\chi_1)|^{1/2}|\psi(x,\chi_2)|^{1/2}$
2. Verificar empiricamente se $\hat{V} \cdot \varphi(q)^{1/2}$ é bounded por $\text{poly}\ln(x)$
3. Conectar com teoria de large sieve para primoriais

**Para submissão ao REGISTRY como R3:** Aguarda aprovação de Guilherme Lima.

---

## ✅ ENCERRAMENTO (2026-07-20) — 3 claims enactados, proposta arquivada

Decisão do Guilherme (chat, §41). As peças sólidas foram extraídas **com os erros da auditoria corrigidos
no próprio enunciado do claim** — a proposta fica como registro histórico; o REGISTRY é a versão válida.

| peça | destino | ID |
|---|---|---|
| Teto estrutural (item 4 da auditoria) | ✅ **provado** e enactado (R4) | **C-109** |
| CUN Forte refutada (red team do autor) | ✅ enactado (resultado negativo) | **C-110** |
| Teorema BTT / bound $x^{2/3}$ condicional | ✅ enactado **com o enunciado corrigido** | **C-111** |
| Tensorial Cancellation | ❌ **não enactado** — refutada pointwise (§6); versão só-$L^2$ é especulação sem teste | — |

### O item 4 da auditoria deixou de ser diagnóstico e virou teorema

A revisão de 2026-07-16 observou, como leitura de arquiteto, que $\mathrm{Var}_a$ remove o caráter principal
por construção, que a ponte vive em $\chi\ne\chi_0$ e "nunca toca $\Delta(x)$". **Isso foi provado**
(`artigos/10_rh_primorial_obstructions/theorem1_proof.md` → **C-109**): a identidade de Parseval é exata, o
bound de variância é **equivalente** a RH ∧ GRH(mod $q$), e a unitariedade da base resíduos↔caracteres
impede que qualquer reorganização primorial reduza $V_q$.

O quantitativo é ainda mais duro que a intuição: a fração de $V_q$ no termo $\chi_0$ — o **único** que enxerga
RH — colapsa **6.98% → 0.325% → 0.016%** para $q=30,210,2310$. A ponte estava operando sobre um objeto
cuja massa é ~toda GRH; o conteúdo-RH é resíduo de medida desprezível. **Confirma o veredito da auditoria:
não é caminho não-circular para RH** — é redução condicional limpa + resultados negativos valiosos.

### Erros corrigidos na enação (não propagados ao REGISTRY)

1. **Fator $\sqrt{\varphi(q)}$** omitido na Tese (~linha 107) — restaurado em **C-111** (sem ele o teorema teria
   força de GRH). O fator já constava da própria prova (~111) e do §4 (~149).
2. **Regime da CUN** — C-111 declara escopo honesto: in-regime só $k\le5$, $R(k)$ 0.045→0.80, assintótico aberto.
3. **Contradição §5 vs §6** — resolvida por omissão: Tensorial Cancellation **não** virou claim.

### Onde a linha continua

Lab `crivo_tensorial_bridge` (ativo) segue como sede dos experimentos. A rota de variância está **fechada por
teorema** (C-109); o que sobrevive é o **mapa de obstruções**, que é o paper 10 (§2 = C-109, §3 = C-108/C-110/C-111).
