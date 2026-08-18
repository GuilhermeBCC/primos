#include <iostream>
#include <vector>
#include <cmath>
#include <chrono>
#include <iomanip>
#include <cstdint>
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
    vector<u32> gaps; 
};

u64 process_block(u64 limit_low, u64 limit_high, const vector<u64>& base_primes, const Wheel& wheel, u64 cycles_per_segment) {
    if (limit_low >= limit_high) return 0;
    
    vector<PrimeState> states;
    for (u64 p : base_primes) {
        if (p <= 7) continue;
        if (p * p > limit_high) break; 
        
        PrimeState ps;
        ps.p = p;
        ps.gaps.resize(EXPECTED_RESIDUES);
        
        for (u32 i = 0; i < EXPECTED_RESIDUES; ++i) {
            u64 current_real = p * wheel.residues[i];
            u64 next_real = p * wheel.residues[(i + 1) % EXPECTED_RESIDUES];
            if (i == EXPECTED_RESIDUES - 1) {
                next_real += p * WHEEL_P; 
            }
            u64 current_idx = get_compressed_index(current_real, wheel);
            u64 next_idx = get_compressed_index(next_real, wheel);
            ps.gaps[i] = next_idx - current_idx;
        }
        
        u64 start = p * p;
        if (start < limit_low) {
            u64 rem = limit_low % p;
            start = limit_low + (rem == 0 ? 0 : p - rem);
        }
        
        while (gcd(start, WHEEL_P) != 1) {
            start += p;
        }
        
        u64 relative_start = start - limit_low;
        ps.bit_index = get_compressed_index(relative_start, wheel);
        
        u64 start_residue = (start / p) % WHEEL_P;
        ps.pattern_pos = wheel.residue_to_index[start_residue];
        
        states.push_back(ps);
    }
    
    u64 count = 0;
    if (limit_low == 0) {
        for (u64 p : {2ULL, 3ULL, 5ULL, 7ULL}) {
            if (p <= limit_high) count++;
        }
    }
    
    u64 range_limit = limit_high - limit_low;
    u64 total_cycles = (range_limit / WHEEL_P) + 1;
    vector<u64> words;
    
    for (u64 cycle_start = 0; cycle_start < total_cycles; cycle_start += cycles_per_segment) {
        u64 cycles_in_seg = min(cycles_per_segment, total_cycles - cycle_start);
        u64 current_seg_bits = cycles_in_seg * EXPECTED_RESIDUES;
        u64 word_count = (current_seg_bits + 63) / 64;
        
        words.assign(word_count, ~0ULL);
        if (current_seg_bits & 63) {
            words.back() &= (1ULL << (current_seg_bits & 63)) - 1;
        }
        if (limit_low == 0 && cycle_start == 0) clear_bit(words, 0); 
        
        u64 seg_high_raw = (cycle_start + cycles_in_seg) * WHEEL_P - 1;
        if (seg_high_raw > range_limit) {
            u64 local_cycle = cycles_in_seg - 1;
            u64 base_bit = local_cycle * EXPECTED_RESIDUES;
            u64 last_cycle_base = (cycle_start + local_cycle) * WHEEL_P;
            for (u32 i = 0; i < EXPECTED_RESIDUES; ++i) {
                if (last_cycle_base + wheel.residues[i] > range_limit) {
                    clear_bit(words, base_bit + i);
                }
            }
        }
        
        for (auto& ps : states) {
            u64 idx = ps.bit_index;
            u32 pos = ps.pattern_pos;
            const u32* gaps = ps.gaps.data();
            
            while (idx < current_seg_bits) {
                words[idx >> 6] &= ~(1ULL << (idx & 63));
                idx += gaps[pos++];
                if (pos == EXPECTED_RESIDUES) pos = 0;
            }
            
            ps.bit_index = idx - current_seg_bits;
            ps.pattern_pos = pos;
        }
        
        for (u64 w : words) {
            count += __builtin_popcountll(w);
        }
    }
    
    return count;
}

void run_tuning(u64 limit, const vector<u64>& base_primes, const Wheel& wheel, omp_sched_t sched, int modifier, int chunks, string name) {
    omp_set_num_threads(12);
    omp_set_schedule(sched, modifier);
    u64 optimal_cycles = 5461; 
    
    auto t0 = chrono::high_resolution_clock::now();
    u64 total_count = 0;
    
    #pragma omp parallel for reduction(+:total_count) schedule(runtime)
    for (int i = 0; i < chunks; ++i) {
        u64 raw_low = (i * limit) / chunks;
        u64 raw_high = ((i + 1) * limit) / chunks;
        
        u64 limit_low = (raw_low / WHEEL_P) * WHEEL_P;
        if (i == 0) limit_low = 0;
        
        u64 limit_high = (raw_high / WHEEL_P) * WHEEL_P - 1;
        if (i == chunks - 1) limit_high = limit;
        
        total_count += process_block(limit_low, limit_high, base_primes, wheel, optimal_cycles);
    }
    
    auto t1 = chrono::high_resolution_clock::now();
    double sec = chrono::duration<double>(t1 - t0).count();
    
    cout << left << setw(25) << name << " | Tempo: " << fixed << setprecision(4) << sec << " s | Primos: " << total_count << endl;
}

int main() {
    cout << "=== FASE 15b: OPENMP MICRO-TUNING ===" << endl;
    cout << "Buscando o Schedule e Bloco Perfeitos no i5-13420H" << endl << endl;
    
    u64 limit = 10000000000ULL; 
    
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
    
    cout << "--- Testando Schedules (Fixado em 120 Blocos) ---" << endl;
    run_tuning(limit, base_primes, wheel, omp_sched_dynamic, 1, 120, "Dynamic, 1");
    run_tuning(limit, base_primes, wheel, omp_sched_static, 1, 120, "Static, 1");
    run_tuning(limit, base_primes, wheel, omp_sched_static, 10, 120, "Static, 10");
    run_tuning(limit, base_primes, wheel, omp_sched_guided, 1, 120, "Guided, 1");
    
    cout << "\n--- Testando Numero de Blocos (Dynamic, 1) ---" << endl;
    run_tuning(limit, base_primes, wheel, omp_sched_dynamic, 1, 12, "Blocos: 12");
    run_tuning(limit, base_primes, wheel, omp_sched_dynamic, 1, 18, "Blocos: 18");
    run_tuning(limit, base_primes, wheel, omp_sched_dynamic, 1, 24, "Blocos: 24");
    run_tuning(limit, base_primes, wheel, omp_sched_dynamic, 1, 30, "Blocos: 30");
    run_tuning(limit, base_primes, wheel, omp_sched_dynamic, 1, 36, "Blocos: 36");

    cout << "\n[TUNING CONCLUIDO]" << endl;
    return 0;
}
