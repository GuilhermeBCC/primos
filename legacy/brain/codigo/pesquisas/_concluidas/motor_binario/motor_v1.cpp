// Motor Primorial V1 - C++17
// ------------------------------------------------------------
// Arquitetura:
//   - Roda primorial P6 = 2*3*5*7*11*13 = 30030
//   - Cada bit representa um resíduo coprimo com 30030
//   - phi(30030) = 5760 resíduos => 720 bytes por ciclo comprimido
//   - Janela segmentada por ciclos primoriais, cache-local
//   - Marca compostos usando primos base > 13 e mapeamento resíduo -> bit
//   - Conta sobreviventes com __builtin_popcountll
//
// Compilar:
//   g++ -O3 -march=native -std=c++17 motor_v1.cpp -o motor_v1
//
// Rodar:
//   ./motor_v1                 # padrão: limite 1e9, 45 ciclos por janela
//   ./motor_v1 1000000000 45
//   ./motor_v1 10000000000 45
//
// Observação:
//   Este é um motor count-only. Ele conta primos <= N, não lista primos.

#include <algorithm>
#include <array>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <cstdlib>
#include <iomanip>
#include <iostream>
#include <limits>
#include <stdexcept>
#include <string>
#include <unordered_map>
#include <vector>

using u64 = std::uint64_t;
using i32 = std::int32_t;

