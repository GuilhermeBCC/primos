// research-meta
// id: research.tarefas.t-269.cmp-t269
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-26
// atualizado_em: 2026-10-26
//
// FRAGMENTO (nao compila sozinho): gera-copias-t269.js o concatena depois de m2_ec_fast_v2.cpp VERBATIM ate antes de `int main(){`
// (da acesso a cornacchia_v2, compute_ap_fast_sucessor e g_sucessor_v3_usos). Parte de cmp-t268.cpp (absorb, print_side, classes,
// MAT, DISC copiados sem alteracao de logica) e acrescenta o par (s',t') do ORIGINAL.
//   cmp_t269.exe cmp <lo> <hi> <arquivo-rec>   le os registros de psie_rec.exe (ao, s', t', via; 11 bytes) de todo primo p>=5 em [lo,hi],
//        recalcula a_p de v2 e (s,t) de cornacchia_v2, e imprime: SIDE ORIG/V2, DISC, MAT (quadro de v2, como T-268),
//        e, para p=1 mod 3, os quadros do ORIGINAL:
//   Quadro do original (c' = {2s'+t', -(2s'+t'), s'+2t', -(s'+2t'), t'-s', -(t'-s')}, indice 0..5; 6 = zero; 7 = outro):
//        MAT2 g r c n   g = (s'>t'); r = indice de av em c'; c = indice de ao em c'.   H = (av == -(2s'+t')) <=> r = 1.
//   Categorias de H, por via e por g:  K via g cat n   cat A: ao=0,av!=0,H   B: ao=0,av!=0,nao-H (E1)   C: ao!=0,H (E2)   D: resto.
//   CMP ... npar mism: mism = primos com {s',t'} != {s,t} (via 1 ou 2).   LIST: excecoes E1/E2 (teto 300 por tipo por pedaco).
#include <cstring>
#include <string>
#include <cstdlib>
#include <cstdint>
#include <array>
#ifdef _WIN32
struct T269FT { unsigned int lo, hi; };
extern "C" __declspec(dllimport) int __stdcall GetProcessTimes(void*, T269FT*, T269FT*, T269FT*, T269FT*);
extern "C" __declspec(dllimport) void* __stdcall GetCurrentProcess(void);
static double cpu_s() { T269FT c, e, k, u; GetProcessTimes(GetCurrentProcess(), &c, &e, &k, &u);
    return (double)(((((unsigned long long)k.hi << 32) | k.lo)) + ((((unsigned long long)u.hi << 32) | u.lo))) / 1e7; }
#else
static double cpu_s() { return (double)clock() / CLOCKS_PER_SEC; }
#endif
static chrono::high_resolution_clock::time_point T269_T0;
static double wall_s() { return chrono::duration<double>(chrono::high_resolution_clock::now() - T269_T0).count(); }

