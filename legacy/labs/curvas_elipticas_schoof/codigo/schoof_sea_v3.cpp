/* ================================================================
 * SCHOOF-ELKIES (SEA) v3 — BSGS + Modular Div Poly Build
 * 
 * Optimizations over v2:
 *   M12: Baby-Step Giant-Step for t search — O(sqrt(l)) vs O(l)
 *   M13: Build psi_l mod K instead of full psi_l — eliminates
 *        the 2.78s bulk div poly build (deg ~170 vs ~20000)
 * 
 * For secp256k1:
 *   v2: 10.5s (div poly 2.78s + Elkies 7.72s)
 *   v3: target < 7s (div poly ~0s + Elkies ~6s with BSGS)
 * 
 * Compile:
 *   C:\msys64\mingw64\bin\g++ -O2 -o schoof_sea_v3.exe schoof_sea_v3.cpp \
 *     -lflint -lgmp -lgmpxx -lpthread
 * ================================================================ */

#include <iostream>
#include <vector>
#include <chrono>
#include <cstdlib>
#include <cmath>
#include <gmpxx.h>
#include <unordered_map>
#include <string>

extern "C" {
#include <flint/flint.h>
#include <flint/fmpz.h>
#include <flint/fmpz_mod.h>
#include <flint/fmpz_mod_poly.h>
}

using namespace std;
using ZZ = mpz_class;

/* ================================================================
 * HELPER: Convert between GMP mpz and FLINT fmpz
 * ================================================================ */
static void mpz_to_fmpz(fmpz_t out, const ZZ& in) {
    fmpz_set_mpz(out, in.get_mpz_t());
}

static ZZ fmpz_to_mpz(const fmpz_t in) {
    ZZ result;
    fmpz_get_mpz(result.get_mpz_t(), in);
    return result;
}

/* ================================================================
 * Poly wrapper around FLINT fmpz_mod_poly
 * ================================================================ */
struct FPoly {
    fmpz_mod_poly_t poly;
    const fmpz_mod_ctx_t* ctx;
    bool owned;

    FPoly(const fmpz_mod_ctx_t* c) : ctx(c), owned(true) {
        fmpz_mod_poly_init(poly, *ctx);
    }

    FPoly(const FPoly& other) : ctx(other.ctx), owned(true) {
        fmpz_mod_poly_init(poly, *ctx);
        fmpz_mod_poly_set(poly, other.poly, *ctx);
    }

    FPoly& operator=(const FPoly& other) {
        if (this != &other) {
            ctx = other.ctx;
            fmpz_mod_poly_set(poly, other.poly, *ctx);
        }
        return *this;
    }

    ~FPoly() { if (owned) fmpz_mod_poly_clear(poly, *ctx); }

    slong deg() const { return fmpz_mod_poly_degree(poly, *ctx); }
    bool is_zero() const { return fmpz_mod_poly_is_zero(poly, *ctx); }

    void set_coeff(slong i, const ZZ& c) {
        fmpz_t fc; fmpz_init(fc);
        mpz_to_fmpz(fc, c);
        fmpz_mod_poly_set_coeff_fmpz(poly, i, fc, *ctx);
        fmpz_clear(fc);
    }

    ZZ get_coeff(slong i) const {
        fmpz_t fc; fmpz_init(fc);
        fmpz_mod_poly_get_coeff_fmpz(fc, poly, i, *ctx);
        ZZ result = fmpz_to_mpz(fc);
        fmpz_clear(fc);
        return result;
    }
    
    void set_x() {
        fmpz_mod_poly_zero(poly, *ctx);
        fmpz_t one; fmpz_init(one); fmpz_one(one);
        fmpz_mod_poly_set_coeff_fmpz(poly, 1, one, *ctx);
        fmpz_clear(one);
    }
};

/* ================================================================
 * DIVISION POLYNOMIALS — Small exact build (for CM kernel, max ~15)
 * ================================================================ */
static vector<FPoly*> build_div_polys_small(const ZZ& a, const ZZ& b, const ZZ& p,
                                             int max_l, const fmpz_mod_ctx_t& ctx) {
    int n = max_l + 2;
    vector<FPoly*> psi(n + 1, nullptr);
    for (int i = 0; i <= n; i++) psi[i] = new FPoly(&ctx);

    fmpz_t one_f; fmpz_init(one_f); fmpz_one(one_f);
    fmpz_mod_poly_set_coeff_fmpz(psi[1]->poly, 0, one_f, ctx);
    fmpz_clear(one_f);

    psi[2]->set_coeff(0, ZZ(2));

    if (n >= 3) {
        psi[3]->set_coeff(4, ZZ(3) % p);
        psi[3]->set_coeff(2, (6 * a) % p);
        psi[3]->set_coeff(1, (12 * b) % p);
        psi[3]->set_coeff(0, (-(a * a) % p + p) % p);
    }

    if (n >= 4) {
        ZZ c4_6 = ZZ(4) % p;
        ZZ c4_4 = (20 * a) % p;
        ZZ c4_3 = (80 * b) % p;
        ZZ c4_2 = ((-20 * a * a) % p + p) % p;
        ZZ c4_1 = ((-16 * a * b) % p + p) % p;
        ZZ c4_0 = ((-4 * a * a * a - 32 * b * b) % p + p) % p;
        psi[4]->set_coeff(6, c4_6);
        psi[4]->set_coeff(4, c4_4);
        psi[4]->set_coeff(3, c4_3);
        psi[4]->set_coeff(2, c4_2);
        psi[4]->set_coeff(1, c4_1);
        psi[4]->set_coeff(0, c4_0);
    }

    FPoly f(&ctx);
    f.set_coeff(3, ZZ(1));
    f.set_coeff(1, a % p);
    f.set_coeff(0, b % p);

    FPoly f2(&ctx);
    fmpz_mod_poly_mul(f2.poly, f.poly, f.poly, ctx);

    for (int m = 5; m <= n; m++) {
        FPoly tmp1(&ctx), tmp2(&ctx), tmp3(&ctx), tmp4(&ctx);
        if (m % 2 == 1) {
            int k = (m - 1) / 2;
            fmpz_mod_poly_pow(tmp1.poly, psi[k]->poly, 3, ctx);
            fmpz_mod_poly_mul(tmp2.poly, psi[k + 2]->poly, tmp1.poly, ctx);
            fmpz_mod_poly_pow(tmp3.poly, psi[k + 1]->poly, 3, ctx);
            fmpz_mod_poly_mul(tmp4.poly, psi[k - 1]->poly, tmp3.poly, ctx);
            if (k % 2 == 0) {
                fmpz_mod_poly_mul(tmp1.poly, tmp2.poly, f2.poly, ctx);
                fmpz_mod_poly_sub(psi[m]->poly, tmp1.poly, tmp4.poly, ctx);
            } else {
                fmpz_mod_poly_mul(tmp1.poly, tmp4.poly, f2.poly, ctx);
                fmpz_mod_poly_sub(psi[m]->poly, tmp2.poly, tmp1.poly, ctx);
            }
        } else {
            int k = m / 2;
            fmpz_mod_poly_pow(tmp1.poly, psi[k - 1]->poly, 2, ctx);
            fmpz_mod_poly_mul(tmp2.poly, psi[k + 2]->poly, tmp1.poly, ctx);
            fmpz_mod_poly_pow(tmp3.poly, psi[k + 1]->poly, 2, ctx);
            fmpz_mod_poly_mul(tmp4.poly, psi[k - 2]->poly, tmp3.poly, ctx);
            fmpz_mod_poly_sub(tmp1.poly, tmp2.poly, tmp4.poly, ctx);
            fmpz_mod_poly_mul(tmp2.poly, tmp1.poly, psi[k]->poly, ctx);
            fmpz_t inv2; fmpz_init(inv2);
            fmpz_t two_f; fmpz_init(two_f); fmpz_set_ui(two_f, 2);
            fmpz_t p_f; fmpz_init(p_f); mpz_to_fmpz(p_f, p);
            fmpz_invmod(inv2, two_f, p_f);
            fmpz_mod_poly_scalar_mul_fmpz(psi[m]->poly, tmp2.poly, inv2, ctx);
            fmpz_clear(inv2); fmpz_clear(two_f); fmpz_clear(p_f);
        }
    }
    return psi;
}

