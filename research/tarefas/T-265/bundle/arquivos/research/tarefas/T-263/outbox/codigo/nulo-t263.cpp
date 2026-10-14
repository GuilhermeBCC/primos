// research-meta
// id: research.tarefas.t-263.nulo-t263
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// FRAGMENTO (nao compila sozinho): gera-copias-t263.js o concatena depois de m2_ec_psiE.cpp (verbatim ate antes de
// `int main(`). Adaptacao do driver de T-259 (nulo-t259.cpp): o sinal deixa de ser 50/50 e passa a ser +1 com
// probabilidade P (nulo COM VIES). Familias: FIXB P=npos/(npos+nneg) (primaria), MTB idem com MT, CTRL P=1/2 (controle: reproduz
// o nulo simetrico de T-259), FIXW P=(1+sum a/sum|a|)/2 (sensibilidade: vies ponderado por |a|).
//   psie_nulo.exe ap  <lo> <hi> <arquivo>             a_p do ORIGINAL (int16) de todo primo p>=5 em [lo,hi], em ordem; imprime g_ap_fail_count
//   psie_nulo.exe nulo <dir> <nchunks> <nFIXB> <nMTB> <nCTRL> <nFIXW>   le dir/ap_NNN.bin, confere, calcula theta real (seed 0) e as 4 familias
// theta = regressao log-log de m2_ec_psiE.cpp (funcao regress e filtros copiados sem alteracao), mesmos snapshots
// (report_snap), mesma ordem de soma e mesmas expressoes (ap*logp, ap/sqrt(p), S1+=ap), -ffp-contract=off.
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
    const i64 SEG = 1 << 20; vector<char> seg(SEG); vector<int16_t> buf; long long n = 0, z1c = 0, npos = 0, nneg = 0;
    for (i64 a = lo; a <= hi; a += SEG) {
        i64 b = min(a + SEG - 1, hi), len = b - a + 1;
        fill(seg.begin(), seg.begin() + len, 1);
        for (i64 q : sp) { if (q * q > b) break; i64 st = max(q * q, ((a + q - 1) / q) * q); for (i64 j = st; j <= b; j += q) seg[j - a] = 0; }
        buf.clear();
        for (i64 i = 0; i < len; i++) if (seg[i]) { i64 p = a + i; int ap = compute_ap_fast(p); if (ap > 32767 || ap < -32768) { printf("ERRO a_p fora de int16 p=%lld\n", (long long)p); return 3; } buf.push_back((int16_t)ap); n++; if (ap == 0 && p % 3 == 1) z1c++; if (ap > 0) npos++; if (ap < 0) nneg++; }
        fwrite(buf.data(), sizeof(int16_t), buf.size(), f);
    }
    fclose(f);
    printf("AP lo=%lld hi=%lld n=%lld fail=%lld zeros_p1mod3=%lld pos=%lld neg=%lld cpu_s=%.2f wall_s=%.2f\n", (long long)lo, (long long)hi, n, (long long)g_ap_fail_count, z1c, npos, nneg, cpu_s(), wall_s());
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