struct T269Side {
    long long pos = 0, neg = 0, zero = 0, zero_p1 = 0, zero_p2 = 0, p2nz = 0, hasse = 0, cm = 0;
    long long sum_a = 0, sum_abs = 0;
    double mu_num = 0;
    long long ge_pos = 0, ge_neg = 0, lt_pos = 0, lt_neg = 0;
};
static void absorb(T269Side& S, i64 p, int a) {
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
    if (a2 >= p) { if (a > 0) S.ge_pos++; else S.ge_neg++; } else { if (a > 0) S.lt_pos++; else S.lt_neg++; }
}
static void print_side(const char* nm, const T269Side& S) {
    printf("SIDE %s pos=%lld neg=%lld zero=%lld zero_p1=%lld zero_p2=%lld p2nz=%lld hasse=%lld cm=%lld sum_a=%lld sum_abs=%lld mu_num=%.17g ge_pos=%lld ge_neg=%lld lt_pos=%lld lt_neg=%lld\n",
           nm, S.pos, S.neg, S.zero, S.zero_p1, S.zero_p2, S.p2nz, S.hasse, S.cm, S.sum_a, S.sum_abs, S.mu_num, S.ge_pos, S.ge_neg, S.lt_pos, S.lt_neg);
}
static int t269_cls(int a, int s, int t) {   // quadro de v2 (s<=t): identico a t268_cls
    if (a == 0) return 6;
    int c0 = 2 * s + t, c1 = s + 2 * t, c2 = t - s;
    if (a == c0) return 0; if (a == -c0) return 1; if (a == c1) return 2; if (a == -c1) return 3; if (a == c2) return 4; if (a == -c2) return 5;
    return 7;
}
static int t269_idx(int a, int sp, int tp) {   // quadro do original: mesma ordem de c[] de compute_ap_fast (sem o filtro de duplicatas)
    if (a == 0) return 6;
    int c[6] = {2 * sp + tp, -(2 * sp + tp), sp + 2 * tp, -(sp + 2 * tp), tp - sp, -(tp - sp)};
    for (int i = 0; i < 6; i++) if (a == c[i]) return i;
    return 7;
}