namespace motor_v1 {

static constexpr u64 WHEEL_P = 30030ULL;
static constexpr u64 EXPECTED_RESIDUES = 5760ULL;
static constexpr u64 BITS_PER_BYTE = 8ULL;
static constexpr u64 BYTES_PER_WHEEL = EXPECTED_RESIDUES / BITS_PER_BYTE; // 720

struct Wheel {
    std::vector<std::uint16_t> residues;     // resíduos r onde gcd(r, 30030) = 1
    std::vector<i32> residue_to_index;       // tamanho 30030; -1 se não coprimo
};

static u64 gcd_u64(u64 a, u64 b) {
    while (b != 0) {
        u64 t = a % b;
        a = b;
        b = t;
    }
    return a;
}

Wheel build_wheel() {
    Wheel w;
    w.residue_to_index.assign(WHEEL_P, -1);
    w.residues.reserve(EXPECTED_RESIDUES);

    for (u64 r = 0; r < WHEEL_P; ++r) {
        if (gcd_u64(r, WHEEL_P) == 1) {
            w.residue_to_index[static_cast<size_t>(r)] = static_cast<i32>(w.residues.size());
            w.residues.push_back(static_cast<std::uint16_t>(r));
        }
    }

    if (w.residues.size() != EXPECTED_RESIDUES) {
        throw std::runtime_error("Erro ao construir roda: phi(30030) != 5760");
    }
    return w;
}

std::vector<u64> simple_sieve(u64 limit) {
    if (limit < 2) return {};

    std::vector<bool> is_prime(static_cast<size_t>(limit + 1), true);
    is_prime[0] = false;
    is_prime[1] = false;

    for (u64 p = 2; p * p <= limit; ++p) {
        if (!is_prime[static_cast<size_t>(p)]) continue;
        for (u64 m = p * p; m <= limit; m += p) {
            is_prime[static_cast<size_t>(m)] = false;
        }
    }

    std::vector<u64> primes;
    for (u64 i = 2; i <= limit; ++i) {
        if (is_prime[static_cast<size_t>(i)]) primes.push_back(i);
    }
    return primes;
}

u64 isqrt_u64(u64 n) {
    long double root = std::sqrt(static_cast<long double>(n));
    u64 r = static_cast<u64>(root);
    while ((static_cast<__uint128_t>(r + 1) * (r + 1)) <= n) ++r;
    while ((static_cast<__uint128_t>(r) * r) > n) --r;
    return r;
}

inline void clear_bit(std::vector<u64>& words, u64 bit_index) {
    words[static_cast<size_t>(bit_index >> 6)] &= ~(1ULL << (bit_index & 63ULL));
}

inline u64 popcount_words(const std::vector<u64>& words) {
    u64 total = 0;
    for (u64 x : words) {
        total += static_cast<u64>(__builtin_popcountll(x));
    }
    return total;
}

void fill_candidate_window(
    std::vector<u64>& words,
    const Wheel& wheel,
    u64 cycle_start,
    u64 cycles_in_segment,
    u64 limit
) {
    const u64 total_bits = cycles_in_segment * EXPECTED_RESIDUES;
    const u64 word_count = (total_bits + 63ULL) / 64ULL;

    words.assign(static_cast<size_t>(word_count), std::numeric_limits<u64>::max());

    // Zera bits de preenchimento no último uint64.
    const u64 tail_bits = total_bits & 63ULL;
    if (tail_bits != 0) {
        words.back() &= ((1ULL << tail_bits) - 1ULL);
    }

    // Remove o número 1: ele é coprimo com 30030, mas não é primo.
    if (cycle_start == 0) {
        const i32 idx_one = wheel.residue_to_index[1];
        if (idx_one >= 0) clear_bit(words, static_cast<u64>(idx_one));
    }

    // Se a última janela ultrapassa N, zera resíduos acima do limite.
    const u64 last_cycle_abs = cycle_start + cycles_in_segment - 1ULL;
    const u64 last_cycle_base = last_cycle_abs * WHEEL_P;

    if (last_cycle_base <= limit && last_cycle_base + WHEEL_P - 1ULL > limit) {
        const u64 local_cycle = cycles_in_segment - 1ULL;
        const u64 base_bit = local_cycle * EXPECTED_RESIDUES;
        for (u64 i = 0; i < EXPECTED_RESIDUES; ++i) {
            const u64 n = last_cycle_base + static_cast<u64>(wheel.residues[static_cast<size_t>(i)]);
            if (n > limit) clear_bit(words, base_bit + i);
        }
    }
}

void mark_prime_in_segment(
    std::vector<u64>& words,
    const Wheel& wheel,
    u64 p,
    u64 cycle_start,
    u64 cycles_in_segment,
    u64 limit
) {
    const u64 seg_low = cycle_start * WHEEL_P;
    const u64 seg_high_raw = (cycle_start + cycles_in_segment) * WHEEL_P - 1ULL;
    const u64 seg_high = std::min(seg_high_raw, limit);

    const __uint128_t p2_wide = static_cast<__uint128_t>(p) * p;
    if (p2_wide > seg_high) return;

    u64 start = static_cast<u64>(p2_wide);
    if (start < seg_low) {
        const u64 rem = seg_low % p;
        start = (rem == 0) ? seg_low : (seg_low + (p - rem));
    }

    if (start > seg_high) return;

    // Estado modular para evitar divisão dentro do loop.
    u64 local_cycle = (start / WHEEL_P) - cycle_start;
    u64 residue = start % WHEEL_P;

    const u64 p_div_wheel = p / WHEEL_P;
    const u64 p_mod_wheel = p % WHEEL_P;

    u64 m = start;
    while (true) {
        const i32 residue_idx = wheel.residue_to_index[static_cast<size_t>(residue)];
        if (residue_idx >= 0) {
            const u64 bit_index = local_cycle * EXPECTED_RESIDUES + static_cast<u64>(residue_idx);
            clear_bit(words, bit_index);
        }

        if (seg_high - m < p) break;
        m += p;

        const u64 sum = residue + p_mod_wheel;
        if (sum >= WHEEL_P) {
            residue = sum - WHEEL_P;
            local_cycle += p_div_wheel + 1ULL;
        } else {
            residue = sum;
            local_cycle += p_div_wheel;
        }
    }
}

u64 count_primes_primorial_v1(u64 limit, u64 cycles_per_segment, bool verbose = true) {
    if (limit < 2) return 0;
    if (cycles_per_segment == 0) {
        throw std::invalid_argument("cycles_per_segment precisa ser maior que zero.");
    }

    Wheel wheel = build_wheel();

    const u64 sqrt_limit = isqrt_u64(limit);
    std::vector<u64> base_primes = simple_sieve(sqrt_limit);

    u64 count = 0;
    for (u64 p : {2ULL, 3ULL, 5ULL, 7ULL, 11ULL, 13ULL}) {
        if (p <= limit) ++count;
    }

    const u64 total_cycles = (limit / WHEEL_P) + 1ULL;
    const u64 segment_bytes = cycles_per_segment * BYTES_PER_WHEEL;

    if (verbose) {
        std::cout << "=== MOTOR PRIMORIAL V1 C++ ===\n";
        std::cout << "Limite:                " << limit << "\n";
        std::cout << "Roda P6:               " << WHEEL_P << "\n";
        std::cout << "Residuos por ciclo:    " << EXPECTED_RESIDUES << "\n";
        std::cout << "Bytes por ciclo:       " << BYTES_PER_WHEEL << "\n";
        std::cout << "Ciclos por janela:     " << cycles_per_segment << "\n";
        std::cout << "Janela comprimida:     " << segment_bytes << " bytes ("
                  << std::fixed << std::setprecision(2)
                  << (static_cast<double>(segment_bytes) / 1024.0) << " KB)\n";
        std::cout << "Primos base ate sqrt:  " << base_primes.size() << "\n\n";
    }

    std::vector<u64> words;

    for (u64 cycle_start = 0; cycle_start < total_cycles; cycle_start += cycles_per_segment) {
        const u64 cycles_in_segment = std::min(cycles_per_segment, total_cycles - cycle_start);

        fill_candidate_window(words, wheel, cycle_start, cycles_in_segment, limit);

        for (u64 p : base_primes) {
            if (p <= 13ULL) continue;
            mark_prime_in_segment(words, wheel, p, cycle_start, cycles_in_segment, limit);
        }

        count += popcount_words(words);
    }

    return count;
}

std::unordered_map<u64, u64> known_prime_counts() {
    return {
        {10ULL, 4ULL},
        {100ULL, 25ULL},
        {1000ULL, 168ULL},
        {10000ULL, 1229ULL},
        {100000ULL, 9592ULL},
        {1000000ULL, 78498ULL},
        {10000000ULL, 664579ULL},
        {100000000ULL, 5761455ULL},
        {1000000000ULL, 50847534ULL},
        {10000000000ULL, 455052511ULL}
    };
}

void run_validation_suite(u64 cycles_per_segment) {
    std::cout << "=== VALIDACAO RAPIDA ===\n";
    const std::vector<u64> tests = {
        10ULL,
        100ULL,
        1000ULL,
        10000ULL,
        100000ULL,
        1000000ULL,
        10000000ULL,
        100000000ULL
    };

    const auto expected = known_prime_counts();
    bool all_ok = true;

    for (u64 n : tests) {
        const auto t0 = std::chrono::high_resolution_clock::now();
        const u64 got = count_primes_primorial_v1(n, cycles_per_segment, false);
        const auto t1 = std::chrono::high_resolution_clock::now();
        const double sec = std::chrono::duration<double>(t1 - t0).count();

        const u64 exp = expected.at(n);
        const bool ok = (got == exp);
        all_ok = all_ok && ok;

        std::cout << "pi(" << std::setw(10) << n << ") = "
                  << std::setw(10) << got
                  << " | esperado " << std::setw(10) << exp
                  << " | " << (ok ? "OK" : "ERRO")
                  << " | " << std::fixed << std::setprecision(4) << sec << "s\n";
    }

    std::cout << (all_ok ? "[VALIDACAO OK]" : "[VALIDACAO FALHOU]") << "\n\n";
}

} // namespace motor_v1

