// research-meta
// id: research.tarefas.t-261.teste-logd-v2
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Harness de T-261 (copia de T-257/teste-sucessor.cpp; UNICA mudanca de codigo: o #include, de m2_ec_fast_v2.cpp para m2_ec_logdetrend_v2.cpp): compara a_p do sucessor (compute_ap_fast_sucessor) com a contagem de pontos por
// forca bruta de y^2 = x^3 + 7 em todo p = 1 mod 3, 13 <= p <= LIM. Inclui m2_ec_logdetrend_v2.cpp com
// `main` renomeado, de modo que as funcoes testadas sao os bytes do sucessor entregue.
// Uso: g++ -O2 -std=c++17 -I<pasta de m2_ec_logdetrend_v2.cpp> -o teste teste-logd-v2.cpp ; ./teste [LIM]
//
// Oraculos (nenhum toca em compute_ap_fast): a_p = -soma_x chi(x^3+7) por
//   (A) tabela de quadrados (todo p da faixa);  (B) criterio de Euler, todo p <= 30000 (como T-239 G2).
#define main sucessor_main
#include "m2_ec_logdetrend_v2.cpp"
#undef main
#include <cstdlib>
#include <ctime>
#include <string>

static long long ap_tabela(long long p, std::vector<unsigned char> &sq) {
    std::fill(sq.begin(), sq.begin() + p, 0);
    for (long long x = 0; x < p; x++) sq[x * x % p] = 1;
    long long soma = 0;
    for (long long x = 0; x < p; x++) {
        long long v = ((x * x % p) * x + 7) % p;
        if (v == 0) continue;
        soma += sq[v] ? 1 : -1;
    }
    return -soma;
}
static long long ap_euler(long long p) {
    long long soma = 0;
    for (long long x = 0; x < p; x++) {
        long long v = ((x * x % p) * x + 7) % p;
        if (v == 0) continue;
        soma += (powmod(v, (p - 1) / 2, p) == 1) ? 1 : -1;
    }
    return -soma;
}

int main(int argc, char **argv) {
    long long LIM = argc > 1 ? atoll(argv[1]) : 400000;
    clock_t c0 = clock();
    auto w0 = std::chrono::steady_clock::now();
    // crivo proprio
    long long NS = LIM > 1000000 ? LIM : 1000000;
    std::vector<unsigned char> comp(NS + 1, 0);
    std::vector<long long> primos;
    for (long long i = 2; i <= NS; i++) {
        if (!comp[i]) { primos.push_back(i); for (long long j = i * i; j <= NS; j += i) comp[j] = 1; }
    }
    long long pi6 = 0; for (long long q : primos) if (q <= 1000000) pi6++;
    printf("GT pi(10^6) = %lld (esperado 78498) %s\n", pi6, pi6 == 78498 ? "OK" : "FALHA");
    if (pi6 != 78498) return 3;
    printf("LIM = %lld ; sucessor compilado %s\n", LIM,
#ifdef T257_SEM_V3
        "COM -DT257_SEM_V3 (v2 puro)"
#else
        "com desempate v3"
#endif
    );
    std::vector<unsigned char> sq(LIM + 1);
    long long n1 = 0, certo = 0, errado_nn = 0, abst = 0, hasse = 0, disc_oraculo = 0, nEuler = 0;
    long long v3_certo = 0, v3_errado = 0, v3_zero = 0;
    long long nmod2 = 0, mod2_ok = 0;
    for (long long p : primos) {
        if (p > LIM) break;
        if (p % 3 == 1 && p >= 13) {
            long long a = ap_tabela(p, sq);
            n1++;
            if (p <= 30000) { nEuler++; if (ap_euler(p) != a) { disc_oraculo++; printf("DISCORDA oraculos p=%lld\n", p); } }
            if ((double)a * a > 4.0 * p + 1e-9) { hasse++; printf("HASSE VIOLADO p=%lld a=%lld\n", p, a); }
            int r = compute_ap_fast_sucessor(p);
            if (r == a) certo++;
            else if (r == 0) { abst++; printf("ABSTENCAO p=%lld verdade=%lld obtido=0\n", p, a); }
            else { errado_nn++; printf("ERRO p=%lld verdade=%lld obtido=%d\n", p, a, r); }
            int r3 = compute_ap_fast_v3(p);
            if (r3 == a) v3_certo++; else if (r3 == 0) v3_zero++; else v3_errado++;
        } else if (p % 3 == 2 && p <= 30000 && p >= 5) {
            nmod2++;
            if (ap_tabela(p, sq) == 0 && compute_ap_fast_sucessor(p) == 0) mod2_ok++;
        }
    }
    printf("\nRESUMO (p = 1 mod 3, 13 <= p <= %lld)\n", LIM);
    printf("  primos testados N = %lld\n", n1);
    printf("  sucessor: certos = %lld ; valor nao nulo errado = %lld ; abstencao (0) = %lld\n", certo, errado_nn, abst);
    printf("  divergencias na leitura ESTRITA (errado + abstencao) = %lld\n", errado_nn + abst);
    printf("  v3 isolada (informativo): certos = %lld ; errados nao nulos = %lld ; zeros = %lld\n", v3_certo, v3_errado, v3_zero);
    printf("  desempates por v3 usados pelo sucessor = %d\n", g_sucessor_v3_usos);
    printf("  oraculo (B) Euler: p testados = %lld ; discordancias com (A) = %lld\n", nEuler, disc_oraculo);
    printf("  Hasse |a_p| <= 2 sqrt(p): violacoes = %lld\n", hasse);
    printf("  p = 2 mod 3, 5 <= p <= 30000: n = %lld ; a_p oraculo = 0 e sucessor = 0 em %lld\n", nmod2, mod2_ok);
    printf("  p = 7 (singular, fora da faixa): sucessor = %d\n", compute_ap_fast_sucessor(7));
    double cpu = (double)(clock() - c0) / CLOCKS_PER_SEC;
    double wall = std::chrono::duration<double>(std::chrono::steady_clock::now() - w0).count();
    printf("  tempo: parede %.3f s ; cpu %.3f s ; cpu/parede %.3f (informativo, OP-440)\n", wall, cpu, wall > 0 ? cpu / wall : 0.0);
    return (errado_nn + abst) ? 1 : 0;
}
