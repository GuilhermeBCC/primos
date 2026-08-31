---
id: PRP-v58-motor-completo
tipo_documento: estudo.registro_execucao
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
> - **origem legada:** `obsidian/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/V58_MOTOR_COMPLETO.md`
> - **digest da origem:** `68a0e3602290f135…`
> - **o original declara:** *"Status**: ✅ VALIDADO — Puzzle 66 RESOLVIDO"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `referencia_primaria`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Motor V58 Kangaroo GLV — Documentação Completa

**Status**: ✅ VALIDADO — Puzzle 66 RESOLVIDO  
**Data**: 2026-05-22  
**Hardware**: NVIDIA RTX 3050 (sm_86)

---

## 1. Resultados

| Marco | Resultado | Tempo | Throughput |
|-------|-----------|-------|------------|
| Test 45-bit | ✅ `0x1390A3B1799D` VERIFIED | 3s | ~22M j/s |
| **Puzzle 66** | 🏆 `0x2832ED74F2B5E35EE` **VERIFIED** | **96 min** | **89M j/s** |

### Puzzle 66 — Detalhes da Colisão
```
 [!!!] COLLISION (Epoch 49754, 5796s) [!!!]

       Tame: endo=1 slo[0..1]=7D59CE1949BF4928 dist[0..1]=00004D4F4824E97F
       Wild: endo=1 slo[0..1]=FA2B433661E43267 dist[0..1]=000000E304A1CA52

  >>> KEY FOUND (sign=0, lambda_factor=0):
      0x000000000000000000000000000000000000000000000002832ED74F2B5E35EE <<<
       k*G == Q: VERIFIED!
```

---

## 2. Algoritmo: Pollard's Kangaroo (Rho Paralelo)

### 2.1 Princípio
Dado Q = k·G onde k ∈ [A, B), encontrar k usando passos pseudo-aleatórios.

**Duas famílias de cangurus:**
- **Tame** (domesticados): partem de ponto conhecido `start_k·G` com offset aleatório
- **Wild** (selvagens): partem de Q com offset aleatório

Quando um tame e um wild **colidem** (atingem o mesmo ponto), a diferença das distâncias acumuladas revela k.

### 2.2 Complexidade
- Total de jumps: `O(√R)` onde R = tamanho do range
- **Independente** do número de cangurus N — mais cangurus apenas dividem o trabalho
- Para Puzzle 66: R = 2^65, total ≈ 2^32.5 jumps esperados

### 2.3 Pseudocódigo
```
Para cada canguru i:
    P_i = ponto_inicial + slo_i·G  (offset aleatório)
    dist_i = 0
    
    Repetir:
        j = P_i.x mod NJ           (índice do salto, determinístico por x)
        P_i += Jump[j]              (adição de ponto EC)
        dist_i += jump_dist[j]      (acumular distância)
        
        Se P_i.x é Distinguished Point:
            Armazenar (P_i.x, tipo, slo_i, dist_i) na hash table
            Se colisão tame↔wild encontrada:
                Reconstruir k!
```

---

## 3. Técnicas de Implementação

### 3.1 Aritmética de Montgomery (mod p)

Toda aritmética de campo em `F_p` (p = primo do secp256k1) é feita em **representação de Montgomery**:
- `a_mont = a · R mod p` onde R = 2^256
- Multiplicação: `mmul(a,b) = a · b · R^{-1} mod p` — evita divisão explícita
- Redução usa a forma especial de p: `p = 2^256 - 2^32 - 977`

**Constantes pré-computadas:**
```c
R_INV = 2^{-256} mod p   // inverso de R
R2    = 2^{512} mod p     // para converter para Montgomery
```

### 3.2 Inversão Modular Batch (BATCH_K=8)

**Problema**: Cada adição de ponto EC requer `1/dx mod p`, que é cara (via Fermat: dx^{p-2}).

**Solução**: Inversão batch de Montgomery — amortiza 1 inversão sobre 8 adições:

```
Acumular: cum[0] = dx[0]
          cum[1] = cum[0] · dx[1]
          ...
          cum[7] = cum[6] · dx[7]

Uma inversão: inv_all = cum[7]^{-1}

Extrair:  inv[7] = inv_all · cum[6]
          inv_all = inv_all · dx[7]
          inv[6] = inv_all · cum[5]
          ...
```

**Resultado**: BATCH_K=4 → 57M j/s. BATCH_K=8 → **89M j/s** (+56%).

### 3.3 GLV Endomorphism (secp256k1)

secp256k1 possui **endormofismo eficiente** φ: (x,y) → (β·x, y) onde:

```
β  = 0x7ae96a2b657c0710...  (β³ ≡ 1 mod p)
λ  = 0x5363ad4cc05c30e0...  (λ³ ≡ 1 mod n, φ(P) = λ·P)
β² = β^{-1} mod p
λ² = λ^{-1} mod n
```

**Uso no Kangaroo**: cada x-coordenada tem 3 formas equivalentes:
- x, β·x, β²·x

O **canonical x** = min(x, β·x, β²·x) é usado para DPs. Isso cria 3x mais oportunidades de colisão (speedup teórico √3 ≈ 1.73x).

**Verificação implementada:**
```c
// Verificar β³ ≡ 1 (mod p):  mmul(mmul(beta, beta), beta) == R_mont
// Verificar λ³ ≡ 1 (mod n):  mmul_modN(mmul_modN(lambda, lambda), lambda) == 1
// Verificar φ(G) = λ·G:      (β·Gx, Gy) == λ·G
```

### 3.4 Distinguished Points (DP)

Um ponto P é "distinguido" se `P.x & dp_mask == 0`, onde `dp_mask = 2^dp_bits - 1`.

