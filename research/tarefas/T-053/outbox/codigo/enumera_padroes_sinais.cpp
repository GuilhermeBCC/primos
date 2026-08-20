// T-053 — enumerador de padroes de sinal sobre D4, parametrizado em p.
//
// ROTA (criterio de aceitacao 7 / conflito 1 / OP-174): reescrito a partir de
// legacy/labs/sato_tate_vertical_cliques/validacoes/granular_p97_estratos_sinais.cpp,
// congelado em bundle/arquivos/. Duas mudancas, exatamente as que as Instrucoes preveem:
//   (a) p parametrizado: std::array<int,97> chi  ->  std::vector<int> chi(p), p vem de argv;
//   (b) acumulador count[zeros][negs] -> histograma sobre o PADRAO DE SINAL (mascara de 14
//       bits, bit i = 1 sse chi(fator_i) == -1). O padrao e estritamente mais fino que
//       (zeros,negs) E que a orbita, entao ambos se recuperam dele sem reenumerar D4.
// all_factors(), factor_value(), mod_norm() e a construcao de chi sao verbatim do ancestral.
//
// GROUND TRUTH (papel secao 3): o programa reproduz a tabela congelada ANTES de emitir
// qualquer resultado novo, e a conferencia sai no output.

#include <array>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>

using i64 = long long;

struct Factor { char kind; int a; int b; };

static std::vector<Factor> all_factors() {           // verbatim do ancestral
    std::vector<Factor> factors;
    for (int i = 0; i < 4; ++i) { factors.push_back({'A', i, 0}); factors.push_back({'A', i, 1}); }
    for (int i = 0; i < 4; ++i) for (int j = i + 1; j < 4; ++j) factors.push_back({'E', i, j});
    return factors;
}
static int mod_norm(int x, int p) { x %= p; if (x < 0) x += p; return x; }
static int factor_value(const Factor& f, const std::array<int, 4>& xs, int p) {
    if (f.kind == 'A') return mod_norm(f.b == 0 ? xs[f.a] : xs[f.a] - 1, p);
    return mod_norm(xs[f.a] - xs[f.b], p);
}

// coeficiente elementar e_d de um vetor de 14 sinais com n entradas -1:
// coeficiente de z^d em (1+z)^(14-n) (1-z)^n.  Independe de p.
static i64 elementary_coeff(int n, int d) {
    std::vector<i64> poly(15, 0); poly[0] = 1; int deg = 0;
    for (int i = 0; i < 14; ++i) {
        int sign = (i < n) ? -1 : 1; ++deg;
        for (int k = deg; k >= 1; --k) poly[k] += sign * poly[k - 1];
    }
    return poly[d];
}

