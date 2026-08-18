// synthetic_st_control.cpp — Controle Sato-Tate sintético para auditar o pipeline M2.
// g++ -O3 -std=c++17 -march=native synthetic_st_control.cpp -o synthetic_st_control.exe
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <string>
#include <tuple>
#include <vector>

using namespace std;
using i64 = long long;

struct Event {
    i64 n;
    int p;
    int k;
    double logp;
};

struct Win {
    double lo, hi;
    string nm;
};

static uint64_t splitmix64(uint64_t x) {
    x += 0x9e3779b97f4a7c15ULL;
    x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9ULL;
    x = (x ^ (x >> 27)) * 0x94d049bb133111ebULL;
    return x ^ (x >> 31);
}

static double unit_hash(uint64_t x) {
    return ((splitmix64(x) >> 11) * (1.0 / 9007199254740992.0));
}

static double st_theta(int p, int seed) {
    const double pi = acos(-1.0);
    uint64_t base = ((uint64_t)(uint32_t)p << 32) ^ (uint64_t)(uint32_t)seed;
    for (uint64_t j = 0; j < 128; j++) {
        double u1 = unit_hash(base ^ (j * 0x9e3779b97f4a7c15ULL) ^ 0x12528a1ULL);
        double u2 = unit_hash(base ^ (j * 0xbf58476d1ce4e5b9ULL) ^ 0x5eedULL);
        double theta = pi * u1;
        double accept = sin(theta);
        accept *= accept;
        if (u2 <= accept) return theta;
    }
    return pi * unit_hash(base ^ 0x51a7eULL);
}

static double st_mean_norm(int k) {
    return k == 2 ? -1.0 : 0.0;
}

static double st_var_norm(int k) {
    return (k == 1 || k == 2) ? 1.0 : 2.0;
}

static vector<int> primes_up_to(int max_n) {
    vector<bool> sieve(max_n + 1, true);
    sieve[0] = sieve[1] = false;
    for (int i = 2; (i64)i * i <= max_n; i++) {
        if (!sieve[i]) continue;
        for (i64 j = (i64)i * i; j <= max_n; j += i) sieve[(int)j] = false;
    }
    vector<int> primes;
    for (int i = 2; i <= max_n; i++) if (sieve[i]) primes.push_back(i);
    return primes;
}

static int window_index(double x, const vector<Win>& wins) {
    for (int i = 0; i < (int)wins.size(); i++) {
        if (x >= wins[i].lo && x <= wins[i].hi) return i;
    }
    return -1;
}

