// research-meta
// id: research.tarefas.t-246.compute-ap-v3
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-13
// atualizado_em: 2026-10-13
//
// compute_ap_fast_v3: a_p da curva y^2 = x^3 + D (D = 7), p = 1 mod 3, SEM teste [N]P=O e sem
// ambiguidade de candidato. Autocontida (nao usa simbolos de m2_ec_fast.cpp nem cornacchia).
//
// Metodo (terceira abordagem; as duas do criterio de morte de T-246 eram torcao quadratica e
// Hasse+expoente): em Z[w], w^2+w+1=0, seja p = pi*conj(pi) com pi = x + y*w "primario"
// (x = 2 mod 3, y = 0 mod 3). Para y^2 = x^3 + D (Ireland-Rosen, cap. 18; formula relatada de
// memoria, texto NAO relido nesta sessao):  N_p = p + 1 + conj(u)*pi + u*conj(pi) (ou a variante
// com u e conj(u) trocados), com u = (4D / pi)_6 = (4D)^((p-1)/6) mod pi, raiz sexta da unidade
// em Z[w] identificada pela imagem em F_p (w -> -x/y mod p). Portanto a_p = -Tr(conj(u)*pi) numa
// das quatro convencoes de sinal/conjugacao; a convencao e CALIBRADA em p < 1000
// (tabelas/calibracao.txt) e depois testada em todo p = 1 mod 3 ate 10^5. A unica sustentacao
// numerica e esse teste; a formula nao e demonstrada aqui.
#include <cstdint>
typedef long long i64;
typedef __int128 i128;
#ifndef T246_D
#define T246_D 7
#endif
static i64 v3_mulmod(i64 a, i64 b, i64 m){ return (i64)((i128)a*b % m); }
static i64 v3_mod(i64 a, i64 m){ a%=m; return a<0?a+m:a; }
static i64 v3_powmod(i64 a, i64 e, i64 m){ i64 r=1%m; a=v3_mod(a,m); while(e){ if(e&1) r=v3_mulmod(r,a,m); a=v3_mulmod(a,a,m); e>>=1;} return r; }
struct Ez { i64 x, y; };   // x + y*w
static Ez ez_mul(Ez a, Ez b){ return { a.x*b.x - a.y*b.y, a.x*b.y + a.y*b.x - a.y*b.y }; }
static Ez ez_conj(Ez a){ return { a.x - a.y, -a.y }; }
static i64 ez_norm(Ez a){ return a.x*a.x - a.x*a.y + a.y*a.y; }
static i64 ez_tr(Ez a){ return 2*a.x - a.y; }
// raiz de r^2+r+1 = 0 mod p (p primo, p = 1 mod 3): r = g^((p-1)/3) para g nao-cubo
static bool v3_raiz_w(i64 p, i64 &r){
    for (i64 g = 2; g < p; g++) { i64 t = v3_powmod(g, (p-1)/3, p); if (t != 1) { r = t; return (v3_mulmod(r, r, p) + r + 1) % p == 0; } }
    return false;
}
// pi com norma p: reducao de Gauss do reticulo {x + y*w : x + y*r = 0 mod p} na forma x^2-xy+y^2
static bool v3_pi(i64 p, i64 r, Ez &pi){
    Ez a = { v3_mod(-r, p), 1 }, b = { p, 0 };
    for (int it = 0; it < 200; it++) {
        if (ez_norm(a) > ez_norm(b)) { Ez t = a; a = b; b = t; }
        i128 na = ez_norm(a);
        i128 ip2 = (i128)2*a.x*b.x - (i128)a.x*b.y - (i128)a.y*b.x + (i128)2*a.y*b.y;   // 2*B(a,b)
        i128 den = 2*na;
        i128 q = (ip2 >= 0) ? (ip2 + na) / den : -((-ip2 + na) / den);
        Ez nb = { b.x - (i64)q*a.x, b.y - (i64)q*a.y };
        if (ez_norm(nb) >= ez_norm(a)) { b = nb; break; }
        b = a; a = nb;
    }
    if (ez_norm(a) == p) { pi = a; return true; }
    if (ez_norm(b) == p) { pi = b; return true; }
    return false;
}
static const Ez UN[6] = { {1,0}, {0,1}, {-1,-1}, {-1,0}, {0,-1}, {1,1} };   // 1, w, w^2, -1, -w, -w^2
static void v3_primario(Ez &pi){
    for (int k = 0; k < 6; k++) { Ez z = ez_mul(UN[k], pi); if (v3_mod(z.x,3)==2 && v3_mod(z.y,3)==0) { pi = z; return; } }
}
// variante de calibracao: bit0 = usar conj(u) em vez de u; bit1 = sinal +Tr em vez de -Tr
#ifndef T246_VARIANTE
#define T246_VARIANTE 1
#endif
static int g_v3_variante = T246_VARIANTE;
// Devolve 0 fora do dominio ou se algo falha (0 nunca e a_p de p = 1 mod 3: 4p = a^2+3b^2 com a=0 daria 4p=3b^2).
int compute_ap_fast_v3(i64 p){
    if (p < 5 || p % 3 != 1 || (27 * T246_D * T246_D) % p == 0) return 0;
    i64 r; Ez pi;
    if (!v3_raiz_w(p, r) || !v3_pi(p, r, pi)) return 0;
    v3_primario(pi);
    if (ez_norm(pi) != p || v3_mod(pi.y, p) == 0) return 0;
    // imagem de w em F_p mod pi: x + y*w = 0 -> w = -x/y
    i64 yinv = v3_powmod(pi.y, p - 2, p);
    i64 wimg = v3_mulmod(v3_mod(-pi.x, p), yinv, p);
    i64 chi = v3_powmod((4 * T246_D) % p, (p - 1) / 6, p);
    int k = -1;
    for (int i = 0; i < 6; i++) {
        Ez u = UN[i];
        i64 img = v3_mod(v3_mod(u.x, p) + v3_mulmod(v3_mod(u.y, p), wimg, p), p);
        if (img == chi) { if (k >= 0) return 0; k = i; }
    }
    if (k < 0) return 0;
    Ez u = UN[k]; if (g_v3_variante & 1) u = ez_conj(u);
    i64 t = ez_tr(ez_mul(u, pi));
    return (int)((g_v3_variante & 2) ? t : -t);
}