/* ================================================================
 * M13 OPTIMIZATION: Build psi_l mod K
 * 
 * Instead of building psi_l at full degree (~20000), build the
 * entire recurrence modulo K (degree ~170). This bounds ALL
 * intermediate polynomials to deg < deg(K).
 * 
 * Since gcd(K, psi_l) = gcd(K, psi_l mod K), the result is correct.
 * ================================================================ */
static FPoly* build_psi_mod_K(int target_l, const ZZ& a, const ZZ& b,
                               const ZZ& p, const FPoly& K,
                               const fmpz_mod_ctx_t& ctx) {
    int n = target_l;
    // Need psi[1..n] all computed mod K
    vector<FPoly*> psi(n + 3, nullptr);
    for (int i = 0; i <= n + 2; i++) psi[i] = new FPoly(&ctx);

    // psi[1] = 1
    fmpz_t one_f; fmpz_init(one_f); fmpz_one(one_f);
    fmpz_mod_poly_set_coeff_fmpz(psi[1]->poly, 0, one_f, ctx);
    fmpz_clear(one_f);

    // psi[2] = 2
    psi[2]->set_coeff(0, ZZ(2));

    // psi[3] (reduced mod K)
    {
        FPoly full(&ctx);
        full.set_coeff(4, ZZ(3) % p);
        full.set_coeff(2, (6 * a) % p);
        full.set_coeff(1, (12 * b) % p);
        full.set_coeff(0, (-(a * a) % p + p) % p);
        fmpz_mod_poly_rem(psi[3]->poly, full.poly, K.poly, ctx);
    }

    // psi[4] (reduced mod K)
    {
        FPoly full(&ctx);
        full.set_coeff(6, ZZ(4) % p);
        full.set_coeff(4, (20 * a) % p);
        full.set_coeff(3, (80 * b) % p);
        full.set_coeff(2, ((-20 * a * a) % p + p) % p);
        full.set_coeff(1, ((-16 * a * b) % p + p) % p);
        full.set_coeff(0, ((-4 * a * a * a - 32 * b * b) % p + p) % p);
        fmpz_mod_poly_rem(psi[4]->poly, full.poly, K.poly, ctx);
    }

    // f(x) = x^3 + ax + b, f^2
    FPoly f(&ctx);
    f.set_coeff(3, ZZ(1));
    f.set_coeff(1, a % p);
    f.set_coeff(0, b % p);

    FPoly f2(&ctx);
    fmpz_mod_poly_mul(f2.poly, f.poly, f.poly, ctx);
    fmpz_mod_poly_rem(f2.poly, f2.poly, K.poly, ctx);

    // Recurrence with reduction mod K at each step
    for (int m = 5; m <= n; m++) {
        FPoly tmp1(&ctx), tmp2(&ctx), tmp3(&ctx), tmp4(&ctx);

        if (m % 2 == 1) {
            int k = (m - 1) / 2;
            // psi[k]^3 mod K
            fmpz_mod_poly_pow(tmp1.poly, psi[k]->poly, 3, ctx);
            fmpz_mod_poly_rem(tmp1.poly, tmp1.poly, K.poly, ctx);
            // psi[k+2] * psi[k]^3 mod K
            fmpz_mod_poly_mul(tmp2.poly, psi[k + 2]->poly, tmp1.poly, ctx);
            fmpz_mod_poly_rem(tmp2.poly, tmp2.poly, K.poly, ctx);
            // psi[k+1]^3 mod K
            fmpz_mod_poly_pow(tmp3.poly, psi[k + 1]->poly, 3, ctx);
            fmpz_mod_poly_rem(tmp3.poly, tmp3.poly, K.poly, ctx);
            // psi[k-1] * psi[k+1]^3 mod K
            fmpz_mod_poly_mul(tmp4.poly, psi[k - 1]->poly, tmp3.poly, ctx);
            fmpz_mod_poly_rem(tmp4.poly, tmp4.poly, K.poly, ctx);

            if (k % 2 == 0) {
                fmpz_mod_poly_mul(tmp1.poly, tmp2.poly, f2.poly, ctx);
                fmpz_mod_poly_rem(tmp1.poly, tmp1.poly, K.poly, ctx);
                fmpz_mod_poly_sub(psi[m]->poly, tmp1.poly, tmp4.poly, ctx);
            } else {
                fmpz_mod_poly_mul(tmp1.poly, tmp4.poly, f2.poly, ctx);
                fmpz_mod_poly_rem(tmp1.poly, tmp1.poly, K.poly, ctx);
                fmpz_mod_poly_sub(psi[m]->poly, tmp2.poly, tmp1.poly, ctx);
            }
        } else {
            int k = m / 2;
            fmpz_mod_poly_pow(tmp1.poly, psi[k - 1]->poly, 2, ctx);
            fmpz_mod_poly_rem(tmp1.poly, tmp1.poly, K.poly, ctx);
            fmpz_mod_poly_mul(tmp2.poly, psi[k + 2]->poly, tmp1.poly, ctx);
            fmpz_mod_poly_rem(tmp2.poly, tmp2.poly, K.poly, ctx);

            fmpz_mod_poly_pow(tmp3.poly, psi[k + 1]->poly, 2, ctx);
            fmpz_mod_poly_rem(tmp3.poly, tmp3.poly, K.poly, ctx);
            fmpz_mod_poly_mul(tmp4.poly, psi[k - 2]->poly, tmp3.poly, ctx);
            fmpz_mod_poly_rem(tmp4.poly, tmp4.poly, K.poly, ctx);

            fmpz_mod_poly_sub(tmp1.poly, tmp2.poly, tmp4.poly, ctx);
            fmpz_mod_poly_mul(tmp2.poly, tmp1.poly, psi[k]->poly, ctx);
            fmpz_mod_poly_rem(tmp2.poly, tmp2.poly, K.poly, ctx);

            fmpz_t inv2; fmpz_init(inv2);
            fmpz_t two_f; fmpz_init(two_f); fmpz_set_ui(two_f, 2);
            fmpz_t p_f; fmpz_init(p_f); mpz_to_fmpz(p_f, p);
            fmpz_invmod(inv2, two_f, p_f);
            fmpz_mod_poly_scalar_mul_fmpz(psi[m]->poly, tmp2.poly, inv2, ctx);
            fmpz_clear(inv2); fmpz_clear(two_f); fmpz_clear(p_f);
        }
        // Final reduction mod K
        fmpz_mod_poly_rem(psi[m]->poly, psi[m]->poly, K.poly, ctx);
    }

    FPoly* result = new FPoly(&ctx);
    fmpz_mod_poly_set(result->poly, psi[n]->poly, ctx);

    for (auto* pp : psi) delete pp;
    return result;
}

