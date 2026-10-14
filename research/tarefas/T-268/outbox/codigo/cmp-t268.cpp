// research-meta
// id: research.tarefas.t-268.cmp-t268
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// FRAGMENTO (nao compila sozinho): gera-copias-t268.js o concatena depois de m2_ec_fast_v2.cpp VERBATIM ate antes de `int main(){`
// (o que da acesso a cornacchia_v2, compute_ap_fast_sucessor e g_sucessor_v3_usos). Dois modos:
//   cmp_t268.exe cmp  <lo> <hi> <arquivo-ap-original>   le os a_p int16 do ORIGINAL (gerados por psie_nulo.exe ap, m2_ec_psiE.cpp
//        verbatim + nulo-t263.cpp), recalcula a_p de v2 (compute_ap_fast_sucessor) para todo primo p>=5 em [lo,hi], na mesma ordem,
//        e imprime contagens: por lado (ORIG, V2, REC) pos/neg/zero, 100 faixas de x=|a|/(2 sqrt p) de largura 0,01, divisao exata
//        x>=1/2 (a^2>=p), discordancias por tipo, matriz 8x8 de classes de a_p, lista de discordancias.
//        REC = reconstrucao algebrica de RC-T-266 a partir de v2: a_p de v2 com a classe -(2s+t) trocada por 0.
//   cmp_t268.exe orac <p> [p...]   oraculo de forca bruta O(p): a_p = p - #{(x,y) afins}, com tabela de quadrados mod p.
// Classes (p = 1 mod 3, (s,t) de cornacchia_v2, 0<=s<=t): c0=2s+t, c1=s+2t, c2=t-s;
//   0:+c0 1:-c0 2:+c1 3:-c1 4:+c2 5:-c2 6:zero 7:outro (ou cornacchia_v2 falhou).
#include <cstring>
#include <string>
#include <cstdlib>
#include <cstdint>
#include <array>
#ifdef _WIN32
struct T268FT { unsigned int lo, hi; };
extern "C" __declspec(dllimport) int __stdcall GetProcessTimes(void*, T268FT*, T268FT*, T268FT*, T268FT*);
extern "C" __declspec(dllimport) void* __stdcall GetCurrentProcess(void);
static double cpu_s() { T268FT c, e, k, u; GetProcessTimes(GetCurrentProcess(), &c, &e, &k, &u);
    return (double)(((((unsigned long long)k.hi << 32) | k.lo)) + ((((unsigned long long)u.hi << 32) | u.lo))) / 1e7; }
#else
static double cpu_s() { return (double)clock() / CLOCKS_PER_SEC; }
#endif
static chrono::high_resolution_clock::time_point T268_T0;
static double wall_s() { return chrono::duration<double>(chrono::high_resolution_clock::now() - T268_T0).count(); }

