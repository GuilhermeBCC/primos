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
    u32 next;
};

struct ProfileData {
    double init_time;
    double state_time;
    double small_loop_time;
    double bucket_loop_time;
    double popcount_time;
    double wall_time;
    u64 count;
};

ProfileData count_primes_profiled(u64 limit, int num_threads, u64 threshold_factor) {
    if (limit < 2) return {0,0,0,0,0,0,0};
    
    omp_set_num_threads(num_threads);
    auto t_start = chrono::high_resolution_clock::now();
    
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
    
    auto t_init_end = chrono::high_resolution_clock::now();
    
    u64 optimal_cycles = 5461; 
    u64 segment_bits_capacity = optimal_cycles * EXPECTED_RESIDUES;
    
    u64 bucket_threshold;
    if (threshold_factor == 0) bucket_threshold = limit; // NO BUCKETS
    else bucket_threshold = (segment_bits_capacity * threshold_factor) / 4; 
    
    u64 total_count = 0;
    int chunks = 24;
    
    double global_state_time = 0;
    double global_small_time = 0;
    double global_bucket_time = 0;
    double global_pop_time = 0;
    
    #pragma omp parallel for reduction(+:total_count) schedule(dynamic, 1)
    for (int i = 0; i < chunks; ++i) {
        auto t_chunk_start = chrono::high_resolution_clock::now();
        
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
        vector<PrimeState> large_states;
        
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
            for(int j = 0; j < 8; ++j) ps.gaps[EXPECTED_RESIDUES + j] = ps.gaps[j];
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
            
            if (p > bucket_threshold) large_states.push_back(ps);
            else small_states.push_back(ps);
        }
        
        u32 num_large = large_states.size();
        vector<SieveHit> pool(num_large);
        vector<u32> bucket_heads(num_segments, 0xFFFFFFFF);
        
        for (u32 j = 0; j < num_large; ++j) {
            u64 b_idx = large_states[j].bit_index;
            u32 initial_segment = b_idx / segment_bits_capacity;
            pool[j] = {j, (u32)(b_idx % segment_bits_capacity), large_states[j].pattern_pos, 0xFFFFFFFF};
            if (initial_segment < num_segments) {
                pool[j].next = bucket_heads[initial_segment];
                bucket_heads[initial_segment] = j;
            }
        }
        
        auto t_state_end = chrono::high_resolution_clock::now();
        double loc_state_time = chrono::duration<double>(t_state_end - t_chunk_start).count();
        
        u64 count = 0;
        if (limit_low == 0) {
            for (u64 p : {2ULL, 3ULL, 5ULL, 7ULL}) if (p <= limit_high) count++;
        }
        
        vector<u64> words;
        double loc_small_time = 0;
        double loc_bucket_time = 0;
        double loc_pop_time = 0;
        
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
            
            auto t_s1 = chrono::high_resolution_clock::now();
            
            for (auto& ps : small_states) {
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
            
            auto t_s2 = chrono::high_resolution_clock::now();
            
            u32 curr = bucket_heads[seg];
            while (curr != 0xFFFFFFFF) {
                u32 next_in_list = pool[curr].next; 
                u32 p_idx = pool[curr].prime_idx;
                const u32* gaps = large_states[p_idx].gaps.data();
                u64 idx = pool[curr].bit_index;
                u32 pos = pool[curr].pattern_pos;
                do {
                    words[idx >> 6] &= ~(1ULL << (idx & 63));
                    idx += gaps[pos++];
                    if (pos >= EXPECTED_RESIDUES) pos -= EXPECTED_RESIDUES;
                } while (idx < current_seg_bits);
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
            
            auto t_s3 = chrono::high_resolution_clock::now();
            
            for (u64 w : words) count += __builtin_popcountll(w);
            
            auto t_s4 = chrono::high_resolution_clock::now();
            
            loc_small_time += chrono::duration<double>(t_s2 - t_s1).count();
            loc_bucket_time += chrono::duration<double>(t_s3 - t_s2).count();
            loc_pop_time += chrono::duration<double>(t_s4 - t_s3).count();
        }
        total_count += count;
        
        #pragma omp atomic
        global_state_time += loc_state_time;
        #pragma omp atomic
        global_small_time += loc_small_time;
        #pragma omp atomic
        global_bucket_time += loc_bucket_time;
        #pragma omp atomic
        global_pop_time += loc_pop_time;
    }
    
    auto t_end = chrono::high_resolution_clock::now();
    double wall_time = chrono::duration<double>(t_end - t_start).count();
    
    ProfileData pd;
    pd.init_time = chrono::duration<double>(t_init_end - t_start).count();
    pd.state_time = global_state_time / num_threads;
    pd.small_loop_time = global_small_time / num_threads;
    pd.bucket_loop_time = global_bucket_time / num_threads;
    pd.popcount_time = global_pop_time / num_threads;
    pd.wall_time = wall_time;
    pd.count = total_count;
    
    return pd;
}

void print_profile(string name, ProfileData pd) {
    cout << left << setw(20) << name << " | Wall: " << fixed << setprecision(4) << pd.wall_time << " s | "
         << "Small: " << pd.small_loop_time << " s | "
         << "Bucket: " << pd.bucket_loop_time << " s | "
         << "States: " << pd.state_time << " s | "
         << "Pop: " << pd.popcount_time << " s" << endl;
}

int main() {
    cout << "=== FASE 20: PERFILAMENTO INTERNO DO MOTOR EM 10^11 ===" << endl;
    cout << "Identificando onde o gargalo realmente esta e testando limiares de balde." << endl << endl;
    
    u64 limit = 100000000000ULL; // 100 Bilhoes
    int threads = 12;
    
    // threshold_factor eh um multiplicador: bucket_threshold = (segment_size * factor) / 4
    // factor = 0 -> SEM BUCKET (threshold = infinito)
    // factor = 1 -> threshold = 1/4 janela
    // factor = 2 -> threshold = 1/2 janela
    // factor = 4 -> threshold = 1 janela
    // factor = 8 -> threshold = 2 janelas
    // factor = 16 -> threshold = 4 janelas
    
    cout << "[TESTE 1: Desligando o Bucket Sieve Completamente]" << endl;
    ProfileData pd_off = count_primes_profiled(limit, threads, 0);
    print_profile("Sem Bucket", pd_off);
    
    cout << "\n[TESTE 2: Variando Limiar (Threshold) do Bucket]" << endl;
    int factors[] = {1, 2, 4, 8, 16};
    string names[] = {"Limiar: 1/4 Janela", "Limiar: 1/2 Janela", "Limiar: 1x Janela", "Limiar: 2x Janela", "Limiar: 4x Janela"};
    
    for(int i = 0; i < 5; i++) {
        ProfileData pd = count_primes_profiled(limit, threads, factors[i]);
        print_profile(names[i], pd);
    }
    
    cout << "\n[PROFILING CONCLUIDO]" << endl;
    return 0;
}