**Dimensionamento dinâmico:**
```
dp_bits = max(8, range_bits/2 - 2 - log2(NK))
```
- Muito baixo → hash table satura (100% fill)
- Muito alto → colisões reais passam despercebidas

| Puzzle | range_bits | dp_bits | DPs esperados | Hash fill |
|--------|-----------|---------|---------------|-----------|
| Test 45 | 44 | 8 | ~16K | 0.1% |
| Puzzle 66 | 65 | 16 | ~112K | 0.7% |
| Puzzle 135 | 134 | 25 | ~500K | 3% |

### 3.5 Hash Table GPU (Open Addressing)

```c
#define HASH_SZ 16777259u  // primo próximo de 2^24

struct DPE {
    uint8_t  state;   // 0=vazio, 1=ocupado, 2=colisão
    uint64_t xlo;     // 64 bits baixos do canonical x
    uint32_t xhi;     // 32 bits extras
    uint8_t  type;    // 0=tame, 1=wild
    uint8_t  endo;    // 0/1/2 (qual β foi usado)
    u256     slo;     // offset inicial
    u256     dist;    // distância acumulada
};
```

**Linear probing** com até 64 tentativas. Quando `state==1` e `type` difere → **colisão tame↔wild detectada!**

### 3.6 Reconstrução de Chave

Na colisão, 6 candidatos são testados (2 sinais × 3 fatores λ):

```c
for (sign = 0..1):
    candidate = sign==0 ? (tame_total - wild_total) : (wild_total - tame_total)
    for (lf = 0..2):
        cand = candidate × λ^lf mod n
        if (cand × G == Q):
            KEY FOUND!
```

**`mmul_modN`**: multiplicação modular mod n (ordem do grupo), implementada via double-and-add:
```c
u256 mmul_modN(u256 a, u256 b) {
    u256 r = {0};
    for (int i = 255; i >= 0; i--) {
        r = add_modN(r, r);          // r = 2r mod n
        if (bit(b, i)) r = add_modN(r, a);  // r += a mod n
    }
    return r;
}
```

### 3.7 Negation Map (Q Canonicalization)

Se Q.y > p/2, substituir Q por -Q e buscar n-k em vez de k:
```c
if (cmp256(&Q.y, &p_half) > 0) {
    Q.y = p - Q.y;  // usar -Q
    q_negated = 1;   // k_real = n - k_found
}
```
Isso garante que Q sempre tem y ≤ p/2, reduzindo o espaço efetivo.

### 3.8 DP Export/Import (Multi-Instância)

Para solving distribuído, cada instância exporta DPs para disco e importa DPs de outras instâncias:

```c
// Export: a cada EXPORT_INTERVAL epochs
export_dps("dp_pool/", inst_id, buffer, count);

// Import: a cada IMPORT_INTERVAL epochs  
import_dps_from_dir("dp_pool/", inst_id, d_ht);
```

---

## 4. Constantes secp256k1

```
p  = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F
n  = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
Gx = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8
β  = 0x7AE96A2B657C07106E64479EAC3434E99CF0497512F58995C1396C28719501EE
λ  = 0x5363AD4CC05C30E0A5261C028812645A122E22EA20816678DF02967C1B23BD72
```

---

## 5. Configuração GPU

```c
#define NJ        64        // número de jump points
#define HASH_SZ   16777259  // hash table size (primo ~2^24)
#define BATCH_K   8         // inversões batch
#define BLK       256       // threads por bloco
#define GRID_W    256       // blocos no grid
// NK = GRID_W * BLK * BATCH_K = 524288 cangurus
```

---

## 6. Bugs Corrigidos (V57 → V58)

| Bug | Impacto | Correção |
|-----|---------|----------|
| `mmul` em vez de `mmul_modN` na reconstrução | Chave nunca verificava | Implementar `mmul_modN` (double-and-add mod n) |
| rlo sem range mask | Cangurus saíam do espaço de busca | `rlo &= (1 << range_bits) - 1` |
| DP_BITS fixo (11) | Hash table saturava (100%) | DP_BITS dinâmico por puzzle |
| Nested `/* */` comments | Não compilava | Remover comments internos |
| NK=1M fixo | Overhead excessivo | NK escalável (64K/512K) |

---

## 7. Uso

```bash
# Compilar
nvcc -O3 -arch=sm_86 v58_kangaroo_glv.cu -o v58_kangaroo_glv.exe

# Validação rápida (3 segundos)
v58_kangaroo_glv.exe 0 dp_pool --test45

# Puzzle 66 (~96 min na RTX 3050)
v58_kangaroo_glv.exe 0 dp_pool --puzzle66

# Puzzle 135 (multi-instância)
v58_kangaroo_glv.exe 0 dp_pool_shared    # GPU 0
v58_kangaroo_glv.exe 1 dp_pool_shared    # GPU 1
```

---

## 8. Estimativas para Puzzles Maiores

| Puzzle | Range | Total Steps | Tempo (1×3050) |
|--------|-------|-------------|----------------|
| 45-bit | 2^44 | 2^22 | 3s ✅ |
| 66 | 2^65 | 2^32.5 | 96 min ✅ |
| 130 | 2^129 | 2^64.5 | ~7 anos |
| 135 | 2^134 | 2^67 | ~56 anos |

> Para Puzzle 135: requer cluster de ~100 GPUs por ~200 dias,
> ou participação em pool distribuído (Kangaroo.io, etc.)

---

## Arquivos

- [v58_kangaroo_glv.cu](v58_kangaroo_glv.cu) — Código fonte completo (~790 linhas CUDA)
- [v58_validation_report.md](v58_validation_report.md) — Relatório de validação