static const int NB = 100;
struct T268Side {
    long long pos = 0, neg = 0, zero = 0, zero_p1 = 0, zero_p2 = 0, p2nz = 0, hasse = 0, cm = 0;
    long long sum_a = 0, sum_abs = 0;
    double mu_num = 0;   // soma a/sqrt(p), na ordem dos primos
    long long ge_pos = 0, ge_neg = 0, lt_pos = 0, lt_neg = 0;   // x>=1/2 por teste inteiro a^2>=p
    vector<long long> bpos, bneg;
    T268Side() : bpos(NB, 0), bneg(NB, 0) {}
};
static void absorb(T268Side& S, i64 p, int a) {
    S.mu_num += (double)a / sqrt((double)p);
    if (a == 0) { S.zero++; if (p % 3 == 1) S.zero_p1++; else S.zero_p2++; return; }
    if (p % 3 == 2) S.p2nz++;
    if (a > 0) S.pos++; else S.neg++;
    S.sum_a += a; S.sum_abs += (a > 0 ? a : -a);
    i64 a2 = (i64)a * a;
    if (a2 > 4 * p) S.hasse++;
    i64 rem = 4 * p - a2; bool ok = rem >= 0 && rem % 3 == 0;
    if (ok) { i64 v2q = rem / 3, v = (i64)llround(sqrt((double)v2q)); ok = (v * v == v2q); }
    if (!ok) S.cm++;
    double x = fabs((double)a) / (2.0 * sqrt((double)p));
    int b = (int)floor(x * NB); if (b >= NB) b = NB - 1;
    if (a > 0) S.bpos[b]++; else S.bneg[b]++;
    if (a2 >= p) { if (a > 0) S.ge_pos++; else S.ge_neg++; } else { if (a > 0) S.lt_pos++; else S.lt_neg++; }
}
static void print_side(const char* nm, const T268Side& S) {
    printf("SIDE %s pos=%lld neg=%lld zero=%lld zero_p1=%lld zero_p2=%lld p2nz=%lld hasse=%lld cm=%lld sum_a=%lld sum_abs=%lld mu_num=%.17g ge_pos=%lld ge_neg=%lld lt_pos=%lld lt_neg=%lld\n",
           nm, S.pos, S.neg, S.zero, S.zero_p1, S.zero_p2, S.p2nz, S.hasse, S.cm, S.sum_a, S.sum_abs, S.mu_num, S.ge_pos, S.ge_neg, S.lt_pos, S.lt_neg);
    printf("BIN %s", nm);
    for (int b = 0; b < NB; b++) printf(" %lld,%lld", S.bpos[b], S.bneg[b]);
    printf("\n");
}
static int t268_cls(int a, int s, int t) {
    if (a == 0) return 6;
    int c0 = 2 * s + t, c1 = s + 2 * t, c2 = t - s;
    if (a == c0) return 0; if (a == -c0) return 1; if (a == c1) return 2; if (a == -c1) return 3; if (a == c2) return 4; if (a == -c2) return 5;
    return 7;
}

