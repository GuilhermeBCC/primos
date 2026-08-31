---
id: IPR-h5e-beta-model-core-beta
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
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5e_beta_model_core_beta.md`
> - **digest da origem:** `33d31d259d9a8ba4…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exp07_beta_model_core.js

---
# H5e — Universais exatos + modelo beta no core capturam E[T] do null denso (beta)

## Autor

Guilherme Farias Lima

## Status

~~Hipótese (predição registrada ANTES do experimento — §33)~~
**CONFIRMADA (2026-07-17) — R2.** Todos os gates pré-registrados satisfeitos; ver desfecho
no fim e `validacoes/exp07_beta_model_core_resultado.md`.

## Nível de Rigor

R1 (semi-analítico determinístico + validação contra null empírico)

## Contexto

Exp06/06b: Newman (esparso) superconta E[T] e Chung–Lu (1−e^{−μ}) subconta, cercando o
empírico δ_emp(3)≈0.945 sem capturá-lo. Diagnóstico de duas causas: (a) vértices
universais dominam triângulos e não são capturados por probabilidades independentes;
(b) densidade constante ~6/π² exige a saturação correta.

## Observação estrutural (exata, não aproximação)

Em QUALQUER grafo com a sequência de graus do TCG_n, um vértice com grau n−1 é adjacente
a todos — universal em toda realização, inclusive em todo null por double-edge swap.
No TCG_n os universais são U = {1} ∪ {primos p ∈ (n/2, n]} (único múltiplo de p ≤ n é p).
Com u = |U|, core C = V∖U (n_c = n−u vértices, m_c arestas internas — ambos fixados
pelos graus), vale **exatamente** dos dois lados (TCG e null):

    T = C(u,3) + C(u,2)·n_c + u·m_c + T_core

Só T_core é aleatório no null. O déficit de triângulos vive inteiro no core.

## Hipótese Central

Se a falha do campo médio vinha dos universais + saturação errada, **então** (i) remover
os universais exatamente e (ii) modelar o core pelo **modelo beta** (máxima entropia com
graus dados): p_ij = x_i x_j/(1+x_i x_j), com x_i resolvidos por
d'_i = Σ_{j∈C∖i} p_ij (graus do core d'_i = d_i − u), deve reproduzir ⟨T(null)⟩,
**porque** o beta-model é o limite correto de grafos uniformes com graus dados no regime
denso (Chatterjee–Diaconis–Sly 2011; β-model — referências a conferir, §17), com
correlações de arestas O(1/n).

## Predição

1. E[T]_beta = (termos exatos) + ⅙ tr(P³) satisfaz E[T]_beta/⟨T(null)⟩ ∈ [0.97, 1.03]
   em n=30..60, com desvio DIMINUINDO com n (erro O(1/n), não deriva para longe).
2. δ_beta(3,n) = N_3(TCG)/E[T]_beta fica próximo de δ_emp (|diferença| < 0.02 em n≤60)
   e converge quando n cresce (analítico até n≥800): |Δ ao dobrar n| < 0.01 no fim.
3. Bônus diagnóstico: o déficit do core δ_core = T_core(TCG)/E[T_core]_beta é MAIS forte
   (menor) que o total 0.945, pois os termos exatos (idênticos nos dois lados) diluem o déficit.

## Critério de Sucesso

(1) e (2) da predição satisfeitos → a via semi-analítica está validada e δ_∞(3) pode ser
medido em n grande sem Monte Carlo.

## Critério de Morte da Hipótese

**Critério de morte:** se E[T]_beta/⟨null⟩ sair de [0.9, 1.1] em alguma escala, ou desviar
CRESCENTEMENTE com n, a via analítica fica morta de vez (3ª falha); aceitar δ_emp≈0.945
como resultado final empírico R1 e encerrar a busca de forma fechada nesta frente.
**Número máximo de tentativas antes de pivotar:** esta é a última tentativa analítica (3ª).
**Sinal mínimo para continuar:** razão em [0.95,1.05] em ≥5 das 7 escalas sem deriva monotônica.
**Custo estimado:** baixo (solver O(n²)/iter; tr(P³) O(n³) até n~1600).

## Validação Computacional

- Arquivo: `codigo/exp07_beta_model_core.js`
- Ground truth (§30): decomposição por universais verificada EXATAMENTE contra contagem
  direta de T no TCG (n=40,50); U = {1}∪{p∈(n/2,n]} conferido por primalidade; solver beta
  com residual máx < 1e−8 e graus reproduzidos; N_3 bate Exp03/05.
