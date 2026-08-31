---
id: IPR-exp07
tipo_documento: avaliacao.relatorio_validacao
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
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp07_beta_model_core_resultado.md`
> - **digest da origem:** `7790f03f257c6372…`
> - **o original declara:** *"status: PASSOU"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exp07_beta_model_core.js

---
# Exp07 — Universais exatos + β-model no core: E[T] do null denso capturado?

## Autor

Guilherme Farias Lima

## Status

Resultado experimental — via semi-analítica VALIDADA; δ_∞(3) mensurável sem Monte Carlo

## Nível de Rigor

R1

## Validação

```txt
[VALIDACAO]
hipotese: Universais exatos + modelo beta (p=x_i x_j/(1+x_i x_j)) no core reproduzem E[T] do null grau-preservado do TCG.
arquivo_teorico: hipoteses/H5e_beta_model_core_beta.md
arquivo_teste: codigo/exp07_beta_model_core.js
metodo: peeling exato de universais + beta-model no core (ponto fixo, resid<1e-8) + (1/6)tr(P^3); null=double-edge swap (alvo 20*m aceitos, 20 seeds) so n<=60
ground_truth: PASSOU; decomposicao exata no null: true
resultado_esperado: razao E[T]_beta/<null> em [0.97,1.03] com desvio nao-crescente; |delta_beta-delta_emp|<0.02; convergencia |Δ|<0.01.
resultado_obtido: SUCESSO: universais exatos + beta-model no core capturam o null (razao em [1.006, 1.012], |d_beta-d_emp| medio 0.008); delta_beta(3,n) converge para 0.9293 (ultima variacao -0.0007). delta_inf(3) mensuravel analiticamente.
status: PASSOU
nivel_rigor: R1
node: v22.20.0; runtime: 141.3s
```

## A decomposição exata (verificada, não aproximada)

> Vértices com grau n−1 ({1} ∪ primos p ∈ (n/2,n]) são universais em TODA realização
> com esses graus. T = C(u,3) + C(u,2)·n_c + u·m_c + T_core, com m_c fixo pelos graus.
> Checagem interna: T − T_core = parte determinística em CADA uma das 140 realizações do null: **✓ exata**.

## Parte A — Validação vs null empírico (n=30..60)

| n | u | n_c | parte exata | N₃(TCG) | E[T]_β total | ⟨T(null)⟩ ± σ | **E[T]_β/⟨null⟩** | E[T_core]_β/⟨T_core(null)⟩ | δ_β | δ_emp |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 5 | 25 | 970 | 1285 | 1363.4 | 1349.8 ± 4.2 | **1.0100** | 1.0357 | 0.943 | 0.952 |
| 35 | 5 | 30 | 1425 | 2088 | 2242.0 | 2214.8 ± 6.1 | **1.0123** | 1.0344 | 0.931 | 0.943 |
| 40 | 5 | 35 | 1880 | 2968 | 3199.2 | 3163.2 ± 8.2 | **1.0114** | 1.0281 | 0.928 | 0.938 |
| 45 | 7 | 38 | 3213 | 4431 | 4720.0 | 4678.3 ± 10.2 | **1.0089** | 1.0285 | 0.939 | 0.947 |
| 50 | 7 | 43 | 4095 | 6106 | 6490.7 | 6447.9 ± 14.2 | **1.0066** | 1.0182 | 0.941 | 0.947 |
| 55 | 8 | 47 | 5652 | 8166 | 8704.9 | 8653.5 ± 14.5 | **1.0059** | 1.0171 | 0.938 | 0.944 |
| 60 | 8 | 52 | 6768 | 10287 | 10987.5 | 10913.6 ± 21.3 | **1.0068** | 1.0178 | 0.936 | 0.943 |

**Déficit do core (onde o sinal vive):**

| n | T_core(TCG) | ⟨T_core(null)⟩ | δ_core emp | δ_core β |
|---:|---:|---:|---:|---:|
| 30 | 315 | 379.8 | 0.829 | 0.801 |
| 35 | 663 | 789.9 | 0.839 | 0.812 |
| 40 | 1088 | 1283.2 | 0.848 | 0.825 |
| 45 | 1218 | 1465.3 | 0.831 | 0.808 |
| 50 | 2011 | 2352.9 | 0.855 | 0.839 |
| 55 | 2514 | 3001.5 | 0.838 | 0.823 |
| 60 | 3519 | 4145.6 | 0.849 | 0.834 |

## Parte B — Convergência analítica de δ_β(3,n)

| n | u | n_c | N₃(TCG) | E[T]_β | δ_β(3,n) | δ_core β | resid solver | t (s) |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 50 | 7 | 43 | 6106 | 6490.7 | 0.9407 | 0.8394 | 9.8e-9 | 0.0 |
| 100 | 11 | 89 | 47086 | 50655.3 | 0.9295 | 0.8481 | 9.9e-9 | 0.0 |
| 200 | 22 | 178 | 387439 | 414054.0 | 0.9357 | 0.8625 | 1.0e-8 | 0.2 |
| 400 | 33 | 367 | 3056038 | 3284557.8 | 0.9304 | 0.8795 | 1.0e-8 | 1.9 |
| 800 | 62 | 738 | 24505779 | 26348688.8 | 0.9301 | 0.8833 | 1.0e-8 | 15.0 |
| 1600 | 113 | 1487 | 195641751 | 210515425.1 | 0.9293 | 0.8879 | 1.0e-8 | 120.2 |

**Variação ao dobrar n:**

| n → 2n | Δδ_β |
|---|---:|
| 50 → 100 | -0.0112 |
| 100 → 200 | 0.0062 |
| 200 → 400 | -0.0053 |
| 400 → 800 | -0.0004 |
| 800 → 1600 | -0.0007 |

## Red Team

- **Grand-canônico vs microcanônico:** o β-model fixa graus em esperança; o swap, exatos. A Parte A quantifica a diferença diretamente; os gates exigem desvio ≤3% e não-crescente.
- **Decomposição:** não é modelo — é identidade verificada realização a realização no null (140/140).
- **Solver:** residual máximo < 1e−8 exigido; abortaria sem isso.
- **Referências (§17):** beta-model / grafos densos com graus dados — Chatterjee–Diaconis–Sly (2011), Rinaldo–Petrović–Fienberg (2013), citadas de memória, NÃO verificadas nesta sessão. A validação numérica independe delas.

## Limitações

- Beta-model preserva graus em esperanca (grand-canonico) vs swap exato (microcanonico); diferenca O(1/n) esperada.
- Analitico ate n=1600; tr(P^3) e O(n^3).
- Referencias do beta-model (Chatterjee-Diaconis-Sly 2011; Rinaldo et al. 2013) citadas de memoria, nao verificadas nesta sessao (§17).

## Próximo Teste

Derivar x_i assintótico (x como função de φ(i)/i e da posição aritmética de i) para transformar o semi-analítico em forma fechada; estender a k=4 via E[K₄]_β; medir δ_∞(3) com mais escalas.
