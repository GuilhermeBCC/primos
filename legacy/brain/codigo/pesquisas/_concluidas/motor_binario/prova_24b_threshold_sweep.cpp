// ===================================================================
// FASE 24b: O VERDADEIRO GARGALO — Tamanho do Working Set
// ===================================================================
// A Fase 24a provou que:
// 1. PrimeState compacto (12 bytes) com LUT global é MAIS LENTO
//    porque o hot loop precisa de 2 loads + 1 MUL vs 1 load
// 2. PrimeState gordo (248 bytes) com gaps inline é mais rápido
//    POR PRIMO, mas o working set total explode
//
// Solução: Manter PrimeState gordo MAS reduzir drasticamente o
// número de primos no Medium Loop via threshold agressivo.
// Objetivo: manter o working set abaixo de 256KB (meio da L2).
//
// Descoberta do primesieve:
// - EratSmall: primos com MUITOS hits/segmento → unroll de 8 com offsets compilados
// - EratMedium: primos com POUCOS hits/segmento → sorted por wheelIndex
// 
// A chave do primesieve é que EratSmall opera em blocos de L1 (32KB),
// e EratMedium usa sieve que cabe na L2 inteira.
// ===================================================================

#include <iostream>
#include <vector>
#include <cmath>
#include <chrono>
#include <cstdio>
#include <cstdint>
#include <array>
#include <algorithm>
#include <omp.h>

using namespace std;

typedef uint64_t u64;
typedef uint32_t u32;
typedef uint16_t u16;
typedef uint8_t u8;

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

struct PrimeState {
    u64 p;
    u64 bit_index;
    u32 pattern_pos;
    u32 max_8_gaps;
    array<u32, 56> gaps; 
};

struct LargePrimeInit {
    u64 p;
    u64 bit_index;
    u32 pattern_pos;
};

struct SieveHit {
    u32 p_q;       
    u32 bit_index; 
    u32 next;      
    u8 class_id;   
    u8 pattern_pos;
};

struct MaskPrime {
    u32 num_words;
    u32 current_word_idx;
    vector<u64> pattern;
};

struct ProfileData {
    double mask_time;
    double medium_time;
    double bucket_time;
    double wall_time;
    u64 count;
    u32 n_mask;
    u32 n_medium;
    u32 n_bucket;
};

u32 global_base_gaps[EXPECTED_RESIDUES][EXPECTED_RESIDUES + 8];
u32 global_q_mult[EXPECTED_RESIDUES + 8];

void precompute_global_luts(const Wheel& wheel) {
    for (u32 c_idx = 0; c_idx < EXPECTED_RESIDUES; ++c_idx) {
        u64 c = wheel.residues[c_idx];
        for (u32 i = 0; i < EXPECTED_RESIDUES; ++i) {
            u64 current_real = c * wheel.residues[i];
            u64 next_real = c * wheel.residues[(i + 1) % EXPECTED_RESIDUES];
            if (i == EXPECTED_RESIDUES - 1) next_real += c * WHEEL_P;
            
            u64 current_idx = get_compressed_index(current_real, wheel);
            u64 next_idx = get_compressed_index(next_real, wheel);
            global_base_gaps[c_idx][i] = next_idx - current_idx;
        }
        for (u32 i = 0; i < 8; ++i) {
            global_base_gaps[c_idx][EXPECTED_RESIDUES + i] = global_base_gaps[c_idx][i];
        }
    }
    for (u32 i = 0; i < EXPECTED_RESIDUES; ++i) {
        u64 real_gap = wheel.residues[(i + 1) % EXPECTED_RESIDUES] - wheel.residues[i];
        if (i == EXPECTED_RESIDUES - 1) real_gap = WHEEL_P + wheel.residues[0] - wheel.residues[EXPECTED_RESIDUES - 1];
        global_q_mult[i] = EXPECTED_RESIDUES * real_gap;
    }
    for (u32 i = 0; i < 8; ++i) {
        global_q_mult[EXPECTED_RESIDUES + i] = global_q_mult[i];
    }
}