/* ================================================================
 * CM KERNEL v3: Compute Elkies kernel WITHOUT pre-built div polys
 * 
 * Returns h(x) of degree (ell-1)/2.
 * Uses modular div poly build to compute psi_ell mod K.
 * ================================================================ */

static bool cornacchia_zw(int ell, int& out_a, int& out_b) {
    int best_ab = ell * ell;
    bool found = false;
    for (int a = 1; a < ell; a++) {
        if (a * a > 4 * ell) break;
        for (int b = -ell; b <= ell; b++) {
            if (a * a - a * b + b * b == ell) {
                if (!found || abs(a * b) < best_ab) {
                    out_a = a; out_b = b;
                    best_ab = abs(a * b);
                    found = true;
                }
            }
        }
    }
    for (int a = 1; a < ell && !found; a++) {
        for (int b = -ell; b <= ell; b++) {
            if (a * a - a * b + b * b == ell) {
                out_a = a; out_b = b;
                return true;
            }
        }
    }
    return found;
}

static ZZ find_zeta3(const ZZ& p) {
    ZZ exp = (p - 1) / 3;
    for (int g = 2; g < 200; g++) {
        ZZ z;
        mpz_powm(z.get_mpz_t(), ZZ(g).get_mpz_t(), exp.get_mpz_t(), p.get_mpz_t());
        if (z != 1) {
            ZZ check = (z * z + z + 1) % p;
            if (check == 0) return z;
        }
    }
    return ZZ(-1);
}

static void poly_scale_arg(FPoly& out, const FPoly& in, const ZZ& zeta3, 
                            const ZZ& p, const fmpz_mod_ctx_t& ctx) {
    fmpz_mod_poly_set(out.poly, in.poly, ctx);
    slong d = fmpz_mod_poly_degree(in.poly, ctx);
    ZZ zk(1);
    fmpz_t fc; fmpz_init(fc);
    for (slong k = 0; k <= d; k++) {
        fmpz_mod_poly_get_coeff_fmpz(fc, in.poly, k, ctx);
        ZZ c = fmpz_to_mpz(fc);
        c = (c * zk) % p;
        mpz_to_fmpz(fc, c);
        fmpz_mod_poly_set_coeff_fmpz(out.poly, k, fc, ctx);
        zk = (zk * zeta3) % p;
    }
    fmpz_clear(fc);
}

static void compute_xn(FPoly& num, FPoly& den, 
                        const vector<FPoly*>& psi, int n, const FPoly& f,
                        const fmpz_mod_ctx_t& ctx) {
    FPoly x_poly(psi[0]->ctx);
    x_poly.set_x();
    
    FPoly pn2(psi[0]->ctx), cross(psi[0]->ctx);
    fmpz_mod_poly_mul(pn2.poly, psi[n]->poly, psi[n]->poly, ctx);
    fmpz_mod_poly_mul(cross.poly, psi[n-1]->poly, psi[n+1]->poly, ctx);
    
    if (n % 2 == 1) {
        FPoly t1(psi[0]->ctx), t2(psi[0]->ctx);
        fmpz_mod_poly_mul(t1.poly, x_poly.poly, pn2.poly, ctx);
        fmpz_mod_poly_mul(t2.poly, cross.poly, f.poly, ctx);
        fmpz_mod_poly_sub(num.poly, t1.poly, t2.poly, ctx);
        fmpz_mod_poly_set(den.poly, pn2.poly, ctx);
    } else {
        FPoly t1(psi[0]->ctx);
        fmpz_mod_poly_mul(t1.poly, x_poly.poly, pn2.poly, ctx);
        fmpz_mod_poly_mul(t1.poly, t1.poly, f.poly, ctx);
        fmpz_mod_poly_sub(num.poly, t1.poly, cross.poly, ctx);
        fmpz_mod_poly_mul(den.poly, pn2.poly, f.poly, ctx);
    }
}

/* Compute Elkies kernel h(x) WITHOUT requiring pre-built psi_ell.
 * Steps:
 *   1. Compute K(x) from CM kernel equation (small div polys)
 *   2. If deg(K) == target: h = K
 *   3. Else: build psi_ell mod K using modular recurrence
 *   4. h = gcd(K, psi_ell mod K)
 */
