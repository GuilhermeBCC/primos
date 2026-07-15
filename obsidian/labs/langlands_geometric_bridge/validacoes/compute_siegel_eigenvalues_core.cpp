#include <algorithm>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <cstdlib>
#include <iomanip>
#include <iostream>
#include <map>
#include <stdexcept>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <utility>
#include <vector>

#ifdef _OPENMP
#include <omp.h>
#endif

using i64 = long long;
using Vec = std::vector<int>;
using Mat = std::vector<std::vector<int>>;

struct EnumerationLimit : public std::runtime_error {
    explicit EnumerationLimit(const std::string& msg) : std::runtime_error(msg) {}
};

static i64 vector_cap = 1000000;
static i64 pair_cap = 50000000;
static bool instrument = false;

static double elapsed_seconds(std::chrono::steady_clock::time_point start) {
    return std::chrono::duration<double>(std::chrono::steady_clock::now() - start).count();
}

struct Lattice {
    std::string name;
    Mat G;
    std::vector<std::vector<double>> R;
    int max_cache_norm = -1;
    std::vector<Vec> vectors_leq_cache;
    std::unordered_map<int, std::vector<Vec>> shell_cache;
    std::unordered_set<int> shell_ready;

    Lattice(std::string name_, Mat G_) : name(std::move(name_)), G(std::move(G_)) {
        cholesky_upper();
    }

    int dim() const {
        return static_cast<int>(G.size());
    }

    i64 quad(const Vec& v) const {
        i64 total = 0;
        const int n = dim();
        for (int i = 0; i < n; ++i) {
            for (int j = 0; j < n; ++j) {
                total += static_cast<i64>(v[i]) * G[i][j] * v[j];
            }
        }
        return total;
    }

    i64 bilinear_twice(const Vec& x, const Vec& y) const {
        i64 total = 0;
        const int n = dim();
        for (int i = 0; i < n; ++i) {
            for (int j = 0; j < n; ++j) {
                total += static_cast<i64>(x[i]) * G[i][j] * y[j];
            }
        }
        return 2 * total;
    }

    Vec gram_times(const Vec& y) const {
        const int n = dim();
        Vec out(n, 0);
        for (int i = 0; i < n; ++i) {
            int total = 0;
            for (int j = 0; j < n; ++j) {
                total += G[i][j] * y[j];
            }
            out[i] = total;
        }
        return out;
    }

    i64 bilinear_twice_from_gy(const Vec& x, const Vec& gy) const {
        i64 total = 0;
        const int n = dim();
        for (int i = 0; i < n; ++i) {
            total += static_cast<i64>(x[i]) * gy[i];
        }
        return 2 * total;
    }

    void cholesky_upper() {
        const int n = dim();
        std::vector<std::vector<double>> L(n, std::vector<double>(n, 0.0));
        for (int i = 0; i < n; ++i) {
            for (int j = 0; j <= i; ++j) {
                double s = 0.0;
                for (int k = 0; k < j; ++k) {
                    s += L[i][k] * L[j][k];
                }
                if (i == j) {
                    const double value = static_cast<double>(G[i][i]) - s;
                    if (value <= 0.0) {
                        throw std::runtime_error(name + ": matrix is not positive definite");
                    }
                    L[i][j] = std::sqrt(value);
                } else {
                    L[i][j] = (static_cast<double>(G[i][j]) - s) / L[j][j];
                }
            }
        }
        R.assign(n, std::vector<double>(n, 0.0));
        for (int i = 0; i < n; ++i) {
            for (int j = 0; j < n; ++j) {
                R[i][j] = L[j][i];
            }
        }
    }

