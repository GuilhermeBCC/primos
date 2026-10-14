// research-meta
// id: research.tarefas.t-258.nulo-t258
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// FRAGMENTO (nao compila sozinho): gera-copias-t264.js o concatena depois de m2_ec_psiE.cpp (verbatim ate antes de
// `int main(`) + cornacchia_v2 (T-235) + compute_ap_fast_v2 (T-239). Derivado de nulo-t258.cpp (T-258) com outro MODELO ALTERNATIVO.
// Por primo p>=5 (inclusive a_p=0), uma saida u do splitmix64 de FIX (T-256): (u>>11) decide, u&1 e o sinal fresco.
//   U      referencia: bit = u&1                      => bit a bit o nulo FIX de T-256 (== f=0 == rho=0)
//   C f    vies concentrado: bit = (p>10^7 e (u>>11)<floor(f*2^53)) ou u&1   => P(+)=(1+f)/2 so para p>10^7; 1/2 para p<=10^7
//   K1 rho cadeia em primos consecutivos de a_p!=0: se ha anterior e (u>>11)<floor(rho*2^53), bit = anterior; senao u&1
//          => cadeia de Markov simetrica: P(+)=1/2, P(igual ao anterior)=(1+rho)/2, corr(lag k)=rho^k
//   K2 rho idem, mas a cadeia anda por TODOS os primos>=5 (a_p=0 inclusive; o sinal latente evolui e so pesa quando a_p!=0)
//   psie_pod.exe ap  <lo> <hi> <arquivo>                       a_p de v2 (int16), como T-256/T-258
//   psie_pod.exe poder <dir> <nchunks> <M> <spec1,spec2,...>    theta de seed 0 (real) e de seeds 1..M por spec (ex.: U:0,C:0.01,K1:0.05)
#include <cstring>
#include <string>
#include <random>
#include <cstdlib>
#include <cstdint>
#include <array>
#ifdef _WIN32
struct T256FT { unsigned int lo, hi; };
extern "C" __declspec(dllimport) int __stdcall GetProcessTimes(void*, T256FT*, T256FT*, T256FT*, T256FT*);
extern "C" __declspec(dllimport) void* __stdcall GetCurrentProcess(void);
static double cpu_s() { T256FT c, e, k, u; GetProcessTimes(GetCurrentProcess(), &c, &e, &k, &u);
    return (double)(((((unsigned long long)k.hi << 32) | k.lo)) + ((((unsigned long long)u.hi << 32) | u.lo))) / 1e7; }
#else
static double cpu_s() { return (double)clock() / CLOCKS_PER_SEC; }
#endif
static chrono::high_resolution_clock::time_point T256_T0;
static double wall_s() { return chrono::duration<double>(chrono::high_resolution_clock::now() - T256_T0).count(); }

// splitmix64 de T-252 (modo FIX), constantes verbatim de nulo-t252.inc
static uint64_t sm_state;
static uint64_t sm_next() { uint64_t z = (sm_state += 0x9E3779B97F4A7C15ULL); z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9ULL; z = (z ^ (z >> 27)) * 0x94D049BB133111EBULL; return z ^ (z >> 31); }
static uint64_t sm_mix(uint64_t z) { z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9ULL; z = (z ^ (z >> 27)) * 0x94D049BB133111EBULL; return z ^ (z >> 31); }

