---
id: PRP-relatorio-final
tipo_documento: sintese.relatorio_final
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
> - **origem legada:** `obsidian/brain/propostas_arquivadas/P-003_investigacao_ecdlp_orbita/RELATORIO_FINAL.md`
> - **digest da origem:** `6f7e2c27b47d8e39…`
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
> - **verificação pendente:** corpo cita 8 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
# ECDLP Pattern Research — Relatório Final

## Resumo Executivo

**23 experimentos rigorosos** foram conduzidos para encontrar padrões exploráveis na órbita ECDLP (curva secp256k1, y²=x³+7).

**Resultado:** Estrutura algébrica rica encontrada (equação de Abel, mapa simplético, invariante cúbico), mas **nenhuma que quebre a barreira O(√n)**. TODAS as direções de pesquisa identificadas foram exaustivamente testadas e ENCERRADAS.

---

## Cronologia

| Data | Exp | Teste | Resultado |
|------|-----|-------|-----------|
| 21/05 | 1 | Períodos x(kG) mod {2,3,5,7} | ❌ Sem períodos |
| 21/05 | 2 | Autocorrelação x(kG) | ❌ Nível de ruído |
| 21/05 | 3 | Palindromia x(kG) = x((n-k)G) | ✅ Negation map |
| 21/05 | 4 | F±(x) como raízes de quadrática | ✅ 100% verificado |
| 21/05 | 5 | Discriminante Δ(x) | ✅ Sempre QR |
| 21/05 | 6 | Entropia de σ_k (sinais) | ❌ Completa |
| 21/05 | 7 | D(x) bijeção, ciclo | ✅ ord(2,n) |
| 21/05 | 8 | Roda primorial na órbita | ❌ Uniforme |
| 22/05 | 9 | Smoothness / Index Calculus | ❌ 0/500 B-smooth |
| 22/05 | 10 | Smart attack (curva anômala) | ❌ trace ≠ 1 |
| 22/05 | 11 | Log formal em F_p | ❌ Não converge |
| 22/05 | 12 | Abel equation Δ(a_k) = c_k·Δ(L_k) | ✅✅ Verificado 100% |
| 22/05 | 13 | Série telescópica de λ | ✅ Verificada |
| 22/05 | 14 | Mapa 2D completo (L,x) | ✅ Formulado |
| 24/05 | 15 | **N1: c_k vs bits de k** | ❌ Sem correlação |
| 24/05 | 16 | **N3: Jacobiano det(J)=1** | ✅✅ Prova algébrica |
| 24/05 | 17 | **N3b: Hamiltoniano** | ❌ Só tautológicos |
| 24/05 | 18 | **N2: Composição D^n** | ❌ 4^n exato, 0 cancelamento |
| 24/05 | 19 | **N4: Multi-ponto h(L_k,L_{k+1})** | ⚠️ Invariante cúbico — TAUTOLÓGICO |
| 24/05 | 20 | **N5: Análise p-ádica** | ❌ Entropia completa em todos os dígitos |
| 24/05 | 21 | **N6: Estrutura de p e n** | ❌ n primo, t≠0,1, emb.deg≈n |
| 24/05 | 22 | **N7: Invariante triplo h(L₀,L₁,L₂)** | ⚠️ Resultante de cúbicas — DERIVADO |
| 24/05 | 23 | **N8: Isogenias j=0** | ❌ CM por Z[ζ₃], só habilita GLV |

---

## Descobertas Publicáveis

### 1. Equação de Abel Discreta para ECDLP
$$\Delta(a_k) = c_k \cdot \Delta(L_k)$$

Onde:
- λ_{k+1} = -λ_k + c_k (recorrência de lambda)
- c_k = 2·Gy / (Gx - x_{k+1})
- Verificada 100% em secp256k1 (k=2..200)

### 2. Mapa Simplético det(J) = 1
O mapa ECDLP (L,x) → (c-L, L²-x-Gx) é **area-preserving**:

```
J = | 4·Gy·L/D² - 1    -2·Gy/D² |
    |       2L               -1    |

det(J) = 1 (prova algébrica)
```

Consequência: J ∈ SL(2, F_p), eigenvalues em pares recíprocos.

### 3. Motor SEA com CM-Elkies (3000× speedup)
Contagem de pontos em secp256k1 em 7.18 segundos (vs horas com Schoof básico).

