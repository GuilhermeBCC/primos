# LOG DE PESQUISA — Objetivo 1: Geração de Primos

> **Regra:** Todo agente DEVE ler este arquivo ANTES de propor qualquer otimização ou mudança arquitetural. Se a técnica já está listada aqui, NÃO reimplementar — pivotar para outra abordagem.

---

## Arquiteturas Testadas

### 1. SpokeBit (C, roda mod 8)
- **Versões:** v1 → v8 (8 iterações)
- **Melhor resultado:** spokebit_v8.c
- **Status:** ABANDONADO — superado pelo Motor Primorial
- **Lição:** Roda mod 8 é pouco compressão, mas rápida por simplicidade

### 2. WaveBit (C, roda mod 30)
- **Variantes testadas:**
  - WaveBitLUT.c — LUT para gaps
  - WaveBitAvalanche.c — Cascata algébrica
  - WaveBitMultiLevel.c — Multi-nível tiered
  - WaveBitPreSieve.c — Pre-sieve combinatorial
  - WaveBitCayleyFusionV2.c — Fusão Cayley
- **Status:** ABANDONADO — convergiu para o Motor Primorial com P₄
- **Lição:** Todas as variantes WaveBit usam técnicas do primesieve (mod 30, gaps aritméticos)

### 3. Motor Primorial V1 (C++, roda P₄=210)
- **Localização:** `pesquisas/matriz_binaria/motor_v1.cpp`
- **Artigo:** `pesquisas/matriz_binaria/motor_primorial_v2.md`
- **56 provas computacionais:** `codigo/scratch/prova_*.cpp` e `codigo/scratch/prova_*.js`
- **Melhor resultado:** 4.78s em 10¹¹ (1.60x do primesieve)

---

## Técnicas Tentadas e Resultado

### ✅ FUNCIONOU (manter)
| Técnica | Prova | Ganho | Notas |
|---------|-------|-------|-------|
| Roda P₄(210) em vez de P₆(30030) | prova_14 | 2x+ | Curva em U — P₄ é o ótimo |
| Unroll 8x do hot loop | prova_17 | +21.7% | Micro-unroll simples é eficaz |
| OpenMP com schedule(dynamic,1) | prova_15 | 6.14x em 12T | Melhor que static e guided |
| Bitmask para primos < 113 | prova_22 | Significativo | Regime 1: AND cíclico |
| Bucket autocontido com gaps por classe | prova_21 | 3.5x vs vector | Regime 3: primos grandes |
| Threshold bucket = seg/16 | prova_24b | +3.8% | Sweet spot de cache ~453KB |
| **Motor Binário: Tile AND (p≤50)** | motor_binario_v2 | **Original** | Zero aritmética, SIMD-friendly |
| **Motor Binário: Scatter 8-hits (p>50)** | motor_binario_v2 | **Original** | 8 loops com step p, sem Duff's |

### ❌ NÃO FUNCIONOU (não repetir)
| Técnica | Prova | Resultado | Por quê |
|---------|-------|-----------|---------| 
| PrimeState compacto 12 bytes | prova_24 | ≈ igual | 2 loads + 1 MUL pior que 1 load |
| Shared gaps pool (indireção) | prova_24c | -4.4% | Load extra por indireção |
| Parallel strikes (prefix sums) | prova_25 | -12% no Medium | Prefix sum overhead > ILP gain |
| Prefetch (__builtin_prefetch) | prova_23 | Neutro/pior | Padrões irregulares não se beneficiam |
| Trocar para mod 30 | prova_25b | Bugs, abandonado | **CLONE DO PRIMESIEVE** |
| Bucket com std::vector<vector> | prova_18 | 14.22s | Heap allocation é veneno |
| Roda P₆(30030) | prova_12 | Muito lento | LUT de 30030 entries explode cache |
| Roda P₅(2310) | prova_14 | Mais lento que P₄ | Curva em U |
| Motor Binário v1 (tile-only) | motor_binario_puro | 154s em 10¹⁰ | Tile sobre TODOS os primos escala O(N×π(√N)) |
| Motor Binário v6 (scatter_const template) | motor_binario_v6 | +70% mais lento | Function pointer impede inlining; call indireto > mask load |

