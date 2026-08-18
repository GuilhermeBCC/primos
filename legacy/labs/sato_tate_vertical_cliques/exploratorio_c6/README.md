# Lab 22: Derivar c₆(P_p) — Formas Modulares Peso 3

> ## ⚠️ STATUS APÓS A FUSÃO (19 Jul 2026)
>
> Este era o lab autônomo `obsidian/labs/c6_paley_modular/`. Foi absorvido
> por `sato_tate_vertical_cliques/` (Escada de Paley) **com conteúdo
> byte-a-byte idêntico** — nenhum arquivo foi editado, renomeado ou
> descartado; apenas caminhos de referência foram atualizados.
>
> **Esta subárvore é EXPLORATÓRIA (R1–R2), não é evidência promovida.**
>
> | | Raiz do lab (`../`) | Esta subárvore |
> |---|---|---|
> | Método | prova formal + auditoria independente | regressão, LOOCV, busca de features |
> | Rigor | R3 para elos fechados | R1–R2, com retratações registradas |
> | Uso permitido | citar como teorema | citar como hipótese//mapa de terreno |
>
> **c₆/W₃ continua BLOQUEADO** pelos gates de
> `../teorias/preparacao_c6_w3_bloqueada.md`. A fusão **não** desbloqueia
> nada: aproxima o material, não promove seu status.
>
> **Retratações já registradas neste LOG** (ler antes de reusar qualquer
> número daqui):
> - `invH×u`, `P1_sq`, `tw_quad`, `T1²/p` — espúrios com 82 primos (eram
>   overfitting do conjunto de 56).
> - O lab `langlands_geometric_bridge` (hipótese H-002) registra que as
>   "fórmulas exatas" de $W_3$ por $_3F_2$ e por newforms de peso 3 obtidas
>   aqui eram **sobreajuste**, não identidades.
>
> Regra prática: nenhum número desta subárvore entra numa prova da raiz sem
> passar pelo protocolo R0–R4 do `../SCHEDULER_PESQUISA.md`.

> **Criado**: 30 Mai 2026
> **Objetivo**: Derivar fórmula fechada para 6-cliques no grafo de Paley
> **Hipótese**: c₆ envolverá superfícies abelianas / formas modulares peso 3
> **Dependências**: C-074 (c₄ Jacobi), C-075 (c₅ Frobenius), F-09

---

## A Escada de Langlands (verificada até c₅)

| k | c_k | Ingrediente aritmético | Peso | Verificação |
|:-:|:---:|:----------------------:|:----:|:-----------:|
| 2 | arestas | p | — | trivial |
| 3 | triângulos | p, u=a²-b² | peso 0 (Gaussiano) | ✅ |
| 4 | 4-cliques | p, u | peso 1 (Jacobi) | ✅ Evans 1981 |
| 5 | 5-cliques | p, u, Σχ(x)·aₓ² | **peso 2** (Frobenius CE) | ✅ 147 primos |
| **6** | **6-cliques** | **p, u, Frobenius, ???** | **peso 3?** | **ABERTO** |

## Metodologia

### Abordagem 1: Walsh-Hadamard estendido

Para c₆, o indicador de 6-clique tem:
- 6 vértices: 12 fatores de caráter (χ(x), χ(x-1) cada)
- C(6,2) = 15 arestas: 15 fatores de caráter (χ(xᵢ-xⱼ))
- Total: 27 fatores → 2²⁷ = 134 milhões de subconjuntos

**Mas** a edge-transitivity do Paley reduz: c₆ = |E|/15 · c₄(Γ).
Onde c₄(Γ) = 4-cliques na vizinhança comum da aresta (0,1).

c₄(Γ) requer 4 vértices × 3 fatores cada + C(4,2)=6 arestas:
- 12 + 6 = 18 fatores → 2¹⁸ = 262144 subconjuntos
- Computável!

### Abordagem 2: Computação direta e identificação de padrão

1. Computar c₆(P_p) exato via Bron-Kerbosch para p ≤ 500
2. Computar as quantidades aritméticas candidatas:
   - p, u = a²-b² (Gaussiano)
   - Σχ(x)·aₓ² (segundo momento Frobenius, usado em c₅)
   - Σχ(x)·aₓ³ (terceiro momento)
   - Σaₓ² (segundo momento puro)
   - Traços de Frobenius de superfícies abelianas
3. Fazer regressão para encontrar a fórmula

### Abordagem 3: Teórica (via classificação dos termos de caráter)

Usar a decomposição de Walsh-Hadamard como em c₅:
1. Expandir os 2¹⁸ termos
2. Identificar padrões por simetria
3. Mostrar que os termos não-polinomiais envolvem Σχ(x)·aₓ³ 
   ou somas sobre superfícies abelianas

---

## Primeiro Experimento: Computar c₆ exato

Computar c₆(P_p) por força bruta para todos os primos p ≡ 1 (mod 4) até ~500.
Armazenar junto com p, a, b, u, Σχ(x)aₓ², e testar regressão.

---

## Arquivos

| Arquivo | Descrição |
|---------|-----------|
| `README.md` | Este arquivo |
| `LOG.md` | Log de trabalho |
| `exp01_c6_bruteforce.js` | Computação exata de c₆ |
| `exp02_c6_regression.py` | Regressão para fórmula |
