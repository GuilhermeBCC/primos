/* Verify division polynomials match between FLINT and Python */
#include <iostream>
#include <vector>
#include <gmpxx.h>
extern "C" {
#include <flint/flint.h>
#include <flint/fmpz.h>
#include <flint/fmpz_mod.h>
#include <flint/fmpz_mod_poly.h>
}
using namespace std;
using ZZ = mpz_class;
static void mpz_to_fmpz(fmpz_t out, const ZZ& in) { fmpz_set_mpz(out, in.get_mpz_t()); }
struct FPoly {
    fmpz_mod_poly_t poly;
    const fmpz_mod_ctx_t* ctx;
    FPoly(const fmpz_mod_ctx_t* c) : ctx(c) { fmpz_mod_poly_init(poly, *ctx); }
    ~FPoly() { fmpz_mod_poly_clear(poly, *ctx); }
    void set_coeff(slong i, const ZZ& c) {
        fmpz_t fc; fmpz_init(fc); mpz_to_fmpz(fc, c);
        fmpz_mod_poly_set_coeff_fmpz(poly, i, fc, *ctx); fmpz_clear(fc);
    }
    slong deg() { return fmpz_mod_poly_degree(poly, *ctx); }
};
void print_poly(const char* name, fmpz_mod_poly_t p, const fmpz_mod_ctx_t& ctx) {
    slong d = fmpz_mod_poly_degree(p, ctx);
    cout << name << " (deg=" << d << "):";
    for (slong i = 0; i <= d; i++) {
        fmpz_t c; fmpz_init(c);
        fmpz_mod_poly_get_coeff_fmpz(c, p, i, ctx);
        cout << " "; fmpz_print(c); fmpz_clear(c);
    }
    cout << endl;
}

int main() {
    ZZ p(1009), a(3), b(5);
    fmpz_mod_ctx_t ctx;
    fmpz_t pf; fmpz_init(pf); mpz_to_fmpz(pf, p);
    fmpz_mod_ctx_init(ctx, pf);

    int n = 9;
    vector<FPoly*> psi(n+1, nullptr);
    for (int i = 0; i <= n; i++) psi[i] = new FPoly(&ctx);
    fmpz_t one; fmpz_init(one); fmpz_one(one);
    fmpz_mod_poly_set_coeff_fmpz(psi[1]->poly, 0, one, ctx);
    fmpz_clear(one);
    psi[2]->set_coeff(0, ZZ(2));
    psi[3]->set_coeff(4, ZZ(3) % p);
    psi[3]->set_coeff(2, (6*a) % p);
    psi[3]->set_coeff(1, (12*b) % p);
    psi[3]->set_coeff(0, (-(a*a) % p + p) % p);
    psi[4]->set_coeff(6, ZZ(4) % p);
    psi[4]->set_coeff(4, (20*a) % p);
    psi[4]->set_coeff(3, (80*b) % p);
    psi[4]->set_coeff(2, ((-20*a*a) % p + p) % p);
    psi[4]->set_coeff(1, ((-16*a*b) % p + p) % p);
    psi[4]->set_coeff(0, ((4*a*a*a - 32*b*b) % p + p) % p);

    FPoly f(&ctx);
    f.set_coeff(3, ZZ(1)); f.set_coeff(1, a%p); f.set_coeff(0, b%p);
    FPoly f2(&ctx);
    fmpz_mod_poly_mul(f2.poly, f.poly, f.poly, ctx);

    // Build psi_5..9 using recurrence
    for (int m = 5; m <= n; m++) {
        FPoly tmp1(&ctx), tmp2(&ctx), tmp3(&ctx), tmp4(&ctx);
        if (m % 2 == 1) {
            int k = (m-1)/2;
            fmpz_mod_poly_pow(tmp1.poly, psi[k]->poly, 3, ctx);
            fmpz_mod_poly_mul(tmp2.poly, psi[k+2]->poly, tmp1.poly, ctx);
            fmpz_mod_poly_pow(tmp3.poly, psi[k+1]->poly, 3, ctx);
            fmpz_mod_poly_mul(tmp4.poly, psi[k-1]->poly, tmp3.poly, ctx);
            if (k % 2 == 0) {
                fmpz_mod_poly_mul(tmp1.poly, tmp2.poly, f2.poly, ctx);
                fmpz_mod_poly_sub(psi[m]->poly, tmp1.poly, tmp4.poly, ctx);
            } else {
                fmpz_mod_poly_mul(tmp1.poly, tmp4.poly, f2.poly, ctx);
                fmpz_mod_poly_sub(psi[m]->poly, tmp2.poly, tmp1.poly, ctx);
            }
        } else {
            int k = m/2;
            fmpz_mod_poly_pow(tmp1.poly, psi[k-1]->poly, 2, ctx);
            fmpz_mod_poly_mul(tmp2.poly, psi[k+2]->poly, tmp1.poly, ctx);
            fmpz_mod_poly_pow(tmp3.poly, psi[k+1]->poly, 2, ctx);
            fmpz_mod_poly_mul(tmp4.poly, psi[k-2]->poly, tmp3.poly, ctx);
            fmpz_mod_poly_sub(tmp1.poly, tmp2.poly, tmp4.poly, ctx);
            fmpz_mod_poly_mul(tmp2.poly, tmp1.poly, psi[k]->poly, ctx);
            fmpz_t inv2; fmpz_init(inv2);
            fmpz_t two_f2; fmpz_init(two_f2); fmpz_set_ui(two_f2, 2);
            fmpz_invmod(inv2, two_f2, pf);
            fmpz_mod_poly_scalar_mul_fmpz(psi[m]->poly, tmp2.poly, inv2, ctx);
            fmpz_clear(inv2); fmpz_clear(two_f2);
        }
    }

    cout << "FLINT div polys for y^2=x^3+3x+5 mod 1009:" << endl;
    for (int i = 1; i <= 7; i++) {
        char name[16]; snprintf(name, sizeof(name), "psi[%d]", i);
        print_poly(name, psi[i]->poly, ctx);
    }

    // Expected from Python:
    cout << endl << "Expected psi[5]: 749 2 444 81 252 968 26 573 64 891 186 0 5" << endl;
    cout << "Expected psi[3]: 1000 60 18 0 3" << endl;
    cout << "Expected psi[4]: 101 769 829 400 60 0 4" << endl;

    for (auto* q : psi) delete q;
    fmpz_clear(pf); fmpz_mod_ctx_clear(ctx);
    return 0;
}
