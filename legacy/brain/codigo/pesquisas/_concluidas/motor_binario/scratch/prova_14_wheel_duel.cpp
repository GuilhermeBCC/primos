#include <iostream>
#include <vector>
#include <cmath>
#include <chrono>
#include <iomanip>
#include <cstdint>

using namespace std;

typedef uint64_t u64;
typedef uint32_t u32;

u64 gcd(u64 a, u64 b) {
    while (b != 0) { u64 t = a % b; a = b; b = t; }
    return a;
}

struct Wheel {
    vector<u32> residues;
    vector<int32_t> residue_to_index;
};

Wheel build_wheel(u64 wheel_p) {
    Wheel w;
    w.residue_to_index.assign(wheel_p, -1);
    for (u64 r = 0; r < wheel_p; ++r) {
        if (gcd(r, wheel_p) == 1) {
            w.residue_to_index[r] = w.residues.size();
            w.residues.push_back(r);
        }
    }
    return w;
}

inline void clear_bit(vector<u64>& words, u64 bit_index) {
    words[bit_index >> 6] &= ~(1ULL << (bit_index & 63ULL));
}

u64 get_compressed_index(u64 number, u64 wheel_p, u64 expected_residues, const Wheel& wheel) {
    u64 cycle = number / wheel_p;
    u64 rem = number % wheel_p;
    return cycle * expected_residues + wheel.residue_to_index[rem];
}

struct PrimeState {
    u64 p;
    u64 bit_index;
    u32 pattern_pos;
    vector<u32> gaps; 
};

u64 count_primes_unrolled(u64 limit, u64 wheel_p) {
    if (limit < 2) return 0;
    
    Wheel wheel = build_wheel(wheel_p);
    u64 expected_residues = wheel.residues.size();
    
    // Alvo ~32KB de Janela (262144 bits)
    u64 cycles_per_segment = max(1ULL, 262144ULL / expected_residues);
    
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
    
    u64 max_base_prime = 2;
    if (wheel_p >= 30) max_base_prime = 5;
    if (wheel_p >= 210) max_base_prime = 7;
    if (wheel_p >= 2310) max_base_prime = 11;
    if (wheel_p >= 30030) max_base_prime = 13;
    
    vector<PrimeState> states;
    for (u64 p : base_primes) {
        if (p <= max_base_prime) continue;
        
        PrimeState ps;
        ps.p = p;
        ps.gaps.resize(expected_residues);
        
        for (u32 i = 0; i < expected_residues; ++i) {
            u64 current_real = p * wheel.residues[i];
            u64 next_real = p * wheel.residues[(i + 1) % expected_residues];
            if (i == expected_residues - 1) {
                next_real += p * wheel_p; 
            }
            u64 current_idx = get_compressed_index(current_real, wheel_p, expected_residues, wheel);
            u64 next_idx = get_compressed_index(next_real, wheel_p, expected_residues, wheel);
            ps.gaps[i] = next_idx - current_idx;
        }
        
        u64 start = p * p;
        u64 rem = start % wheel_p;
        while (wheel.residue_to_index[rem] == -1) {
            start += p;
            rem = start % wheel_p;
        }
        
        ps.bit_index = get_compressed_index(start, wheel_p, expected_residues, wheel);
        u64 start_residue = (start / p) % wheel_p;
        ps.pattern_pos = wheel.residue_to_index[start_residue];
        states.push_back(ps);
    }
    
    u64 count = 0;
    for (u64 p : {2ULL, 3ULL, 5ULL, 7ULL, 11ULL, 13ULL}) {
        if (p <= max_base_prime && p <= limit) count++;
    }
    
    u64 total_cycles = (limit / wheel_p) + 1;
    vector<u64> words;
    
    for (u64 cycle_start = 0; cycle_start < total_cycles; cycle_start += cycles_per_segment) {
        u64 cycles_in_seg = min(cycles_per_segment, total_cycles - cycle_start);
        u64 current_seg_bits = cycles_in_seg * expected_residues;
        u64 word_count = (current_seg_bits + 63) / 64;
        
        words.assign(word_count, ~0ULL);
        if (current_seg_bits & 63) {
            words.back() &= (1ULL << (current_seg_bits & 63)) - 1;
        }
        if (cycle_start == 0) clear_bit(words, 0); // Remove o '1'
        
        u64 seg_high_raw = (cycle_start + cycles_in_seg) * wheel_p - 1;
        if (seg_high_raw > limit) {
            u64 local_cycle = cycles_in_seg - 1;
            u64 base_bit = local_cycle * expected_residues;
            u64 last_cycle_base = (cycle_start + local_cycle) * wheel_p;
            for (u32 i = 0; i < expected_residues; ++i) {
                if (last_cycle_base + wheel.residues[i] > limit) {
                    clear_bit(words, base_bit + i);
                }
            }
        }
        
        // HOT LOOP
        for (auto& ps : states) {
            u64 idx = ps.bit_index;
            u32 pos = ps.pattern_pos;
            const u32* gaps = ps.gaps.data();
            
            while (idx < current_seg_bits) {
                words[idx >> 6] &= ~(1ULL << (idx & 63));
                idx += gaps[pos++];
                if (pos == expected_residues) pos = 0;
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

void test_wheel(u64 limit, u64 wheel_p, string name) {
    auto t0 = chrono::high_resolution_clock::now();
    u64 res = count_primes_unrolled(limit, wheel_p);
    auto t1 = chrono::high_resolution_clock::now();
    double sec = chrono::duration<double>(t1 - t0).count();
    
    cout << left << setw(8) << name << " | Roda: " << left << setw(6) << wheel_p 
         << " | Primos: " << res << " | Tempo: " << fixed << setprecision(4) << sec << " s" << endl;
}

int main() {
    cout << "=== FASE 14: O DUELO DAS RODAS PRIMORIAIS ===" << endl;
    cout << "Buscando empiricamente o Tamanho Otimo de Compressao vs Cache L1/L2" << endl << endl;
    
    u64 limit = 10000000000ULL; // 10 Bilhoes
    cout << "Limite do Teste: 10 Bilhoes (10^10)" << endl;
    cout << "--------------------------------------------------------" << endl;
    
    test_wheel(limit, 30ULL, "P3");
    test_wheel(limit, 210ULL, "P4");
    test_wheel(limit, 2310ULL, "P5");
    test_wheel(limit, 30030ULL, "P6");
    
    cout << "--------------------------------------------------------" << endl;
    cout << "=== CONCLUSAO DA PROVA FÍSICA ===" << endl;
    
    return 0;
}