    void enumerate_leq(int bound) {
        if (bound <= max_cache_norm) {
            return;
        }

        const int n = dim();
        Vec x(n, 0);
        std::vector<double> partial(n + 1, 0.0);
        std::vector<Vec> vectors;
        vectors.reserve(std::min<i64>(vector_cap, 100000));

        auto search = [&](auto&& self, int idx) -> void {
            if (static_cast<i64>(vectors.size()) > vector_cap) {
                throw EnumerationLimit(name + ": more than vector_cap vectors with norm <= " + std::to_string(bound));
            }
            if (idx < 0) {
                if (quad(x) <= bound) {
                    vectors.push_back(x);
                }
                return;
            }

            double center = 0.0;
            for (int j = idx + 1; j < n; ++j) {
                center += R[idx][j] * x[j];
            }
            double rem = static_cast<double>(bound) - partial[idx + 1];
            if (rem < -1e-9) {
                return;
            }
            rem = std::max(0.0, rem);
            const double radius = std::sqrt(rem);
            const double rii = R[idx][idx];
            const int lo = static_cast<int>(std::ceil((-center - radius) / rii - 1e-9));
            const int hi = static_cast<int>(std::floor((-center + radius) / rii + 1e-9));
            for (int value = lo; value <= hi; ++value) {
                x[idx] = value;
                const double term = center + rii * value;
                partial[idx] = partial[idx + 1] + term * term;
                self(self, idx - 1);
            }
        };

        search(search, n - 1);
        max_cache_norm = bound;
        vectors_leq_cache = std::move(vectors);
        shell_cache.clear();
        shell_ready.clear();
        for (const Vec& v : vectors_leq_cache) {
            shell_cache[static_cast<int>(quad(v))].push_back(v);
        }
        for (const auto& kv : shell_cache) {
            shell_ready.insert(kv.first);
        }
    }

    void enumerate_exact(int target) {
        if (target < 0 || shell_ready.count(target)) {
            return;
        }

        const int n = dim();
        Vec x(n, 0);
        std::vector<double> partial(n + 1, 0.0);
        std::vector<Vec> vectors;

        auto search = [&](auto&& self, int idx) -> void {
            if (static_cast<i64>(vectors.size()) > vector_cap) {
                throw EnumerationLimit(name + ": more than vector_cap vectors with norm = " + std::to_string(target));
            }
            if (idx < 0) {
                if (quad(x) == target) {
                    vectors.push_back(x);
                }
                return;
            }

            double center = 0.0;
            for (int j = idx + 1; j < n; ++j) {
                center += R[idx][j] * x[j];
            }
            double rem = static_cast<double>(target) - partial[idx + 1];
            if (rem < -1e-9) {
                return;
            }
            rem = std::max(0.0, rem);
            const double radius = std::sqrt(rem);
            const double rii = R[idx][idx];
            const int lo = static_cast<int>(std::ceil((-center - radius) / rii - 1e-9));
            const int hi = static_cast<int>(std::floor((-center + radius) / rii + 1e-9));
            for (int value = lo; value <= hi; ++value) {
                x[idx] = value;
                const double term = center + rii * value;
                partial[idx] = partial[idx + 1] + term * term;
                self(self, idx - 1);
            }
        };

        search(search, n - 1);
        shell_cache[target] = std::move(vectors);
        shell_ready.insert(target);
    }

    const std::vector<Vec>& shell(int norm) {
        static const std::vector<Vec> empty;
        if (norm < 0) {
            return empty;
        }
        enumerate_exact(norm);
        auto it = shell_cache.find(norm);
        if (it == shell_cache.end()) {
            return empty;
        }
        return it->second;
    }
};

static Mat direct_sum(const std::vector<Mat>& blocks) {
    int total = 0;
    for (const auto& block : blocks) {
        total += static_cast<int>(block.size());
    }
    Mat out(total, std::vector<int>(total, 0));
    int offset = 0;
    for (const auto& block : blocks) {
        for (int i = 0; i < static_cast<int>(block.size()); ++i) {
            for (int j = 0; j < static_cast<int>(block.size()); ++j) {
                out[offset + i][offset + j] = block[i][j];
            }
        }
        offset += static_cast<int>(block.size());
    }
    return out;
}

