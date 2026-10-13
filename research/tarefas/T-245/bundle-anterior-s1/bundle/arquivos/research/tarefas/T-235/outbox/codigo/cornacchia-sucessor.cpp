// research-meta
// id: research.tarefas.t-235.cornacchia-sucessor
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
//
// Sucessor de `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp`,
// funcao `cornacchia` (l.16-66, sha256 do arquivo 4a367ad3ab25...), entregue por T-235 para
// resolver `OP-893`. A fonte legada NAO e editada; este arquivo e a versao corrigida.
//
// O QUE MUDA, E SO ISSO (mesma assinatura e mesmo contrato de saida de `eisenstein_bf`):
//   1. a raiz cubica primitiva da unidade vem de um nao-residuo CUBICO h (h^((p-1)/3) != 1);
//      a original usava o menor nao-residuo QUADRATICO, que e cubo em parte dos primos, e entao
//      w = 1 e r = 3 nao e sqrt(-3);
//   2. a reducao euclidiana para no primeiro resto b < sqrt(p) (Cornacchia padrao) e testa
//      p - b^2 = 3y^2 diretamente; a original testava candidatos u de 4p = u^2 + 3v^2 e nunca
//      u = 2b, que e a solucao;
//   3. a conversao p = x^2 + 3y^2 -> p = s^2 + st + t^2 cobre os dois casos:
//      x >= y -> (x-y, 2y);  x < y -> (y-x, x+y). Saida normalizada 0 <= s <= t, o mesmo par
//      que `eisenstein_bf` devolve (s minimo).
//
// Dominio: p primo com p = 3 ou p = 1 (mod 3), p < 2^31 (s,t cabem em int). Fora dele devolve
// false, e o chamador cai no fallback, como antes. Custo: O(log p) multiplicacoes modulares para
// achar h e w (h pequeno na pratica) mais O(log p) passos de Euclides.
//
// Uso em m2_ec_fast.cpp: trocar `cornacchia(p,s,t)` por `cornacchia_v2(p,s,t)` em
// compute_ap_fast. Medicao e ground truth: research/tarefas/T-235/outbox/codigo/gera-medicao.js.
// Auto-teste isolado: g++ -O2 -std=c++17 -DCORNACCHIA_V2_SELFTEST cornacchia-sucessor.cpp
#include <cmath>

namespace cornacchia_v2_detail {
typedef long long ll;
static inline ll mulm(ll a, ll b, ll m) { return (ll)((__int128)a * b % m); }
static inline ll powm(ll b, ll e, ll m) {
    ll r = 1; b %= m; if (b < 0) b += m;
    while (e > 0) { if (e & 1) r = mulm(r, b, m); b = mulm(b, b, m); e >>= 1; }
    return r;
}
static inline bool raiz_exata(ll x, ll &r) {
    if (x < 0) return false;
    r = (ll)std::sqrt((double)x);
    while (r > 0 && r * r > x) r--;
    while ((r + 1) * (r + 1) <= x) r++;
    return r * r == x;
}
}  // namespace cornacchia_v2_detail

// p = s^2 + s*t + t^2 com 0 <= s <= t.
inline bool cornacchia_v2(long long p, int &s_out, int &t_out) {
    using namespace cornacchia_v2_detail;
    if (p == 3) { s_out = 1; t_out = 1; return true; }
    if (p < 7 || p % 3 != 1) return false;
    ll h = 2; while (powm(h, (p - 1) / 3, p) == 1) h++;   // nao-residuo cubico (conserto 1)
    ll w = powm(h, (p - 1) / 3, p);                        // w^3 = 1, w != 1
    ll r = (2 * w + 1) % p;                                // r^2 = 4(w^2+w+1) - 3 = -3 (mod p)
    if (mulm(r, r, p) != p - 3) return false;              // defensivo: so falha se p nao for primo
    for (int tentativa = 0; tentativa < 2; tentativa++) {
        ll a = p, b = tentativa ? p - r : r;
        while (b * b >= p) { ll t = a % b; a = b; b = t; } // primeiro resto < sqrt(p) (conserto 2)
        ll resto = p - b * b, y;
        if (resto % 3 != 0 || !raiz_exata(resto / 3, y) || y == 0) continue;
        ll x = b, s, t;                                    // p = x^2 + 3y^2 (conserto 3)
        if (x >= y) { s = x - y; t = 2 * y; } else { s = y - x; t = x + y; }
        if (s > t) { ll k = s; s = t; t = k; }
        if (s * s + s * t + t * t != p) continue;
        s_out = (int)s; t_out = (int)t;
        return true;
    }
    return false;
}

#ifdef CORNACCHIA_V2_SELFTEST
#include <cstdio>
// Tabela conhecida, conferivel a mao: 7 = 1+2+4, 13 = 1+3+9, 19 = 2+6+9... (s,t) com s <= t.
int main() {
    const long long ps[] = {3, 7, 13, 19, 31, 37, 43, 61, 67, 73, 79, 97};
    const int ss[] = {1, 1, 1, 2, 1, 3, 1, 4, 2, 1, 3, 3};
    const int ts[] = {1, 2, 3, 3, 5, 4, 6, 5, 7, 8, 7, 8};
    int falhas = 0;
    for (int i = 0; i < 12; i++) {
        int s = -1, t = -1; bool ok = cornacchia_v2(ps[i], s, t);
        bool certo = ok && s == ss[i] && t == ts[i];
        printf("p=%lld esperado=(%d,%d) obtido=(%d,%d) %s\n", ps[i], ss[i], ts[i], s, t, certo ? "ok" : "FALHA");
        if (!certo) falhas++;
    }
    printf("selftest_falhas=%d\n", falhas);
    return falhas ? 1 : 0;
}
#endif