---

## Barreiras Definitivas

| # | Barreira | Tipo de prova | O que impede |
|---|----------|--------------|-------------|
| B1 | c_k ⊥ k | Estatística (8 primos, χ²/n→0) | Ler k dos slopes |
| B2 | Sem invariante polinomial ≤ grau 8 | Gauss mod p | Hamiltoniano clássico |
| B3 | deg(D^n) = 4^n | Simbólica | Cancelamento algébrico |
| B4 | Translação ≠ racional em x | Teórica | Composição direta |
| B5 | H(σ_k) = log2(n) | Info-teórica | Compressão da órbita |
| B6 | h(L_k,L_{k+1}) tautológico | Algébrica | Atalho via slopes consec. |
| B7 | Dígitos p-ádicos entropia máxima | Estatística (4 primos, p^5) | Estrutura em Q_p |
| B8 | n primo, t≠0,1, k≈n | Computacional (M-R, mod exp) | Pohlig-Hellman, MOV, Smart |
| B9 | h(L₀,L₁,L₂) = resultante(C₁,C₂) | Algébrica (null space) | Atalho via 3+ slopes |
| B10 | CM por Z[ζ₃], só GLV 2× | Estrutural (j=0) | Isogenias/endomorphisms |

---

## Direções — TODAS TESTADAS E ENCERRADAS

### TESTADAS e descartadas (Exp 19-23):
1. ~~Invariantes multi-ponto~~ → h(L_k, L_{k+1}) = cúbica, TAUTOLÓGICO (eq. da curva)
2. ~~Invariantes p-ádicos~~ → Entropia completa em todos os dígitos de λ_k e c_k
3. ~~Estrutura de p~~ → n primo, t≠0,1, embedding degree ≈ n, sem fraqueza
4. ~~Invariantes 3+ slopes~~ → h(L₀,L₁,L₂) = resultante de C(L₀,L₁) e C(L₁,L₂), DERIVADO
5. ~~Isogenias j=0~~ → CM por Z[ζ₃] com condutor f de 128 bits, só habilita GLV (2×)

### secp256k1 — Dados Concretos (N6)
- **n é PRIMO** → sem Pohlig-Hellman
- **t = 432420386565659656852420866390673177327** (129 bits) → t≠0 (não supersingular), t≠1 (não anômala)
- **Embedding degree k > 24** → seguro contra MOV/Frey-Rück (para n primo, k = n-1 ≈ 2²⁵⁶)
- **n-1 = 2⁶·3·(cofator de 249 bits)**
- **c = 2³²+977 = 3³×23×79×87547** → forma especial acelera aritmética, não enfraquece ECDLP
- **ω³ ≡ 1 (mod p), λ³ ≡ 1 (mod n)** → GLV decomposition: 256-bit → 2×128-bit

### Única direção prática para Puzzle 135:
- **V58 Kangaroo + GLV + CUDA** com otimização de constantes
- O motor já resolveu Puzzle 66 em 96 min (89M j/s)
- Para Puzzle 135: ~56 anos numa GPU (precisa de ~600 GPUs por 1 mês)
- ECDLP requer O(2¹²⁸) operações de grupo — sem atalho conhecido

---

## Arquivos de Código

| Script | Experimento | Localização |
|--------|-------------|-------------|
| n1_ck_vs_bits.py | Correlação c_k vs bits | codigo/ |
| n1b_mod2_deep.py | Deep dive mod-2 | codigo/ |
| n3_jacobian.py | Jacobiano det(J)=1 | codigo/ |
| n3b_hamiltonian.py | Busca de Hamiltoniano | codigo/ |
| n3c_verify_invariant.py | Verificação tautologia | codigo/ |
| n2_composition.py | Composição D^n | codigo/ |
| n2b_rational_degree.py | Grau racional | codigo/ |
| n4_multipoint.py | Multi-ponto interpolação | codigo/ |
| n4b_verify_multipoint.py | Verificação h(L,L1) | codigo/ |
| n4c_correct_invariant.py | Análise algébrica cúbica | codigo/ |
| n5_padic.py | Análise p-ádica | codigo/ |
| n6_prime_structure.py | Estrutura secp256k1 | codigo/ |
| n7_triple_slope.py | Invariante triplo | codigo/ |
| n7b_verify_triple.py | Verificação resultante | codigo/ |
