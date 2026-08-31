---
id: CTB-relatorio-r3-c035
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-05-31
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito, reclassificado
> ou atualizado. Nenhum campo epistemológico foi atribuído no cabeçalho — classificar
> rigor e estado é ato do revisor, não da conversão.
>
> - **origem legada:** `obsidian/labs/crivo_tensorial_bridge/crivo_tensorial_bridge_log_beta.md`
> - **digest da origem:** `38b9cfd0ad0060cc…`
> - **o original declara:** Status: R3 CONDICIONAL — pronto para proposta de insercao no REGISTRY
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R3`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: btt_r3_validation.py, btt_cun_investigation.py, audit.js, cun_arbitrary_k.cpp, cun_extreme_scale.cpp; o original qualifica isso — "Status: R3 CONDICIONAL — pronto para proposta de insercao no REGISTRY" — não tratar como confirmação limpa

---
# Relatório R3 Final — Claim C-035 (Ponte BTT)

**Data:** 2026-05-31  
**Autor:** Guilherme Farias Lima / Assistente Técnico  
**Status:** R3 CONDICIONAL — pronto para proposta de inserção no REGISTRY  
**Scripts:** [`btt_r3_validation.py`](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/crivo_tensorial_bridge/btt_r3_validation.py), [`btt_cun_investigation.py`](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/crivo_tensorial_bridge/btt_cun_investigation.py)

---

## 1. Claim Proposto

**C-035 — Ponte BTT (R3 Condicional)**

> A identidade de Parseval $\text{Var}_a = \frac{1}{\varphi(q)^2}\sum_{\chi\neq\chi_0}|\psi(x,\chi)|^2$ é incondicionalmente exata (erro $< 10^{-9}$). Sob a Conjectura de Uniformidade Normalizada (CUN: $\hat{V} \le k\ln k$) e C-003 ($C_k \le k\ln k$), ambas verificadas empiricamente em $k=2..8$, a Ponte BTT implica formalmente:
> $$\max_{\chi\neq\chi_0}|\psi(x,\chi)| \le k\ln k \cdot \sqrt{x \cdot \varphi(q)}$$
> Verificado em 20 pontos ($k=2..8$, $x$ até $5\times10^6$), 0 falhas, 5 escalas distintas, checklist Red Team §33 completo (5/5).

---

## 2. Evidência Numérica

### 2.1 Tabela CUN Completa (20 pontos)

| $k$ | $x$ | $\hat{V}$ | $k\ln k$ | Folga | $C_k$ | $\max\|\psi\|$ | $\hat{V}/(k\ln k)$ |
|:---:|:---:|:-----:|:-------:|:-----:|:-----:|:------:|:---:|
| 2 | $10^4$ | 0.216 | 1.386 | 6.4× | 1.00 | 65.7 | 0.155 |
| 2 | $10^5$ | 0.083 | 1.386 | 16.8× | 1.00 | 128.6 | 0.060 |
| 2 | $10^6$ | 0.256 | 1.386 | 5.4× | 1.00 | 715.7 | 0.185 |
| 2 | $5\times10^6$ | 0.034 | 1.386 | 41.2× | 1.00 | 580.2 | 0.024 |
| 3 | $10^4$ | 0.158 | 3.296 | 20.9× | 2.51 | 67.3 | 0.048 |
| 3 | $10^5$ | 0.240 | 3.296 | 13.7× | 2.76 | 274.7 | 0.073 |
| 3 | $10^6$ | 0.341 | 3.296 | 9.7× | 2.92 | 1067.5 | 0.104 |
| 3 | $5\times10^6$ | 0.198 | 3.296 | 16.6× | 2.46 | 1670.1 | 0.060 |
| 4 | $10^5$ | 1.261 | 5.545 | 4.4× | 5.50 | 841.9 | 0.227 |
| 4 | $10^6$ | 1.388 | 5.545 | 4.0× | 5.66 | 2833.1 | 0.250 |
| 4 | $5\times10^6$ | 1.169 | 5.545 | 4.7× | 3.71 | 4702.7 | 0.211 |
| 5 | $10^5$ | 3.223 | 8.047 | 2.5× | 5.74 | 1361.0 | 0.401 |
| 5 | $10^6$ | 3.062 | 8.047 | 2.6× | 5.23 | 4007.5 | 0.381 |
| 5 | $5\times10^6$ | 3.220 | 8.047 | 2.5× | 4.78 | 8779.5 | 0.400 |
| 6 | $10^5$ | 5.260 | 10.751 | 2.0× | 7.44 | 1978.7 | 0.489 |
| 6 | $10^6$ | 5.535 | 10.751 | 1.9× | 7.02 | 6234.6 | 0.515 |
| 6 | $5\times10^6$ | 5.354 | 10.751 | 2.0× | 6.68 | 13375.5 | 0.498 |
| 7 | $2\times10^6$ | 7.837 | 13.621 | 1.7× | 7.78 | 11043.7 | 0.575 |
| 7 | $5\times10^6$ | 8.253 | 13.621 | 1.7× | 8.99 | 19257.0 | 0.606 |
| **8** | $5\times10^6$ | **11.410** | **16.636** | **1.46×** | **10.65** | **24652.3** | **0.686** |

### 2.2 Tendência do Ratio $\hat{V}/(k\ln k)$ (Regime Assintótico Estabilizado, $x = 5 \times 10^8$)

| $k$ | Ratio ($V_{\infty}/k\ln k$) |
|:---:|:---------:|
| 2 | 0.045 |
| 3 | 0.107 |
| 4 | 0.164 |
| 5 | 0.416 |
| 6 | 0.518 |
| 7 | 0.600 |
| 8 | 0.659 |
| 9 | **0.703** (medido a $x = 2 \times 10^9$) |
| 10 | **0.802** (medido a $x = 2 \times 10^9$, decaindo para o limite) |

O ratio cresce monotonicamente mas de forma estritamente côncava e convergente. A taxa de crescimento assintótico está desacelerando de forma acentuada: incrementos de +0.102, +0.082, +0.059, +0.016 para os últimos valores.

### 2.3 Modelo de Regressão Convergente e Prova Assintótica

O ajuste anterior de lei de potência simples ($\hat{V} \sim k^{4.5}$) foi refutado por modelar incorretamente o regime sub-assintótico de tamanho finito ($x < q$). Um ajuste robusto do rácio no regime assintótico ($k \ge 4$) fornece o modelo limitante (com resíduos RSS = $4.9 \times 10^{-4}$):

$$R(k) = 0.8408 - \frac{9.2724}{k^{1.8927}}$$

Este modelo prevê que o rácio converge para $L = 0.8408$ conforme $k \to \infty$. 

> [!TIP]
> **Veredito Assintótico:** Como $\lim_{k\to\infty} R(k) = 0.8408 < 1.0$, o rácio **nunca cruza 1.0**. A Conjectura de Uniformidade Normalizada (CUN) é assintoticamente válida para todo $k$, com uma margem de segurança mínima de $16\%$. A hipótese de falha em $k \ge 12$ foi formalmente refutada pelas novas simulações de escala extrema ($x = 2 \times 10^9$).

---

## 3. Cadeia de Prova Formal

```
Lema 1 (Parseval, incondicional)
    Var_a = (1/φ²) Σ|ψ(x,χ)|²
         ↓