static int run_ap(i64 lo, i64 hi, const char* out) {
    if (lo < 5) lo = 5;
    i64 sq = (i64)sqrt((double)hi) + 2;
    vector<char> sm(sq + 1, 1); sm[0] = sm[1] = 0;
    for (i64 i = 2; i * i <= sq; i++) if (sm[i]) for (i64 j = i * i; j <= sq; j += i) sm[j] = 0;
    vector<i64> sp; for (i64 i = 2; i <= sq; i++) if (sm[i]) sp.push_back(i);
    FILE* f = fopen(out, "wb"); if (!f) { printf("ERRO nao abriu %s\n", out); return 2; }
    const i64 SEG = 1 << 20; vector<char> seg(SEG); vector<int16_t> buf; long long n = 0;
    for (i64 a = lo; a <= hi; a += SEG) {
        i64 b = min(a + SEG - 1, hi), len = b - a + 1;
        fill(seg.begin(), seg.begin() + len, 1);
        for (i64 q : sp) { if (q * q > b) break; i64 st = max(q * q, ((a + q - 1) / q) * q); for (i64 j = st; j <= b; j += q) seg[j - a] = 0; }
        buf.clear();
        for (i64 i = 0; i < len; i++) if (seg[i]) { i64 p = a + i; int ap = compute_ap_fast_v2(p); buf.push_back((int16_t)ap); n++; }
        fwrite(buf.data(), sizeof(int16_t), buf.size(), f);
    }
    fclose(f);
    printf("AP lo=%lld hi=%lld n=%lld cpu_s=%.2f wall_s=%.2f\n", (long long)lo, (long long)hi, n, cpu_s(), wall_s());
    return 0;
}

struct Snap2 { double X; size_t idx; };   // idx = quantos primos (>=5) ja somados, inclusive este
using Sums = array<double, 3>;            // S1, psiE, S3 (= S_sqrt do programa)
struct Th { double th[3]; double r2[3]; int n[3]; };

// funcao regress de m2_ec_psiE.cpp, copiada sem alteracao
static pair<double, double> regress(vector<pair<double, double>>& pts) {
    int n = pts.size(); if (n < 3) return {-1, 0};
    double sx = 0, sy = 0, sxx = 0, sxy = 0;
    for (auto& [x, y] : pts) { sx += x; sy += y; sxx += x * x; sxy += x * y; }
    double theta = (n * sxy - sx * sy) / (n * sxx - sx * sx);
    double b = (sy - theta * sx) / n;
    double my = sy / n, ss_tot = 0, ss_res = 0;
    for (auto& [x, y] : pts) { ss_tot += (y - my) * (y - my); ss_res += (y - theta * x - b) * (y - theta * x - b); }
    return {theta, 1.0 - ss_res / ss_tot};
}
// filtros de m2_ec_psiE.cpp: X>=5000; |psiE|>1; |S1|>1; |S_sqrt|>0.01
static Th theta_de(const vector<Snap2>& sn, const vector<Sums>& S, size_t ns) {
    vector<pair<double, double>> pts_psi, pts_s1, pts_sqrt;
    for (size_t k = 0; k < ns; k++) {
        double X = sn[k].X; if (X < 5000) continue;
        double s1 = S[k][0], psi = S[k][1], ss = S[k][2];
        if (fabs(psi) > 1) pts_psi.push_back({log(X), log(fabs(psi))});
        if (fabs(s1) > 1) pts_s1.push_back({log(X), log(fabs(s1))});
        if (fabs(ss) > 0.01) pts_sqrt.push_back({log(X), log(fabs(ss))});
    }
    Th t; auto a = regress(pts_s1), b = regress(pts_psi), c = regress(pts_sqrt);
    t.th[0] = a.first; t.th[1] = b.first; t.th[2] = c.first; t.r2[0] = a.second; t.r2[1] = b.second; t.r2[2] = c.second;
    t.n[0] = pts_s1.size(); t.n[1] = pts_psi.size(); t.n[2] = pts_sqrt.size();
    return t;
}

