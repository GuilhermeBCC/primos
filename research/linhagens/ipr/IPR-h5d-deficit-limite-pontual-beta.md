---
id: IPR-h5d-deficit-limite-pontual-beta
tipo_documento: investigacao.hipoteses
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5d_deficit_limite_pontual_beta.md`
> - **digest da origem:** `6077470120a83c46…`
> - **o original declara:** nada sobre status ou rigor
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exp06_deficit_triangulos.js, exp06b_configmodel_denso.js

---
# H5d — Limite pontual do déficit: δ_∞(3) tem forma fechada via configuration model (beta)

## Autor

Guilherme Farias Lima

## Status

~~Hipótese (predição registrada ANTES do experimento — §33)~~
**REFUTADA a via analítica (2026-07-17):** ambos os formulários de configuration model
(Newman esparso e Chung–Lu denso) falham para o TCG denso, em direções opostas. O déficit
empírico δ(3,n)≈0.945 permanece como achado R1 robusto. Ver desfecho no fim.

## Nível de Rigor

R1 (derivação analítica + validação contra null empírico + teste de convergência multi-escala)

## Contexto

O Exp05 mostrou que δ_graus(k,n) = N_k(TCG)/⟨N_k(null grau-preservado)⟩ é aproximadamente
invariante em n a k fixo (δ(3) ∈ [0.938, 0.952] em n=30..60), sugerindo um limite pontual
δ_∞(k). O caso k=3 (triângulos) é o menor nível com déficit e o único com fórmula analítica
conhecida para o denominador: a contagem esperada de triângulos do **configuration model**
(matching de stubs) com sequência de graus {d_i}.

## Definições

- **TCG_n:** grafo de coprimalidade em {1,…,n}, aresta i~j ⟺ gcd(i,j)=1.
- **d_i:** grau de i em TCG_n = #{j≤n, j≠i : gcd(i,j)=1}.
- **S = Σ_i d_i(d_i−1)**, **2m = Σ_i d_i** (m = nº de arestas = N_2).
- **E[T]_config = S³ / (48 m³)** (fórmula de Newman 2009 para triângulos esperados no
  configuration model, aproximação para grafos esparsos — verificar edição/página).
- **δ_config(3,n) = N_3(TCG_n) / E[T]_config.**

## Hipótese Central

Se o déficit de triângulos é uma propriedade estrutural estável (não um efeito de escala
finita), **então** (a) E[T]_config aproxima o null empírico ⟨N_3(null)⟩ do Exp04/05, e
(b) δ_config(3,n) converge para uma constante δ_∞(3) quando n→∞, **porque** tanto o
numerador (densidade de triplos coprimos → C(n,3)·A_3 do Exp03) quanto o denominador
(fórmula de graus) têm limites de densidade bem definidos.

## Predição

1. **Validação:** E[T]_config / ⟨N_3(null)⟩ ≈ 1 (±15%) em n=30..60, onde ⟨N_3(null)⟩ é o
   null empírico por double-edge swap (recomputado, 20 realizações).
2. **Convergência:** δ_config(3,n), computado analiticamente (barato) para n=50,100,200,400,800,
   estabiliza — |δ_config(3,2n) − δ_config(3,n)| decrescente, tendendo a δ_∞(3).

## Critério de Sucesso

- Validação PASSA se a razão E[T]_config/⟨N_3(null)⟩ ∈ [0.85, 1.15] nas 7 escalas.
- Convergência APOIADA se a diferença entre escalas sucessivas (dobrando n) cai
  monotonicamente abaixo de 0.01 em módulo até n=800.

## Critério de Morte da Hipótese

**Hipótese:** δ_∞(3) existe e é capturado por E[T]_config.
**Critério de morte:**
- Se E[T]_config/⟨N_3(null)⟩ sair de [0.7, 1.3] (a fórmula esparsa falha para o TCG denso):
  a via analítica via Newman está **refutada** — registrar que o null denso exige outra
  fórmula, e a validação empírica do δ_∞ fica limitada a n≤60.
- Se δ_config(3,n) **não** estabilizar (variação > 0.02 ainda em n=800, sem tendência a
  cair): o limite pontual δ_∞(3) fica **não suportado** — o déficit teria deriva lenta.
**Número máximo de tentativas antes de pivotar:** 1.
**Sinal mínimo para continuar:** razão de validação em [0.7,1.3] E variação inter-escala caindo.
**Custo estimado:** baixo (E[T]_config é O(n²); null empírico só até n=60).

## Validação Computacional

- Arquivo: `codigo/exp06_deficit_triangulos.js`
- Ground truth (§30): K4=[4,6,4,1]; ω(TCG_n)=π(n)+1; N_2(TCG_n)=m confere com Σd_i/2;
  N_3 exato reproduz Exp03/05 (n=40 → 2968; n=50 → 6106).
- Numerador N_3(TCG) e S, m: exatos, sem Monte Carlo.
- Denominador empírico: mesmo null do Exp04/05 (double-edge swap, alvo 20·m aceitos, 20 seeds),
  apenas para validar E[T]_config nas escalas n≤60.
- Resultado: `validacoes/exp06_deficit_triangulos_resultado.md` (+ `.json`)

## Red Team (antecipado)

- **Risco de artefato (fórmula esparsa em grafo denso):** o TCG tem vértice universal
  (d_1=n−1) e é denso; a fórmula de Newman assume esparsidade. Por isso a validação (1) é
  pré-condição declarada: se falhar, a derivação analítica não vale e digo isso.
- **Risco de convergência espúria:** dobrar n é o teste; reportar a sequência inteira, não só
  o último ponto. Se δ_config subir e depois descer, não é convergência limpa.
- **Originalidade:** E[T]_config é fórmula conhecida (Newman); N_3=C(n,3)A_3 tem A_3 conhecido
  (Tóth). O que é do lab é a razão δ_config(3,n) e a conjectura do limite δ_∞(3).

## Limitações

- Configuration model ≠ double-edge swap exato (permite multi-arestas/laços); a validação (1)
  mede exatamente essa diferença para o TCG.
- Convergência testada só até n=800 (analítico); não é prova de limite.

## Próximos Testes

- Se validar: derivar δ_∞(3) em forma fechada de A_3 e do limite de S³/(48m³ · C(n,3)),
  usando d_i ≈ n·φ(i)/i·(1+o(1)) e somas aritméticas conhecidas.
- Estender a k=4 (E[K4] no configuration model tem fórmula análoga, mais termos).

---

## Desfecho parte Newman (2026-07-17) — INCONCLUSIVO: fórmula esparsa inadequada ao TCG denso

Exp06 (`validacoes/exp06_deficit_triangulos_resultado.md`): a razão E[T]_config/⟨null⟩
fica em [1.01, 1.08] (dentro do gate [0.85,1.15]) **mas sobe monotonicamente** — o TCG tem
densidade de arestas constante (→6/π²≈0.61), nunca é esparso, então a fórmula de Newman
guarda viés que cresce com n. δ_config drifta para ~0.822 acompanhando o viés, enquanto o
déficit EMPÍRICO δ_emp(3,n)=N₃/⟨null⟩ é **achatado ~0.945** (n=30..60, reconfirma o Exp05).
**Critério de morte parcial atingido:** a via Newman-esparsa NÃO captura δ_∞(3).

## Predição corrigida — configuration model DENSO (registrada antes do Exp06b — §33)

Se o viés é só efeito de densidade constante (não um problema de fundo), **então** trocar a
probabilidade de aresta pela forma densa p_ij = 1 − exp(−d_i d_j/2m) — que satura em 1 para
hubs, ao contrário de d_i d_j/2m — e computar E[T]_dense = Σ_{i<j<k} p_ij p_jk p_ki = ⅙·tr(P³)
deve: (1) **remover a deriva** — E[T]_dense/⟨null⟩ ≈ 1 estável em n=30..60; (2) fazer
δ_dense(3,n)=N₃/E[T]_dense **convergir para ~0.94** (não 0.82), consistente com δ_emp.

**Critério de sucesso:** E[T]_dense/⟨null⟩ ∈ [0.95,1.05] sem deriva monotônica E
δ_dense(3,n) estabiliza em [0.92, 0.96].
**Critério de morte:** se δ_dense também divergir de δ_emp≈0.94 ou também derivar, a via
"configuration model analítico" inteira fica refutada para o TCG; medir δ_∞ só empiricamente.
**Arquivo:** `codigo/exp06b_configmodel_denso.js`.

## Desfecho parte densa (2026-07-17) — REFUTADA a via analítica inteira

Exp06b (`validacoes/exp06b_configmodel_denso_resultado.md`): a forma densa **sobre-corrigiu
na direção oposta**. E[T]_dense/⟨null⟩ ≈ 0.29 (subestima o null em ~3.4×), δ_dense → 3.0 —
longe de 0.94. **Critério de morte atingido.**

**Diagnóstico:** para densidade de arestas ρ ≈ 6/π² ≈ 0.61, a saturação p=1−exp(−μ) com
μ=d_i d_j/2m dá p ≈ 0.46, mas a probabilidade real de aresta no null é ≈ ρ ≈ 0.61 — a forma
exponencial **subconta** em grafos densos, tanto quanto Newman **superconta**. Os dois
formulários de campo médio cercam o empírico em direções opostas:

| método | E[T]/⟨null⟩ | δ resultante | erro |
|---|---:|---:|---|
| Newman esparso S³/48m³ | 1.01 → 1.08 (sobe) | → 0.82 | superestima E[T] |
| Chung–Lu 1−e^{−μ} | ≈ 0.29 (estável) | → 3.0 | subestima E[T] |
| **null empírico (swap)** | **1 (def.)** | **0.945** | referência |

**Lição:** a contagem de triângulos do null grau-preservado de um grafo **denso com vértice
universal** não é capturada por probabilidades de aresta de campo médio — as correlações
impostas pelos graus exatos (especialmente o vértice 1, presente em quase todo triângulo)
dominam. δ_∞(3) via configuration model analítico é um **beco sem saída** com as ferramentas
padrão. O achado que sobrevive: **δ_emp(3,n) ≈ 0.945, achatado e robusto em n=30..60** (R1).

**Caminhos restantes (nenhum é forma fechada barata):** (a) contagem exata de E[triângulos]
sob graus fixos — objeto combinatório difícil, sem fórmula padrão para grafo denso; (b)
extensão empírica de δ_emp por amostragem Monte Carlo de trios em nulls de n≫60 (dá mais
pontos, não forma fechada). Ver §Pedido de Intuição no LOG.