ProfileData count_primes(u64 limit, int num_threads, u64 bitmask_threshold, u64 bucket_threshold_val) {
    if (limit < 2) return {0,0,0,0,0,0,0,0};
    
    omp_set_num_threads(num_threads);
    auto t_start = chrono::high_resolution_clock::now();
    
    Wheel wheel = build_wheel();
    precompute_global_luts(wheel);
    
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
    
    u64 optimal_cycles = 5460; 
    u64 segment_bits_capacity = optimal_cycles * EXPECTED_RESIDUES;
    
    u64 total_count = 0;
    int chunks = 24;
    
    double global_mask_time = 0;
    double global_medium_time = 0;
    double global_bucket_time = 0;
    u32 g_n_mask = 0, g_n_medium = 0, g_n_bucket = 0;
    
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
        
        vector<MaskPrime> mask_primes;
        vector<PrimeState> medium_states;
        vector<LargePrimeInit> large_inits;
        
        for (u64 p : base_primes) {
            if (p <= 7) continue;
            if (p * p > limit_high) break; 
            
            u64 start = p * p;
            if (start < limit_low) {
                u64 rem = limit_low % p;
                start = limit_low + (rem == 0 ? 0 : p - rem);
            }
            while (gcd(start, WHEEL_P) != 1) start += p;
            
            u64 relative_start = start - limit_low;
            u64 bit_index = get_compressed_index(relative_start, wheel);
            u64 start_residue = (start / p) % WHEEL_P;
            u32 pattern_pos = wheel.residue_to_index[start_residue];
            
            if (p > bucket_threshold_val) {
                large_inits.push_back({p, bit_index, pattern_pos});
            } else if (p <= bitmask_threshold) {
                u32 num_words = 3 * p;
                u64 num_bits = num_words * 64;
                vector<u64> pattern(num_words, ~0ULL);
                u64 idx = bit_index % num_bits;
                u32 pos = pattern_pos;
                
                vector<u32> local_gaps(48);
                for (u32 j = 0; j < EXPECTED_RESIDUES; ++j) {
                    u64 current_real = p * wheel.residues[j];
                    u64 next_real = p * wheel.residues[(j + 1) % EXPECTED_RESIDUES];
                    if (j == EXPECTED_RESIDUES - 1) next_real += p * WHEEL_P; 
                    local_gaps[j] = get_compressed_index(next_real, wheel) - get_compressed_index(current_real, wheel);
                }
                
                for (int strike = 0; strike < 192; ++strike) {
                    pattern[idx >> 6] &= ~(1ULL << (idx & 63));
                    idx += local_gaps[pos++];
                    if (pos >= EXPECTED_RESIDUES) pos = 0;
                    if (idx >= num_bits) idx -= num_bits;
                }
                mask_primes.push_back({num_words, 0, move(pattern)});
            } else {
                PrimeState ps;
                ps.p = p;
                ps.bit_index = bit_index;
                ps.pattern_pos = pattern_pos;
                
                for (u32 j = 0; j < EXPECTED_RESIDUES; ++j) {
                    u64 current_real = p * wheel.residues[j];
                    u64 next_real = p * wheel.residues[(j + 1) % EXPECTED_RESIDUES];
                    if (j == EXPECTED_RESIDUES - 1) next_real += p * WHEEL_P; 
                    u64 current_idx = get_compressed_index(current_real, wheel);
                    u64 next_idx = get_compressed_index(next_real, wheel);
                    ps.gaps[j] = next_idx - current_idx;
                }
                for(int j = 0; j < 8; ++j) ps.gaps[EXPECTED_RESIDUES + j] = ps.gaps[j];
                u32 max_8 = 0;
                for(int j = 0; j < EXPECTED_RESIDUES; ++j) {
                    u32 sum = 0;
                    for(int k = 0; k < 8; ++k) sum += ps.gaps[j + k];
                    if(sum > max_8) max_8 = sum;
                }
                ps.max_8_gaps = max_8;
                
                medium_states.push_back(ps);
            }
        }
        
        if (i == 0) {
            #pragma omp critical
            {
                g_n_mask = mask_primes.size();
                g_n_medium = medium_states.size();
                g_n_bucket = large_inits.size();
            }
        }
        
        // Bucket setup
        u32 num_large = large_inits.size();
        vector<SieveHit> pool(num_large);
        vector<u32> bucket_heads(num_segments, 0xFFFFFFFF);
        
        for (u32 j = 0; j < num_large; ++j) {
            u64 b_idx = large_inits[j].bit_index;
            u32 initial_segment = b_idx / segment_bits_capacity;
            
            pool[j].p_q = large_inits[j].p / WHEEL_P;
            pool[j].class_id = wheel.residue_to_index[large_inits[j].p % WHEEL_P];
            pool[j].bit_index = b_idx % segment_bits_capacity;
            pool[j].pattern_pos = large_inits[j].pattern_pos;
            pool[j].next = 0xFFFFFFFF;
            
            if (initial_segment < num_segments) {
                pool[j].next = bucket_heads[initial_segment];
                bucket_heads[initial_segment] = j;
            }
        }
        
        u64 count = 0;
        if (limit_low == 0) {
            for (u64 p : {2ULL, 3ULL, 5ULL, 7ULL}) if (p <= limit_high) count++;
            count += mask_primes.size(); 
        }
        
        vector<u64> words;
        double loc_mask_time = 0;
        double loc_medium_time = 0;
        double loc_bucket_time = 0;
        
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
                for (u32 ri = 0; ri < EXPECTED_RESIDUES; ++ri) {
                    if (last_cycle_base + wheel.residues[ri] > range_limit) clear_bit(words, base_bit + ri);
                }
            }
            
            // ===== REGIME 1: BITMASK =====
            auto t_s1 = chrono::high_resolution_clock::now();
            
            for (auto& mp : mask_primes) {
                u32 w_idx = mp.current_word_idx;
                u32 n_words = mp.num_words;
                const u64* pat = mp.pattern.data();
                
                u64 w = 0;
                if (w_idx != 0) {
                    u32 to_end = n_words - w_idx;
                    u32 steps = min((u64)to_end, word_count);
                    for (u32 ii = 0; ii < steps; ++ii) {
                        words[w++] &= pat[w_idx++];
                    }
                    if (w_idx == n_words) w_idx = 0;
                }
                
                while (w + n_words <= word_count) {
                    for (u32 ii = 0; ii < n_words; ++ii) {
                        words[w + ii] &= pat[ii];
                    }
                    w += n_words;
                }
                
                while (w < word_count) {
                    words[w++] &= pat[w_idx++];
                }
                mp.current_word_idx = w_idx;
            }
            
            // ===== REGIME 2: MEDIUM (Fat PrimeState, unroll 8x) =====
            auto t_s2 = chrono::high_resolution_clock::now();
            
            for (auto& ps : medium_states) {
                u64 idx = ps.bit_index;
                u32 pos = ps.pattern_pos;
                const u32* gaps = ps.gaps.data();
                while (idx + ps.max_8_gaps <= current_seg_bits) {
                    #pragma GCC unroll 8
                    for (int k = 0; k < 8; ++k) {
                        words[idx >> 6] &= ~(1ULL << (idx & 63));
                        idx += gaps[pos++];
                    }
                    if (pos >= EXPECTED_RESIDUES) pos -= EXPECTED_RESIDUES;
                }
                while (idx < current_seg_bits) {
                    words[idx >> 6] &= ~(1ULL << (idx & 63));
                    idx += gaps[pos++];
                    if (pos >= EXPECTED_RESIDUES) pos -= EXPECTED_RESIDUES;
                }
                ps.bit_index = idx - current_seg_bits;
                ps.pattern_pos = pos;
            }
            
            // ===== REGIME 3: BUCKET =====
            auto t_s3 = chrono::high_resolution_clock::now();
            
            u32 curr = bucket_heads[seg];
            while (curr != 0xFFFFFFFF) {
                u32 next_in_list = pool[curr].next; 
                u64 idx = pool[curr].bit_index;
                u8 pos = pool[curr].pattern_pos;
                u32 pq = pool[curr].p_q;
                u8 cid = pool[curr].class_id;
                
                while (idx < current_seg_bits) {
                    words[idx >> 6] &= ~(1ULL << (idx & 63));
                    idx += pq * global_q_mult[pos] + global_base_gaps[cid][pos];
                    pos++;
                    if (pos == EXPECTED_RESIDUES) pos = 0;
                }
                
                u64 abs_next_idx = idx - current_seg_bits;
                u32 segments_skipped = abs_next_idx / segment_bits_capacity;
                u32 next_S = seg + 1 + segments_skipped;
                
                if (next_S < num_segments) {
                    pool[curr].bit_index = abs_next_idx % segment_bits_capacity;
                    pool[curr].pattern_pos = pos;
                    pool[curr].next = bucket_heads[next_S];
                    bucket_heads[next_S] = curr;
                }
                curr = next_in_list;
            }
            
            auto t_s4 = chrono::high_resolution_clock::now();
            
            for (u64 w : words) count += __builtin_popcountll(w);
            
            loc_mask_time += chrono::duration<double>(t_s2 - t_s1).count();
            loc_medium_time += chrono::duration<double>(t_s3 - t_s2).count();
            loc_bucket_time += chrono::duration<double>(t_s4 - t_s3).count();
        }
        total_count += count;
        
        #pragma omp atomic
        global_mask_time += loc_mask_time;
        #pragma omp atomic
        global_medium_time += loc_medium_time;
        #pragma omp atomic
        global_bucket_time += loc_bucket_time;
    }
    
    auto t_end = chrono::high_resolution_clock::now();
    
    ProfileData pd;
    pd.mask_time = global_mask_time / num_threads;
    pd.medium_time = global_medium_time / num_threads;
    pd.bucket_time = global_bucket_time / num_threads;
    pd.wall_time = chrono::duration<double>(t_end - t_start).count();
    pd.count = total_count;
    pd.n_mask = g_n_mask;
    pd.n_medium = g_n_medium;
    pd.n_bucket = g_n_bucket;
    
    return pd;
}

