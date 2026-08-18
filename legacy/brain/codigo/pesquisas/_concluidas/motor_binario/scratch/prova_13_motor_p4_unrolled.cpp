#include <iostream>
#include <vector>
#include <cmath>
#include <chrono>
#include <iomanip>
#include <cstdint>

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
    vector<u32> gaps; // 48 gaps por primo
};

u64 count_primes_unrolled_p4(u64 limit, u64 cycles_per_segment) {
    if (limit < 2) return 0;
    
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
    
    vector<PrimeState> states;
    for (u64 p : base_primes) {
        if (p <= 7) continue; // P4 ja elimina ate o 7
        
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
        u64 rem = start % WHEEL_P;
        while (wheel.residue_to_index[rem] == -1) {
            start += p;
            rem = start % WHEEL_P;
        }
        
        ps.bit_index = get_compressed_index(start, wheel);
        
        u64 start_residue = (start / p) % WHEEL_P;
        ps.pattern_pos = wheel.residue_to_index[start_residue];
        
        states.push_back(ps);
    }
    
    u64 count = 0;
    for (u64 p : {2ULL, 3ULL, 5ULL, 7ULL}) {
        if (p <= limit) count++;
    }
    
    u64 total_cycles = (limit / WHEEL_P) + 1;
    u64 segment_bits = cycles_per_segment * EXPECTED_RESIDUES;
    vector<u64> words;
    
    for (u64 cycle_start = 0; cycle_start < total_cycles; cycle_start += cycles_per_segment) {
        u64 cycles_in_seg = min(cycles_per_segment, total_cycles - cycle_start);
        u64 current_seg_bits = cycles_in_seg * EXPECTED_RESIDUES;
        u64 word_count = (current_seg_bits + 63) / 64;
        
        words.assign(word_count, ~0ULL);
        if (current_seg_bits & 63) {
            words.back() &= (1ULL << (current_seg_bits & 63)) - 1;
        }
        if (cycle_start == 0) clear_bit(words, 0); // Remove o '1'
        
        u64 seg_high_raw = (cycle_start + cycles_in_seg) * WHEEL_P - 1;
        if (seg_high_raw > limit) {
            u64 local_cycle = cycles_in_seg - 1;
            u64 base_bit = local_cycle * EXPECTED_RESIDUES;
            u64 last_cycle_base = (cycle_start + local_cycle) * WHEEL_P;
            for (u32 i = 0; i < EXPECTED_RESIDUES; ++i) {
                if (last_cycle_base + wheel.residues[i] > limit) {
                    clear_bit(words, base_bit + i);
                }
            }
        }
        
        // HOT LOOP: Puro e Direto. LUT Minúscula P4.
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

int main() {
    cout << "=== FASE 13: MOTOR P4 (210) UNROLLED ===" << endl;
    cout << "A Roda que desafia o Cobertor Curto (LUT Minúscula, Cache-Friendly)" << endl;
    
    // Janela ótima: 32 KB = 262144 bits
    // 262144 / 48 (EXPECTED_RESIDUES) = 5461 ciclos por janela.
    u64 optimal_cycles = 5461;
    cout << "Ciclos por Janela L1: " << optimal_cycles << " (" << optimal_cycles * EXPECTED_RESIDUES / 8 / 1024.0 << " KB)" << endl;
    
    auto t0 = chrono::high_resolution_clock::now();
    u64 res1 = count_primes_unrolled_p4(1000000000ULL, optimal_cycles);
    auto t1 = chrono::high_resolution_clock::now();
    double sec1 = chrono::duration<double>(t1 - t0).count();
    
    cout << "\nTestando 1 Bilhao..." << endl;
    cout << "10^9: " << res1 << " | Tempo: " << sec1 << " s | Throughput: " << 1000.0/sec1 << " M/s" << endl;
    
    auto t2 = chrono::high_resolution_clock::now();
    u64 res2 = count_primes_unrolled_p4(10000000000ULL, optimal_cycles);
    auto t3 = chrono::high_resolution_clock::now();
    double sec2 = chrono::duration<double>(t3 - t2).count();
    
    cout << "Testando 10 Bilhoes..." << endl;
    cout << "10^10: " << res2 << " | Tempo: " << sec2 << " s | Throughput: " << 10000.0/sec2 << " M/s" << endl;
    
    return 0;
}