static int run_cmp(i64 lo, i64 hi, const char* fn) {
    if (lo < 5) lo = 5;
    vector<unsigned char> R;
    { FILE* f = fopen(fn, "rb"); if (!f) { printf("ERRO nao abriu %s\n", fn); return 2; }
      fseek(f, 0, SEEK_END); long sz = ftell(f); fseek(f, 0, SEEK_SET); R.resize(sz);
      size_t k = fread(R.data(), 1, sz, f); fclose(f);
      if ((long)k != sz || sz % 11 != 0) { printf("ERRO leitura %s\n", fn); return 2; } }
    i64 sq = (i64)sqrt((double)hi) + 2;
    vector<char> sm(sq + 1, 1); sm[0] = sm[1] = 0;
    for (i64 i = 2; i * i <= sq; i++) if (sm[i]) for (i64 j = i * i; j <= sq; j += i) sm[j] = 0;
    vector<i64> sp; for (i64 i = 2; i <= sq; i++) if (sm[i]) sp.push_back(i);
    const i64 SEG = 1 << 20; vector<char> seg(SEG);
    T269Side SO, SV; long long n = 0, corn_fail = 0, mism = 0, npar = 0, fora_c = 0; size_t idx = 0, NR = R.size() / 11;
    long long mat[8][8]; memset(mat, 0, sizeof mat);
    long long mat2[2][8][8]; memset(mat2, 0, sizeof mat2);
    long long K[4][2][4]; memset(K, 0, sizeof K);
    long long dc[4][2][2]; memset(dc, 0, sizeof dc);
    long long listed[2] = {0, 0}; vector<string> lst;
    for (i64 a = lo; a <= hi; a += SEG) {
        i64 b = min(a + SEG - 1, hi), len = b - a + 1;
        fill(seg.begin(), seg.begin() + len, 1);
        for (i64 q : sp) { if (q * q > b) break; i64 st = max(q * q, ((a + q - 1) / q) * q); for (i64 j = st; j <= b; j += q) seg[j - a] = 0; }
        for (i64 i = 0; i < len; i++) if (seg[i]) {
            i64 p = a + i;
            if (idx >= NR) { printf("ERRO mais primos que registros p=%lld\n", (long long)p); return 3; }
            const unsigned char* rc = &R[idx * 11]; idx++;
            int16_t a16; int32_t sp32, tp32; memcpy(&a16, rc, 2); memcpy(&sp32, rc + 2, 4); memcpy(&tp32, rc + 6, 4); int via = rc[10];
            int ao = a16; int av = compute_ap_fast_sucessor(p); n++;
            int s = 0, t = 0; bool have = false;
            if (p % 3 == 1) { have = cornacchia_v2(p, s, t); if (!have) corn_fail++; }
            int co = 7, cv = 7;
            if (have) { co = t269_cls(ao, s, t); cv = t269_cls(av, s, t); } else { if (ao == 0) co = 6; if (av == 0) cv = 6; }
            if (p % 3 == 1) mat[cv][co]++;
            absorb(SO, p, ao); absorb(SV, p, av);
            if (ao != av) {
                int T; if (ao == 0) T = 1; else if (av == 0) T = 3; else if (ao == -av) T = 0; else T = 2;
                int aa = (av != 0) ? av : ao; i64 a2 = (i64)aa * aa; int side = (a2 >= p) ? 1 : 0;
                dc[T][p % 3 == 1 ? 0 : 1][side]++;
            }
            if (p % 3 == 1) {
                int g = (via == 1 || via == 2) ? (sp32 > tp32 ? 1 : 0) : 0;
                bool H = false;
                if (via == 1 || via == 2) {
                    H = (av == -(2 * sp32 + tp32));
                    int r = t269_idx(av, sp32, tp32), c = t269_idx(ao, sp32, tp32);
                    mat2[g][r][c]++;
                    npar++;
                    if (have && !((min(sp32, tp32) == s) && (max(sp32, tp32) == t))) mism++;
                    if (c == 7) fora_c++;
                }
                int cat;
                if (ao == 0 && av != 0) cat = H ? 0 : 1; else cat = H ? 2 : 3;
                K[via][g][cat]++;
                if (cat == 1 || cat == 2) {
                    int k = (cat == 1) ? 0 : 1;
                    if (listed[k] < 300) { listed[k]++; char buf[200]; snprintf(buf, sizeof buf, "LIST ty=%s p=%lld ao=%d av=%d sp=%d tp=%d s=%d t=%d via=%d", k == 0 ? "E1" : "E2", (long long)p, ao, av, sp32, tp32, s, t, via); lst.push_back(buf); }
                }
            }
        }
    }
    if (idx != NR) { printf("ERRO primos (%zu) != registros (%zu) lo=%lld hi=%lld\n", idx, NR, (long long)lo, (long long)hi); return 3; }
    printf("CMP lo=%lld hi=%lld n=%lld corn_fail=%lld v3usos=%d npar=%lld mism=%lld ao_fora_de_c=%lld cpu_s=%.2f wall_s=%.2f\n", (long long)lo, (long long)hi, n, corn_fail, g_sucessor_v3_usos, npar, mism, fora_c, cpu_s(), wall_s());
    print_side("ORIG", SO); print_side("V2", SV);
    for (int T = 0; T < 4; T++) for (int pm = 0; pm < 2; pm++) for (int sd = 0; sd < 2; sd++) printf("DISC t=%d pm=%d side=%d n=%lld\n", T, pm, sd, dc[T][pm][sd]);
    printf("MAT");
    for (int r = 0; r < 8; r++) for (int c = 0; c < 8; c++) printf(" %lld", mat[r][c]);
    printf("\n");
    for (int g = 0; g < 2; g++) { printf("MAT2 g=%d", g); for (int r = 0; r < 8; r++) for (int c = 0; c < 8; c++) printf(" %lld", mat2[g][r][c]); printf("\n"); }
    for (int v = 0; v < 4; v++) for (int g = 0; g < 2; g++) printf("K via=%d g=%d A=%lld B=%lld C=%lld D=%lld\n", v, g, K[v][g][0], K[v][g][1], K[v][g][2], K[v][g][3]);
    for (auto& l : lst) printf("%s\n", l.c_str());
    return 0;
}

int main(int argc, char** argv) {
    T269_T0 = chrono::high_resolution_clock::now();
    if (argc >= 5 && !strcmp(argv[1], "cmp")) return run_cmp(atoll(argv[2]), atoll(argv[3]), argv[4]);
    printf("uso: cmp_t269.exe cmp <lo> <hi> <arquivo-rec>\n");
    return 1;
}
