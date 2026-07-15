// MOTOR BINÁRIO PURO — Máquina de 3 Engrenagens
// ============================================================
// Engrenagem 1: Domínio P₃=30 (1 byte = 8 resíduos coprimos)
// Engrenagem 2: Carimbos binários (mask de p bytes, tiled via AND)
// Engrenagem 3: Elevação quadrática (delay até p²)
//
// DIFERENCIAL: Zero aritmética no hot loop.
// O primesieve calcula: sieve[i] &= BIT; i += sp*mult+corr
// O Motor Binário faz:  AND(sieve, mask_precomputada, len)
//
// Compilar: g++ -O3 -march=native -std=c++17 motor_binario_puro.cpp -o motor_binario.exe
// ============================================================

#include <cstdio>
#include <cstdint>
#include <cstring>
#include <cmath>
#include <vector>
#include <chrono>
#include <algorithm>
using namespace std;
using u8 = uint8_t; using u32 = uint32_t; using u64 = uint64_t;

// === ENGRENAGEM 1: Domínio mod 30 ===
const int RESIDUES[8] = {1, 7, 11, 13, 17, 19, 23, 29};
int res_to_bit[30];

void init_domain() {
    memset(res_to_bit, -1, sizeof(res_to_bit));
    for (int i = 0; i < 8; i++) res_to_bit[RESIDUES[i]] = i;
}

// === ENGRENAGEM 2: Precomputar carimbo binário ===
// Para primo p coprime a 30, os compostos formam um padrão
// periódico de exatamente p bytes. Dentro desse padrão,
// exatamente 8 bits são 0 (um por classe de resíduo).
// Os outros p*8 - 8 bits ficam 1.
vector<u8> precompute_stamp(u64 p) {
    vector<u8> mask(p, 0xFF);
    for (int ci = 0; ci < 8; ci++) {
        u64 product = p * (u64)RESIDUES[ci];
        u64 byte_idx = (product / 30) % p;
        int bit = res_to_bit[product % 30];
        mask[byte_idx] &= ~(1u << bit);
    }
    return mask;
}

// === HOT LOOP: Tile AND — zero aritmética ===
// Aplica a máscara de tamanho mask_size repetidamente sobre o sieve.
// offset = alinhamento correto com a posição absoluta do segmento.
inline void tile_and(u8* __restrict__ sieve, u64 sieve_size,
                     const u8* __restrict__ mask, u64 mask_size, u64 offset) {
    u64 i = 0;
    u64 j = offset;
    // Fase 1: alinhar j até voltar a 0
    u64 remaining_in_period = mask_size - j;
    u64 phase1 = min(remaining_in_period, sieve_size);
    for (u64 k = 0; k < phase1; k++) {
        sieve[k] &= mask[j + k];
    }
    i = phase1;
    // Fase 2: tiles completos (mask_size bytes de cada vez)
    while (i + mask_size <= sieve_size) {
        for (u64 k = 0; k < mask_size; k++) {
            sieve[i + k] &= mask[k];
        }
        i += mask_size;
    }
    // Fase 3: tile parcial final
    u64 tail = sieve_size - i;
    for (u64 k = 0; k < tail; k++) {
        sieve[i + k] &= mask[k];
    }
}

// === MOTOR PRINCIPAL ===
const u32 SIEVE_SIZE = 32768; // 32KB = L1 cache