static int run_cmp(i64 lo, i64 hi, const char* fn) {
    if (lo < 5) lo = 5;
    vector<int16_t> O;
    { FILE* f = fopen(fn, "rb"); if (!f) { printf("ERRO nao abriu %s\n", fn); return 2; }
      fseek(f, 0, SEEK_END); long sz = ftell(f); fseek(f, 0, SEEK_SET); O.resize(sz / 2);
      size_t k = fread(O.data(), sizeof(int16_t), sz / 2, f); fclose(f);
      if ((long)k != sz / 2) { printf("ERRO leitura %s\n", fn); return 2; } }
    i64 sq = (i64)sqrt((double)hi) + 2;
    vector<char> sm(sq + 1, 1); sm[0] = sm[1] = 0;
    for (i64 i = 2; i * i <= sq; i++) if (sm[i]) for (i64 j = i * i; j <= sq; j += i) sm[j] = 0;
    vector<i64> sp; for (i64 i = 2; i <= sq; i++) if (sm[i]) sp.push_back(i);
    const i64 SEG = 1 << 20; vector<char> seg(SEG);
    T268Side SO, SV, SR; long long n = 0, corn_fail = 0; size_t idx = 0;
    long long mat[8][8]; memset(mat, 0, sizeof mat);
    long long dc[4][2][2]; memset(dc, 0, sizeof dc);   // tipo, (p=1 mod 3 ? 0 : 1), lado x>=1/2 (1) ou <1/2 (0)
    // tipos: 0 sinal trocado (ao=-av!=0); 1 zero no lugar de valor (ao=0,av!=0); 2 valor diferente (ao!=0,av!=0,ao!=+-av); 3 v2 zero onde o original tem valor (av=0,ao!=0)
    long long listed[4] = {0, 0, 0, 0}; vector<string> lst;
    for (i64 a = lo; a <= hi; a += SEG) {
        i64 b = min(a + SEG - 1, hi), len = b - a + 1;
        fill(seg.begin(), seg.begin() + len, 1);
        for (i64 q : sp) { if (q * q > b) break; i64 st = max(q * q, ((a + q - 1) / q) * q); for (i64 j = st; j <= b; j += q) seg[j - a] = 0; }
        for (i64 i = 0; i < len; i++) if (seg[i]) {
            i64 p = a + i;
            if (idx >= O.size()) { printf("ERRO mais primos que a_p lidos p=%lld\n", (long long)p); return 3; }
            int ao = O[idx++]; int av = compute_ap_fast_sucessor(p); n++;
            int s = 0, t = 0; bool have = false;
            if (p % 3 == 1) { have = cornacchia_v2(p, s, t); if (!have) corn_fail++; }
            int co = 7, cv = 7;
            if (have) { co = t268_cls(ao, s, t); cv = t268_cls(av, s, t); } else { if (ao == 0) co = 6; if (av == 0) cv = 6; }
            if (p % 3 == 1) mat[cv][co]++;
            absorb(SO, p, ao); absorb(SV, p, av); absorb(SR, p, (cv == 1) ? 0 : av);
            if (ao != av) {
                int T; if (ao == 0) T = 1; else if (av == 0) T = 3; else if (ao == -av) T = 0; else T = 2;
                int aa = (av != 0) ? av : ao; i64 a2 = (i64)aa * aa; int side = (a2 >= p) ? 1 : 0;
                dc[T][p % 3 == 1 ? 0 : 1][side]++;
                long long cap = (T == 1) ? 5 : 300;
                if (listed[T] < cap) { listed[T]++; char buf[160]; snprintf(buf, sizeof buf, "LIST ty=%d p=%lld ao=%d av=%d cls_o=%d cls_v=%d s=%d t=%d", T, (long long)p, ao, av, co, cv, s, t); lst.push_back(buf); }
            }
        }
    }
    if (idx != O.size()) { printf("ERRO primos (%zu) != a_p lidos (%zu) lo=%lld hi=%lld\n", idx, O.size(), (long long)lo, (long long)hi); return 3; }
    printf("CMP lo=%lld hi=%lld n=%lld corn_fail=%lld v3usos=%d cpu_s=%.2f wall_s=%.2f\n", (long long)lo, (long long)hi, n, corn_fail, g_sucessor_v3_usos, cpu_s(), wall_s());
    print_side("ORIG", SO); print_side("V2", SV); print_side("REC", SR);
    for (int T = 0; T < 4; T++) for (int pm = 0; pm < 2; pm++) for (int sd = 0; sd < 2; sd++) printf("DISC t=%d pm=%d side=%d n=%lld\n", T, pm, sd, dc[T][pm][sd]);
    printf("MAT");
    for (int r = 0; r < 8; r++) for (int c = 0; c < 8; c++) printf(" %lld", mat[r][c]);
    printf("\n");
    for (auto& l : lst) printf("%s\n", l.c_str());
    return 0;
}

static int run_orac(int argc, char** argv) {
    for (int k = 2; k < argc; k++) {
        i64 p = atoll(argv[k]);
        vector<bool> isq(p, false);
        for (i64 y = 0; y < p; y++) isq[(y * y) % p] = true;
        long long naff = 0;
        for (i64 x = 0; x < p; x++) {
            i64 r = (mulmod(mulmod(x, x, p), x, p) + 7) % p;
            if (r == 0) naff += 1; else if (isq[r]) naff += 2;
        }
        printf("ORAC p=%lld a=%lld\n", (long long)p, (long long)(p - naff));   // #E = naff + 1, a = p + 1 - #E
        fflush(stdout);
    }
    return 0;
}

int main(int argc, char** argv) {
    T268_T0 = chrono::high_resolution_clock::now();
    if (argc >= 5 && !strcmp(argv[1], "cmp")) return run_cmp(atoll(argv[2]), atoll(argv[3]), argv[4]);
    if (argc >= 3 && !strcmp(argv[1], "orac")) return run_orac(argc, argv);
    printf("uso: cmp_t268.exe cmp <lo> <hi> <arquivo> | orac <p>...\n");
    return 1;
}