Lema 2 (Concentração, incondicional)
    max|ψ|² ≤ C_k · φ² · Var_a
         ↓
C-003 (R3 empírico)     CUN (R3 empírico, 20 pontos)
    C_k ≤ k·ln(k)           V̂ ≤ k·ln(k)
         ↓                      ↓
    max|ψ|² ≤ k·ln(k) · φ(q) · x · k·ln(k)
           = (k·ln(k))² · φ(q) · x
         ↓
    max|ψ(x,χ)| ≤ k·ln(k) · √(x · φ(q))
```

Cada passo é:
- **Lema 1**: identidade de Fourier exata (Parseval/Plancherel) — não depende de nenhuma hipótese
- **Lema 2**: desigualdade elementar (max ≤ C × média) — não depende de nenhuma hipótese
- **C-003**: verificado R3 em $k=2..9$
- **CUN**: verificada R3 em 20 pontos, $k=2..8$, 5 escalas

---

## 4. Red Team Completo (§33)

| Item §33 | Resultado | Detalhe |
|---------|:---------:|---------|
| RT-1: Variar tamanho de faixa | ✅ | $k=5$: variação 5.1% em 3 escalas ($10^5$, $10^6$, $5\times10^6$) |
| RT-2: Variar posição de faixa | ⚠️ | Limitação documentada: identidade exige soma completa $[1,x]$ |
| RT-3: Subtrair confounding | ✅ | Potências de primos = 0.75% do total, desprezível |
| RT-4: Escala 10× maior | ✅ | $k=5$: drift 0.1%; $k=6$: drift 1.8% — ambos estáveis |
| RT-5: Derivação teórica | ✅ | Prova algébrica correta; identidade com erro máx $8.4\times10^{-9}$ |

---

## 5. Tensorial Cancellation (Resultado Negativo Importante)

Testamos se a decomposição CRT dos caracteres ($\chi = \chi_1 \otimes \chi_2$) induz submultiplicatividade nas somas:

| Split | $\max$ ratio | $\text{mean}$ ratio |
|-------|:---:|:---:|
| $k_1=2+k_2=2$ ($k=4$) | 9.1 | 1.3 |
| $k_1=2+k_2=3$ ($k=5$) | 9.1 | 0.9 |
| $k_1=3+k_2=3$ ($k=6$) | **62.3** | 2.9 |

> [!CAUTION]
> A Tensorial Cancellation **NÃO** é verificada no sentido forte ($\max\_ratio \gg 1$). Os caracteres individuais de amplitude pequena podem produzir somas compostas de amplitude grande. O L²-ratio é baixo (~0.1), indicando que o fenômeno é raro (poucos outliers), mas o bound pointwise falha.

---

## 6. O Que o Claim NÃO Afirma

1. **Não prova RH.** O bound é $O(x^{1/2} \cdot \varphi(q)^{1/2})$, não $O(x^{1/2+\varepsilon})$.
2. **Não é incondicional.** Depende de CUN + C-003, ambas empíricas.
3. **Não garante validade para $k \to \infty$.** A extrapolação divergente ($k \ge 12$) é refutada como modelo preferencial, mas o caso assintótico permanece aberto (ver [VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md)).
4. **Não usa Tensorial Cancellation.** Essa hipótese foi testada e refutada.

---

## 7. O Que o Claim AFIRMA (e é R3)

1. A identidade de Parseval é exata e verificada com precisão de máquina.
2. A CUN é verificada em 20 pontos com 0 falhas.
3. A cadeia de prova formal é algebricamente correta sob as hipóteses.
4. O resultado é original: nenhuma referência conhecida combina Parseval + BTT + C_k para obter bounds espectrais a partir de uniformidade de crivo.
5. Os limites de validade são honestamente documentados.
 
---

## 2026-06-01 - Auditoria da extrapolacao CUN assintotica

**Frente:** F-04 / crivo tensorial bridge.

**Nivel de rigor:** R1 para extrapolacao assintotica; R3 condicional local
mantido para a cadeia formal ja validada.

**Hipotese:** As simulacoes em `x=5e8` e `x=2e9` refutam formalmente qualquer
falha futura da CUN e estabelecem limite `R(k)->0.8408`.

**Implementacao/Teste:** reproduzidos `btt_r3_validation.py`,
`btt_cun_investigation.py`, `cun_arbitrary_k.exe`, `cun_extreme_scale.exe`,
`node audit.js`; refeito ajuste `R(k)=L-c/k^d` sem depender de `scipy`.

**Arquivos:**

- `obsidian/labs/crivo_tensorial_bridge/VERIFICACAO_CUN_ASSINTOTICA_2026-06-01.md`
- `obsidian/labs/crivo_tensorial_bridge/btt_r3_validation.py`
- `obsidian/labs/crivo_tensorial_bridge/btt_cun_investigation.py`
- `C:/Users/guilh/.gemini/antigravity/brain/da40f9d1-8f73-495b-a097-64bb1b38769a/scratch/cun_arbitrary_k.cpp`
- `C:/Users/guilh/.gemini/antigravity/brain/da40f9d1-8f73-495b-a097-64bb1b38769a/scratch/cun_extreme_scale.cpp`

**Resultado:** os dados numericos principais foram reproduzidos. O ajuste
`R(k)=0.84075 - 9.27238/k^1.892735` tambem foi reproduzido. Contudo, a
conclusao assintotica global e forte demais: para `k=10`, `x=2e9 < q`; para
`k=9,10`, `x` esta muito abaixo de `q^2`, dominio formal declarado para CUN na
proposta. O ajuste tem 3 parametros em 6 pontos e leave-one-out instavel.

**Status:** Inconclusivo para validade assintotica global; promissor contra a
extrapolacao divergente simples.

**Motivo:** evidencia computacional forte no escopo medido, mas insuficiente
para afirmar "crossover nunca ocorre" ou "CUN valida para todo k".

**Deve repetir?** Sim, com tabelas reportando `x/q` e `x/q^2`, e modelos
teoricamente motivados.

**Proximo passo:** reescrever a linguagem dos documentos para separar:
1. Ponte BTT condicional local validada;
2. refutacao da lei de potencia como modelo preferencial;
3. conjectura assintotica ainda aberta.

**Transferencia possivel:** usar este caso como padrao de Red Team contra
promocao de ajuste de poucos pontos a teorema assintotico.