u64 count_primes_binary(u64 limit) {
    if (limit < 2) return 0;

    auto t_start = chrono::high_resolution_clock::now();

    // Gerar primos base até sqrt(limit)
    u64 sqrt_limit = (u64)sqrt((double)limit);
    vector<bool> is_prime_small(sqrt_limit + 1, true);
    is_prime_small[0] = is_prime_small[1] = false;
    vector<u64> base_primes;
    for (u64 p = 2; p <= sqrt_limit; p++) {
        if (is_prime_small[p]) {
            base_primes.push_back(p);
            for (u64 m = p * p; m <= sqrt_limit; m += p) is_prime_small[m] = false;
        }
    }

    // ENGRENAGEM 2: Precomputar carimbos para todos os primos > 5
    struct Stamp { u64 prime; vector<u8> mask; };
    vector<Stamp> stamps;
    for (u64 p : base_primes) {
        if (p <= 5) continue;
        stamps.push_back({p, precompute_stamp(p)});
    }

    double t_precomp = chrono::duration<double>(
        chrono::high_resolution_clock::now() - t_start).count();

    // Contar 2, 3, 5 manualmente (excluídos da roda)
    u64 count = 0;
    if (limit >= 2) count++;
    if (limit >= 3) count++;
    if (limit >= 5) count++;

    u64 total_bytes = limit / 30 + 1;
    u8 sieve[SIEVE_SIZE];

    auto t_sieve_start = chrono::high_resolution_clock::now();

    for (u64 seg_byte = 0; seg_byte < total_bytes; seg_byte += SIEVE_SIZE) {
        u64 seg_size = min((u64)SIEVE_SIZE, total_bytes - seg_byte);
        u64 seg_start_num = seg_byte * 30;
        u64 seg_end_num = seg_start_num + seg_size * 30 - 1;

        // ENGRENAGEM 1: Clonar molde mestre (todos 0xFF = todos candidatos)
        memset(sieve, 0xFF, seg_size);

        // Limpar bit para o número 1 (não é primo)
        if (seg_byte == 0) sieve[0] &= 0xFE;

        // Limpar bits além do limite
        if (seg_end_num > limit) {
            u64 start_clear = (limit - seg_start_num) / 30;
            for (u64 b = start_clear; b < seg_size; b++) {
                u64 base_num = seg_start_num + b * 30;
                for (int bi = 0; bi < 8; bi++) {
                    if (base_num + RESIDUES[bi] > limit)
                        sieve[b] &= ~(1u << bi);
                }
            }
        }

        // ENGRENAGEM 2+3: Aplicar carimbos com elevação
        for (auto& st : stamps) {
            u64 p = st.prime;
            u64 p2 = p * p;
            if (p2 > seg_end_num) continue;

            if (p2 > seg_start_num) {
                // ENGRENAGEM 3: p² está DENTRO deste segmento
                // Só aplicar a partir do byte que contém p²
                u64 p2_byte = p2 / 30 - seg_byte;
                u64 mask_offset = (seg_byte + p2_byte) % p;
                tile_and(sieve + p2_byte, seg_size - p2_byte,
                         st.mask.data(), p, mask_offset);
            } else {
                // p² já passou — aplicar ao segmento inteiro
                u64 offset = seg_byte % p;
                tile_and(sieve, seg_size, st.mask.data(), p, offset);
            }
        }

        // Contagem por popcount
        const u64* words = (const u64*)sieve;
        u64 nw = seg_size / 8;
        for (u64 w = 0; w < nw; w++) count += __builtin_popcountll(words[w]);
        for (u64 b = nw * 8; b < seg_size; b++) count += __builtin_popcount(sieve[b]);
    }

    auto t_end = chrono::high_resolution_clock::now();
    double wall = chrono::duration<double>(t_end - t_start).count();
    double sieve_time = chrono::duration<double>(t_end - t_sieve_start).count();

    printf("  Precomp stamps: %.4f s (%zu primes)\n", t_precomp, stamps.size());
    printf("  Sieve time:     %.4f s\n", sieve_time);
    printf("  Wall total:     %.4f s\n", wall);
    printf("  Count:          %llu\n", (unsigned long long)count);

    return count;
}

// === VALIDAÇÃO ===
struct TestCase { u64 limit; u64 expected; };
TestCase tests[] = {
    {100, 25}, {1000, 168}, {10000, 1229}, {100000, 9592},
    {1000000, 78498}, {10000000, 664579}, {100000000, 5761455},
    {1000000000, 50847534}
};

int main() {
    printf("=== MOTOR BINARIO PURO — Maquina de 3 Engrenagens ===\n");
    printf("Dominio: mod 30 (8 residuos/byte)\n");
    printf("Hot loop: tile AND puro (zero aritmetica)\n");
    printf("Segmento: %u bytes (L1 cache)\n\n", SIEVE_SIZE);

    init_domain();

    // Validação rápida
    printf("[VALIDACAO]\n");
    bool all_ok = true;
    for (auto& t : tests) {
        u64 got = count_primes_binary(t.limit);
        bool ok = (got == t.expected);
        printf("  pi(%llu) = %llu %s\n\n",
               (unsigned long long)t.limit,
               (unsigned long long)got,
               ok ? "OK" : "FAIL!");
        all_ok = all_ok && ok;
        if (!ok) break;
    }

    if (all_ok) {
        printf("[VALIDACAO OK — todos os testes passaram]\n\n");
        printf("[BENCHMARK 10^9]\n");
        count_primes_binary(1000000000ULL);
        printf("\n[BENCHMARK 10^10]\n");
        count_primes_binary(10000000000ULL);
    } else {
        printf("[VALIDACAO FALHOU — corrigir antes de benchmark]\n");
    }

    return 0;
}