int main() {
    printf("=== FASE 24b: SWEEP DO BUCKET THRESHOLD ===\n");
    printf("Mantendo PrimeState gordo (248 bytes) mas variando quantos primos ficam no Medium.\n\n");
    
    u64 limit = 100000000000ULL; // 10^11
    int threads = 12;
    u64 seg_bits = 5460 * 48; // 262080
    
    // Sweep: bucket threshold values to test
    // seg_bits / N means primes with stride > seg_bits/N go to bucket
    struct TestCase {
        const char* name;
        u64 threshold;
    };
    
    TestCase tests[] = {
        {"Bucket > 24000", 24000},
        {"Bucket > 20000", 20000},
        {"Bucket > 16380", seg_bits / 16},
        {"Bucket > 14000", 14000},
        {"Bucket > 12000", 12000},
        {"Bucket > 10000", 10000},
    };
    
    for (auto& tc : tests) {
        auto pd = count_primes(limit, threads, 113, tc.threshold);
        printf("%-30s | Wall: %.4f | Med: %.4f [%4u primos, %5.0f KB] | Buck: %.4f [%5u primos]\n", 
               tc.name, pd.wall_time, pd.medium_time, 
               pd.n_medium, pd.n_medium * 248.0 / 1024.0,
               pd.bucket_time, pd.n_bucket);
        
        if (pd.count != 4118054813ULL) {
            printf("  *** VALIDATION FAILED: got %llu ***\n", pd.count);
        }
    }
    
    return 0;
}
