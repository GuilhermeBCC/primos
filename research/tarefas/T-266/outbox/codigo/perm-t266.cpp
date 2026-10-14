// research-meta
// id: research.tarefas.t-266.perm
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// T-266: teste de permutacao de rotulos de sinal entre os a_p != 0 do psiE ORIGINAL (compute_ap_fast com defeito) a 10^8.
// Le dir/ap_NNN.bin (int16, gerados pelo modo `ap` de nulo-t263.cpp / m2_ec_psiE.cpp verbatim), NCH pedacos em ordem.
// Estatistica primaria: R = soma_{a>0}|a| / soma_{a<0}|a|, com a contagem de positivos FIXA (so os rotulos andam).
// Uso: perm_t266.exe <dir> <nchunks> <M_global> <M_estrato> <M_controle_pseudo>
// Compilar: g++ -O3 -march=native -std=c++17 perm-t266.cpp -o perm_t266.exe
#include <cstdio>
#include <cstdlib>
#include <cstdint>
#include <cmath>
#include <cstring>
#include <ctime>
#include <vector>
#include <algorithm>
#include <string>
using namespace std;
typedef long long i64; typedef unsigned long long u64;

static u64 g_state;
static inline u64 rnd64() { u64 z = (g_state += 0x9E3779B97F4A7C15ULL); z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9ULL; z = (z ^ (z >> 27)) * 0x94D049BB133111EBULL; return z ^ (z >> 31); }
static inline u64 below(u64 n) { return (u64)(((unsigned __int128)rnd64() * n) >> 64); }  // [0,n)

struct Stratum { vector<uint16_t> v; i64 neg = 0; double s1 = 0, s2 = 0; u64 sumabs = 0; u64 sumneg = 0; };

static double quant7(const vector<double>& s, double q) { size_t n = s.size(); double h = (n - 1) * q; size_t lo = (size_t)floor(h); size_t hi = min(lo + 1, n - 1); return s[lo] + (h - lo) * (s[hi] - s[lo]); }

// uma replica: devolve soma dos |a| nos rotulos negativos
static u64 replica(vector<Stratum>& S) {
    u64 tot = 0;
    for (auto& st : S) {
        size_t n = st.v.size(), m = (size_t)st.neg; uint16_t* a = st.v.data();
        u64 acc = 0;
        for (size_t i = 0; i < m; i++) { size_t j = i + (size_t)below(n - i); uint16_t t = a[j]; a[j] = a[i]; a[i] = t; acc += a[i]; }
        tot += acc;
    }
    return tot;
}

static void esquema(const char* nome, vector<Stratum>& S, int M, u64 seed0, i64 sumabs, i64 realneg, int Mpseudo, bool pseudo) {
    i64 realSm = 0, N = 0, negc = 0; double E = 0, V = 0;
    for (auto& st : S) { realSm += (i64)st.sumneg; N += st.v.size(); negc += st.neg; double n = (double)st.v.size(), m = (double)st.neg, mu = st.s1 / n, var = st.s2 / n - mu * mu; E += m * mu; V += m * var * (n - m) / (n - 1); }
    double Rreal = (double)(sumabs - realSm) / (double)realSm;
    g_state = seed0;
    vector<double> R(M); double sm = 0, sm2 = 0; int nge = 0, nle = 0; double mR = 0;
    for (int r = 0; r < M; r++) { u64 Sm = replica(S); R[r] = (double)((u64)sumabs - Sm) / (double)Sm; sm += (double)Sm; sm2 += (double)Sm * (double)Sm; mR += R[r]; if (R[r] >= Rreal) nge++; if (R[r] <= Rreal) nle++; }
    double mSm = sm / M, vSm = (sm2 - M * mSm * mSm) / (M - 1); mR /= M; double vR = 0; for (double x : R) vR += (x - mR) * (x - mR); vR /= (M - 1);
    vector<double> srt = R; sort(srt.begin(), srt.end());
    double q025 = quant7(srt, 0.025), q975 = quant7(srt, 0.975);
    double zmoment = (mSm - E) / sqrt(V / M), ratvar = vSm / V;
    double zreal = ((double)realSm - E) / sqrt(V);
    double pemp = 2.0 * min((1.0 + nge) / (M + 1.0), (1.0 + nle) / (M + 1.0)); if (pemp > 1) pemp = 1;
    bool dentro = (Rreal >= q025 && Rreal <= q975);
    // r ponto-bisserial (rotulo +1/-1 vs |a|), dados reais e esperado sob permutacao: media 0
    double mu_abs = (double)sumabs / N; double var_abs = 0; for (auto& st : S) var_abs += st.s2; var_abs = var_abs / N - mu_abs * mu_abs;
    double mean_pos = (double)(sumabs - realSm) / (double)(N - negc), mean_neg = (double)realSm / (double)negc;
    double p = (double)(N - negc) / N; double sd_sign = 2 * sqrt(p * (1 - p));
    double rpb = ((mean_pos - mean_neg) * p * (1 - p) * 2) / (sd_sign * sqrt(var_abs));  // cov(s,|a|) = 2 p(1-p) (m+ - m-)
    printf("RES esquema=%s estratos=%zu N=%lld neg_real=%lld M=%d sumabs=%lld Sneg_real=%lld R_real=%.6f R_nulo_media=%.6f R_nulo_sd=%.6f R_p2.5=%.6f R_p97.5=%.6f n_R>=real=%d n_R<=real=%d p_emp_bilateral=%.6g z_exato_SRS_Sneg_real=%.2f dentro_do_95=%s razao_medias_abs_pos_neg=%.6f r_sinal_modulo=%.6f\n",
        nome, S.size(), N, negc, M, sumabs, realSm, Rreal, mR, sqrt(vR), q025, q975, nge, nle, pemp, zreal, dentro ? "SIM" : "NAO", mean_pos / mean_neg, rpb);
    printf("C2 esquema=%s Sneg_E_SRS=%.6e Sneg_media_replicas=%.6e z_media=%.3f var_SRS=%.6e var_replicas=%.6e razao_var=%.6f\n", nome, E, mSm, zmoment, V, vSm, ratvar);
    fflush(stdout);
    if (pseudo) {
        // controle negativo: Mpseudo pseudo-originais (outras permutacoes, sementes disjuntas) testados contra o MESMO vetor R
        g_state = seed0 ^ 0xA5A5A5A5DEADBEEFULL; int fora = 0;
        for (int k = 0; k < Mpseudo; k++) { u64 Sm = replica(S); double Rk = (double)((u64)sumabs - Sm) / (double)Sm; if (Rk < q025 || Rk > q975) fora++; }
        printf("C3 esquema=%s pseudo_originais=%d fora_de_[p2.5;p97.5]=%d\n", nome, Mpseudo, fora);
        fflush(stdout);
    }
}