### ⚠️ TERRITÓRIO DO PRIMESIEVE (nunca clonar)
| Técnica | Origem | Status |
|---------|--------|--------|
| Roda mod 30 com 8 bits/byte | primesieve (EratSmall.cpp) | PROIBIDO |
| Duff's device com 8 crossOff por classe | primesieve (EratSmall.cpp) | PROIBIDO |
| sievingPrime = p/30 (8 bytes/primo) | primesieve | PROIBIDO |
| `sieve[i] &= BIT_CONST` (constante compilada) | primesieve | PROIBIDO |
| Sub-segmentação L1 dentro de segmento L2 | primesieve (EratSmall vs EratMedium) | PROIBIDO |

---

## Linha de Pesquisa Original

### A. Motor Binário Puro (Máquina de 3 Engrenagens) — ✅ IMPLEMENTADO
- **v1:** `codigo/scratch/motor_binario_puro.cpp` (tile-only) — 154s em 10¹⁰
- **v2:** `codigo/scratch/motor_binario_v2.cpp` (tile + scatter) — 0.199s em 10⁹ ST (2.43x)
- **v3:** `codigo/scratch/motor_binario_v3.cpp` (fused masks + u64 tile) — 0.139s em 10⁹ ST (1.70x)
- **v4:** `codigo/scratch/motor_binario_v4.cpp` (threshold sweep) — 0.165s em 10⁹ ST
- **v5:** `codigo/scratch/motor_binario_v5.cpp` (pre-sieving por projeção) — 0.159s em 10⁹ ST
- **v6:** `codigo/scratch/motor_binario_v6.cpp` (scatter_const template) — ❌ +70% mais lento
- **v7:** `codigo/scratch/motor_binario_v7.cpp` (best-of-breed) — 0.161s em 10⁹ ST (1.96x)
- **Análise:** `pesquisas/motor_binario/analise_motor_binario.md`
- **Conclusão:** Scatter domina 77%. Limite da arquitetura ≈ 1.7-2.0x do primesieve.

### B. Matriz 2D (Giro × Casa) — NÃO EXPLORADA
- **Ideia:** Compostos = diagonais numa matriz bidimensional
- **Status:** Documentado mas NÃO implementado

### C. Escalabilidade Fractal — ✅ EXPLORADA (ZQ4)
- **Ideia:** P_k é P_{k-1} clonado p_k vezes e AND com mask_p
- **Implementação:** `codigo/scratch/zq4_mertens_bits.cpp`
- **Resultado:** Cascata P₃→P₁₀ construída. Confirma C06 (construção recursiva)
- **Conexão:** A fusão de masks (v3) É esta escalada. ZQ4 mede Mertens via popcount.

### D. Pre-sieving por Projeção Combinada — ✅ EXPLORADA (v3 + v5)
- **v3:** Masks fundidas: {7,11,13,17}→17017B. Tile 4x mais rápido.
- **v5:** Fita-mestre de 17KB clonada via memcpy. Clone=0.001s.
- **Conclusão:** presieve≤17 (17KB L1) ótimo. Scatter permanece 85%.

### E. SIMD Tile AND — NÃO EXPLORADA
- **Ideia:** Usar AVX2 `vpand` para AND de 32 bytes por instrução
- **Status:** Impacto limitado (tile é <15% do tempo total)