static FPoly* compute_elkies_kernel_v3(int ell, const ZZ& b, const ZZ& p,
                                        const fmpz_mod_ctx_t& ctx) {
    int a_pi, b_pi;
    if (!cornacchia_zw(ell, a_pi, b_pi)) return nullptr;
    
    ZZ zeta3 = find_zeta3(p);
    if (zeta3 < 0) return nullptr;
    
    // Build small div polys for kernel equation (exact, not modular)
    int max_idx = max(abs(a_pi), abs(b_pi)) + 2;
    auto psi_small = build_div_polys_small(ZZ(0), b, p, max_idx, ctx);
    
    FPoly f(&ctx);
    f.set_coeff(3, ZZ(1));
    f.set_coeff(0, b % p);
    
    FPoly num_a(&ctx), den_a(&ctx);
    compute_xn(num_a, den_a, psi_small, abs(a_pi), f, ctx);
    
    FPoly num_b(&ctx), den_b(&ctx);
    compute_xn(num_b, den_b, psi_small, abs(b_pi), f, ctx);
    
    FPoly num_bz(&ctx), den_bz(&ctx);
    poly_scale_arg(num_bz, num_b, zeta3, p, ctx);
    poly_scale_arg(den_bz, den_b, zeta3, p, ctx);
    
    // K = num_a * den_bz - num_bz * den_a
    FPoly K(&ctx), t1(&ctx), t2(&ctx);
    fmpz_mod_poly_mul(t1.poly, num_a.poly, den_bz.poly, ctx);
    fmpz_mod_poly_mul(t2.poly, num_bz.poly, den_a.poly, ctx);
    fmpz_mod_poly_sub(K.poly, t1.poly, t2.poly, ctx);
    
    // Remove denominator factors
    FPoly g(&ctx);
    fmpz_mod_poly_gcd(g.poly, K.poly, den_a.poly, ctx);
    if (fmpz_mod_poly_degree(g.poly, ctx) > 0) {
        FPoly rem(&ctx);
        fmpz_mod_poly_divrem(K.poly, rem.poly, K.poly, g.poly, ctx);
    }
    fmpz_mod_poly_gcd(g.poly, K.poly, den_bz.poly, ctx);
    if (fmpz_mod_poly_degree(g.poly, ctx) > 0) {
        FPoly rem(&ctx);
        fmpz_mod_poly_divrem(K.poly, rem.poly, K.poly, g.poly, ctx);
    }
    
    // Remove x factors
    FPoly x_poly(&ctx);
    x_poly.set_x();
    while (fmpz_mod_poly_degree(K.poly, ctx) > 0) {
        ZZ c0 = K.get_coeff(0);
        if (c0 != 0) break;
        FPoly rem(&ctx);
        fmpz_mod_poly_divrem(K.poly, rem.poly, K.poly, x_poly.poly, ctx);
    }
    
    fmpz_mod_poly_make_monic(K.poly, K.poly, ctx);
    
    int target = (ell - 1) / 2;
    slong K_deg = fmpz_mod_poly_degree(K.poly, ctx);
    
    cerr << "    Elkies l=" << ell << ": pi=" << a_pi << "+(" << b_pi 
         << ")z, K.deg=" << K_deg << ", target=" << target << endl;
    
    FPoly* h = new FPoly(&ctx);
    
    if (K_deg == target) {
        // K is already h — no need for psi_ell at all!
        fmpz_mod_poly_set(h->poly, K.poly, ctx);
    } else {
        // Build psi_ell mod K using modular recurrence (M13 optimization)
        FPoly* psi_mod = build_psi_mod_K(ell, ZZ(0), b, p, K, ctx);
        
        if (fmpz_mod_poly_is_zero(psi_mod->poly, ctx)) {
            cerr << "    K divides psi_ell, K.deg=" << K_deg << " > target=" << target << endl;
            delete h;
            delete psi_mod;
            for (auto* pp : psi_small) delete pp;
            return nullptr;
        }
        
        // h = gcd(K, psi_ell mod K)
        fmpz_mod_poly_gcd(h->poly, K.poly, psi_mod->poly, ctx);
        fmpz_mod_poly_make_monic(h->poly, h->poly, ctx);
        delete psi_mod;
    }
    
    // Verify degree
    if (fmpz_mod_poly_degree(h->poly, ctx) != target) {
        cerr << "    h.deg=" << fmpz_mod_poly_degree(h->poly, ctx) 
             << " != target=" << target << endl;
        delete h;
        for (auto* pp : psi_small) delete pp;
        return nullptr;
    }
    
    for (auto* pp : psi_small) delete pp;
    return h;
}


/* ================================================================
 * ELLIPTIC POINT in F_p[x]/(mod)
 * ================================================================ */
struct EcPt {
    FPoly x, y;
    bool inf, fail;
    FPoly factor;
    
    EcPt(const fmpz_mod_ctx_t* ctx) : x(ctx), y(ctx), inf(false), fail(false), factor(ctx) {}
    
    static EcPt INF(const fmpz_mod_ctx_t* ctx) {
        EcPt p(ctx);
        p.inf = true;
        return p;
    }
};