int main(int argc, char** argv) {
    if (argc < 6) { printf("uso: perm_t266.exe <dir> <nchunks> <M_global> <M_estrato> <M_pseudo>\n"); return 2; }
    const char* dir = argv[1]; int NCH = atoi(argv[2]), MG = atoi(argv[3]), MS = atoi(argv[4]), MP = atoi(argv[5]);
    const i64 HI = 100000000;
    // crivo ate 10^8 (ground truth: pi(10^7), pi(10^8)) e primos >= 5 em ordem
    vector<char> sv(HI + 1, 1); sv[0] = sv[1] = 0;
    for (i64 i = 2; i * i <= HI; i++) if (sv[i]) for (i64 j = i * i; j <= HI; j += i) sv[j] = 0;
    i64 pi7 = 0, pi8 = 0; for (i64 i = 2; i <= HI; i++) if (sv[i]) { pi8++; if (i <= 10000000) pi7++; }
    printf("GT pi(10^7)=%lld (esperado 664579) pi(10^8)=%lld (esperado 5761455)\n", pi7, pi8);
    if (pi7 != 664579 || pi8 != 5761455) { printf("ERRO ground truth do crivo\n"); return 3; }
    // dados: por elemento nao nulo
    vector<uint16_t> absv; vector<int8_t> sgn; vector<uint8_t> cls, chk; vector<uint16_t> xbin;
    i64 n = 0, npos = 0, nneg = 0, nzero = 0, nz13 = 0; i64 S1 = 0; u64 SA = 0;
    i64 pcur = 5; i64 pcount = 0;
    i64 bpos[10] = {0}, bneg[10] = {0};
    for (int c = 0; c < NCH; c++) {
        char nm[1024]; snprintf(nm, sizeof nm, "%s/ap_%03d.bin", dir, c);
        FILE* f = fopen(nm, "rb"); if (!f) { printf("ERRO nao abriu %s\n", nm); return 4; }
        fseek(f, 0, SEEK_END); long sz = ftell(f); fseek(f, 0, SEEK_SET);
        vector<int16_t> A(sz / 2); size_t k = fread(A.data(), 2, sz / 2, f); fclose(f);
        if ((long)k != sz / 2) { printf("ERRO leitura %s\n", nm); return 5; }
        for (size_t i = 0; i < A.size(); i++) {
            while (pcur <= HI && !sv[pcur]) pcur++;
            if (pcur > HI) { printf("ERRO mais a_p que primos\n"); return 6; }
            i64 p = pcur++; pcount++;
            int a = A[i]; n++;
            if (a == 0) { nzero++; if (p % 3 == 1) nz13++; continue; }
            if (p % 3 != 1) { printf("ERRO a_p != 0 com p=2 mod 3 em p=%lld\n", p); return 7; }
            S1 += a; SA += (u64)abs(a);
            if (a > 0) npos++; else nneg++;
            absv.push_back((uint16_t)abs(a)); sgn.push_back(a > 0 ? 1 : -1); cls.push_back((uint8_t)(p % 12 == 1 ? 0 : 1)); chk.push_back((uint8_t)c);
            double x = abs(a) / (2.0 * sqrt((double)p)); int b = (int)(x * 10); if (b > 9) b = 9; if (b < 0) b = 0;
            if (a > 0) bpos[b]++; else bneg[b]++;
        }
    }
    while (pcur <= HI && !sv[pcur]) pcur++;
    printf("CTL primos_lidos=%lld (esperado pi(10^8)-2=%lld) restantes_no_crivo=%s\n", pcount, pi8 - 2, pcur <= HI ? "SIM(erro)" : "nao");
    if (pcount != pi8 - 2 || pcur <= HI) { printf("ERRO contagem de a_p != pi(10^8)-2\n"); return 8; }
    printf("G1 a_p_lidos=%lld zeros=%lld zeros_p1mod3=%lld pos=%lld neg=%lld soma_a=%lld soma_abs=%llu soma_abs_6e=%.6e\n", n, nzero, nz13, npos, nneg, S1, SA, (double)SA);
    bool g1ok = (npos == 1440485 && nneg == 953387 && S1 == 4760770089LL && nzero == 3367581);
    printf("G1 RESULTADO pos==1440485 neg==953387 soma_a==4760770089 zeros==3367581: %s\n", g1ok ? "OK" : "FALHOU");
    if (!g1ok) { printf("ERRO instrumento invalido (controle positivo G1)\n"); return 9; }
    // descricao: R real e razao das medias
    u64 Spos = (SA + (u64)S1) / 2, Sneg = (SA - (u64)S1) / 2;
    printf("DESC soma_abs_pos=%llu soma_abs_neg=%llu R=%.6f media_abs_pos=%.4f media_abs_neg=%.4f razao_medias=%.6f P_cnt=%.9f P_w=%.9f\n", Spos, Sneg, (double)Spos / Sneg, (double)Spos / npos, (double)Sneg / nneg, ((double)Spos / npos) / ((double)Sneg / nneg), (double)npos / (npos + nneg), (1.0 + (double)S1 / SA) / 2);
    printf("DESC fracao de +  por faixa de x=|a|/(2 sqrt p) (10 faixas iguais de 0 a 1): ");
    for (int b = 0; b < 10; b++) printf("[%d: pos=%lld neg=%lld f+=%.4f] ", b, bpos[b], bneg[b], (bpos[b] + bneg[b]) ? (double)bpos[b] / (bpos[b] + bneg[b]) : 0.0);
    printf("\n");
    // por pedaco (descricao): R do pedaco e razao de medias
    {
        vector<double> sp(NCH, 0), sn(NCH, 0); vector<i64> cp(NCH, 0), cn(NCH, 0);
        for (size_t i = 0; i < absv.size(); i++) { int c = chk[i]; if (sgn[i] > 0) { sp[c] += absv[i]; cp[c]++; } else { sn[c] += absv[i]; cn[c]++; } }
        for (int c = 0; c < NCH; c++) printf("PED %02d pos=%lld neg=%lld R=%.5f razao_medias=%.5f\n", c, cp[c], cn[c], sp[c] / sn[c], (sp[c] / cp[c]) / (sn[c] / cn[c]));
    }
    // esquemas
    auto montar = [&](int tipo) {
        int ns = tipo == 0 ? 1 : tipo == 1 ? NCH : tipo == 2 ? 2 : NCH * 2;
        vector<Stratum> S(ns);
        for (size_t i = 0; i < absv.size(); i++) {
            int id = tipo == 0 ? 0 : tipo == 1 ? chk[i] : tipo == 2 ? cls[i] : chk[i] * 2 + cls[i];
            Stratum& st = S[id]; st.v.push_back(absv[i]); double x = absv[i]; st.s1 += x; st.s2 += x * x; st.sumabs += absv[i];
            if (sgn[i] < 0) { st.neg++; st.sumneg += absv[i]; }
        }
        return S;
    };
    const char* nomes[4] = {"G_global_PRIMARIO", "C_por_pedaco", "K_por_p_mod_12", "CK_pedaco_x_p_mod_12"};
    for (int t = 0; t < 4; t++) {
        vector<Stratum> S = montar(t);
        esquema(nomes[t], S, t == 0 ? MG : MS, 20261014ULL * 1000 + t, (i64)SA, (i64)nneg, MP, t == 0);
    }
    printf("TEMPO cpu_clock_s=%.2f\n", (double)clock() / CLOCKS_PER_SEC);
    return 0;
}
