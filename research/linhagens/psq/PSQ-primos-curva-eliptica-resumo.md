---
id: PSQ-primos-curva-eliptica-resumo
tipo_documento: operacao.estado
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
> - **origem legada:** `obsidian/brain/pesquisas/primos_curva_eliptica/RESUMO.md`
> - **digest da origem:** `6fef54fa1efe7ceb…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema

---
# Curvas Elípticas CM — Resumo & Próximos Passos

> **Frente B** | **Status:** Schoof ✅ | Zeros L(E,s) ✅ | Preprint PDF pronto

---

## Estado Atual

### O que está CORRETO (validado)
| # | Descoberta | Verificação |
|---|------------|:-----------:|
| B1 | **Bifurcação mod 3**: p≡2(mod 3) ⟹ a_p=0 (100%) | 329/329 ✅ |
| B2 | **Decomposição de Eisenstein**: p = s²+st+t² | 329/329 ✅ |
| B3 | **3 vias de |a_p|**: {2s+t, s+2t, t-s} | 329/329 ✅ |
| B4 | Algoritmo V9: a_p sem contar pontos, 99.7% | 6 curvas ✅ |
| B5 | **Lei do Ressonador**: q|N_p com excesso ⟺ (d/q)=+1 | 16 discs ✅ |
| B6 | Universalidade: filtro depende SÓ do discriminante | 8 discs h>1 ✅ |
| B7 | L(E,1) ≈ 1.53 ≠ 0 → rank 0 (BSD) | 78.498 primos ✅ |
| B8 | Distribuição U-shape (CM), não Sato-Tate | 39.231 primos ✅ |
| B9 | **Zeros de L(E,s)**: 16/16 zeros exatos reproduzidos na linha crítica | 12528.a1 ✅ |

### O que estava ERRADO (corrigido)
- ❌ Caráter "sêxtuplo" nunca funcionou — decoração
- ❌ Roda mod 210 NÃO determina regra de seleção
- ❌ Roda Quadrática (s mod 7, t mod 7) NÃO determina
- ❌ Sinal de a_p NÃO tem viés por spoke

### Schoof.js — COMPLETO ✅
- Aritmética em Fp[x]/(ψ_ℓ) **pronta** (PolyFp, addPoints, dblPoint, mulPoint)
- Para ℓ≥3: **fallback removido**. O algoritmo agora opera puramente via polinômios O(log⁵ p).
- Equação de Frobenius φ²(P) + [q mod ℓ]P = [t]φ(P) **100% verificada** no anel quociente sem falhas.

**8 arquivos** + artigo/ + schoof.js (460 linhas) + hecke_ap.js + schoof_audit.js

## Próximos Passos

| # | Ação | Prioridade | Esforço |
|:-:|------|:----------:|:-------:|
| 1 | **Submeter preprint CM Resonance ao arXiv** — PDF pronto, falta abstract | 🥇 | 30 min |
| 2 | ~~**Completar Schoof**: implementar verificação de Frobenius para ℓ≥3 no anel Fp[x]/(ψ_ℓ)~~ | ✅ | Concluído |
| 3 | ~~**Zeros de L(E,s)** × Termômetro M₂ — cálculo nativo C++ com Transformada Mellin~~ | ✅ | Concluído |
| 4 | **Implementar Caráter Cúbico** em Z[ω] para prever a_p sem contar pontos | 🥈 | 1 sessão |
| 5 | Estudar variação de B (1,2,...,7) na redistribuição das regras | 🥉 | exploratório |

## Bloqueadores

- NENHUM bloqueador técnico ativo.
- Preprint pronto — submissão é simples.

## Arquivos-chave
- `COMPILADO_DESCOBERTAS.md` — 11 descobertas B1-B11
- `SINTESE_E_PROXIMOS_PASSOS.md` — revisão honesta
- `ROADMAP.md` — plano de ação e dicionário EC↔primoriais
- `schoof.js` — implementação completa (460 linhas)
- `hecke_ap.js` — eigenvalues de Hecke
- `artigo/` — preprint LaTeX
- `zeros_LE_v10.cpp` — motor de produção: zeros de L(E,s) via Mellin
- `schoof_fast.cpp` — Schoof C++ com perfis multi-curva
- `m2_schoof.cpp` — Termômetro Espectral M₂ via Schoof
- `R3_ZEROS_LE_12528a1.md` — Validação R3 dos zeros de L(E,s) (aprovada)