static EcPt pt_add(const EcPt& P, const EcPt& Q, 
                    const FPoly& mod, const FPoly& f, const fmpz_mod_ctx_t& ctx) {
    if (P.inf) return Q;
    if (Q.inf) return P;
    
    EcPt result(&ctx);
    FPoly dx(&ctx), dy(&ctx);
    fmpz_mod_poly_sub(dx.poly, Q.x.poly, P.x.poly, ctx);
    fmpz_mod_poly_rem(dx.poly, dx.poly, mod.poly, ctx);
    
    if (fmpz_mod_poly_is_zero(dx.poly, ctx)) {
        fmpz_mod_poly_add(dy.poly, P.y.poly, Q.y.poly, ctx);
        fmpz_mod_poly_rem(dy.poly, dy.poly, mod.poly, ctx);
        if (fmpz_mod_poly_is_zero(dy.poly, ctx)) {
            return EcPt::INF(&ctx);
        }
        FPoly num(&ctx), den(&ctx);
        fmpz_mod_poly_mul(num.poly, P.x.poly, P.x.poly, ctx);
        fmpz_mod_poly_rem(num.poly, num.poly, mod.poly, ctx);
        fmpz_t three_f; fmpz_init(three_f); fmpz_set_ui(three_f, 3);
        fmpz_mod_poly_scalar_mul_fmpz(num.poly, num.poly, three_f, ctx);
        fmpz_clear(three_f);
        ZZ a_val = f.get_coeff(1);
        FPoly a_poly(&ctx); a_poly.set_coeff(0, a_val);
        fmpz_mod_poly_add(num.poly, num.poly, a_poly.poly, ctx);
        fmpz_mod_poly_rem(num.poly, num.poly, mod.poly, ctx);
        fmpz_t two_f; fmpz_init(two_f); fmpz_set_ui(two_f, 2);
        fmpz_mod_poly_scalar_mul_fmpz(den.poly, P.y.poly, two_f, ctx);
        fmpz_clear(two_f);
        fmpz_mod_poly_mul(den.poly, den.poly, f.poly, ctx);
        fmpz_mod_poly_rem(den.poly, den.poly, mod.poly, ctx);
        
        FPoly inv_den(&ctx), g(&ctx);
        fmpz_mod_poly_gcd(g.poly, den.poly, mod.poly, ctx);
        if (fmpz_mod_poly_degree(g.poly, ctx) > 0) {
            result.fail = true;
            fmpz_mod_poly_set(result.factor.poly, g.poly, ctx);
            return result;
        }
        fmpz_mod_poly_invmod(inv_den.poly, den.poly, mod.poly, ctx);
        
        FPoly lam(&ctx);
        fmpz_mod_poly_mul(lam.poly, num.poly, inv_den.poly, ctx);
        fmpz_mod_poly_rem(lam.poly, lam.poly, mod.poly, ctx);
        
        fmpz_mod_poly_mul(result.x.poly, lam.poly, lam.poly, ctx);
        fmpz_mod_poly_mul(result.x.poly, result.x.poly, f.poly, ctx);
        FPoly twoPx(&ctx);
        fmpz_t two_f2; fmpz_init(two_f2); fmpz_set_ui(two_f2, 2);
        fmpz_mod_poly_scalar_mul_fmpz(twoPx.poly, P.x.poly, two_f2, ctx);
        fmpz_clear(two_f2);
        fmpz_mod_poly_sub(result.x.poly, result.x.poly, twoPx.poly, ctx);
        fmpz_mod_poly_rem(result.x.poly, result.x.poly, mod.poly, ctx);
        
        FPoly diff(&ctx);
        fmpz_mod_poly_sub(diff.poly, P.x.poly, result.x.poly, ctx);
        fmpz_mod_poly_mul(result.y.poly, lam.poly, diff.poly, ctx);
        fmpz_mod_poly_sub(result.y.poly, result.y.poly, P.y.poly, ctx);
        fmpz_mod_poly_rem(result.y.poly, result.y.poly, mod.poly, ctx);
        return result;
    }
    
    FPoly inv_dx(&ctx), g(&ctx);
    fmpz_mod_poly_gcd(g.poly, dx.poly, mod.poly, ctx);
    if (fmpz_mod_poly_degree(g.poly, ctx) > 0) {
        result.fail = true;
        fmpz_mod_poly_set(result.factor.poly, g.poly, ctx);
        return result;
    }
    fmpz_mod_poly_invmod(inv_dx.poly, dx.poly, mod.poly, ctx);
    
    fmpz_mod_poly_sub(dy.poly, Q.y.poly, P.y.poly, ctx);
    fmpz_mod_poly_rem(dy.poly, dy.poly, mod.poly, ctx);
    
    FPoly lam(&ctx);
    fmpz_mod_poly_mul(lam.poly, dy.poly, inv_dx.poly, ctx);
    fmpz_mod_poly_rem(lam.poly, lam.poly, mod.poly, ctx);
    
    fmpz_mod_poly_mul(result.x.poly, lam.poly, lam.poly, ctx);
    fmpz_mod_poly_mul(result.x.poly, result.x.poly, f.poly, ctx);
    fmpz_mod_poly_sub(result.x.poly, result.x.poly, P.x.poly, ctx);
    fmpz_mod_poly_sub(result.x.poly, result.x.poly, Q.x.poly, ctx);
    fmpz_mod_poly_rem(result.x.poly, result.x.poly, mod.poly, ctx);
    
    FPoly diff(&ctx);
    fmpz_mod_poly_sub(diff.poly, P.x.poly, result.x.poly, ctx);
    fmpz_mod_poly_mul(result.y.poly, lam.poly, diff.poly, ctx);
    fmpz_mod_poly_sub(result.y.poly, result.y.poly, P.y.poly, ctx);
    fmpz_mod_poly_rem(result.y.poly, result.y.poly, mod.poly, ctx);
    return result;
}

static EcPt pt_mul(int k, const EcPt& P, const FPoly& mod, const FPoly& f,
                   const fmpz_mod_ctx_t& ctx) {
    if (k == 0 || P.inf) return EcPt::INF(&ctx);
    EcPt R = EcPt::INF(&ctx);
    EcPt Q = P;
    int n = abs(k);
    while (n > 0) {
        if (n & 1) {
            R = pt_add(R, Q, mod, f, ctx);
            if (R.fail) return R;
        }
        n >>= 1;
        if (n > 0) {
            Q = pt_add(Q, Q, mod, f, ctx);
            if (Q.fail) return Q;
        }
    }
    return R;
}

/* ================================================================
 * M12 OPTIMIZATION: Baby-Step Giant-Step for t search
 * 
 * Find t such that LHS = [t]*Pphi in F_p[x]/(mod).
 * 
 * Classic linear search: try t = 1, 2, ..., (l-1)/2 → O(l)
 * BSGS: m = ceil(sqrt(l)), baby steps [0..m], giant steps → O(sqrt(l))
 * 
 * For l=199: 15 baby + 15 giant ≈ 30 ops vs 99 ops linear.
 * ================================================================ */
struct BabyStep {
    int j;
    bool is_inf;
    ZZ x_fingerprint;  // constant coeff of x-polynomial (for fast lookup)
};