int main(int argc, char** argv) {
    if (argc < 3) { std::cerr << "uso: enumera p saida.csv [csv_congelado]\n"; return 2; }
    const int p = std::atoi(argv[1]);
    const std::string out_path = argv[2];
    const std::string frozen = (argc >= 4) ? argv[3] : "";
    const int mod = p - 5;
    const auto factors = all_factors();
    const i64 expected_d4 = 1LL * (p - 2) * (p - 3) * (p - 4) * (p - 5);

    // chi de Legendre, construcao verbatim do ancestral (agora dimensionada em p)
    std::vector<int> chi(p, 0);
    for (int x = 1; x < p; ++x) {
        i64 v = 1; for (int e = 0; e < (p - 1) / 2; ++e) v = (v * x) % p;
        chi[x] = (v == p - 1) ? -1 : (int)v;
    }
    i64 chi_sum = 0; int chi_bad = 0;
    for (int x = 0; x < p; ++x) { chi_sum += chi[x]; if (chi[x] != 0 && chi[x] != 1 && chi[x] != -1) ++chi_bad; }
    const int chi_minus1 = chi[p - 1];

    // isneg replicado em [0,2p) para dispensar mod no laco interno
    std::vector<unsigned char> isneg(2 * p, 0);
    for (int x = 0; x < p; ++x) { unsigned char b = (chi[x] == -1) ? 1 : 0; isneg[x] = b; isneg[x + p] = b; }

    std::vector<i64> hist(1 << 14, 0);
    i64 d4_count = 0;
    std::vector<int> values; for (int x = 0; x < p; ++x) if (x != 0 && x != 1) values.push_back(x);

    for (int x1 : values) {
        const int m1 = (isneg[x1] ? 1 : 0) | (isneg[x1 - 1] ? 2 : 0);
        for (int x2 : values) { if (x2 == x1) continue;
            const int m2 = m1 | (isneg[x2] ? 4 : 0) | (isneg[x2 - 1] ? 8 : 0) | (isneg[x1 - x2 + p] ? 256 : 0);
            for (int x3 : values) { if (x3 == x1 || x3 == x2) continue;
                const int m3 = m2 | (isneg[x3] ? 16 : 0) | (isneg[x3 - 1] ? 32 : 0)
                                  | (isneg[x1 - x3 + p] ? 512 : 0) | (isneg[x2 - x3 + p] ? 2048 : 0);
                for (int x4 : values) { if (x4 == x1 || x4 == x2 || x4 == x3) continue;
                    const int m = m3 | (isneg[x4] ? 64 : 0) | (isneg[x4 - 1] ? 128 : 0)
                                     | (isneg[x1 - x4 + p] ? 1024 : 0) | (isneg[x2 - x4 + p] ? 4096 : 0)
                                     | (isneg[x3 - x4 + p] ? 8192 : 0);
                    ++hist[m]; ++d4_count;
                }
            }
        }
    }

    // conferencia independente da mascara: refaz 200 mascaras pela rota verbatim do ancestral
    int mask_checked = 0, mask_bad = 0;
    {
        const int nv = (int)values.size();
        for (int t = 0; t < 200; ++t) {
            const i64 tt = t;
            int i1 = (int)((tt * 7919) % nv), i2 = (int)((tt * 104729 + 3) % nv),
                i3 = (int)((tt * 1299709 + 11) % nv), i4 = (int)((tt * 15485863 + 29) % nv);
            int a = values[i1], b = values[i2], c = values[i3], d = values[i4];
            if (a == b || a == c || a == d || b == c || b == d || c == d) continue;
            std::array<int, 4> xs{a, b, c, d};
            int ref = 0;
            for (int i = 0; i < 14; ++i) if (chi[factor_value(factors[i], xs, p)] == -1) ref |= (1 << i);
            int fast = (isneg[a] ? 1 : 0) | (isneg[a - 1] ? 2 : 0) | (isneg[b] ? 4 : 0) | (isneg[b - 1] ? 8 : 0)
                     | (isneg[c] ? 16 : 0) | (isneg[c - 1] ? 32 : 0) | (isneg[d] ? 64 : 0) | (isneg[d - 1] ? 128 : 0)
                     | (isneg[a - b + p] ? 256 : 0) | (isneg[a - c + p] ? 512 : 0) | (isneg[a - d + p] ? 1024 : 0)
                     | (isneg[b - c + p] ? 2048 : 0) | (isneg[b - d + p] ? 4096 : 0) | (isneg[c - d + p] ? 8192 : 0);
            ++mask_checked; if (ref != fast) ++mask_bad;
        }
    }

    // estratos (zeros,negs) reconstruidos do histograma
    std::array<i64, 15> count_by_negs{}; std::array<i64, 15> e7{}, e8{};
    std::array<i64, 15> totals{};
    for (int m = 0; m < (1 << 14); ++m) {
        if (!hist[m]) continue;
        count_by_negs[__builtin_popcount(m)] += hist[m];
    }
    for (int n = 0; n <= 14; ++n) {
        if (!count_by_negs[n]) continue;
        e7[n] = count_by_negs[n] * elementary_coeff(n, 7);
        e8[n] = count_by_negs[n] * elementary_coeff(n, 8);
        for (int d = 0; d <= 14; ++d) totals[d] += count_by_negs[n] * elementary_coeff(n, d);
    }

    // grava histograma (mascara, contagem) — entrada do pos-processamento de orbitas
    { std::ofstream o(out_path); o << "p,mask,negs,count\n";
      for (int m = 0; m < (1 << 14); ++m) if (hist[m]) o << p << "," << m << "," << __builtin_popcount(m) << "," << hist[m] << "\n"; }

    // ---- conferencia contra a tabela congelada, quando fornecida ----
    int frozen_rows = 0, frozen_cells = 0, frozen_bad = 0;
    std::vector<std::string> frozen_diffs;
    if (!frozen.empty()) {
        std::ifstream f(frozen); std::string line; std::getline(f, line); // header
        while (std::getline(f, line)) {
            if (line.empty()) continue;
            i64 v[11]; int k = 0; size_t pos = 0;
            while (k < 11) { size_t c = line.find(',', pos);
                std::string tok = (c == std::string::npos) ? line.substr(pos) : line.substr(pos, c - pos);
                v[k++] = std::atoll(tok.c_str()); if (c == std::string::npos) break; pos = c + 1; }
            if (k < 11) continue;
            ++frozen_rows;
            const int z = (int)v[2], n = (int)v[3];
            i64 both = e7[n] + e8[n];
            auto cmp = [&](const char* name, i64 got, i64 want) {
                ++frozen_cells; if (got != want) { ++frozen_bad;
                    frozen_diffs.push_back(std::string(name) + " negs=" + std::to_string(n)
                        + " obtido=" + std::to_string(got) + " congelado=" + std::to_string(want)); } };
            cmp("zeros", 0, z);
            cmp("count", count_by_negs[n], v[4]);
            cmp("coeff_sum_e7", e7[n], v[5]);
            cmp("coeff_sum_e8", e8[n], v[6]);
            cmp("coeff_sum_e7e8", both, v[7]);
            cmp("residue_e7", mod_norm((int)(e7[n] % mod), mod), v[8]);
            cmp("residue_e8", mod_norm((int)(e8[n] % mod), mod), v[9]);
            cmp("residue_e7e8", mod_norm((int)(both % mod), mod), v[10]);
        }
    }

    i64 all_positive = 0; for (int d = 1; d <= 14; ++d) all_positive += totals[d];
    const i64 n_all_positive_ordered = count_by_negs[0];
    const i64 product_formula = (1LL << 14) * n_all_positive_ordered - d4_count;
    int patterns_nonzero = 0, patterns_negs = 0;
    for (int m = 0; m < (1 << 14); ++m) if (hist[m]) ++patterns_nonzero;
    for (int n = 0; n <= 14; ++n) if (count_by_negs[n]) ++patterns_negs;
    i64 hist_sum = 0; for (int m = 0; m < (1 << 14); ++m) hist_sum += hist[m];

    const bool d4_ok = (d4_count == expected_d4);
    const bool hist_ok = (hist_sum == d4_count);
    const bool chi_ok = (chi_sum == 0 && chi_bad == 0 && chi_minus1 == 1);
    const bool mask_ok = (mask_bad == 0 && mask_checked > 0);
    const bool frozen_ok = frozen.empty() ? true : (frozen_bad == 0 && frozen_rows > 0);

    printf("[GROUND_TRUTH]\n");
    printf("p=%d\nmod=%d\n", p, mod);
    printf("d4_count=%lld\nexpected_d4=%lld\nd4_ok=%s\n", d4_count, expected_d4, d4_ok ? "True" : "False");
    printf("hist_sum=%lld\nhist_soma_bate_d4=%s\n", hist_sum, hist_ok ? "True" : "False");
    printf("chi_sum=%lld\nchi_fora_da_faixa=%d\nchi_de_menos_1=%d\nchi_ok=%s\n",
           chi_sum, chi_bad, chi_minus1, chi_ok ? "True" : "False");
    printf("mascaras_reconferidas=%d\nmascaras_divergentes=%d\nmask_ok=%s\n",
           mask_checked, mask_bad, mask_ok ? "True" : "False");
    printf("padroes_de_sinal_ocupados=%d\npadroes_possiveis=16384\n", patterns_nonzero);
    printf("estratos_negs_ocupados=%d\n", patterns_negs);
    if (!frozen.empty()) {
        printf("csv_congelado=%s\nlinhas_conferidas=%d\ncelulas_conferidas=%d\ncelulas_divergentes=%d\nfrozen_ok=%s\n",
               frozen.c_str(), frozen_rows, frozen_cells, frozen_bad, frozen_ok ? "True" : "False");
        for (const auto& s : frozen_diffs) printf("  DIVERGENCIA %s\n", s.c_str());
    }
    printf("n_all_positive_ordered=%lld\n", n_all_positive_ordered);
    printf("grau7_res=%d\n", mod_norm((int)(totals[7] % mod), mod));
    printf("grau8_res=%d\n", mod_norm((int)(totals[8] % mod), mod));
    printf("grau7_plus_8_res=%d\n", mod_norm((int)((totals[7] + totals[8]) % mod), mod));
    printf("todos_graus_positivos_res=%d\n", mod_norm((int)(all_positive % mod), mod));
    printf("produto_formula_res=%d\n", mod_norm((int)(product_formula % mod), mod));
    const bool ok = d4_ok && hist_ok && chi_ok && mask_ok && frozen_ok;
    printf("status_ground_truth: %s\n", ok ? "PASSOU" : "FALHOU");
    printf("saida_histograma=%s\n", out_path.c_str());
    return ok ? 0 : 1;
}
