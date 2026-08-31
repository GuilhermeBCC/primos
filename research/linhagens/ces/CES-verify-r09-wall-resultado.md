---
id: CES-verify-r09-wall-resultado
tipo_documento: avaliacao.veredito
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/curvas_elipticas_schoof/verify_r09_wall_resultado.md`
> - **digest da origem:** `62a1e2b203458f32…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: verify_r09_wall_shuffle.js

---
# Verificação do Muro R-09 (P-009 Claim 2 / C-076) — RESULTADO

> **Data:** 2026-07-17 · **Contexto:** antes de escrever a seção M₂-EC do paper de resultado negativo (O-06).
> **Pergunta:** o encerramento do Claim 2 é por *verificação* ou por *suspeita* ("parece R-09")?
> **Resposta:** ✅ **VERIFICADO** — o muro é estrutural e o mecanismo está identificado.

## Estimador em teste

C-076 (`m2_ec_logdetrend_*.cpp`): $S(X)=\sum_{p\le X} a_p/\sqrt p$, detrend em $\ln X$, e $\theta$ = expoente
de $|S(X)|\sim X^\theta$ (deveria ser $1/2$ sob GRH). P-009 reporta $\theta_{\log}=0.41$, $\theta_{\text{corr}}=0.44$.

## Verificação (mecanismo, não analogia)

**Analítico.** A variância de $S(X)$ é dominada pela **diagonal**:
$$\mathrm{Var}(S(X)) \approx \sum_{p\le X} \frac{a_p^2}{p} + \underbrace{2\sum_{p<q}\frac{a_p a_q}{\sqrt{pq}}}_{\text{off-diagonal (aqui vive a GRH)}}.$$
Por Sato-Tate, $\langle a_p^2\rangle = p$ (curva CM $d=-3$: metade inerte com $a_p=0$, metade split com $a_p^2\sim 2p$),
logo $\langle a_p^2/p\rangle \approx 1$ e $\sum_{p\le X} a_p^2/p \sim \pi(X)\sim X/\ln X$. **Essa soma de quadrados é
manifestamente invariante à ordem.** Portanto $|S(X)|\sim\sqrt{X/\ln X}=X^{1/2}/\sqrt{\ln X}$, o que dá um expoente
finito-$X$ **abaixo** de $1/2$ (o $\sqrt{\ln X}$ puxa) — **exatamente os 0.41–0.44**. Esse valor aparece **com ou sem GRH**.

**Numérico (limpo).** `verify_r09_wall_shuffle.js` — $a_p$ reais de $y^2=x^3+7$ (secp256k1), contagem de pontos:

| X | $E(X)=\sum a_p^2/p$ | $X/\ln X$ | razão |
|---|:---:|:---:|:---:|
| 2000 | 285.3 | 263.1 | 1.084 |
| 5000 | 639.7 | 587.0 | 1.090 |
| 10000 | 1184.9 | 1085.7 | 1.091 |
| 20000 | 2201.3 | 2019.5 | 1.090 |

Razão $E/(X/\ln X)\to$ constante $\approx 1.09$ → a variância **é** $O(X/\ln X)$, a escala trivial. (Sanity CM:
inertes $a_p=0$ em 1136/1136.)

**Shuffle (§27, corroborante).** Embaralhar os $a_p$ (destrói ordem/zeros, preserva marginal) dá $\theta$
estatisticamente indistinguível do real — porém o estimador $\theta$ é ruidoso na escala acessível ($2259$ primos,
$\theta_{\text{shuf}}=0.06\pm0.27$), então esta peça **corrobora** mas não é standalone. A peça decisiva é a energia diagonal acima.

## Veredito

- **O expoente $\theta\approx 0.44$ de C-076 é a assinatura da variância TRIVIAL $O(X/\ln X)$**, ordem-invariante,
  presente para qualquer sequência de média-zero limitada. **Não distingue $L(E,s)$ real de ruído sem estrutura.**
- O sinal da GRH vive nas covariâncias off-diagonais, sub-dominantes, que o expoente de M₂ + detrend **não resolve**
  (o detrend, como no R-10, faz o resíduo decair por construção).
- **É a mesma obstrução estrutural do R-09/R-10** — agora com o mecanismo verificado, não suposto.

## Consequência para o paper (O-06)

C-076 é um **resultado negativo CITÁVEL**: "o termômetro M₂ não transfere de $\zeta$ para $L(E,s)$ porque mede a
variância trivial diagonal $O(X/\ln X)$; a linha crítica em $\mathrm{Re}(s)=1$ e a ausência de drift exato subtraível
impedem isolar o sinal dos zeros" (coerente com a lição de F-02 e a obstrução de Parseval de O-06).

**NÃO entra** no paper como evidência de GRH; **entra** como obstrução documentada. A **engine sêxtupla (C-107)**
sobrevive ao encerramento — é ativo da F-02, independente do destino de C-076.