static bool bsgs_find_t(int l, const EcPt& LHS, const EcPt& Pphi,
                          const FPoly& mod, const FPoly& f,
                          const fmpz_mod_ctx_t& ctx,
                          int& out_t, bool& out_failed) {
    out_failed = false;
    
    int m = max(2, (int)ceil(sqrt((double)l)) + 1);
    
    // === Baby Steps: compute [j]*Pphi for j = 0, 1, ..., m ===
    // Store x-coordinate fingerprint (constant coeff) for fast matching
    vector<BabyStep> babies;
    vector<EcPt> baby_pts;
    
    EcPt bp = EcPt::INF(&ctx);
    for (int j = 0; j <= m; j++) {
        BabyStep bs;
        bs.j = j;
        bs.is_inf = bp.inf;
        bs.x_fingerprint = bp.inf ? ZZ(-1) : bp.x.get_coeff(0);
        babies.push_back(bs);
        baby_pts.push_back(bp);
        
        if (j < m) {
            EcPt next = pt_add(bp, Pphi, mod, f, ctx);
            if (next.fail) {
                out_failed = true;
                return false;
            }
            bp = next;
        }
    }
    
    // === Compute -[m]*Pphi for giant step increments ===
    // baby_pts[m] = [m]*Pphi
    EcPt neg_mP(&ctx);
    neg_mP.inf = baby_pts[m].inf;
    if (!baby_pts[m].inf) {
        fmpz_mod_poly_set(neg_mP.x.poly, baby_pts[m].x.poly, ctx);
        fmpz_mod_poly_neg(neg_mP.y.poly, baby_pts[m].y.poly, ctx);
    }
    
    // === Giant Steps: G_i = LHS - [i*m]*Pphi ===
    // G_0 = LHS, G_{i+1} = G_i + (-[m]*Pphi)
    EcPt G = LHS;
    int max_i = (l / m) + 2;
    
    for (int i = 0; i <= max_i; i++) {
        if (G.inf) {
            // LHS = [i*m]*Pphi, so t = i*m mod l
            int t_cand = (i * m) % l;
            if (t_cand > 0) {
                out_t = t_cand;
                return true;
            }
        } else {
            // Check G against baby steps using fingerprint
            ZZ g_fp = G.x.get_coeff(0);
            
            for (int j = 1; j <= m; j++) {  // skip j=0 (infinity)
                if (babies[j].is_inf) continue;
                if (babies[j].x_fingerprint != g_fp) continue;
                
                // Fingerprint match — do full x-coordinate comparison
                FPoly dx(&ctx);
                fmpz_mod_poly_sub(dx.poly, G.x.poly, baby_pts[j].x.poly, ctx);
                fmpz_mod_poly_rem(dx.poly, dx.poly, mod.poly, ctx);
                
                if (fmpz_mod_poly_is_zero(dx.poly, ctx)) {
                    // X-match! Check y for sign
                    FPoly dy(&ctx);
                    fmpz_mod_poly_sub(dy.poly, G.y.poly, baby_pts[j].y.poly, ctx);
                    fmpz_mod_poly_rem(dy.poly, dy.poly, mod.poly, ctx);
                    
                    int t_cand;
                    if (fmpz_mod_poly_is_zero(dy.poly, ctx)) {
                        // Same y: G_i = [j]*Pphi → LHS = [i*m + j]*Pphi
                        t_cand = ((i * m + j) % l + l) % l;
                    } else {
                        // Opposite y: G_i = -[j]*Pphi → LHS = [i*m - j]*Pphi
                        t_cand = ((i * m - j) % l + l) % l;
                    }
                    
                    if (t_cand > 0 && t_cand < l) {
                        out_t = t_cand;
                        return true;
                    }
                }
            }
        }
        
        // Advance giant step
        G = pt_add(G, neg_mP, mod, f, ctx);
        if (G.fail) {
            out_failed = true;
            return false;
        }
    }
    
    return false;
}

/* ================================================================
 * PRIME SELECTION: Elkies-only for j=0
 * ================================================================ */
static vector<int> select_primes_elkies_only(const ZZ& p) {
    ZZ bound_val;
    mpz_sqrt(bound_val.get_mpz_t(), p.get_mpz_t());
    bound_val = 4 * bound_val + 1;
    
    vector<int> result;
    ZZ prod(1);
    
    int base[] = {2, 3, 5};
    for (int b : base) {
        result.push_back(b);
        prod *= b;
    }
    
    for (int n = 7; ; n++) {
        if (n % 3 != 1) continue;
        bool is_p = true;
        for (int d = 2; d * d <= n; d++) if (n % d == 0) { is_p = false; break; }
        if (!is_p) continue;
        
        result.push_back(n);
        prod *= n;
        if (prod > bound_val) break;
    }
    
    return result;
}

/* ================================================================
 * SCHOOF-ELKIES v3: BSGS + Modular div poly
 * ================================================================ */