### F. Verificação de Mertens via Popcount (ZQ4) — ✅ RESULTADO NOVO
- **Código:** `codigo/scratch/zq4_mertens_bits.cpp`
- **Resultado:** `pesquisas/motor_binario/resultado_zq4_mertens.md`
- **O que faz:** Constrói fitas primoriais por clonagem fractal (memcpy+AND)
  e mede φ(P#)/P# usando apenas popcount — sem aritmética.
- **Convergência verificada:** ratio popcount/(e⁻ᵞ/ln P) → 1 com erro
  decrescente: 23.6% (P=5) → 5.3% (P=29). Consistente com Mertens.
- **Significado:** A fita binária É o Produto de Euler materializado.
  O popcount É a medição de φ. Conecta C06, C07, C10.
- **Gaps:** Variância cresce a cada nível (0.14→0.92). Conecta com RH.
### G. Variância dos Gaps (ZQ2) — ✅ RESULTADO NOVO
- **Código:** `codigo/scratch/cruzamento_completo.cpp`
- **Resultado:** `pesquisas/motor_binario/resultado_cruzamento_completo.md`
- **O que faz:** Mede var/mean² dos gaps entre sobreviventes em streaming
- **Descoberta:** var/mean² cresce de 0.10 a 0.32 com taxa DECRESCENTE
- **Significado:** Convergência aparente → consistente com RH (Montgomery 1973)

### H. Mertens via Scatter (ZQ3) — ✅ RESULTADO NOVO
- **Código:** `codigo/scratch/cruzamento_completo.cpp`
- **Descoberta:** scatter_cost ∝ Σ(1/p) ∝ ln(ln(N)). M_est ≈ -0.729 (estável)
- **Significado:** O custo do scatter É a constante de Mertens em hardware

### I. Primeiro Lixo (C09 × ZQ4) — ✅ RESULTADO NOVO
- **Código:** `codigo/scratch/cruzamento_completo.cpp`
- **Descoberta:** Primeiro lixo = 49 = 7² em TODOS os níveis P₄..P₁₀
- **Significado:** Confirma zona segura (C04). O quadrado do menor primo
  da base é invariante — não depende de quantos primos adicionamos.

### J. Portais nos Hits (C02 × Motor) — ✅ RESULTADO NOVO
- **Código:** `codigo/scratch/cruzamento_completo.cpp`
- **Descoberta:** Os 8 hits de cada mask = tabela de multiplicação de (Z/30Z)*
- **Significado:** Masks de primos com MESMO resíduo mod 30 são idênticas.
  Os 6 portais (1,1),(7,13),(11,11),(17,23),(19,19),(29,29) são os pares
  que geram compostos no spoke 1.

### K. Ponte Bidirecional Mat↔CS — ✅ RESULTADO NOVO
- **Código:** `codigo/scratch/ponte_mat_cs.cpp`
- **Resultado:** `pesquisas/motor_binario/resultado_ponte_mat_cs.md`
- **CS→Mat:** popcount mede γ (erro 5.4% em P₁₀), M (erro 5.8%),
  entropia da fita converge para 1.0 (= PNT codificado em bits)
- **Mat→CS:** Mertens prevê popcount/segmento com 8-10% de erro,
  harmônica prevê ops de scatter com ratio ≈ 1.01
- **Identidades verificadas via popcount:**
  - φ(P_k#)/φ(P_{k-1}#) = P_k - 1 (EXATO, 15 dígitos)
  - 3ª identidade de Mertens (convergência verificada)
  - Entropia de Shannon → 1.0 (PNT)
  - Twin-like ratio → 0.946 (repulsão entre primos)

### L. PNT ↔ Fita Binária (Mapeamento Formal) — ✅ RESULTADO NOVO
- **Código:** `codigo/scratch/pnt_fita.cpp`
- **Resultado:** `pesquisas/motor_binario/resultado_pnt_fita.md`
- **Convergência de γ:** Verificada até P₁₆₈ (primo 997). Erro absoluto |γ̂−γ| = 0.0043 (erro relativo 0.75%).
  erro×ln(P) → 0, confirmando O(1/(ln P)²). Tende a zero.
- **Dicionário:** 16 traduções PNT ↔ fita documentadas
- **θ(x):** θ(x)/x → 1 verificado (PNT via bits). θ(100000)/100000 = 0.997.
- **Insight:** γ não é criada pela fita — está embutida na estrutura dos primos.
  A fita é o microscópio. Cada AND carrega ln(1-1/p), cuja soma → -γ-ln(ln P).

---

## Contagem de Referência

| Limite | π(N) esperado | Motor V1 | Motor Binário v2 | Status |
|--------|--------------|----------|------------------|--------|
| 10⁶ | 78.498 | ✓ | ✓ | OK |
| 10⁷ | 664.579 | ✓ | ✓ | OK |
| 10⁸ | 5.761.455 | ✓ | ✓ | OK |
| 10⁹ | 50.847.534 | ✓ | ✓ (0.199s ST) | OK |
| 10¹⁰ | 455.052.511 | ✓ | ✓ (3.09s ST) | OK |
| 10¹¹ | 4.118.054.813 | ✓ (4.78s 12T) | — | OK |

---

## Organização Documental — 2026-05-08

### Reorganização de `obsidian/brain/shared/teorias`

- **Pedido:** organizar os documentos de teorias compartilhadas, reduzindo duplicidades sem remover informações.
- **Ação:** arquivos originais preservados; criadas versões canônicas versionadas:
  - `obsidian/brain/shared/teorias/organizacao_teorias_v1.md`
  - `obsidian/brain/shared/teorias/dominios_primoriais_v2.md`
  - `obsidian/brain/shared/teorias/dna_primorial_tabela4_v2.md`
  - `obsidian/brain/shared/teorias/serie_geometrica_primorial_v3.md`
- **Validação:** `obsidian/brain/shared/teorias/validar_organizacao_teorias.py`
- **Resultado numérico/documental:**
  - `tabela4.md` e `dna_primorial_tabela4.md` são duplicatas exatas por SHA-256.
  - `serie_geometrica_primorial_v3.md` preserva a exposição da v2 e a verificação computacional da v1.
  - `dominios_primoriais_v2.md` consolida `descobertas_dp.md`, `descobertas_dp2.md` e `dominios_primoriais.md`.
  - `dna_primorial_tabela4_v2.md` consolida a duplicata da Tabela 4 com `geometria_tabela4.md`.
- **Comando de validação executado:** `python3 obsidian/brain/shared/teorias/validar_organizacao_teorias.py`
- **Status:** passou sem falhas.

### Reorganização posterior: raiz canônica + legado

- **Pedido complementar:** refazer os documentos e deixar o legado em uma pasta para consulta.
- **Ação:** documentos brutos movidos para `obsidian/brain/shared/teorias/legado/2026-05-08_pre_reorganizacao/`.
- **Nova organização:** `obsidian/brain/shared/teorias/organizacao_teorias_v2.md`.
- **Raiz atual das teorias:** mantém apenas os documentos canônicos/consolidados e o validador:
  - `dominios_primoriais_v2.md`
  - `dna_primorial_tabela4_v2.md`
  - `serie_geometrica_primorial_v3.md`
  - `organizacao_teorias_v2.md`
  - `validar_organizacao_teorias.py`
- **Validação atualizada:** o script agora verifica as fontes dentro do legado e os canônicos na raiz.
- **Comando executado:** `python3 obsidian/brain/shared/teorias/validar_organizacao_teorias.py`
- **Status:** passou sem falhas.

### Extração de contribuições originais internas

- **Pedido complementar:** extrair as contribuições originais dos documentos organizados.
- **Ação:** criado `obsidian/brain/shared/teorias/contribuicoes_originais_v1.md`.
- **Validação nova:** criado `obsidian/brain/shared/teorias/validar_contribuicoes_originais.py`.
- **Conteúdo extraído:** 12 contribuições internas, incluindo:
  - sistema de coordenadas primorial mista;
  - portais de conjugação modular para compostos `30k+1`;
  - anatomia dos domínios por intrusos;
  - zona segura e Bridge;
  - bootstrap auto-suficiente;
  - construção recursiva por translação;
  - dualidade filtro × anti-filtro;
  - dependência entre colunas do DNA primorial;
  - regimes do primeiro lixo;
  - vazio como objeto combinatório;
  - frentes originais não exploradas do Motor Primorial;
  - restrições de fatoração por alinhamento de coordenadas.
- **Nota de honestidade científica:** o documento não afirma ineditismo global, apenas originalidade interna da pesquisa do Guilherme com precedência externa não verificada.
- **Comandos executados:**
  - `python3 obsidian/brain/shared/teorias/validar_contribuicoes_originais.py`
  - `python3 obsidian/brain/shared/teorias/validar_organizacao_teorias.py`
- **Status:** ambos passaram sem falhas.