static int KIND = 0; static double RHO = 0; static bool LASTBIT = false; static double sumabs_gt7 = 0;
static long long G_NPOS = 0, G_NNZ = 0;       // sinais + / total entre primos com a_p!=0 (todas as replicas)
static long long G_HNPOS = 0, G_HNNZ = 0;     // idem, so p<=10^7 (kind C: deve ser 1/2)
static long long G_PAIRS = 0, G_EQ = 0; static double G_EXPEQ = 0, G_GAPSUM = 0; // pares consecutivos de a_p!=0: total, iguais, esperado, soma do gap em indices de primo
static int run_poder(const char* dir, int nch, int M, const char* flist) {
    const i64 MAXP = 100000000LL;
    vector<int16_t> A;
    for (int c = 0; c < nch; c++) {
        char nm[1024]; snprintf(nm, sizeof nm, "%s/ap_%03d.bin", dir, c);
        FILE* f = fopen(nm, "rb"); if (!f) { printf("ERRO falta %s\n", nm); return 2; }
        fseek(f, 0, SEEK_END); long sz = ftell(f); fseek(f, 0, SEEK_SET);
        size_t m0 = A.size(); A.resize(m0 + sz / 2);
        size_t k = fread(A.data() + m0, sizeof(int16_t), sz / 2, f); fclose(f);
        if ((long)k != sz / 2) { printf("ERRO leitura %s\n", nm); return 2; }
    }
    // primos >=5 por crivo proprio
    vector<char> comp(MAXP + 1, 0); vector<int> P;
    for (i64 i = 2; i <= MAXP; i++) { if (!comp[i]) { if (i >= 5) P.push_back((int)i); for (i64 j = i * i; j <= MAXP; j += i) comp[j] = 1; } }
    size_t N = P.size();
    long long pi7 = 2, pi8 = 2; for (int p : P) { pi8++; if (p <= 10000000) pi7++; }
    printf("GT pi(10^7)=%lld pi(10^8)=%lld ; (tabelado 664579 e 5761455) ; primos>=5: %zu ; a_p lidos: %zu\n", pi7, pi8, N, A.size());
    if (A.size() != N) { printf("ERRO contagem de a_p != contagem de primos\n"); return 2; }
    // G1: a_p=0 em p=2 mod 3; Hasse; 4p-a^2=3b^2; zeros em p=1 mod 3
    long long nz = 0, p2nz = 0, hasse = 0, cmv = 0, z1 = 0; vector<int> z1l; double sumsq = 0;
    for (size_t i = 0; i < N; i++) {
        i64 p = P[i], a = A[i];
        if (a != 0) nz++;
        if (p % 3 == 2 && a != 0) p2nz++;
        if (a * a > 4 * p) hasse++;
        if (p % 3 == 1 && a == 0) { z1++; if (z1l.size() < 20) z1l.push_back((int)p); }
        if (a != 0) { i64 rem = 4 * p - a * a; bool ok = rem >= 0 && rem % 3 == 0; if (ok) { i64 v2 = rem / 3, v = (i64)llround(sqrt((double)v2)); ok = v * v == v2; } if (!ok) cmv++; }
        sumsq += (double)a * (double)a;
    }
    printf("G1 a_p!=0: %lld ; p=2mod3 com a_p!=0: %lld ; violacoes Hasse: %lld ; violacoes 4p-a^2=3b^2: %lld ; zeros em p=1mod3: %lld ; primeiros:", nz, p2nz, hasse, cmv, z1);
    for (int z : z1l) printf(" %d", z);
    printf("\nsum_a2=%.6e (sum a_p^2 sobre primos>=5)\n", sumsq); fflush(stdout);
    // snapshots exatamente como report_snap
    vector<Snap2> sn; double next = 1000;
    for (size_t i = 0; i < N; i++) {
        double p = (double)P[i];
        if (p >= next) { sn.push_back({p, i + 1}); if (next < 1e4) next *= 2; else if (next < 1e5) next += 1e4; else if (next < 1e6) next += 1e5; else if (next < 1e7) next += 1e6; else next += 1e7; }
    }
    size_t ns7 = 0; for (auto& s : sn) if (s.X <= 1e7) ns7++;
    printf("SNAPS total=%zu ate_1e7=%zu ultimo_X_1e7=%.6e ultimo_X_1e8=%.6e\n", sn.size(), ns7, sn[ns7 - 1].X, sn.back().X);
    vector<double> LG(N), SQ(N); vector<int> AB(N);
    for (size_t i = 0; i < N; i++) { LG[i] = log((double)P[i]); SQ[i] = sqrt((double)P[i]); AB[i] = abs((int)A[i]); }
    // replica: modo 0 real, 1 FIX, 2 MT
    vector<Sums> S(sn.size());
    uint64_t THR = 0;
    auto replica = [&](int modo, uint64_t seed, double& s1end) {
        double s1 = 0, psi = 0, s3 = 0; size_t i = 0;
        uint64_t w = 0; int nb = 0; std::mt19937_64 g;
        int hasprev = 0; bool prev = false; long long lastnz = -1;
        if (modo == 1) sm_state = sm_mix(seed * 0xD1B54A32D192ED03ULL + 0x2545F4914F6CDD1DULL);
        if (modo == 2) { std::seed_seq sq{(uint32_t)(seed & 0xFFFFFFFFULL), (uint32_t)(seed >> 32), 0x5eedU, 0xC0FFEEU}; g.seed(sq); }
        auto passo = [&](size_t i2) {
            int ap;
            if (modo == 0) ap = A[i2];
            else {
                bool bit;
                if (modo == 1) {
                    uint64_t u = sm_next(); bool dec = (u >> 11) < THR, fresh = (u & 1);
                    if (KIND == 0) bit = fresh;
                    else if (KIND == 1) bit = (P[i2] > 10000000 && dec) || fresh;
                    else if (KIND == 2) { if (AB[i2] > 0) { bit = (hasprev && dec) ? prev : fresh; prev = bit; hasprev = 1; } else bit = fresh; }
                    else { bit = (hasprev && dec) ? prev : fresh; prev = bit; hasprev = 1; }
                    if (AB[i2] > 0) {
                        if (KIND == 1 && P[i2] <= 10000000) { G_HNNZ++; if (bit) G_HNPOS++; }
                        if (KIND >= 2) {
                            if (lastnz >= 0) { long long gp = (KIND == 2) ? 1 : (long long)i2 - lastnz; G_PAIRS++; G_GAPSUM += (double)gp; G_EXPEQ += 0.5 * (1.0 + pow(RHO, (double)gp)); if (bit == LASTBIT) G_EQ++; }
                            lastnz = (long long)i2; LASTBIT = bit;
                        }
                    }
                } else { if (nb == 0) { w = g(); nb = 64; } bit = w & 1; w >>= 1; nb--; }
                if (AB[i2] > 0) { G_NNZ++; if (bit) G_NPOS++; }
                ap = bit ? AB[i2] : -AB[i2];
            }
            psi += ap * LG[i2]; s1 += ap; s3 += ap / SQ[i2];
        };
        for (size_t k = 0; k < sn.size(); k++) { for (; i < sn[k].idx; i++) passo(i); S[k] = {s1, psi, s3}; }
        for (; i < N; i++) passo(i);
        s1end = s1;
    };
    auto emite = [&](const char* fam, uint64_t seed, int modo, double& s1end) {
        replica(modo, seed, s1end);
        Th t7 = theta_de(sn, S, ns7), t8 = theta_de(sn, S, sn.size());
        const Th* ts[2] = {&t7, &t8}; const char* esc[2] = {"7", "8"};
        for (int e = 0; e < 2; e++) {
            const Th& t = *ts[e];
            printf("TH %s %s %llu %.6f %.6f %.6f %.6f %.6f %.6f %d %d %d\n", fam, esc[e], (unsigned long long)seed, t.th[0], t.th[1], t.th[2], t.r2[0], t.r2[1], t.r2[2], t.n[0], t.n[1], t.n[2]);
        }
    };
    double s1e;
    emite("REAL", 0, 0, s1e);
    printf("S1_FINAL_REAL %.1f\n", s1e); fflush(stdout);
    double sumabs = 0; for (size_t i = 0; i < N; i++) { sumabs += AB[i]; if (P[i] > 10000000) sumabs_gt7 += AB[i]; }
    printf("sum_abs_ap=%.6e (sum |a_p| sobre primos>=5) ; sum_abs_ap_p>1e7=%.6e\n", sumabs, sumabs_gt7);
    string fl(flist); size_t pos = 0;
    while (pos <= fl.size()) {
        size_t q = fl.find(',', pos); if (q == string::npos) q = fl.size();
        string sp = fl.substr(pos, q - pos); pos = q + 1;
        size_t cl = sp.find(':'); if (cl == string::npos) { printf("ERRO spec %s\n", sp.c_str()); return 2; }
        string kd = sp.substr(0, cl); double v = atof(sp.substr(cl + 1).c_str());
        if (kd == "U") KIND = 0; else if (kd == "C") KIND = 1; else if (kd == "K1") KIND = 2; else if (kd == "K2") KIND = 3; else { printf("ERRO kind %s\n", kd.c_str()); return 2; }
        RHO = (KIND >= 2) ? v : 0; THR = (KIND == 0) ? 0 : (uint64_t)floor(v * 9007199254740992.0);
        char fam[64]; snprintf(fam, sizeof fam, "%s_%.6f", kd.c_str(), v);
        G_NPOS = 0; G_NNZ = 0; G_HNPOS = 0; G_HNNZ = 0; G_PAIRS = 0; G_EQ = 0; G_EXPEQ = 0; G_GAPSUM = 0; double sa = 0;
        for (int sd = 1; sd <= M; sd++) { emite(fam, (uint64_t)sd, 1, s1e); sa += s1e; }
        double fpos = (double)G_NPOS / (double)G_NNZ, se = 0.5 / sqrt((double)G_NNZ);
        double espmais = 0.5;   // kinds U, K1, K2: marginal simetrica
        if (KIND == 1) { double nH = (double)G_HNNZ, nT = (double)G_NNZ; espmais = (0.5 * nH + 0.5 * (1.0 + v) * (nT - nH)) / nT; } // C: mistura de p<=10^7 (1/2) e p>10^7 ((1+f)/2), pesos empiricos
        printf("G3 %s M=%d THR=%llu frac_mais=%.8f esperado=%.8f (z=%.3f, SE binomial %.2e) S1final_media=%.6e\n", fam, M, (unsigned long long)THR, fpos, espmais, (fpos - espmais) / se, se, sa / M);
        if (KIND == 1) { double fh = (double)G_HNPOS / (double)G_HNNZ; printf("G3H %s so p<=1e7: frac_mais=%.8f esperado=0.50000000 (z=%.3f) n=%lld ; f*sum_abs_ap_p>1e7=%.6e\n", fam, fh, (fh - 0.5) / (0.5 / sqrt((double)G_HNNZ)), G_HNNZ, v * sumabs_gt7); }
        if (KIND >= 2) { double fe = (double)G_EQ / (double)G_PAIRS, ee = G_EXPEQ / (double)G_PAIRS; printf("G4 %s pares_a_p!=0_consecutivos=%lld gap_medio_em_primos=%.4f iguais=%.8f esperado=%.8f (z=%.3f, SE binomial %.2e; aproximado: pares da mesma cadeia nao sao independentes)\n", fam, G_PAIRS, G_GAPSUM / (double)G_PAIRS, fe, ee, (fe - ee) / (0.5 / sqrt((double)G_PAIRS)), 0.5 / sqrt((double)G_PAIRS)); }
        printf("FIM_F %s M=%d cpu_s=%.1f wall_s=%.1f\n", fam, M, cpu_s(), wall_s()); fflush(stdout);
    }
    printf("Tempo total: cpu_s=%.1f wall_s=%.1f\n", cpu_s(), wall_s());
    return 0;
}

int main(int argc, char** argv) {
    T256_T0 = chrono::high_resolution_clock::now();
    if (argc >= 5 && !strcmp(argv[1], "ap")) return run_ap(atoll(argv[2]), atoll(argv[3]), argv[4]);
    if (argc >= 6 && !strcmp(argv[1], "poder")) return run_poder(argv[2], atoi(argv[3]), atoi(argv[4]), argv[5]);
    fprintf(stderr, "uso: psie_pod ap <lo> <hi> <arq> | poder <dir> <nchunks> <M> <spec1,spec2,...>\n");
    return 2;
}
