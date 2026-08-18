# Lab: Curvas Elípticas — Algoritmo de Schoof e Ressonância CM

> **Objetivo**: Implementar o algoritmo de Schoof (contagem de pontos em O(log⁵ p)) e investigar a conexão entre curvas elípticas com Multiplicação Complexa (CM), a "Lei do Ressonador" ligada a filtros primoriais, e as Funções-L associadas.
> **Status**: 🟡 Em andamento (preprint pronto para submissão; Schoof genérico incompleto)
> **Última atividade**: 24 Mai 2026 (entradas N6–N10 do log de pesquisa)

## Resumo

Lab grande e de longa duração (Frente B). Partiu da identificação empírica de uma "bifurcação mod 3" em secp256k1 (a_p=0 para p≡2 mod 3, validado 329/329), evoluiu para decomposição de Eisenstein e um motor rápido (V9) de predição de a_p sem contagem exaustiva de pontos, e culminou na "Lei do Ressonador": um fator primorial q tem excesso estatístico no tamanho do grupo N_p sse o símbolo de Legendre (D/q)=+1, onde D é o discriminante CM da curva. O algoritmo de Schoof puro (via aritmética de Frobenius em F_p[x]/ψ_ℓ(x)) foi implementado e corrigido (bug de coeficientes invertidos em ψ_4), atingindo O(log⁵p) determinístico para primos até 5×10⁷. Também explorou zeros de L(E,s) via Termômetro Espectral M₂ (θ_EC ≈ 0.894 após detrending).

## Arquivos principais

| Arquivo/Pasta | Descrição |
|---|---|
| `RESUMO.md` | Estado atual condensado: descobertas validadas (B1-B8), o que estava errado, bloqueadores |
| `LOG_PESQUISA.md` | Log cronológico completo de todas as fases (Fase 1 a 7+) |
| `COMPILADO_DESCOBERTAS.md` | 11 descobertas B1-B11 |
| `ROADMAP.md`, `SINTESE_E_PROXIMOS_PASSOS.md` | Plano de ação e revisão honesta do estado |
| `artigo/preprint_cm_resonance.tex` (+`.pdf`) | Preprint pronto sobre a Lei do Ressonador CM |
| `codigo/` | Implementações (schoof.js, hecke_ap.js, versões C++ 128-bit) |

## Estado atual

Preprint "CM Resonance" está com PDF pronto, faltando apenas o abstract para submissão ao arXiv. O algoritmo de Schoof funciona perfeitamente para secp256k1 (curva com a=0), mas para ℓ≥3 em curvas genéricas ainda cai em fallback O(p) — a verificação completa da equação de Frobenius no anel quociente permanece incompleta, o que é o principal bloqueador para escalar a criptografia real (p≈2²⁵⁶).
