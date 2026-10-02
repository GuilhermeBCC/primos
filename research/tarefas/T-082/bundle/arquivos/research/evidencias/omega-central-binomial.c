// research-meta
// id: research.evidencias.omega-central-binomial
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-16
// atualizado_em: 2026-08-16
//
// Regenera a medicao de MED-C093-omega-central-2ln2.md (OP-119).
//   gcc -O2 -o omega_central omega-central-binomial.c -lm
//   ./omega_central 10000000        > central.csv
/* Omega(C(2n,n)) exato pela identidade de Legendre-Kummer, sem big-int:
     v_p(C(2n,n)) = (2 s_p(n) - s_p(2n)) / (p-1)   [Rota 22, secao 3.1 - a parte EXATA]
     Omega(C(2n,n)) = soma sobre p <= 2n.
   Cross-check independente: v_p = numero de carries ao somar n+n na base p (Kummer).
   Os dois caminhos sao computados e comparados linha a linha; divergencia aborta.

   Imprime, para cada n da escada:
     omega          medido exato
     razao          omega / pi(n)
     modelo_2ln2    pi(2n)/pi(n) - 1 + (2 ln 2 - 1)     [correcao proposta]
     modelo_3_2     pi(2n)/pi(n) - 0.5                  [Rota 22, secao 3.2]
     frac_meia      #{p in (sqrt(2n), n] : n mod p >= p/2} / pi(n)  <- o passo em disputa
   Rota 22 secao 3.2 regiao 2 assume frac_meia -> 1/2 ("distribuicao uniforme de
   residuos"). A soma sobre p em (n/(m+1), n/(m+1/2)] da 2 ln 2 - 1 = 0.386294.
   O termo de primos pequenos (p <= sqrt(2n)) vale ~pi(sqrt(2n))/pi(n) e esta
   somado nos dois modelos, para nao favorecer nenhum dos dois. */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>

static unsigned char *comp;   /* crivo ate 2N */
static long *primes;
static long nprimes;

static void sieve(long lim) {
  comp = calloc(lim + 1, 1);
  for (long i = 2; (long)i * i <= lim; i++)
    if (!comp[i]) for (long j = i * i; j <= lim; j += i) comp[j] = 1;
  primes = malloc(sizeof(long) * (lim / 10 + 1000));
  nprimes = 0;
  for (long i = 2; i <= lim; i++) if (!comp[i]) primes[nprimes++] = i;
}

static long digitsum(long x, long p) { long s = 0; while (x) { s += x % p; x /= p; } return s; }

/* caminho 2: carries de Kummer ao somar n+n na base p */
static long carries(long n, long p) {
  long c = 0, carry = 0;
  long m = n;
  while (m > 0 || carry) {
    long d = m % p;
    long s = 2 * d + carry;
    carry = s >= p ? 1 : 0;
    c += carry;
    m /= p;
  }
  return c;
}

int main(int argc, char **argv) {
  long NMAX = argc > 1 ? atol(argv[1]) : 1000000;
  sieve(2 * NMAX);
  printf("n,pi_n,pi_2n,omega,razao,modelo_2ln2,modelo_3_2,frac_meia\n");
  const double L2 = 2.0 * log(2.0);
  for (long n = 1000; n <= NMAX; n *= 10) {
    long om = 0, om2 = 0, pin = 0, pi2n = 0, pisq = 0, meia = 0;
    long sq = (long)sqrt((double)(2 * n));
    for (long i = 0; i < nprimes && primes[i] <= 2 * n; i++) {
      long p = primes[i];
      pi2n++;
      if (p <= n) pin++;
      if (p <= sq) pisq++;
      else if (p <= n && n % p >= (p + 1) / 2) meia++;
      om  += (2 * digitsum(n, p) - digitsum(2 * n, p)) / (p - 1);
      om2 += carries(n, p);
    }
    if (om != om2) { fprintf(stderr, "DIVERGENCIA n=%ld: legendre=%ld kummer=%ld\n", n, om, om2); return 1; }
    double r = (double)om / pin;
    double small = (double)pisq / pin;                 /* p <= sqrt(2n), igual nos dois modelos */
    double m_2ln2 = (double)pi2n / pin - 1.0 + (L2 - 1.0) + small;
    double m_3_2  = (double)pi2n / pin - 0.5 + small;
    printf("%ld,%ld,%ld,%ld,%.6f,%.6f,%.6f,%.6f\n", n, pin, pi2n, om, r, m_2ln2, m_3_2,
           (double)meia / pin);
  }
  return 0;
}