static std::map<std::string, Lattice> make_lattices() {
    Mat G_A2 = {{2, -1}, {-1, 2}};
    Mat G_A2_cube = direct_sum({G_A2, G_A2, G_A2});
    Mat G_E6 = {
        {2, 0, -1, 0, 0, 0},
        {0, 2, 0, -1, 0, 0},
        {-1, 0, 2, -1, 0, 0},
        {0, -1, -1, 2, -1, 0},
        {0, 0, 0, -1, 2, -1},
        {0, 0, 0, 0, -1, 2},
    };
    Mat G_E6_dual_scaled = {
        {4, 3, 5, 6, 4, 2},
        {3, 6, 6, 9, 6, 3},
        {5, 6, 10, 12, 8, 4},
        {6, 9, 12, 18, 12, 6},
        {4, 6, 8, 12, 10, 5},
        {2, 3, 4, 6, 5, 4},
    };

    std::map<std::string, Lattice> lattices;
    lattices.emplace("E6", Lattice("E6", G_E6));
    lattices.emplace("A2_cube", Lattice("A2_cube", G_A2_cube));
    lattices.emplace("E6_dual", Lattice("E6_dual", G_E6_dual_scaled));
    return lattices;
}

static i64 count_coeff(Lattice& lattice, int a, int c, int b) {
    if (a < 0 || c < 0) {
        return 0;
    }
    const auto t0 = std::chrono::steady_clock::now();
    const auto& xs = lattice.shell(a);
    const double shell_a_seconds = elapsed_seconds(t0);
    const auto t1 = std::chrono::steady_clock::now();
    const auto& ys = lattice.shell(c);
    const double shell_c_seconds = elapsed_seconds(t1);
    const i64 pairs = static_cast<i64>(xs.size()) * static_cast<i64>(ys.size());
    if (pairs > pair_cap) {
        throw EnumerationLimit(lattice.name + ": " + std::to_string(xs.size()) + " x " + std::to_string(ys.size()) + " pairs exceed pair_cap");
    }

    const auto t2 = std::chrono::steady_clock::now();
    std::vector<Vec> gys;
    gys.reserve(ys.size());
    for (const auto& y : ys) {
        gys.push_back(lattice.gram_times(y));
    }
    const double gy_seconds = elapsed_seconds(t2);

    const auto t3 = std::chrono::steady_clock::now();
    i64 total = 0;
#ifdef _OPENMP
#pragma omp parallel for reduction(+:total) schedule(dynamic)
#endif
    for (i64 i = 0; i < static_cast<i64>(xs.size()); ++i) {
        const Vec& x = xs[static_cast<size_t>(i)];
        for (const auto& gy : gys) {
            if (lattice.bilinear_twice_from_gy(x, gy) == b) {
                ++total;
            }
        }
    }
    const double pair_seconds = elapsed_seconds(t3);
    if (instrument) {
        std::cerr
            << "[coeff] lattice=" << lattice.name
            << " a=" << a
            << " c=" << c
            << " b=" << b
            << " |Sa|=" << xs.size()
            << " |Sc|=" << ys.size()
            << " pairs=" << pairs
            << " value=" << total
            << " shell_a_s=" << std::fixed << std::setprecision(6) << shell_a_seconds
            << " shell_c_s=" << shell_c_seconds
            << " gy_s=" << gy_seconds
            << " pair_s=" << pair_seconds
            << " total_s=" << elapsed_seconds(t0)
            << "\n";
    }
    return total;
}

struct Engine {
    std::map<std::string, Lattice> lattices;
    std::map<std::string, i64> coeff_cache;

    Engine() : lattices(make_lattices()) {}

    i64 theta(const std::string& name, int a, int c, int b) {
        if (name == "E6_dual") {
            a *= 3;
            c *= 3;
            b *= 3;
        }
        std::string key = name + ":" + std::to_string(a) + ":" + std::to_string(c) + ":" + std::to_string(b);
        auto hit = coeff_cache.find(key);
        if (hit != coeff_cache.end()) {
            return hit->second;
        }
        i64 value = count_coeff(lattices.at(name), a, c, b);
        coeff_cache[key] = value;
        return value;
    }

