// research-meta
// id: research.tarefas.t-267.nulo-t267
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// FRAGMENTO (nao compila sozinho): gera-copias-t267.js o concatena depois de m2_ec_psiE.cpp (verbatim ate antes de
// `int main(`) + cornacchia_v2 (T-235) + compute_ap_fast_v2 (T-239). Derivado de nulo-t264.cpp (T-264): run_ap, o gerador de sinais
// (splitmix64 de FIX, uma saida por primo >=5, (u>>11) decide, u&1 fresco) e as regras U/K1/K2 sao os de T-264; a familia C sai.
// A diferenca: nao calcula theta. Por replica imprime S1 final (inteiro), S1 em p<=10^7 (inteiro) e a soma dos sinais dos a_p!=0.
//   U      bit = u&1                 (nulo FIX de T-256; == rho=0)
//   K1 rho cadeia em primos consecutivos de a_p!=0: se ha anterior e (u>>11)<floor(rho*2^53), bit = anterior; senao u&1
//   K2 rho idem, mas a cadeia anda por TODOS os primos>=5
//   psie_pod.exe ap    <lo> <hi> <arquivo>
//   psie_pod.exe poder <dir> <nchunks> <M> <spec1,spec2,...>    spec = U:0 | K1:rho | K2:rho, com sufixo opcional @M' (M' replicas em vez de M)
// Linhas de saida: GT, G1, SUMSQ, S1_FINAL_REAL, TEO (variancia exata da soma sob a cadeia), R (uma por replica), CNT (contadores G3/G4), FIM_F.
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

struct Cnt { long long nnz = 0, npos = 0, pairs = 0, eq = 0; double expeq = 0, gvar = 0, gapsum = 0; };
static const int NPW = 4096;
static double RPW[NPW];

// Uma replica. KIND: 0 = U, 2 = K1, 3 = K2 (numeracao de T-264). Mesmos sinais e mesma ordem de soma de T-264.
template <int KIND>
static void replica(uint64_t seed, double rho, uint64_t THR, size_t N, size_t N7, const int* AB, long long& s1e, long long& s17, long long& tsign, Cnt& c) {
    sm_state = sm_mix(seed * 0xD1B54A32D192ED03ULL + 0x2545F4914F6CDD1DULL);
    long long s1 = 0, ts = 0, lastnz = -1; bool prev = false, hasprev = false, lastbit = false; s17 = 0;
    for (size_t i = 0; i < N; i++) {
        uint64_t u = sm_next(); bool dec = (u >> 11) < THR, fresh = (u & 1), bit; int ab = AB[i];
        if (KIND == 0) bit = fresh;
        else if (KIND == 2) { if (ab > 0) { bit = (hasprev && dec) ? prev : fresh; prev = bit; hasprev = true; } else bit = fresh; }
        else { bit = (hasprev && dec) ? prev : fresh; prev = bit; hasprev = true; }
        if (ab > 0) {
            c.nnz++; if (bit) c.npos++; ts += bit ? 1 : -1; s1 += bit ? ab : -ab;
            if (KIND >= 2) {
                if (lastnz >= 0) {
                    long long gp = (KIND == 2) ? 1 : (long long)i - lastnz;
                    double rg = (gp < NPW) ? RPW[gp] : pow(rho, (double)gp), pe = 0.5 * (1.0 + rg);
                    c.pairs++; c.gapsum += (double)gp; c.expeq += pe; c.gvar += pe * (1.0 - pe); if (bit == lastbit) c.eq++;
                }
                lastnz = (long long)i; lastbit = bit;
            }
        }
        if (i + 1 == N7) s17 = s1;
    }
    s1e = s1; tsign = ts;
}