ZZ schoof_sea_v3(const ZZ& a, const ZZ& b, const ZZ& p) {
    fmpz_mod_ctx_t ctx;
    fmpz_t p_f; fmpz_init(p_f);
    mpz_to_fmpz(p_f, p);
    fmpz_mod_ctx_init(ctx, p_f);

    FPoly f(&ctx);
    f.set_coeff(3, ZZ(1));
    f.set_coeff(1, ((a % p) + p) % p);
    f.set_coeff(0, ((b % p) + p) % p);

    bool j_is_zero = (a == 0) && (p % 3 == 1);
    
    vector<int> primes;
    if (j_is_zero) {
        primes = select_primes_elkies_only(p);
        cout << "  MODE: Elkies-only (j=0) + BSGS + ModDivPoly" << endl;
    } else {
        ZZ bound_val;
        mpz_sqrt(bound_val.get_mpz_t(), p.get_mpz_t());
        bound_val = 4 * bound_val + 1;
        ZZ prod(1);
        for (int n = 2; ; n++) {
            bool is_p = true;
            for (int d = 2; d * d <= n; d++) if (n % d == 0) { is_p = false; break; }
            if (!is_p) continue;
            primes.push_back(n);
            prod *= n;
            if (prod > bound_val) break;
        }
        cout << "  MODE: Standard Schoof (j != 0)" << endl;
    }
    
    int max_l = primes.back();
    cout << "  Primes: " << primes.size() << " (max l=" << max_l << ")" << endl;

    // l=2
    auto t0_l2 = chrono::steady_clock::now();
    fmpz_t p_exp; fmpz_init(p_exp);
    mpz_to_fmpz(p_exp, p);
    
    FPoly xpoly(&ctx); xpoly.set_x();
    FPoly xp(&ctx);
    fmpz_mod_poly_powmod_fmpz_binexp(xp.poly, xpoly.poly, p_exp, f.poly, ctx);
    FPoly xp_minus_x(&ctx);
    fmpz_mod_poly_sub(xp_minus_x.poly, xp.poly, xpoly.poly, ctx);
    FPoly g_l2(&ctx);
    fmpz_mod_poly_gcd(g_l2.poly, xp_minus_x.poly, f.poly, ctx);
    int t_2 = (fmpz_mod_poly_degree(g_l2.poly, ctx) > 0) ? 0 : 1;
    double el_l2 = chrono::duration<double>(chrono::steady_clock::now() - t0_l2).count();
    cout << "  l=2: t=" << t_2 << " [" << el_l2 << "s]" << endl;
    
    vector<pair<ZZ, ZZ>> t_mods;
    t_mods.push_back({ZZ(t_2), ZZ(2)});

    // For small Schoof primes (3, 5), build tiny div polys locally
    auto psi_small_schoof = build_div_polys_small(a, b, p, 7, ctx);

    int elkies_count = 0, schoof_count = 0;
    double elkies_time = 0, schoof_time = 0;
    double kernel_time_total = 0, frobenius_time_total = 0, bsgs_time_total = 0;

    for (size_t pi = 0; pi < primes.size(); pi++) {
        int l = primes[pi];
        if (l == 2) continue;
        
        auto t0_l = chrono::steady_clock::now();
        int q_l = mpz_fdiv_ui(p.get_mpz_t(), l);
        bool found = false;
        
        FPoly mod(&ctx);
        bool using_elkies = false;
        FPoly* h_elkies = nullptr;
        
        auto t0_kernel = chrono::steady_clock::now();
        
        if (j_is_zero && l > 5 && l % 3 == 1) {
            // M13: No pre-built div polys needed — kernel builds psi_l mod K internally
            h_elkies = compute_elkies_kernel_v3(l, b, p, ctx);
            if (h_elkies) {
                fmpz_mod_poly_set(mod.poly, h_elkies->poly, ctx);
                using_elkies = true;
            }
        }
        
        if (!using_elkies) {
            // Schoof fallback for l=3, 5
            fmpz_mod_poly_set(mod.poly, psi_small_schoof[l]->poly, ctx);
        }
        
        double kernel_time = chrono::duration<double>(chrono::steady_clock::now() - t0_kernel).count();
        kernel_time_total += kernel_time;

        for (int attempt = 0; attempt < 10; attempt++) {
            if (fmpz_mod_poly_degree(mod.poly, ctx) < 1) break;

            auto t0_frob = chrono::steady_clock::now();
            
            FPoly mod_inv(&ctx);
            fmpz_mod_poly_reverse(mod_inv.poly, mod.poly, 
                                   fmpz_mod_poly_degree(mod.poly, ctx) + 1, ctx);
            fmpz_mod_poly_inv_series(mod_inv.poly, mod_inv.poly,
                                      fmpz_mod_poly_degree(mod.poly, ctx) + 1, ctx);

            FPoly Xphi(&ctx);
            fmpz_mod_poly_powmod_x_fmpz_preinv(Xphi.poly, p_exp, mod.poly, mod_inv.poly, ctx);
            
            FPoly Yphi(&ctx);
            fmpz_t p_half; fmpz_init(p_half);
            ZZ ph = (p - 1) / 2;
            mpz_to_fmpz(p_half, ph);
            fmpz_mod_poly_powmod_fmpz_binexp_preinv(Yphi.poly, f.poly, p_half, 
                                                      mod.poly, mod_inv.poly, ctx);
            
            FPoly Xphi2(&ctx);
            fmpz_t pp; fmpz_init(pp);
            ZZ p_sq = p * p;
            mpz_to_fmpz(pp, p_sq);
            fmpz_mod_poly_powmod_x_fmpz_preinv(Xphi2.poly, pp, mod.poly, mod_inv.poly, ctx);
            
            FPoly Yphi2(&ctx);
            fmpz_t pp_half; fmpz_init(pp_half);
            ZZ pph = (p_sq - 1) / 2;
            mpz_to_fmpz(pp_half, pph);
            fmpz_mod_poly_powmod_fmpz_binexp_preinv(Yphi2.poly, f.poly, pp_half,
                                                      mod.poly, mod_inv.poly, ctx);
            
            fmpz_clear(p_half); fmpz_clear(pp); fmpz_clear(pp_half);

            EcPt Pphi(&ctx), Pphi2(&ctx), Pgen(&ctx);
            fmpz_mod_poly_set(Pphi.x.poly, Xphi.poly, ctx);
            fmpz_mod_poly_set(Pphi.y.poly, Yphi.poly, ctx);
            fmpz_mod_poly_set(Pphi2.x.poly, Xphi2.poly, ctx);
            fmpz_mod_poly_set(Pphi2.y.poly, Yphi2.poly, ctx);
            Pgen.x.set_x();
            fmpz_t one_c; fmpz_init(one_c); fmpz_one(one_c);
            fmpz_mod_poly_set_coeff_fmpz(Pgen.y.poly, 0, one_c, ctx);
            fmpz_clear(one_c);

            EcPt qP = (q_l == 0) ? EcPt::INF(&ctx) : pt_mul(q_l, Pgen, mod, f, ctx);
            if (qP.fail) {
                FPoly g(&ctx);
                fmpz_mod_poly_gcd(g.poly, qP.factor.poly, mod.poly, ctx);
                if (fmpz_mod_poly_degree(g.poly, ctx) > 0 && 
                    fmpz_mod_poly_degree(g.poly, ctx) < fmpz_mod_poly_degree(mod.poly, ctx)) {
                    FPoly rem(&ctx);
                    fmpz_mod_poly_divrem(mod.poly, rem.poly, mod.poly, g.poly, ctx);
                } else break;
                continue;
            }

            EcPt LHS = pt_add(Pphi2, qP, mod, f, ctx);
            if (LHS.fail) {
                FPoly g(&ctx);
                fmpz_mod_poly_gcd(g.poly, LHS.factor.poly, mod.poly, ctx);
                if (fmpz_mod_poly_degree(g.poly, ctx) > 0 && 
                    fmpz_mod_poly_degree(g.poly, ctx) < fmpz_mod_poly_degree(mod.poly, ctx)) {
                    FPoly rem(&ctx);
                    fmpz_mod_poly_divrem(mod.poly, rem.poly, mod.poly, g.poly, ctx);
                } else break;
                continue;
            }

            double frob_time = chrono::duration<double>(chrono::steady_clock::now() - t0_frob).count();
            frobenius_time_total += frob_time;

            // Check t=0
            if (LHS.inf) {
                t_mods.push_back({ZZ(0), ZZ(l)});
                found = true;
                double el = chrono::duration<double>(chrono::steady_clock::now() - t0_l).count();
                cout << "  l=" << l << ": t=0 (mod " << l << ")  [" 
                     << (using_elkies ? "ELKIES" : "Schoof") << " deg=" 
                     << fmpz_mod_poly_degree(mod.poly, ctx) << ", " << el << "s]" << endl;
                break;
            }

            // === M12: BSGS t-search ===
            auto t0_bsgs = chrono::steady_clock::now();
            int t_found;
            bool bsgs_failed;
            
            if (bsgs_find_t(l, LHS, Pphi, mod, f, ctx, t_found, bsgs_failed)) {
                t_mods.push_back({ZZ(t_found), ZZ(l)});
                found = true;
                double el = chrono::duration<double>(chrono::steady_clock::now() - t0_l).count();
                double bsgs_t = chrono::duration<double>(chrono::steady_clock::now() - t0_bsgs).count();
                bsgs_time_total += bsgs_t;
                cout << "  l=" << l << ": t=" << t_found << " (mod " << l
                     << ")  [" << (using_elkies ? "ELKIES" : "Schoof") 
                     << " deg=" << fmpz_mod_poly_degree(mod.poly, ctx) 
                     << ", " << el << "s, bsgs=" << bsgs_t << "s]" << endl;
                break;
            }
            
            if (bsgs_failed) {
                // Factor found — retry with reduced modulus
                continue;
            }
            
            break;  // BSGS exhausted without finding t
        }
        
        double el_l = chrono::duration<double>(chrono::steady_clock::now() - t0_l).count();
        if (using_elkies) { elkies_count++; elkies_time += el_l; }
        else { schoof_count++; schoof_time += el_l; }
        
        if (h_elkies) delete h_elkies;
        
        if (!found) {
            cerr << "FAILED for l=" << l << endl;
            fmpz_clear(p_f); fmpz_clear(p_exp);
            fmpz_mod_ctx_clear(ctx);
            for (auto* pp : psi_small_schoof) delete pp;
            return ZZ(-1);
        }
    }

    cout << endl << "  === PERFORMANCE ===" << endl;
    cout << "  Elkies primes: " << elkies_count << " (" << elkies_time << "s)" << endl;
    cout << "  Schoof primes:  " << schoof_count << " (" << schoof_time << "s)" << endl;
    cout << "  --- Breakdown ---" << endl;
    cout << "  Kernel build:   " << kernel_time_total << "s" << endl;
    cout << "  Frobenius:      " << frobenius_time_total << "s" << endl;
    cout << "  BSGS t-search:  " << bsgs_time_total << "s" << endl;

    // CRT
    ZZ result = t_mods[0].first, M = t_mods[0].second;
    for (size_t i = 1; i < t_mods.size(); i++) {
        ZZ ai = t_mods[i].first, mi = t_mods[i].second;
        ZZ inv_M;
        ZZ M_mod_mi = M % mi;
        mpz_invert(inv_M.get_mpz_t(), M_mod_mi.get_mpz_t(), mi.get_mpz_t());
        ZZ diff = ((ai - result % mi) % mi + mi) % mi;
        result = result + M * ((diff * inv_M) % mi);
        M *= mi;
        result = ((result % M) + M) % M;
    }
    if (result > M / 2) result -= M;

    fmpz_clear(p_f); fmpz_clear(p_exp);
    fmpz_mod_ctx_clear(ctx);
    for (auto* pp : psi_small_schoof) delete pp;

    return result;
}