static int run_nulo(const char* dir, int nch, int nfix, int nmt, int nctrl, int nw) {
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
    long long nz = 0, p2nz = 0, hasse = 0, cmv = 0, z1 = 0, npos = 0, nneg = 0, n1m3 = 0; vector<int> z1l; double sumsq = 0;
    for (size_t i = 0; i < N; i++) {
        i64 p = P[i], a = A[i];
        if (a != 0) nz++; if (a > 0) npos++; if (a < 0) nneg++; if (p % 3 == 1) n1m3++;
        if (p % 3 == 2 && a != 0) p2nz++;
        if (a * a > 4 * p) hasse++;
        if (p % 3 == 1 && a == 0) { z1++; if (z1l.size() < 20) z1l.push_back((int)p); }
        if (a != 0) { i64 rem = 4 * p - a * a; bool ok = rem >= 0 && rem % 3 == 0; if (ok) { i64 v2 = rem / 3, v = (i64)llround(sqrt((double)v2)); ok = v * v == v2; } if (!ok) cmv++; }
        sumsq += (double)a * (double)a;
    }
    printf("G1 a_p!=0: %lld ; p=2mod3 com a_p!=0: %lld ; violacoes Hasse: %lld ; violacoes 4p-a^2=3b^2: %lld ; zeros em p=1mod3: %lld ; primeiros:", nz, p2nz, hasse, cmv, z1);
    for (int z : z1l) printf(" %d", z);
    printf("\nG1b pos=%lld neg=%lld zero=%lld primos_1mod3=%lld (a_p do ORIGINAL; sem oraculo de sinal)\n", npos, nneg, (long long)N - nz, n1m3);
    printf("sum_a2=%.6e (sum a_p^2 sobre primos>=5)\n", sumsq);
    double sabs = 0, ssig = 0; for (size_t i = 0; i < N; i++) { sabs += fabs((double)A[i]); ssig += (double)A[i]; }
    double Pcnt = (double)npos / (double)(npos + nneg), Pw = 0.5 * (1.0 + ssig / sabs);
    const double TWO64 = 18446744073709551616.0;
    uint64_t THR[5] = {0, (uint64_t)(Pcnt * TWO64), (uint64_t)(Pcnt * TWO64), 1ULL << 63, (uint64_t)(Pw * TWO64)};
    double Pm[5] = {0, Pcnt, Pcnt, 0.5, Pw};
    printf("G1c P_cnt=pos/(pos+neg)=%.9f P_ponderado=(1+sum_a/sum_abs)/2=%.9f sum_abs=%.6e sum_a=%.6e\n", Pcnt, Pw, sabs, ssig); fflush(stdout);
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
    // replica: modo 0 real, 1 FIXB, 2 MTB, 3 CTRL (P=1/2), 4 FIXW
    vector<Sums> S(sn.size());
    auto replica = [&](int modo, uint64_t seed, double& s1end) {
        double s1 = 0, psi = 0, s3 = 0; size_t i = 0;
        uint64_t w = 0; int nb = 0; std::mt19937_64 g;
        if (modo != 0 && modo != 2) sm_state = sm_mix(seed * 0xD1B54A32D192ED03ULL + 0x2545F4914F6CDD1DULL);
        if (modo == 2) { std::seed_seq sq{(uint32_t)(seed & 0xFFFFFFFFULL), (uint32_t)(seed >> 32), 0x5eedU, 0xC0FFEEU}; g.seed(sq); }
        auto passo = [&](size_t i2) {
            int ap;
            if (modo == 0) ap = A[i2];
            else {
                uint64_t r = (modo == 2) ? g() : sm_next();   // UMA palavra de 64 bits por primo (inclusive a_p=0)
                bool bit = r < THR[modo];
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
    // G3: momentos de S1 final por familia; esperado sob P: media=(2P-1)*sum|a|, var=(1-(2P-1)^2)*sum a^2
    static const char* NOMES[5] = {"REAL", "FIXB", "MTB", "CTRL", "FIXW"};
    static const uint64_t OFFS[5] = {0, 0, 0, 100000, 200000};   // sementes disjuntas por familia (CTRL, FIXW nao reusam os fluxos de FIXB)
    for (int m = 1; m <= 4; m++) {
        int nrep = m == 1 ? nfix : m == 2 ? nmt : m == 3 ? nctrl : nw; const char* nome = NOMES[m];
        double sa = 0, sb = 0;
        for (int sd = 1; sd <= nrep; sd++) { emite(nome, (uint64_t)sd + OFFS[m], m, s1e); sa += s1e; sb += s1e * s1e; }
        double mean = nrep ? sa / nrep : 0, var = nrep > 1 ? (sb - nrep * mean * mean) / (nrep - 1) : 0;
        double emean = (2 * Pm[m] - 1) * sabs, evar = (1 - (2 * Pm[m] - 1) * (2 * Pm[m] - 1)) * sumsq;
        printf("G3 %s n=%d P=%.9f S1final media=%.6e esperada=%.6e z_media=%.3f var_amostral=%.6e var_esperada=%.6e razao_var=%.6f\n", nome, nrep, Pm[m], mean, emean, (mean - emean) / sqrt(evar / (nrep ? nrep : 1)), var, evar, evar > 0 ? var / evar : 0.0);
        printf("FIM_FAMILIA %s n=%d cpu_s=%.1f wall_s=%.1f\n", nome, nrep, cpu_s(), wall_s()); fflush(stdout);
    }
    printf("Tempo total: cpu_s=%.1f wall_s=%.1f\n", cpu_s(), wall_s());
    return 0;
}

int main(int argc, char** argv) {
    T256_T0 = chrono::high_resolution_clock::now();
    if (argc >= 5 && !strcmp(argv[1], "ap")) return run_ap(atoll(argv[2]), atoll(argv[3]), argv[4]);
    if (argc >= 8 && !strcmp(argv[1], "nulo")) return run_nulo(argv[2], atoi(argv[3]), atoi(argv[4]), atoi(argv[5]), atoi(argv[6]), atoi(argv[7]));
    fprintf(stderr, "uso: psie_nulo ap <lo> <hi> <arq> | nulo <dir> <nchunks> <nFIXB> <nMTB> <nCTRL> <nFIXW>\n");
    return 2;
}
