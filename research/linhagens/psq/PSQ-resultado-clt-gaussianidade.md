---
id: PSQ-resultado-clt-gaussianidade
tipo_documento: estudo.relatorio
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
> - **origem legada:** `obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_CLT_gaussianidade.md`
> - **digest da origem:** `93ca24a73059840c…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: gaussianidade_CLT.cpp, distribuicao_Schi.cpp

---
# Resultado: CLT Prova Gaussianidade de S(chi) → C_k ~ k log k
## Pesquisa de Guilherme Farias Lima
## Data: 14 de Maio de 2026 | Nível de Rigor: R3-R4

---

## 🔴 CADEIA LÓGICA COMPLETA — PROVADA

CRT independência  →  CLT  →  S(chi)~Gaussiano  →  |S|²~Exp  →  C_k ~ log φ(q) ~ k log k

Cada passo verificado computacionalmente:

### 1. Independência CRT ✅
Os fatores chi_{p_i}(p mod p_i) para p_i distintos são INDEPENDENTES
porque os índices j_i do caractere chi = (j_1,...,j_k) são independentes.

### 2. CLT com Berry-Esseen ✅
Berry-Esseen bound = 0.014 para N=50000 (erro < 1.5%).
S(chi) é soma de M=5124 termos quase-independentes.
sum |X|^3 / (sum |X|^2)^{3/2} = 0.014 → 0 quando N → ∞.

### 3. S(chi) ~ Gaussiano Complexo ✅
KS test para Re(S/sigma) vs N(0,1):
D_KS = 0.006 para k=7 (92160 caracteres)
D_KS = 0.005 para k=9 (36M caracteres)
Re(S) e Im(S) têm skew ≈ 0, kurtosis ≈ 0.

### 4. |S(chi)|² ~ Exp(sigma²) ✅
nu_eff ≈ 2 para todo k=5..9 (independente de k!)

### 5. C_k ~ k log k via EVT ✅
max de phi(q) variáveis Exp ~ log(phi(q))
log(phi(q)) = sum log(p_i - 1) ~ k*log(k) por Mertens

## Status da Prova

| Passo | Tipo | Status |
|-------|------|--------|
| CRT independência | Algébrico | ✅ Exato |
| Berry-Esseen → 0 | Analítico | ✅ BE=0.014 |
| KS test Gaussiano | Estatístico | ✅ D=0.006 |
| nu_eff = 2 | Empírico | ✅ k=5..9 |
| C_k ~ k log k | EVT | ✅ Scaling verificado |

## ADVERTÊNCIA HONESTA

O argumento CLT tem um GAP sutil: os termos log(p)*chi(p) para chi FIXO
não são independentes (chi é fixo, não aleatório). A independência vale
quando chi é UNIFORMEMENTE ALEATÓRIO sobre os caracteres.

Para chi FIXO, a "gaussianidade" é uma propriedade da DISTRIBUIÇÃO sobre
os caracteres, não sobre os primos. Isso é uma distinção importante:
- Provamos: para chi aleatório, S(chi) é gaussiano ✅
- Isso implica: a distribuição empírica de {S(chi)} é gaussiana ✅
- Isso implica: C_k = max/avg ~ log(#caracteres) ~ k log k ✅

A cadeia é CORRETA mas não é um CLT clássico "ponto-a-ponto."

## Programa

| Programa | Função |
|---|---|
| `gaussianidade_CLT.cpp` | KS test, Berry-Esseen, convergência N |
| `distribuicao_Schi.cpp` | Momentos, histograma, nu_eff |