// Variancia EXATA de sum_i w_i x_i quando corr(x_i,x_j) = rho^|i-j| (x = sinais +-1 da cadeia): sum w^2 + 2 sum_i w_i F_i,
// F_{i+1} = rho (F_i + w_i). Sequencia K1: so os a_p!=0 (distancia em indice de a_p!=0); K2: todos os primos>=5 (distancia em indice de primo).
// w = |a_p| (variancia de S1) ou w = 1{a_p!=0} (variancia da soma de sinais, W). tot7 = valor acumulado antes do primo de indice N7 (so p<=10^7).
static void teo_seq(const int* AB, size_t N, size_t N7, double rho, bool k2, bool pesos_ab, double& tot, double& tot7) {
    double F = 0; tot = 0; tot7 = -1; bool got7 = false;
    for (size_t i = 0; i < N; i++) {
        if (i == N7) { tot7 = tot; got7 = true; }
        if (!k2 && AB[i] == 0) continue;
        double w = pesos_ab ? (double)AB[i] : (AB[i] > 0 ? 1.0 : 0.0);
        tot += w * w + 2.0 * w * F; F = rho * (F + w);
    }
    if (!got7) tot7 = tot;
}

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
    vector<char> comp(MAXP + 1, 0); vector<int> P;
    for (i64 i = 2; i <= MAXP; i++) { if (!comp[i]) { if (i >= 5) P.push_back((int)i); for (i64 j = i * i; j <= MAXP; j += i) comp[j] = 1; } }
    size_t N = P.size();
    long long pi7 = 2, pi8 = 2; size_t N7 = 0; for (int p : P) { pi8++; if (p <= 10000000) { pi7++; N7++; } }
    printf("GT pi(10^7)=%lld pi(10^8)=%lld ; (tabelado 664579 e 5761455) ; primos>=5: %zu ; primos>=5 com p<=10^7: %zu ; a_p lidos: %zu\n", pi7, pi8, N, N7, A.size());
    if (A.size() != N) { printf("ERRO contagem de a_p != contagem de primos\n"); return 2; }
    long long nz = 0, p2nz = 0, hasse = 0, cmv = 0, z1 = 0; vector<int> z1l; long long sumsq = 0, sumsq7 = 0, s1real = 0, s17real = 0;
    vector<int> AB(N);
    for (size_t i = 0; i < N; i++) {
        i64 p = P[i], a = A[i]; AB[i] = (int)llabs(a);
        if (a != 0) nz++;
        if (p % 3 == 2 && a != 0) p2nz++;
        if (a * a > 4 * p) hasse++;
        if (p % 3 == 1 && a == 0) { z1++; if (z1l.size() < 20) z1l.push_back((int)p); }
        if (a != 0) { i64 rem = 4 * p - a * a; bool ok = rem >= 0 && rem % 3 == 0; if (ok) { i64 v2 = rem / 3, v = (i64)llround(sqrt((double)v2)); ok = v * v == v2; } if (!ok) cmv++; }
        sumsq += a * a; s1real += a; if (i < N7) { sumsq7 += a * a; s17real += a; }
    }
    printf("G1 a_p!=0: %lld ; p=2mod3 com a_p!=0: %lld ; violacoes Hasse: %lld ; violacoes 4p-a^2=3b^2: %lld ; zeros em p=1mod3: %lld ; primeiros:", nz, p2nz, hasse, cmv, z1);
    for (int z : z1l) printf(" %d", z);
    printf("\nSUMSQ %lld SUMSQ7 %lld (sum a_p^2 sobre primos>=5; e sobre primos>=5 com p<=10^7)\n", sumsq, sumsq7);
    printf("S1_FINAL_REAL %lld S1_7_REAL %lld\n", s1real, s17real); fflush(stdout);
    string fl(flist); size_t pos = 0;
    while (pos <= fl.size()) {
        size_t q = fl.find(',', pos); if (q == string::npos) q = fl.size();
        string sp = fl.substr(pos, q - pos); pos = q + 1;
        size_t cl = sp.find(':'); if (cl == string::npos) { printf("ERRO spec %s\n", sp.c_str()); return 2; }
        string kd = sp.substr(0, cl), rest = sp.substr(cl + 1); int Mf = M; size_t at = rest.find('@');
        if (at != string::npos) { Mf = atoi(rest.substr(at + 1).c_str()); rest = rest.substr(0, at); }
        double v = atof(rest.c_str()); int KIND;
        if (kd == "U") KIND = 0; else if (kd == "K1") KIND = 2; else if (kd == "K2") KIND = 3; else { printf("ERRO kind %s\n", kd.c_str()); return 2; }
        double rho = (KIND >= 2) ? v : 0; uint64_t THR = (KIND == 0) ? 0 : (uint64_t)floor(v * 9007199254740992.0);
        RPW[0] = 1.0; for (int g = 1; g < NPW; g++) RPW[g] = RPW[g - 1] * rho;
        char fam[64]; snprintf(fam, sizeof fam, "%s_%.6f", kd.c_str(), v);
        {
            double V, V7, W, W7;
            if (KIND == 0) { V = 1.0; V7 = 1.0; W = (double)nz; double nz7 = 0; for (size_t i = 0; i < N7; i++) if (AB[i] > 0) nz7++; W7 = nz7; }
            else {
                double tw, tw7, ts, ts7;
                teo_seq(AB.data(), N, N7, rho, KIND == 3, true, tw, tw7); teo_seq(AB.data(), N, N7, rho, KIND == 3, false, ts, ts7);
                V = tw / (double)sumsq; V7 = tw7 / (double)sumsq7; W = ts; W7 = ts7;
            }
            printf("TEO %s V=%.12g V7=%.12g W=%.12g W7=%.12g\n", fam, V, V7, W, W7); fflush(stdout);
        }
        Cnt c; long long s1e, s17, ts;
        for (int sd = 1; sd <= Mf; sd++) {
            if (KIND == 0) replica<0>((uint64_t)sd, rho, THR, N, N7, AB.data(), s1e, s17, ts, c);
            else if (KIND == 2) replica<2>((uint64_t)sd, rho, THR, N, N7, AB.data(), s1e, s17, ts, c);
            else replica<3>((uint64_t)sd, rho, THR, N, N7, AB.data(), s1e, s17, ts, c);
            printf("R %s %d %lld %lld %lld\n", fam, sd, s1e, s17, ts);
        }
        printf("CNT %s M=%d nnz=%lld npos=%lld pairs=%lld eq=%lld expeq=%.6f gvar=%.6f gapsum=%.1f\n", fam, Mf, c.nnz, c.npos, c.pairs, c.eq, c.expeq, c.gvar, c.gapsum);
        printf("FIM_F %s M=%d cpu_s=%.1f wall_s=%.1f\n", fam, Mf, cpu_s(), wall_s()); fflush(stdout);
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