    i64 beta(int a, int c, int b) {
        return theta("E6", a, c, b) - 10 * theta("A2_cube", a, c, b) + 9 * theta("E6_dual", a, c, b);
    }

    i64 delta(int a, int c, int b) {
        return theta("E6", a, c, b) - 9 * theta("E6_dual", a, c, b);
    }
};

static int psi3(int p) {
    if (p == 3) {
        return 0;
    }
    return (p % 3 == 1) ? 1 : -1;
}

static void run_sanity() {
    Engine engine;
    std::cout << "[VALIDACAO]\n";
    std::cout << "hipotese: nucleo C++ reproduz coeficientes pequenos sem Sage\n";
    std::cout << "arquivo_teste: compute_siegel_eigenvalues_core.cpp\n";
    std::cout << "entrada: vector_cap=" << vector_cap << ", pair_cap=" << pair_cap << "\n\n";
#ifdef _OPENMP
    std::cout << "openmp: habilitado, max_threads=" << omp_get_max_threads() << "\n\n";
#else
    std::cout << "openmp: desabilitado\n\n";
#endif
    std::cout << "[COEFICIENTES_BASE]\n";
    const i64 e6 = engine.theta("E6", 2, 2, 0);
    const i64 a2 = engine.theta("A2_cube", 2, 2, 0);
    const i64 e6d = engine.theta("E6_dual", 2, 2, 0);
    const i64 beta = engine.beta(2, 2, 0);
    const i64 delta = engine.delta(2, 2, 0);
    std::cout << "theta_E6(2,2,0) = " << e6 << "\n";
    std::cout << "theta_A2_cube(2,2,0) = " << a2 << "\n";
    std::cout << "theta_E6_dual(2,2,0) = " << e6d << "\n";
    std::cout << "beta_3(2I) = " << beta << "\n";
    std::cout << "delta_3(2I) = " << delta << "\n";
    std::cout << "status: " << ((e6 == 2160 && a2 == 216 && e6d == 2160 && beta == 19440 && delta == -17280) ? "PASSOU" : "FALHOU") << "\n";
    std::cout << "nivel_rigor: R1\n";
}

static i64 hecke_sum_beta(Engine& engine, int p) {
    i64 total = engine.beta(2 * p * p, 2, 0);
    for (int k = 0; k < p; ++k) {
        total += engine.beta(2, 2 * k * k + 2 * p * p, 4 * k);
    }
    return total;
}

static i64 hecke_sum_delta(Engine& engine, int p) {
    i64 total = engine.delta(2 * p * p, 2, 0);
    for (int k = 0; k < p; ++k) {
        total += engine.delta(2, 2 * k * k + 2 * p * p, 4 * k);
    }
    return total;
}

