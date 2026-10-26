// research-meta
// id: research.tarefas.t-269.orig-t269
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-26
// atualizado_em: 2026-10-26
//
// FRAGMENTO (nao compila sozinho): gera-copias-t269.js o concatena depois de m2_ec_psiE.cpp VERBATIM ate antes de
// `int main(int argc, char** argv) {` (da acesso a cornacchia, eisenstein_bf, compute_ap_fast, g_ap_fail_count, D).
//   psie_rec.exe rec <lo> <hi> <arquivo>   para todo primo p>=5 em [lo,hi], em ordem (mesmo crivo de nulo-t263.cpp), grava um
//        registro de 11 bytes little-endian: ao (int16) = compute_ap_fast(p) do ORIGINAL; s', t' (int32 cada) = o par que
//        cornacchia (via=1) ou, se ela falha, eisenstein_bf (via=2) devolve, na MESMA sequencia de chamadas que compute_ap_fast faz
//        (mesmo guard inicial); via=3 se as duas falham (s'=t'=-1); via=0 se o guard devolve 0 (p=2 mod 3, ou p=7).
#include <cstring>
#include <string>
#include <cstdlib>
#include <cstdint>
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

static int run_rec(i64 lo, i64 hi, const char* out) {
    if (lo < 5) lo = 5;
    i64 sq = (i64)sqrt((double)hi) + 2;
    vector<char> sm(sq + 1, 1); sm[0] = sm[1] = 0;
    for (i64 i = 2; i * i <= sq; i++) if (sm[i]) for (i64 j = i * i; j <= sq; j += i) sm[j] = 0;
    vector<i64> sp; for (i64 i = 2; i <= sq; i++) if (sm[i]) sp.push_back(i);
    FILE* f = fopen(out, "wb"); if (!f) { printf("ERRO nao abriu %s\n", out); return 2; }
    const i64 SEG = 1 << 20; vector<char> seg(SEG); vector<unsigned char> buf;
    long long n = 0, nv[4] = {0, 0, 0, 0};
    for (i64 a = lo; a <= hi; a += SEG) {
        i64 b = min(a + SEG - 1, hi), len = b - a + 1;
        fill(seg.begin(), seg.begin() + len, 1);
        for (i64 q : sp) { if (q * q > b) break; i64 st = max(q * q, ((a + q - 1) / q) * q); for (i64 j = st; j <= b; j += q) seg[j - a] = 0; }
        buf.clear();
        for (i64 i = 0; i < len; i++) if (seg[i]) {
            i64 p = a + i;
            int ap = compute_ap_fast(p);
            if (ap > 32767 || ap < -32768) { printf("ERRO a_p fora de int16 p=%lld\n", (long long)p); return 3; }
            int s = 0, t = 0; unsigned char via = 0;
            if (!(p < 5 || p % 3 == 2 || (27 * D * D) % p == 0)) {
                if (cornacchia(p, s, t)) via = 1;
                else if (eisenstein_bf(p, s, t)) via = 2;
                else { via = 3; s = -1; t = -1; }
            }
            int16_t a16 = (int16_t)ap; int32_t s32 = s, t32 = t;
            unsigned char rec[11]; memcpy(rec, &a16, 2); memcpy(rec + 2, &s32, 4); memcpy(rec + 6, &t32, 4); rec[10] = via;
            buf.insert(buf.end(), rec, rec + 11); n++; nv[via]++;
        }
        fwrite(buf.data(), 1, buf.size(), f);
    }
    fclose(f);
    printf("REC lo=%lld hi=%lld n=%lld fail=%lld via0=%lld via1=%lld via2=%lld via3=%lld cpu_s=%.2f wall_s=%.2f\n", (long long)lo, (long long)hi, n, (long long)g_ap_fail_count, nv[0], nv[1], nv[2], nv[3], cpu_s(), wall_s());
    return 0;
}

int main(int argc, char** argv) {
    T269_T0 = chrono::high_resolution_clock::now();
    if (argc >= 5 && !strcmp(argv[1], "rec")) return run_rec(atoll(argv[2]), atoll(argv[3]), argv[4]);
    fprintf(stderr, "uso: psie_rec.exe rec <lo> <hi> <arquivo>\n");
    return 1;
}
