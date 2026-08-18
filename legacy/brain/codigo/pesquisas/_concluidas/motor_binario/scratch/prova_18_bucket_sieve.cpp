#include <iostream>
#include <vector>
#include <cmath>
#include <chrono>
#include <iomanip>
#include <cstdint>
#include <array>
#include <omp.h>

using namespace std;

typedef uint64_t u64;
typedef uint32_t u32;

const u64 WHEEL_P = 210ULL;
const u64 EXPECTED_RESIDUES = 48ULL;

u64 gcd(u64 a, u64 b) {
    while (b != 0) { u64 t = a % b; a = b; b = t; }
    return a;
}

struct Wheel {
    vector<u32> residues;
    vector<int32_t> residue_to_index;
};

Wheel build_wheel() {
    Wheel w;
    w.residue_to_index.assign(WHEEL_P, -1);
    for (u64 r = 0; r < WHEEL_P; ++r) {
        if (gcd(r, WHEEL_P) == 1) {
            w.residue_to_index[r] = w.residues.size();
            w.residues.push_back(r);
        }
    }
    return w;
}

inline void clear_bit(vector<u64>& words, u64 bit_index) {
    words[bit_index >> 6] &= ~(1ULL << (bit_index & 63ULL));
}

u64 get_compressed_index(u64 number, const Wheel& wheel) {
    u64 cycle = number / WHEEL_P;
    u64 rem = number % WHEEL_P;
    return cycle * EXPECTED_RESIDUES + wheel.residue_to_index[rem];
}

// Array espandido para 56 elementos para permitir Unroll de 8 passos sem out-of-bounds
struct PrimeState {
    u64 p;
    u64 bit_index;
    u32 pattern_pos;
    u32 max_8_gaps;
    array<u32, 56> gaps; 
};

struct SieveHit {
    u32 prime_idx;
    u32 bit_index;
    u32 pattern_pos;
};