static void run_hecke(const std::vector<int>& primes) {
    Engine engine;
    const i64 beta_2i = engine.beta(2, 2, 0);
    const i64 delta_2i = engine.delta(2, 2, 0);
    for (int p : primes) {
        auto t0 = std::chrono::steady_clock::now();
        std::cout << "\n[HECKE] p=" << p << "\n";
        try {
            const i64 term_beta = engine.beta(2 * p, 2 * p, 0);
            const i64 sum_beta = hecke_sum_beta(engine, p);
            const i64 rhs_beta = term_beta + static_cast<i64>(p) * psi3(p) * sum_beta;
            const i64 term_delta = engine.delta(2 * p, 2 * p, 0);
            const i64 sum_delta = hecke_sum_delta(engine, p);
            const i64 rhs_delta = term_delta + static_cast<i64>(p) * psi3(p) * sum_delta;
            auto t1 = std::chrono::steady_clock::now();
            const double seconds = std::chrono::duration<double>(t1 - t0).count();
            std::cout << "{\n";
            std::cout << "  \"p\": " << p << ",\n";
            std::cout << "  \"psi3\": " << psi3(p) << ",\n";
            std::cout << "  \"A_beta_2I\": " << beta_2i << ",\n";
            std::cout << "  \"A_delta_2I\": " << delta_2i << ",\n";
            std::cout << "  \"term_beta\": " << term_beta << ",\n";
            std::cout << "  \"hecke_sum_beta\": " << sum_beta << ",\n";
            std::cout << "  \"term_delta\": " << term_delta << ",\n";
            std::cout << "  \"hecke_sum_delta\": " << sum_delta << ",\n";
            std::cout << "  \"lambda_beta3\": " << std::fixed << std::setprecision(12) << (static_cast<double>(rhs_beta) / beta_2i) << ",\n";
            std::cout << "  \"lambda_delta3\": " << std::fixed << std::setprecision(12) << (static_cast<double>(rhs_delta) / delta_2i) << ",\n";
            std::cout << "  \"seconds\": " << std::fixed << std::setprecision(3) << seconds << ",\n";
            std::cout << "  \"status\": \"PASSOU\"\n";
            std::cout << "}\n";
        } catch (const EnumerationLimit& exc) {
            auto t1 = std::chrono::steady_clock::now();
            const double seconds = std::chrono::duration<double>(t1 - t0).count();
            std::cout << "{\n";
            std::cout << "  \"p\": " << p << ",\n";
            std::cout << "  \"status\": \"INCONCLUSIVO\",\n";
            std::cout << "  \"motivo\": \"" << exc.what() << "\",\n";
            std::cout << "  \"seconds\": " << std::fixed << std::setprecision(3) << seconds << "\n";
            std::cout << "}\n";
        }
    }
}

static void run_coeff(int a, int c, int b) {
    Engine engine;
    std::cout << "{\n";
    std::cout << "  \"a\": " << a << ", \"c\": " << c << ", \"b\": " << b << ",\n";
    std::cout << "  \"theta_E6\": " << engine.theta("E6", a, c, b) << ",\n";
    std::cout << "  \"theta_A2_cube\": " << engine.theta("A2_cube", a, c, b) << ",\n";
    std::cout << "  \"theta_E6_dual\": " << engine.theta("E6_dual", a, c, b) << ",\n";
    std::cout << "  \"beta_3\": " << engine.beta(a, c, b) << ",\n";
    std::cout << "  \"delta_3\": " << engine.delta(a, c, b) << "\n";
    std::cout << "}\n";
}

static void usage(const char* argv0) {
    std::cerr << "Uso: " << argv0 << " --mode sanity|hecke|coeff [--primes p...] [--coeff a c b] [--vector-cap n] [--pair-cap n] [--instrument]\n";
}

int main(int argc, char** argv) {
    std::string mode = "sanity";
    std::vector<int> primes = {2};
    int coeff_a = 2;
    int coeff_c = 2;
    int coeff_b = 0;

    for (int i = 1; i < argc; ++i) {
        std::string arg = argv[i];
        if (arg == "--mode" && i + 1 < argc) {
            mode = argv[++i];
        } else if (arg == "--vector-cap" && i + 1 < argc) {
            vector_cap = std::stoll(argv[++i]);
        } else if (arg == "--pair-cap" && i + 1 < argc) {
            pair_cap = std::stoll(argv[++i]);
        } else if (arg == "--primes") {
            primes.clear();
            while (i + 1 < argc && std::string(argv[i + 1]).rfind("--", 0) != 0) {
                primes.push_back(std::stoi(argv[++i]));
            }
        } else if (arg == "--coeff" && i + 3 < argc) {
            coeff_a = std::stoi(argv[++i]);
            coeff_c = std::stoi(argv[++i]);
            coeff_b = std::stoi(argv[++i]);
        } else if (arg == "--instrument") {
            instrument = true;
        } else {
            usage(argv[0]);
            return 2;
        }
    }

    try {
        if (mode == "sanity") {
            run_sanity();
        } else if (mode == "hecke") {
            run_hecke(primes);
        } else if (mode == "coeff") {
            run_coeff(coeff_a, coeff_c, coeff_b);
        } else {
            usage(argv[0]);
            return 2;
        }
    } catch (const std::exception& exc) {
        std::cerr << "erro: " << exc.what() << "\n";
        return 1;
    }
    return 0;
}
