// Exporta dados da corrida para o dashboard
// g++ -O3 -march=native -std=c++17 export_corrida.cpp -o export_corrida.exe
#include <cstdio>
#include <cstdint>
#include <cmath>
#include <vector>
using namespace std;
using u32=uint32_t; using u64=uint64_t;

struct RaceDef { int q; int nr; int qr; const char* id; };
const int NR = 4;
RaceDef defs[] = {
    {4,  3, 1, "mod4"},
    {3,  2, 1, "mod3"},
    {8,  5, 1, "mod8_5v1"},
    {8,  7, 1, "mod8_7v1"},
};

int main() {
    const u64 LIMIT = 10000000000ULL; // 10^10
    const u64 SAMPLE = 1000000ULL;    // sample every 10^6 → 10000 pts
    u64 sq = (u64)sqrt((double)LIMIT) + 2;

    vector<bool> is_p(sq+1, true); is_p[0]=is_p[1]=false;
    for (u64 p=2;p*p<=sq;p++) if(is_p[p]) for(u64 m=p*p;m<=sq;m+=p) is_p[m]=false;
    vector<u32> sp;
    for (u64 p=2;p<=sq;p++) if(is_p[p]) sp.push_back((u32)p);
    fprintf(stderr, "Primos de crivo: %u\n", (unsigned)sp.size());

    u64 cnt[NR][2] = {};
    u64 total = 0;
    u64 next_sample = SAMPLE;
    const u64 SEG = 1048576;

    // Abrir arquivo de saída
    FILE* out = fopen("race_data.js", "w");
    fprintf(out, "const RACE_DATA = {\n");
    for (int r=0; r<NR; r++)
        fprintf(out, "  %s: { x:[], d:[], dn:[] }%s\n", defs[r].id, r<NR-1?",":"");
    fprintf(out, "};\n");

    // Arrays temporários
    struct Point { double x; int delta; double dn; };
    vector<Point> pts[NR];

    auto process = [&](u64 p) {
        total++;
        for (int r=0;r<NR;r++) {
            int res = (int)(p % defs[r].q);
            if (res==defs[r].nr) cnt[r][0]++;
            else if (res==defs[r].qr) cnt[r][1]++;
        }
    };

    process(2); process(3); process(5);

    for (u64 lo=6; lo<=LIMIT; lo+=SEG) {
        u64 hi = lo+SEG-1; if(hi>LIMIT) hi=LIMIT;
        u64 seg_len = hi-lo+1;
        vector<bool> sieve(seg_len, true);
        for (u32 p : sp) {
            if ((u64)p*p > hi) break;
            u64 start = ((lo+p-1)/p)*p;
            if (start==(u64)p) start+=p;
            for (u64 j=start;j<=hi;j+=p) sieve[j-lo]=false;
        }
        for (u64 i=0;i<seg_len;i++) {
            if (!sieve[i]) continue;
            u64 p = lo+i;
            process(p);
            if (p >= next_sample) {
                for (int r=0;r<NR;r++) {
                    int d = (int)((long long)cnt[r][0]-(long long)cnt[r][1]);
                    double pi_nr = (double)cnt[r][0];
                    double dn = d / sqrt(max(pi_nr, 1.0));
                    pts[r].push_back({(double)p, d, dn});
                }
                next_sample += SAMPLE;
            }
        }
        if (lo % 1000000000ULL < SEG) fprintf(stderr, "  %.0e...\n", (double)lo);
    }

    // Escrever dados como JS
    fclose(out);
    out = fopen("race_data.js", "w");
    fprintf(out, "const RACE_DATA = {\n");
    for (int r=0;r<NR;r++) {
        fprintf(out, "  %s: {\n", defs[r].id);
        fprintf(out, "    x:[");
        for (size_t i=0;i<pts[r].size();i++) {
            if(i) fprintf(out,",");
            fprintf(out, "%.0f", pts[r][i].x);
        }
        fprintf(out, "],\n    d:[");
        for (size_t i=0;i<pts[r].size();i++) {
            if(i) fprintf(out,",");
            fprintf(out, "%d", pts[r][i].delta);
        }
        fprintf(out, "],\n    dn:[");
        for (size_t i=0;i<pts[r].size();i++) {
            if(i) fprintf(out,",");
            fprintf(out, "%.4f", pts[r][i].dn);
        }
        fprintf(out, "]\n  }%s\n", r<NR-1?",":"");
    }
    fprintf(out, "};\n");

    // Zeros de L-functions (conhecidos)
    fprintf(out, "const L_ZEROS = {\n");
    fprintf(out, "  mod4: [6.0209,10.2437,12.5880,14.1254,16.0068,18.3932,19.4818,21.1554],\n");
    fprintf(out, "  mod3: [8.0378,12.1730,14.3571,17.2309,19.6839,21.3526,23.5985,25.5109],\n");
    fprintf(out, "  mod8_5v1: [3.4840,7.4541,10.3538,12.2810,14.1234],\n");
    fprintf(out, "  mod8_7v1: [4.2865,8.6373,11.1410,13.5740,15.9200]\n");
    fprintf(out, "};\n");
    fclose(out);
    fprintf(stderr, "Escrito race_data.js (%d pontos por corrida)\n", (int)pts[0].size());
    return 0;
}
