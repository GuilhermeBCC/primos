---
id: IPR-exp06b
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
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp06b_configmodel_denso_resultado.md`
> - **digest da origem:** `fc229ce0951a035e…`
> - **o original declara:** *"status: REFUTADO"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `refutado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exp06b_configmodel_denso.js

---
# Exp06b — Configuration model DENSO: δ_dense(3,n) resolve o viés de Newman?

## Autor

Guilherme Farias Lima

## Status

Resultado experimental — configuration model analítico refutado para o TCG denso

## Nível de Rigor

R1

## Validação

```txt
[VALIDACAO]
hipotese: A forma densa p_ij=1-exp(-d_i d_j/2m) remove o vies de Newman e da delta_dense(3,n)->~0.94.
arquivo_teorico: hipoteses/H5d_deficit_limite_pontual_beta.md
arquivo_teste: codigo/exp06b_configmodel_denso.js
metodo: E[T]_dense=(1/6)tr(P^3), P_ij=1-exp(-d_i d_j/2m); N_3 exato; null=double-edge swap (alvo 20*m aceitos, 20 seeds) so n<=60
ground_truth: PASSOU
resultado_esperado: E[T]_dense/<null> em [0.95,1.05] sem deriva; delta_dense(3,n) converge em [0.92,0.96], ~delta_emp.
resultado_obtido: a forma densa NAO resolve: E/null=[0.289,0.300] (deriva 0.011), delta_dense->3.006 vs delta_emp 0.945. Via configuration model analitico refutada para o TCG; medir delta_inf so empiricamente.
status: REFUTADO
nivel_rigor: R1
node: v22.20.0; runtime: 4.2s
```

## Parte A — Validação vs null empírico (p_ij = 1 − exp(−d_i d_j/2m))

| n | m | N₃(TCG) | E[T]_dense | ⟨N₃(null)⟩ ± σ | E[T]/⟨null⟩ | δ_dense=N₃/E[T] | δ_emp=N₃/⟨null⟩ |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 277 | 1285 | 389.5 | 1349.8 ± 4.2 | 0.289 | 3.299 | 0.952 |
| 35 | 383 | 2088 | 652.1 | 2214.8 ± 6.1 | 0.294 | 3.202 | 0.943 |
| 40 | 489 | 2968 | 940.6 | 3163.2 ± 8.2 | 0.297 | 3.155 | 0.938 |
| 45 | 627 | 4431 | 1387.9 | 4678.3 ± 10.2 | 0.297 | 3.193 | 0.947 |
| 50 | 773 | 6106 | 1912.0 | 6447.9 ± 14.2 | 0.297 | 3.193 | 0.947 |
| 55 | 939 | 8166 | 2583.6 | 8653.5 ± 14.5 | 0.299 | 3.161 | 0.944 |
| 60 | 1101 | 10287 | 3274.6 | 10913.6 ± 21.3 | 0.300 | 3.141 | 0.943 |

**Deriva de E[T]/⟨null⟩:** 0.011 (estável ✓); banda [0.95,1.05]: ✗.

> Comparar com o Exp06 (Newman esparso), onde a razão subia 1.013→1.075. A saturação exp(·) corrige o excesso de contagem nos hubs (vértice 1 e primos), onde d_i d_j/2m ≳ 1.

## Parte B — Convergência analítica de δ_dense(3,n)

| n | m | N₃(TCG) | E[T]_dense | δ_dense(3,n) | t (s) |
|---:|---:|---:|---:|---:|---:|
| 50 | 773 | 6106 | 1912.0 | 3.1934 | 0.0 |
| 100 | 3043 | 47086 | 15402.6 | 3.0570 | 0.0 |
| 200 | 12231 | 387439 | 126612.3 | 3.0600 | 0.0 |
| 400 | 48677 | 3056038 | 1013539.2 | 3.0152 | 0.1 |
| 800 | 194749 | 24505779 | 8151500.9 | 3.0063 | 0.4 |

**Variação ao dobrar n:**

| n → 2n | Δδ_dense |
|---|---:|
| 50 → 100 | -0.1364 |
| 100 → 200 | 0.0030 |
| 200 → 400 | -0.0448 |
| 400 → 800 | -0.0089 |

**Limite numérico:** δ_dense → 3.006 (alvo [0.92,0.96]: ✗); déficit empírico médio 0.945.

## Red Team

- **Chung-Lu ≠ swap exato:** preserva grau esperado, não exato; a Parte A mede a diferença diretamente contra o swap.
- **Escolha de saturação:** p=1−exp(−μ) vs min(1,μ) diferem em O(μ²) para μ grande; ambas removem o excesso dos hubs. Reportado qual foi usada.
- **Sem seleção:** limiares (banda, alvo, convergência) declarados na predição corrigida da H5d antes de rodar.

## Limitações

- Chung-Lu preserva grau ESPERADO, nao exato (o swap preserva exato); a parte A mede a diferenca.
- Convergencia analitica ate n=800 (tr(P^3) e O(n^3)).
- p_ij=1-exp(-.) e uma escolha; outras saturacoes (min(1,.)) dariam valores proximos mas nao identicos.

## Próximo Teste

Abandonar a via analítica e medir δ_∞(3) por amostragem Monte Carlo de trios sobre nulls de n≫60.