- Null empírico: mesmo swap dos Exp04–06b (20 seeds), n≤60.
- Resultado: `validacoes/exp07_beta_model_core_resultado.md` (+ `.json`)

## Red Team (antecipado)

- **Solver não convergir** (MLE do β-model pode não existir para sequências extremas):
  reportar residual e abortar com status próprio — nunca usar x_i mal convergidos.
- **Acerto por sorte em k=3:** se validar, testar depois em k=4 antes de qualquer promoção.
- **Referências:** Chatterjee–Diaconis–Sly (Ann. Appl. Probab. 2011) e β-model
  (Rinaldo–Petrović–Fienberg, Ann. Statist. 2013) citadas de memória — **não verificadas
  nesta sessão**; a afirmação de precedência é incerta (§17). A validação numérica contra
  o null empírico independe das referências.

## Limitações

- Modelo beta preserva graus em ESPERANÇA no core (ensemble grand-canônico); o swap
  preserva exatos (microcanônico). Diferença esperada O(1/n) — é o que a Parte A mede.
- Correlações negativas fracas do ensemble microcanônico não são capturadas; se o erro
  residual for sistemático ~1–2%, reportar como limitação, não esconder.

## Próximos Testes

- Se validar: medir δ_∞(3) até n~1600; derivar x_i assintóticos (x_i ~ função de φ(i)/i)
  para forma fechada genuína; estender a k=4 (E[K4] = soma sobre 4-ciclos de p's — tr e
  produtos de P).
- Se morrer: aceitar δ_emp(3)≈0.945 (R1 empírico) e pivotar para DP por suporte primo.

---

## Desfecho (2026-07-17) — CONFIRMADA (R2)

Exp07 (`codigo/exp07_beta_model_core.js`) — todos os gates pré-registrados satisfeitos:

1. **Validação:** E[T]_β/⟨T(null)⟩ ∈ [1.006, 1.012] nas 7 escalas (gate: [0.97,1.03]),
   com desvio **decrescente** em n (1.0100 em n=30 → 1.0068 em n=60) — consistente com o
   erro O(1/n) grand-canônico vs microcanônico previsto.
2. **Consistência:** |δ_β − δ_emp| médio = 0.008 (gate: <0.02).
3. **Convergência analítica:** δ_β(3,n) → **0.9293** em n=1600, última variação ao dobrar
   −0.0007 (gate: <0.01). Solver com residual ≤1e−8 em todas as escalas.
4. **Decomposição exata:** T − T_core = parte determinística verificada em **140/140**
   realizações do null.
5. **Bônus previsto e confirmado:** o déficit do core é mais forte que o total
   (δ_core_emp ≈ 0.83–0.85 vs 0.945 em n≤60).

**Resultado central: δ_∞(3) ≈ 0.929** (déficit assintótico de triângulos do TCG vs
ensemble grau-preservado), mensurável analiticamente sem Monte Carlo. Fonte: coluna
δ_β da Parte B do resultado (§43).

**Observação honesta (§35):** δ_core_β ainda deriva para cima na Parte B (0.839 em n=50 →
0.888 em n=1600, +0.005 no último doubling) — o déficit *do core* não fechou sua
convergência; quem estabiliza é o *total* (a fração determinística dos universais cresce
junto). Investigar se δ_core → δ_∞(3) ou para outro limite é pergunta aberta.

**Rigor:** R2 (sinal forte, 7+6 escalas, dois métodos independentes concordando a ~1%;
não é R3 — falta prova formal ou reprodução por método verdadeiramente independente do
β-model).

**Referências VERIFICADAS (2026-07-17, via web):**
- S. Chatterjee, P. Diaconis, A. Sly, "Random graphs with a given degree sequence",
  Ann. Appl. Probab. 21(4), 1400–1435 (2011), DOI 10.1214/10-AAP728. O abstract confirma
  o uso exato feito aqui: grafos uniformes com graus dados têm limite grafônico
  identificável "que permite determinação simples de outras características, como o
  número de triângulos".
- A. Rinaldo, S. Petrović, S. E. Fienberg, "Maximum likelihood estimation in the β-model",
  Ann. Statist. 41(3), 1085–1110 (2013), DOI 10.1214/12-AOS1078 (condições de existência
  do MLE — relevante para o solver de ponto fixo usado).
- Precedência do déficit δ_∞(k) em grafos de coprimalidade: busca em 2026-07-17 não
  encontrou trabalho anterior; não encontrar não prova originalidade (§17).