int main(int argc, char* argv[]) {
    cout << "=== SCHOOF-ELKIES (SEA) v3 — BSGS + ModDivPoly ===" << endl << endl;

    if (argc >= 4) {
        ZZ a(argv[1]), b(argv[2]), p(argv[3]);
        cout << "Curve: y^2 = x^3 + " << a << "x + " << b << endl;
        cout << "Prime p: " << p << " (" << mpz_sizeinbase(p.get_mpz_t(), 10)
             << " digits, " << mpz_sizeinbase(p.get_mpz_t(), 2) << " bits)" << endl;
        auto t0 = chrono::steady_clock::now();
        ZZ ap = schoof_sea_v3(a, b, p);
        auto t1 = chrono::steady_clock::now();
        double el = chrono::duration<double>(t1 - t0).count();
        cout << endl << "RESULT: a_p = " << ap << "  [" << el << "s]" << endl;
        cout << "#E(Fp) = p + 1 - a_p = " << (p + 1 - ap) << endl;
        return 0;
    }

    // Quick validation
    cout << "=== Validation ===" << endl;
    
    auto test = [](const char* sa, const char* sb, const char* sp, int expected) {
        ZZ a(sa), b(sb), p(sp);
        auto t0 = chrono::steady_clock::now();
        ZZ ap = schoof_sea_v3(a, b, p);
        double el = chrono::duration<double>(chrono::steady_clock::now() - t0).count();
        bool ok = (ap == expected);
        cout << "  p=" << p << ": ap=" << ap << " (expected " << expected << ") "
             << (ok ? "OK" : "FAIL") << "  [" << el << "s]" << endl << endl;
        return ok;
    };
    
    test("0", "7", "1009", -19);
    test("0", "7", "10009", -182);
    test("0", "7", "100003", 337);

    // secp256k1 benchmark
    cout << endl << "=== secp256k1 (256-bit) — v3 BSGS+ModDivPoly ===" << endl;
    ZZ p_secp("0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F");
    auto t0 = chrono::steady_clock::now();
    ZZ ap = schoof_sea_v3(ZZ(0), ZZ(7), p_secp);
    auto t1 = chrono::steady_clock::now();
    double total = chrono::duration<double>(t1 - t0).count();
    
    ZZ n_known("0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141");
    ZZ ap_known = p_secp + 1 - n_known;
    cout << endl << "Known a_p = " << ap_known << endl;
    cout << "Match: " << (ap == ap_known ? "YES - VERIFIED" : "NO - MISMATCH") << endl;
    cout << "Total time: " << total << "s" << endl;

    return 0;
}
