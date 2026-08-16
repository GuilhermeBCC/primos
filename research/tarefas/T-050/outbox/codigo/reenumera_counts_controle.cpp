// CONTROLE de T-050: reenumera D4 e recomputa a coluna `count` por estrato
// (zeros, negs), para p = 61, 73, 89, 97.
//
// Por que existe: as tabelas congeladas de p=61/73/89 nao trazem o estrato
// all-positive (zeros=0, negs=0), e a de p=97 traz count=1680. A montagem
// conferiu as colunas de COEFICIENTE contra a forma fechada, mas a coluna
// `count` nunca foi conferida entre as duas implementacoes independentes
// (Python para 61/73/89, C++ para 97). Este programa faz essa conferencia e
// distingue bug de fenomeno.
//
// Primos 101, 109, 113 (todos == 1 mod 4, fora do gate) entram para o braco
// fora-do-gate do nulo 2 (anti-R-13).
//
// FACTORS, chi e factor_value sao copia verbatim de
// arquivos/.../validacoes/granular_p97_estratos_sinais.cpp, com o unico
// desvio de ser parametrizado em p. NAO grava em obsidian/: a saida vai para
// stdout e o chamador redireciona para outbox/.

#include <array>
#include <iostream>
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

static void run(int p) {
    const auto factors = all_factors();
    const i64 expected_d4 = 1LL * (p - 2) * (p - 3) * (p - 4) * (p - 5);

    std::vector<int> chi(p, 0);
    for (int x = 1; x < p; ++x) {
        i64 v = 1;
        for (int e = 0; e < (p - 1) / 2; ++e) v = (v * x) % p;
        chi[x] = (v == p - 1) ? -1 : static_cast<int>(v);
    }

    std::array<std::array<i64, 15>, 15> count{};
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
                    int zeros = 0;
                    int negs = 0;
                    for (int i = 0; i < 14; ++i) {
                        int s = chi[factor_value(factors[i], xs, p)];
                        if (s == 0) ++zeros;
                        if (s == -1) ++negs;
                    }
                    ++count[zeros][negs];
                    ++d4_count;
                }
            }
        }
    }

    std::cout << "# p=" << p << " d4_count=" << d4_count
              << " expected_d4=" << expected_d4
              << " d4_ok=" << (d4_count == expected_d4 ? "True" : "False") << "\n";
    for (int z = 0; z <= 14; ++z) {
        for (int n = 0; n <= 14; ++n) {
            if (count[z][n] == 0) continue;
            std::cout << p << "," << z << "," << n << "," << count[z][n] << "\n";
        }
    }
    std::cout << "# p=" << p << " count_all_positive(z=0,n=0)=" << count[0][0] << "\n";
}

int main() {
    std::cout << "p,zeros,negs,count\n";
    for (int p : {61, 73, 89, 97, 101, 109, 113}) run(p);
    return 0;
}
