#include <array>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>

using i64 = long long;

struct Factor {
    char kind;
    int a;
    int b;
};

static std::vector<Factor> all_factors() {
    std::vector<Factor> factors;
    for (int i = 0; i < 4; ++i) {
        factors.push_back({'A', i, 0});
        factors.push_back({'A', i, 1});
    }
    for (int i = 0; i < 4; ++i) {
        for (int j = i + 1; j < 4; ++j) {
            factors.push_back({'E', i, j});
        }
    }
    return factors;
}

static int mod_norm(int x, int p) {
    x %= p;
    if (x < 0) x += p;
    return x;
}

static int factor_value(const Factor& f, const std::array<int, 4>& xs, int p) {
    if (f.kind == 'A') {
        return mod_norm(f.b == 0 ? xs[f.a] : xs[f.a] - 1, p);
    }
    return mod_norm(xs[f.a] - xs[f.b], p);
}

static std::array<i64, 15> elementary_coeffs(const std::array<int, 14>& signs) {
    std::array<i64, 15> coeff{};
    coeff[0] = 1;
    int max_degree = 0;
    for (int sign : signs) {
        if (sign == 0) continue;
        ++max_degree;
        for (int degree = max_degree; degree >= 1; --degree) {
            coeff[degree] += sign * coeff[degree - 1];
        }
    }
    return coeff;
}

int main() {
    const int p = 97;
    const int mod = p - 5;
    const auto factors = all_factors();
    const i64 expected_d4 = 1LL * (p - 2) * (p - 3) * (p - 4) * (p - 5);

    std::array<int, 97> chi{};
    chi[0] = 0;
    for (int x = 1; x < p; ++x) {
        int v = 1;
        for (int e = 0; e < (p - 1) / 2; ++e) v = (v * x) % p;
        chi[x] = (v == p - 1) ? -1 : v;
    }

    std::array<std::array<i64, 15>, 15> count{};
    std::array<std::array<i64, 15>, 15> e7{};
    std::array<std::array<i64, 15>, 15> e8{};
    std::array<i64, 15> totals{};
    i64 d4_count = 0;

    std::vector<int> values;
    for (int x = 0; x < p; ++x) {
        if (x != 0 && x != 1) values.push_back(x);
    }

    for (int x1 : values) {
        for (int x2 : values) {
            if (x2 == x1) continue;
            for (int x3 : values) {
                if (x3 == x1 || x3 == x2) continue;
                for (int x4 : values) {
                    if (x4 == x1 || x4 == x2 || x4 == x3) continue;
                    std::array<int, 4> xs{x1, x2, x3, x4};
                    std::array<int, 14> signs{};
                    int zeros = 0;
                    int negs = 0;
                    for (int i = 0; i < 14; ++i) {
                        signs[i] = chi[factor_value(factors[i], xs, p)];
                        if (signs[i] == 0) ++zeros;
                        if (signs[i] == -1) ++negs;
                    }
                    auto coeff = elementary_coeffs(signs);
                    ++count[zeros][negs];
                    e7[zeros][negs] += coeff[7];
                    e8[zeros][negs] += coeff[8];
                    for (int d = 0; d <= 14; ++d) totals[d] += coeff[d];
                    ++d4_count;
                }
            }
        }
    }

    const std::string base = "obsidian/labs/sato_tate_vertical_cliques/";
    const std::string csv_path = base + "resultados/granular_p97_estratos_sinais.csv";
    const std::string txt_path = base + "resultados/granular_p97_estratos_sinais.txt";

    std::ofstream csv(csv_path);
    csv << "p,mod,zeros,negs,count,coeff_sum_e7,coeff_sum_e8,coeff_sum_e7e8,residue_e7,residue_e8,residue_e7e8\n";
    int pattern_count = 0;
    for (int z = 0; z <= 14; ++z) {
        for (int n = 0; n <= 14; ++n) {
            if (count[z][n] == 0) continue;
            ++pattern_count;
            i64 both = e7[z][n] + e8[z][n];
            csv << p << "," << mod << "," << z << "," << n << "," << count[z][n] << ","
                << e7[z][n] << "," << e8[z][n] << "," << both << ","
                << mod_norm(static_cast<int>(e7[z][n] % mod), mod) << ","
                << mod_norm(static_cast<int>(e8[z][n] % mod), mod) << ","
                << mod_norm(static_cast<int>(both % mod), mod) << "\n";
        }
    }

    i64 all_positive = 0;
    for (int d = 1; d <= 14; ++d) all_positive += totals[d];
    const i64 n_all_positive_ordered = count[0][0];
    const i64 product_formula = (1LL << 14) * n_all_positive_ordered - d4_count;

    std::ofstream txt(txt_path);
    auto write = [&](const std::string& s) {
        txt << s << "\n";
        std::cout << s << "\n";
    };
    write("[VALIDACAO]");
    write("hipotese: p=97 granular por estratos de sinais completa o gate para candidatos nao globais");
    write("arquivo_teorico: teorias/granular_p97_estratos_sinais_v1.md");
    write("arquivo_teste: validacoes/granular_p97_estratos_sinais.cpp");
    write("entrada: p=97, 14 fatores de c4(Gamma_e), dominio D4");
    write("criterio_sucesso: D4 correto e soma global reproduz residuo 8 mod 92");
    write("nivel_rigor: R2 computacional local");
    write("");
    write("p=97");
    write("mod=92");
    write("d4_count=" + std::to_string(d4_count));
    write("expected_d4=" + std::to_string(expected_d4));
    write(std::string("d4_ok=") + (d4_count == expected_d4 ? "True" : "False"));
    write("pattern_count=" + std::to_string(pattern_count));
    write("n_all_positive_ordered=" + std::to_string(n_all_positive_ordered));
    write("grau7_res=" + std::to_string(mod_norm(static_cast<int>(totals[7] % mod), mod)));
    write("grau8_res=" + std::to_string(mod_norm(static_cast<int>(totals[8] % mod), mod)));
    write("grau7_plus_8_res=" + std::to_string(mod_norm(static_cast<int>((totals[7] + totals[8]) % mod), mod)));
    write("todos_graus_positivos_res=" + std::to_string(mod_norm(static_cast<int>(all_positive % mod), mod)));
    write("produto_formula_res=" + std::to_string(mod_norm(static_cast<int>(product_formula % mod), mod)));
    write("");
    write("[RESUMO]");
    const bool ok = (d4_count == expected_d4) && (all_positive % mod + mod) % mod == 8 && (product_formula % mod + mod) % mod == 8;
    write(std::string("status_global: ") + (ok ? "PASSOU" : "FALHOU"));
    write("resultado_obtido: tabela_granular_p97_gerada");
    write("limite_da_validacao: nao valida X_k/W_3; tabela serve apenas para reexecutar S1-309 no gate completo");
    write("proximo_passo: reexecutar mapa de estratos nao globais incluindo p=97");
    return ok ? 0 : 1;
}