u64 count_primes_bucket(u64 limit, int num_threads) {
    if (limit < 2) return 0;
    
    omp_set_num_threads(num_threads);
    Wheel wheel = build_wheel();
    u64 sqrt_limit = sqrt(limit);
    
    vector<bool> is_prime(sqrt_limit + 1, true);
    is_prime[0] = is_prime[1] = false;
    vector<u64> base_primes;
    for (u64 p = 2; p <= sqrt_limit; ++p) {
        if (is_prime[p]) {
            base_primes.push_back(p);
            for (u64 m = p * p; m <= sqrt_limit; m += p) is_prime[m] = false;
        }
    }
    
    u64 total_count = 0;
    u64 optimal_cycles = 5461; // 32 KB janela
    u64 segment_bits_capacity = optimal_cycles * EXPECTED_RESIDUES;
    
    // Limite para ser considerado Primo Grande (Bucket Sieve)
    // Se o primo eh maior que a janela L1, ele pula segmentos.
    u64 bucket_threshold = segment_bits_capacity; 
    
    int chunks = 24;
    
    #pragma omp parallel for reduction(+:total_count) schedule(dynamic, 1)
    for (int i = 0; i < chunks; ++i) {
        u64 raw_low = (i * limit) / chunks;
        u64 raw_high = ((i + 1) * limit) / chunks;
        
        u64 limit_low = (raw_low / WHEEL_P) * WHEEL_P;
        if (i == 0) limit_low = 0;
        u64 limit_high = (raw_high / WHEEL_P) * WHEEL_P - 1;
        if (i == chunks - 1) limit_high = limit;
        if (limit_low >= limit_high) continue;
        
        u64 range_limit = limit_high - limit_low;
        u64 total_cycles = (range_limit / WHEEL_P) + 1;
        u64 num_segments = (total_cycles + optimal_cycles - 1) / optimal_cycles;
        
        vector<PrimeState> small_states;
        vector<PrimeState> large_states; // Serve como memoria fixa para os gaps dos grandes
        vector<vector<SieveHit>> buckets(num_segments);
        
        u32 large_prime_idx = 0;
        
        for (u64 p : base_primes) {
            if (p <= 7) continue;
            if (p * p > limit_high) break; 
            
            PrimeState ps;
            ps.p = p;
            
            for (u32 j = 0; j < EXPECTED_RESIDUES; ++j) {
                u64 current_real = p * wheel.residues[j];
                u64 next_real = p * wheel.residues[(j + 1) % EXPECTED_RESIDUES];
                if (j == EXPECTED_RESIDUES - 1) next_real += p * WHEEL_P; 
                u64 current_idx = get_compressed_index(current_real, wheel);
                u64 next_idx = get_compressed_index(next_real, wheel);
                ps.gaps[j] = next_idx - current_idx;
            }
            // Espelha os primeiros 8 para o unroll
            for(int j = 0; j < 8; ++j) {
                ps.gaps[EXPECTED_RESIDUES + j] = ps.gaps[j];
            }
            
            u32 max_8 = 0;
            for(int j = 0; j < EXPECTED_RESIDUES; ++j) {
                u32 sum = 0;
                for(int k = 0; k < 8; ++k) sum += ps.gaps[j + k];
                if(sum > max_8) max_8 = sum;
            }
            ps.max_8_gaps = max_8;
            
            u64 start = p * p;
            if (start < limit_low) {
                u64 rem = limit_low % p;
                start = limit_low + (rem == 0 ? 0 : p - rem);
            }
            while (gcd(start, WHEEL_P) != 1) start += p;
            
            u64 relative_start = start - limit_low;
            ps.bit_index = get_compressed_index(relative_start, wheel);
            u64 start_residue = (start / p) % WHEEL_P;
            ps.pattern_pos = wheel.residue_to_index[start_residue];
            
            if (p > bucket_threshold) {
                // Primo Grande -> Manda pro Bucket Sieve
                large_states.push_back(ps);
                u32 initial_segment = ps.bit_index / segment_bits_capacity;
                if (initial_segment < num_segments) {
                    buckets[initial_segment].push_back({large_prime_idx, (u32)(ps.bit_index % segment_bits_capacity), ps.pattern_pos});
                }
                large_prime_idx++;
            } else {
                // Primo Pequeno/Medio -> Fica no Hot Loop
                small_states.push_back(ps);
            }
        }
        
        u64 count = 0;
        if (limit_low == 0) {
            for (u64 p : {2ULL, 3ULL, 5ULL, 7ULL}) {
                if (p <= limit_high) count++;
            }
        }
        
        vector<u64> words;
        
        for (u64 seg = 0; seg < num_segments; ++seg) {
            u64 cycle_start = seg * optimal_cycles;
            u64 cycles_in_seg = min(optimal_cycles, total_cycles - cycle_start);
            u64 current_seg_bits = cycles_in_seg * EXPECTED_RESIDUES;
            u64 word_count = (current_seg_bits + 63) / 64;
            
            words.assign(word_count, ~0ULL);
            if (current_seg_bits & 63) words.back() &= (1ULL << (current_seg_bits & 63)) - 1;
            if (limit_low == 0 && cycle_start == 0) clear_bit(words, 0); 
            
            u64 seg_high_raw = (cycle_start + cycles_in_seg) * WHEEL_P - 1;
            if (seg_high_raw > range_limit) {
                u64 local_cycle = cycles_in_seg - 1;
                u64 base_bit = local_cycle * EXPECTED_RESIDUES;
                u64 last_cycle_base = (cycle_start + local_cycle) * WHEEL_P;
                for (u32 i = 0; i < EXPECTED_RESIDUES; ++i) {
                    if (last_cycle_base + wheel.residues[i] > range_limit) clear_bit(words, base_bit + i);
                }
            }
            
            // 1. Processar Primos Pequenos/Medios
            for (auto& ps : small_states) {
                u64 idx = ps.bit_index;
                u32 pos = ps.pattern_pos;
                const u32* gaps = ps.gaps.data();
                
                // MICRO-LIMIT UNROLL 8X (Genérico para qualquer primo pequeno/medio)
                while (idx + ps.max_8_gaps <= current_seg_bits) {
                    #pragma GCC unroll 8
                    for (int k = 0; k < 8; ++k) {
                        words[idx >> 6] &= ~(1ULL << (idx & 63));
                        idx += gaps[pos++];
                    }
                    if (pos >= EXPECTED_RESIDUES) pos -= EXPECTED_RESIDUES;
                }
                
                // Tail loop
                while (idx < current_seg_bits) {
                    words[idx >> 6] &= ~(1ULL << (idx & 63));
                    idx += gaps[pos++];
                    if (pos >= EXPECTED_RESIDUES) pos -= EXPECTED_RESIDUES;
                }
                
                ps.bit_index = idx - current_seg_bits;
                ps.pattern_pos = pos;
            }
            
            // 2. Processar Baldes (Primos Grandes)
            for (auto& hit : buckets[seg]) {
                const auto& ps = large_states[hit.prime_idx];
                const u32* gaps = ps.gaps.data();
                
                u64 idx = hit.bit_index;
                u32 pos = hit.pattern_pos;
                
                while (idx < current_seg_bits) {
                    words[idx >> 6] &= ~(1ULL << (idx & 63));
                    idx += gaps[pos++];
                    if (pos >= EXPECTED_RESIDUES) pos -= EXPECTED_RESIDUES;
                }
                
                u64 next_idx = idx - current_seg_bits;
                u32 segments_skipped = next_idx / segment_bits_capacity;
                u32 next_S = seg + 1 + segments_skipped;
                
                if (next_S < num_segments) {
                    buckets[next_S].push_back({hit.prime_idx, (u32)(next_idx % segment_bits_capacity), pos});
                }
            }
            
            for (u64 w : words) count += __builtin_popcountll(w);
        }
        total_count += count;
    }
    
    return total_count;
}

int main() {
    cout << "=== FASE 18: BUCKET SIEVE + MICRO-UNROLL 8X ===" << endl;
    
    // Teste 1: 10 Bilhoes
    u64 limit10 = 10000000000ULL; 
    cout << "\n[Limite: 10 Bilhoes (10^10)]" << endl;
    auto t0 = chrono::high_resolution_clock::now();
    u64 c10 = count_primes_bucket(limit10, 12);
    auto t1 = chrono::high_resolution_clock::now();
    cout << "Primos: " << c10 << " | Tempo: " << fixed << setprecision(4) << chrono::duration<double>(t1 - t0).count() << " s" << endl;
    
    // Teste 2: 100 Bilhoes
    u64 limit11 = 100000000000ULL; 
    cout << "\n[Limite: 100 Bilhoes (10^11)]" << endl;
    t0 = chrono::high_resolution_clock::now();
    u64 c11 = count_primes_bucket(limit11, 12);
    t1 = chrono::high_resolution_clock::now();
    cout << "Primos: " << c11 << " | Tempo: " << fixed << setprecision(4) << chrono::duration<double>(t1 - t0).count() << " s" << endl;
    
    return 0;
}