int main(int argc, char** argv) {
    int max_p = argc > 1 ? atoi(argv[1]) : 300000;
    int windows = argc > 2 ? atoi(argv[2]) : 10;
    int seeds = argc > 3 ? atoi(argv[3]) : 20;
    int samples_per_window = argc > 4 ? atoi(argv[4]) : 200;
    if (max_p < 5000 || windows < 4 || seeds < 20) {
        fprintf(stderr, "usage: synthetic_st_control.exe <MAX_P>=300000 <windows>=10 <seeds>=20 <samples_per_window>=200\n");
        return 2;
    }

    vector<int> primes = primes_up_to(max_p);
    vector<Event> events;
    for (int p : primes) {
        if (p < 5) continue;
        i64 n = 1;
        for (int k = 1;; k++) {
            if (n > max_p / p) break;
            n *= p;
            events.push_back({n, p, k, log((double)p)});
        }
    }
    sort(events.begin(), events.end(), [](const Event& a, const Event& b) {
        if (a.n != b.n) return a.n < b.n;
        if (a.p != b.p) return a.p < b.p;
        return a.k < b.k;
    });

    vector<Win> wins;
    double lo0 = 500.0, hi0 = (double)max_p;
    double ratio = pow(hi0 / lo0, 1.0 / windows);
    for (int i = 0; i < windows; i++) {
        double lo = lo0 * pow(ratio, i);
        double hi = lo0 * pow(ratio, i + 1);
        char label[64];
        snprintf(label, sizeof(label), "[%.0f,%.0f]", lo, hi);
        wins.push_back({lo, hi, string(label)});
    }

    vector<double> samples;
    for (int wi = 0; wi < windows; wi++) {
        double loglo = log(wins[wi].lo);
        double loghi = log(wins[wi].hi);
        for (int j = 0; j < samples_per_window; j++) {
            double t = (j + 0.5) / samples_per_window;
            double x = exp(loglo + (loghi - loglo) * t);
            auto it = lower_bound(primes.begin(), primes.end(), (int)ceil(x));
            if (it == primes.end() || *it > max_p) continue;
            double px = (double)*it;
            if (px >= wins[wi].lo && px <= wins[wi].hi) samples.push_back(px);
        }
    }
    sort(samples.begin(), samples.end());
    samples.erase(unique(samples.begin(), samples.end()), samples.end());

    const vector<double> sigmas = {0.12, 0.16, 0.20, 0.24, 0.28};
    vector<vector<double>> cvs(sigmas.size());
    vector<vector<vector<double>>> win_stats(
        sigmas.size(), vector<vector<double>>(seeds, vector<double>(windows, 0.0)));
    vector<int> sample_count_by_window(windows, 0);
    for (double X : samples) {
        int wi = window_index(X, wins);
        if (wi >= 0) sample_count_by_window[wi]++;
    }

    for (int seed = 0; seed < seeds; seed++) {
        vector<double> theta_by_prime(max_p + 1, 0.0);
        for (int p : primes) if (p >= 5) theta_by_prime[p] = st_theta(p, seed);

        for (size_t si = 0; si < sigmas.size(); si++) {
            double sigma = sigmas[si];
            vector<double> mv(windows, 0.0);
            vector<int> cc(windows, 0);

            for (double X : samples) {
                double lx = log(max(3.0, X));
                double val = 0.0, var = 0.0;
                for (const Event& ev : events) {
                    double z = (log((double)ev.n) - lx) / sigma;
                    if (fabs(z) > 5.0) continue;
                    double w = exp(-0.5 * z * z);
                    double theta = theta_by_prime[ev.p];
                    val += (2.0 * cos(ev.k * theta) - st_mean_norm(ev.k)) * ev.logp * w;
                    var += st_var_norm(ev.k) * ev.logp * ev.logp * w * w;
                }
                int wi = window_index(X, wins);
                if (wi < 0) continue;
                double d = val / sqrt(max(var, 1e-30));
                mv[wi] += d * d;
                cc[wi]++;
            }

            double mean = 0.0;
            int nonempty = 0;
            for (int wi = 0; wi < windows; wi++) {
                if (cc[wi] == 0) continue;
                mv[wi] /= cc[wi];
                win_stats[si][seed][wi] = mv[wi];
                mean += mv[wi];
                nonempty++;
            }
            mean /= max(1, nonempty);
            double varw = 0.0;
            for (int wi = 0; wi < windows; wi++) {
                if (cc[wi] == 0) continue;
                varw += (mv[wi] - mean) * (mv[wi] - mean);
            }
            double cv = sqrt(varw / max(1, nonempty)) / (mean + 1e-30);
            cvs[si].push_back(cv);
        }
    }

    printf("[SYNTHETIC_ST_CONTROL]\n");
    printf("MAX_P=%d windows=%d seeds=%d samples_per_window_target=%d primes=%zu events=%zu samples=%zu\n",
           max_p, windows, seeds, samples_per_window, primes.size(), events.size(), samples.size());
    printf("window_sample_counts:");
    for (int wi = 0; wi < windows; wi++) printf(" %d", sample_count_by_window[wi]);
    printf("\n");
    printf("criterion: mean_cv + sd_cv < 0.35 or pass_count>=16/20 for CV<0.35\n");
    for (size_t si = 0; si < sigmas.size(); si++) {
        double sum = 0.0, minv = 1e100, maxv = -1e100;
        int pass = 0;
        for (double v : cvs[si]) {
            sum += v;
            minv = min(minv, v);
            maxv = max(maxv, v);
            if (v < 0.35) pass++;
        }
        double mean = sum / cvs[si].size();
        double ss = 0.0;
        for (double v : cvs[si]) ss += (v - mean) * (v - mean);
        double sd = sqrt(ss / cvs[si].size());
        bool ok = (mean + sd < 0.35) || (pass >= 16);
        printf("sigma=%.2f mean_cv=%.4f sd=%.4f range=[%.4f,%.4f] pass=%d/%d %s\n",
               sigmas[si], mean, sd, minv, maxv, pass, seeds, ok ? "PASS" : "FAIL");
    }

    printf("[EMPIRICAL_WINDOW_CALIBRATION]\n");
    printf("method: leave-one-seed-out window z-score and q10-q90 empirical coverage\n");
    printf("criterion: mean_rms_z in [0.70,1.30] and mean_q10_q90_coverage>=0.70\n");
    for (size_t si = 0; si < sigmas.size(); si++) {
        vector<double> rms_by_seed;
        vector<double> coverage_by_seed;
        for (int seed = 0; seed < seeds; seed++) {
            double z2_sum = 0.0;
            int z_count = 0;
            int inside = 0;
            int q_count = 0;
            for (int wi = 0; wi < windows; wi++) {
                vector<double> others;
                others.reserve(seeds - 1);
                double sum = 0.0;
                for (int s = 0; s < seeds; s++) {
                    if (s == seed) continue;
                    others.push_back(win_stats[si][s][wi]);
                    sum += win_stats[si][s][wi];
                }
                double mu = sum / max(1, seeds - 1);
                double ss = 0.0;
                for (double v : others) ss += (v - mu) * (v - mu);
                double sd = sqrt(ss / max(1, seeds - 2));
                if (sd > 1e-12) {
                    double z = (win_stats[si][seed][wi] - mu) / sd;
                    z2_sum += z * z;
                    z_count++;
                }
                sort(others.begin(), others.end());
                int lo_idx = max(0, (int)floor(0.10 * (others.size() - 1)));
                int hi_idx = min((int)others.size() - 1, (int)ceil(0.90 * (others.size() - 1)));
                double qlo = others[lo_idx];
                double qhi = others[hi_idx];
                double v = win_stats[si][seed][wi];
                if (v >= qlo && v <= qhi) inside++;
                q_count++;
            }
            rms_by_seed.push_back(sqrt(z2_sum / max(1, z_count)));
            coverage_by_seed.push_back((double)inside / max(1, q_count));
        }
        auto summarize = [](const vector<double>& xs) {
            double sum = 0.0, minv = 1e100, maxv = -1e100;
            for (double v : xs) {
                sum += v;
                minv = min(minv, v);
                maxv = max(maxv, v);
            }
            double mean = sum / xs.size();
            double ss = 0.0;
            for (double v : xs) ss += (v - mean) * (v - mean);
            return tuple<double,double,double,double>(mean, sqrt(ss / xs.size()), minv, maxv);
        };
        auto [rz, rzsd, rzmin, rzmax] = summarize(rms_by_seed);
        auto [cov, covsd, covmin, covmax] = summarize(coverage_by_seed);
        bool ok = (rz >= 0.70 && rz <= 1.30 && cov >= 0.70);
        printf("sigma=%.2f rms_z=%.4f sd=%.4f range=[%.4f,%.4f] qcov=%.4f sd=%.4f range=[%.4f,%.4f] %s\n",
               sigmas[si], rz, rzsd, rzmin, rzmax, cov, covsd, covmin, covmax, ok ? "PASS" : "FAIL");
    }
    return 0;
}