int main(int argc, char** argv) {
    try {
        u64 limit = 1000000000ULL;
        u64 cycles_per_segment = 45ULL; // 45 * 720 = 32400 bytes ~= 31.64 KB
        bool run_validation = false;

        if (argc >= 2) {
            const std::string arg1 = argv[1];
            if (arg1 == "--validate") {
                run_validation = true;
            } else {
                limit = static_cast<u64>(std::stoull(arg1));
            }
        }

        if (argc >= 3) {
            cycles_per_segment = static_cast<u64>(std::stoull(argv[2]));
        }

        if (run_validation) {
            motor_v1::run_validation_suite(cycles_per_segment);
            return 0;
        }

        const auto t0 = std::chrono::high_resolution_clock::now();
        const u64 count = motor_v1::count_primes_primorial_v1(limit, cycles_per_segment, true);
        const auto t1 = std::chrono::high_resolution_clock::now();

        const double sec = std::chrono::duration<double>(t1 - t0).count();
        const double throughput = static_cast<double>(limit) / sec / 1e6;

        std::cout << "[+] Resultado\n";
        std::cout << "Primos encontrados:   " << count << "\n";
        std::cout << "Tempo total:          " << std::fixed << std::setprecision(6) << sec << " s\n";
        std::cout << "Throughput:           " << std::fixed << std::setprecision(2)
                  << throughput << " milhoes nums/s\n";

        const auto known = motor_v1::known_prime_counts();
        const auto it = known.find(limit);
        if (it != known.end()) {
            std::cout << "Validacao conhecida:  esperado " << it->second
                      << " | " << ((it->second == count) ? "OK" : "ERRO") << "\n";
        }

        std::cout << "=== FIM ===\n";
        return 0;
    } catch (const std::exception& ex) {
        std::cerr << "Erro: " << ex.what() << "\n";
        return 1;
    }
}
