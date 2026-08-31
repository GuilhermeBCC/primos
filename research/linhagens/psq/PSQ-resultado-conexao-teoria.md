---
id: PSQ-resultado-conexao-teoria
tipo_documento: sintese.nota_tecnica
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
> - **origem legada:** `obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_conexao_teoria.md`
> - **digest da origem:** `f357ee20c5e4ef92…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Resultado: Conexão com a Teoria Existente — C_k = O(k log k)
## Pesquisa de Guilherme Farias Lima
## Data: 14 de Maio de 2026 | Nível de Rigor: R4

---

## RESUMO: 5 Conexões Teóricas Identificadas

### 1. BGKK 2018 (JEMS) — Caudas Duplamente Exponenciais
- M(chi)/sqrt(q) converge para distribuição Phi com tails exp(-C*e^tau/tau)
- Nosso C_k é consistente com esse framework
- NOVO: nós medimos para Lambda(n) pesado, não chi(n) puro

### 2. Lamzouri 2023 — CLT para Somas Curtas de Caracteres
- Sum chi(n)/sqrt(H) → N_C(0,1) provado
- Nosso CLT é a versão "dual" (soma pesada sobre todos n)
- NOVO: aplicação a módulos primoriais (smooth), não primos

### 3. Harper 2020 — Better than Square-Root Cancellation
- sum f(n) = o(sqrt(N)) para f multiplicativa aleatória
- Nossa supressão C_k << phi(q) é este fenômeno para primoriais
- CONSISTENTE com Harper

### 4. Kowalski-Sawin 2016 — Caminhos Gaussianos
- Somas parciais convergem para processos Gaussianos
- Re(S), Im(S) independentes Gaussianos ← verificado por nós

### 5. Montgomery-Vaughan 2007 — Framework Clássico
- Large Sieve + Vaughan usados diretamente na nossa pesquisa

## O QUE É NOVO NA NOSSA PESQUISA

✅ C_k como métrica tensorial (max/avg de |S|^2)
✅ Teorema rho < 0 (identidade algébrica para Vaughan)
✅ Fórmula rho = -1/sqrt(r)
✅ nu_eff = 2 para módulos primoriais (Exp, não chi^2(k))
✅ Interpretação CRT → CLT → EVT → C_k ~ k log k

## PAPERS PARA LEITURA

1. arXiv:1410.8189 — BGKK: The frequency and structure of large character sums
2. arXiv:2009.01758 — Lamzouri: Distribution of short character sums
3. arXiv:2012.15851 — Harper: Moments of random multiplicative functions II
4. arXiv:1506.06561 — Kowalski-Sawin: Kloosterman paths
5. Granville-Soundararajan: Large character sums (JAMS 2007)
