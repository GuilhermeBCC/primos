"""
Experiment 1: Map the complete orbit of x(k·G) on small elliptic curves y² = x³ + 7
(same curve equation as secp256k1, but over small primes).

KEY QUESTION: Does the ORDERED sequence x(1·G), x(2·G), ... projected mod small numbers
reveal periodicity or structure shorter than the full group order?
"""

import os
import sys
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from collections import Counter

# ============================================================
# Elliptic curve arithmetic over F_p  (y² = x³ + 7)
# ============================================================

def modinv(a, p):
    """Modular inverse using extended Euclidean algorithm."""
    if a == 0:
        raise ZeroDivisionError("Inverse of zero")
    g, x, _ = extended_gcd(a % p, p)
    if g != 1:
        raise ValueError(f"No inverse for {a} mod {p}")
    return x % p

def extended_gcd(a, b):
    if a == 0:
        return b, 0, 1
    g, x, y = extended_gcd(b % a, a)
    return g, y - (b // a) * x, x

INF = None  # Point at infinity

def ec_add(P, Q, p, a=0):
    """Add two points on y² = x³ + ax + b (mod p). a=0 for our curve."""
    if P is INF:
        return Q
    if Q is INF:
        return P
    x1, y1 = P
    x2, y2 = Q
    if x1 == x2:
        if (y1 + y2) % p == 0:
            return INF  # P + (-P) = O
        # Point doubling
        lam = (3 * x1 * x1 + a) * modinv(2 * y1, p) % p
    else:
        lam = (y2 - y1) * modinv(x2 - x1, p) % p
    x3 = (lam * lam - x1 - x2) % p
    y3 = (lam * (x1 - x3) - y1) % p
    return (x3, y3)

def ec_mul(k, P, p, a=0):
    """Scalar multiplication k*P using double-and-add."""
    result = INF
    addend = P
    k = k % (p + 1 + 2 * int(p**0.5) + 10)  # rough upper bound safety
    # Actually, just iterate with the raw k
    result = INF
    addend = P
    while k > 0:
        if k & 1:
            result = ec_add(result, addend, p, a)
        addend = ec_add(addend, addend, p, a)
        k >>= 1
    return result

def find_curve_points(p):
    """Find all points on y² = x³ + 7 (mod p), plus point at infinity."""
    points = []
    for x in range(p):
        rhs = (x * x * x + 7) % p
        for y in range(p):
            if (y * y) % p == rhs:
                points.append((x, y))
    return points

def find_group_order(p):
    """Find the order of the group by counting all points + 1 (for infinity)."""
    return len(find_curve_points(p)) + 1

def point_order(P, p, max_order):
    """Find the order of point P."""
    Q = P
    for k in range(1, max_order + 1):
        if Q is INF:
            return k
        Q = ec_add(Q, P, p)
    return None

def find_generator(p):
    """Find a generator of the full group on y² = x³ + 7 mod p."""
    points = find_curve_points(p)
    n = len(points) + 1  # group order
    if n < 3:
        return None, None, n
    for pt in points:
        ord_pt = point_order(pt, p, n)
        if ord_pt == n:
            return pt, n, n
    return None, None, n

# ============================================================
# Analysis functions
# ============================================================

def compute_autocorrelation(seq, max_lag=None):
    """Compute normalized autocorrelation of a sequence."""
    arr = np.array(seq, dtype=float)
    arr = arr - np.mean(arr)
    n = len(arr)
    if max_lag is None:
        max_lag = min(n // 2, 200)
    var = np.sum(arr * arr)
    if var == 0:
        return np.zeros(max_lag)
    autocorr = []
    for lag in range(1, max_lag + 1):
        c = np.sum(arr[:n-lag] * arr[lag:]) / var
        autocorr.append(c)
    return np.array(autocorr)

def find_period_in_mod_sequence(seq, mod_val):
    """Check if x_k mod mod_val has a period shorter than len(seq).
    Returns (period, is_exact) where is_exact means perfect periodicity."""
    reduced = [x % mod_val for x in seq]
    n = len(reduced)
    # Try all candidate periods from 1 to n//2
    for period in range(1, n // 2 + 1):
        is_periodic = True
        for i in range(n):
            if reduced[i] != reduced[i % period]:
                is_periodic = False
                break
        if is_periodic:
            return period, True
    return n, False

def find_approx_period(seq, mod_val, tolerance=0.05):
    """Find approximate periodicity: what fraction of elements match."""
    reduced = [x % mod_val for x in seq]
    n = len(reduced)
    best_period = n
    best_match = 0.0
    for period in range(1, n // 2 + 1):
        matches = sum(1 for i in range(n) if reduced[i] == reduced[i % period])
        match_frac = matches / n
        if match_frac > best_match:
            best_match = match_frac
            best_period = period
        if match_frac >= 1.0:
            return period, match_frac
    return best_period, best_match

# ============================================================
# Main experiment
# ============================================================

def run_experiment():
    # Create plots directory
    plots_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "plots")
    os.makedirs(plots_dir, exist_ok=True)

    primes_to_try = [43, 59, 67, 71, 79, 83, 89, 97, 101, 103, 107, 109, 113]
    mod_values = [2, 3, 5, 7]

    results_table = []
    curves_analyzed = 0

    print("=" * 80)
    print("EXPERIMENT 1: ORBIT STRUCTURE OF x(k·G) ON y² = x³ + 7 (mod p)")
    print("=" * 80)
    print()

    for p in primes_to_try:
        print(f"\n{'='*70}")
        print(f"  PRIME p = {p}")
        print(f"{'='*70}")

        G, order, group_order = find_generator(p)
        if G is None:
            print(f"  No generator found. Group order = {group_order}. Skipping.")
            print(f"  (Curve may not have a cyclic group or group is trivial.)")
            results_table.append({
                'p': p, 'order': group_order, 'generator': None, 'status': 'no generator'
            })
            continue

        print(f"  Generator G = {G}")
        print(f"  Group order n = {order}")

        # Compute full orbit: x(1·G), x(2·G), ..., x(n-1·G)
        # (x(n·G) = point at infinity, no x-coordinate)
        x_orbit = []
        current = INF
        for k in range(1, order):
            current = ec_add(current, G, p)
            x_orbit.append(current[0])

        orbit_len = len(x_orbit)
        print(f"  Orbit length (n-1 finite points): {orbit_len}")
        print(f"  First 20 x-values: {x_orbit[:20]}")

        curves_analyzed += 1
        result = {
            'p': p, 'order': order, 'generator': G, 'status': 'analyzed',
            'orbit_len': orbit_len
        }

        # ---- (a) Plot x(k·G) vs k ----
        fig, axes = plt.subplots(2, 2, figsize=(16, 12))
        fig.suptitle(f"Orbit Analysis for y² = x³ + 7 (mod {p}), G={G}, order={order}", fontsize=14)

        ax1 = axes[0, 0]
        ax1.scatter(range(1, orbit_len + 1), x_orbit, s=8, alpha=0.7, c='blue')
        ax1.set_xlabel('k')
        ax1.set_ylabel('x(k·G)')
        ax1.set_title(f'x(k·G) vs k  (p={p})')
        ax1.grid(True, alpha=0.3)

        # ---- (b) x(k·G) mod small primes ----
        print(f"\n  --- Periodicity analysis: x(k·G) mod m ---")
        mod_periods = {}
        ax2 = axes[0, 1]
        colors_mod = {2: 'red', 3: 'green', 5: 'orange', 7: 'purple'}
        for mod_val in mod_values:
            period, exact = find_period_in_mod_sequence(x_orbit, mod_val)
            approx_period, match_frac = find_approx_period(x_orbit, mod_val)
            mod_periods[mod_val] = {
                'exact_period': period if exact else None,
                'approx_period': approx_period,
                'match_frac': match_frac,
                'is_exact': exact
            }
            reduced = [x % mod_val for x in x_orbit]

            if exact:
                print(f"    mod {mod_val}: EXACT period = {period} (full orbit = {orbit_len})")
            else:
                print(f"    mod {mod_val}: No exact short period. Best approx period = {approx_period} "
                      f"(match = {match_frac:.1%})")

            # Plot the mod-reduced sub-sequences (first 100 points for readability)
            plot_len = min(100, orbit_len)
            ax2.plot(range(1, plot_len + 1), reduced[:plot_len],
                     label=f'mod {mod_val}', alpha=0.7, color=colors_mod[mod_val], linewidth=0.8)

        ax2.set_xlabel('k')
        ax2.set_ylabel('x(k·G) mod m')
        ax2.set_title(f'x(k·G) mod small primes (first {plot_len} pts)')
        ax2.legend()
        ax2.grid(True, alpha=0.3)

        result['mod_periods'] = mod_periods

        # ---- (c) Consecutive differences ----
        diffs = [(x_orbit[i+1] - x_orbit[i]) % p for i in range(orbit_len - 1)]
        print(f"\n  --- Consecutive differences d_k = x((k+1)·G) - x(k·G) mod {p} ---")
        print(f"    First 20 diffs: {diffs[:20]}")
        diff_counter = Counter(diffs)
        print(f"    Unique diff values: {len(diff_counter)} out of {p} possible")
        most_common = diff_counter.most_common(5)
        print(f"    Most common diffs: {most_common}")

        # Check if diffs have periodicity
        if len(diffs) > 2:
            diff_period, diff_exact = find_period_in_mod_sequence(diffs, p)
            if diff_exact and diff_period < len(diffs):
                print(f"    Differences have EXACT period = {diff_period}!")
            else:
                print(f"    No exact periodicity in differences.")
        result['unique_diffs'] = len(diff_counter)
        result['diff_period_exact'] = diff_exact if len(diffs) > 2 else None

        ax3 = axes[1, 0]
        ax3.scatter(range(1, len(diffs) + 1), diffs, s=8, alpha=0.7, c='darkred')
        ax3.set_xlabel('k')
        ax3.set_ylabel('d_k = x((k+1)·G) - x(k·G) mod p')
        ax3.set_title(f'Consecutive Differences (p={p})')
        ax3.grid(True, alpha=0.3)

        # ---- (d) Autocorrelation ----
        max_lag = min(orbit_len // 2, 150)
        autocorr = compute_autocorrelation(x_orbit, max_lag=max_lag)
        print(f"\n  --- Autocorrelation ---")
        # Find peaks
        if len(autocorr) > 0:
            peak_threshold = 0.15
            peaks = [(lag+1, autocorr[lag]) for lag in range(len(autocorr))
                      if abs(autocorr[lag]) > peak_threshold]
            if peaks:
                print(f"    Significant autocorrelation peaks (|r| > {peak_threshold}):")
                for lag, val in peaks[:10]:
                    print(f"      lag={lag}: r={val:.4f}")
            else:
                print(f"    No significant autocorrelation peaks above {peak_threshold}")
            max_abs_autocorr = np.max(np.abs(autocorr))
            print(f"    Max |autocorrelation| = {max_abs_autocorr:.4f}")
            result['max_autocorr'] = max_abs_autocorr
            result['autocorr_peaks'] = len(peaks)
        else:
            result['max_autocorr'] = 0.0
            result['autocorr_peaks'] = 0

        ax4 = axes[1, 1]
        ax4.bar(range(1, len(autocorr) + 1), autocorr, width=1.0, alpha=0.7, color='teal')
        ax4.axhline(y=0, color='black', linewidth=0.5)
        ax4.axhline(y=2/np.sqrt(orbit_len), color='red', linewidth=0.5, linestyle='--',
                     label=f'±2/√n (noise threshold)')
        ax4.axhline(y=-2/np.sqrt(orbit_len), color='red', linewidth=0.5, linestyle='--')
        ax4.set_xlabel('Lag')
        ax4.set_ylabel('Autocorrelation')
        ax4.set_title(f'Autocorrelation of x(k·G) (p={p})')
        ax4.legend(fontsize=8)
        ax4.grid(True, alpha=0.3)

        plt.tight_layout()
        plot_path = os.path.join(plots_dir, f"orbit_p{p}.png")
        plt.savefig(plot_path, dpi=150, bbox_inches='tight')
        plt.close()
        print(f"\n  Plot saved: {plot_path}")

        # ---- (e) Detailed period search for mod small primes ----
        print(f"\n  --- Period search: is period of x(k·G) mod m a divisor of (n-1)? ---")
        for mod_val in mod_values:
            reduced = [x % mod_val for x in x_orbit]
            # Check divisors of orbit_len
            divisors = [d for d in range(1, orbit_len + 1) if orbit_len % d == 0]
            found_divisor_period = None
            for d in divisors:
                if d >= orbit_len:
                    break
                is_per = True
                for i in range(orbit_len):
                    if reduced[i] != reduced[i % d]:
                        is_per = False
                        break
                if is_per:
                    found_divisor_period = d
                    break  # smallest divisor that works
            if found_divisor_period and found_divisor_period < orbit_len:
                print(f"    mod {mod_val}: period {found_divisor_period} divides orbit_len={orbit_len}  "
                      f"(ratio = {orbit_len // found_divisor_period})")
            else:
                print(f"    mod {mod_val}: no sub-period among divisors of {orbit_len}")

        # Distribution analysis
        print(f"\n  --- Distribution of x-values ---")
        x_set = set(x_orbit)
        print(f"    Distinct x-values: {len(x_set)} out of {p} possible (orbit has {orbit_len} points)")
        # How many x-values appear twice (from ±y)
        x_counts = Counter(x_orbit)
        appear_once = sum(1 for c in x_counts.values() if c == 1)
        appear_twice = sum(1 for c in x_counts.values() if c == 2)
        appear_more = sum(1 for c in x_counts.values() if c > 2)
        print(f"    x appears once: {appear_once}, twice: {appear_twice}, more: {appear_more}")
        result['distinct_x'] = len(x_set)

        results_table.append(result)

    # ============================================================
    # Create additional combined plot: x(k·G) mod 2 for all curves
    # ============================================================
    print(f"\n\n{'='*70}")
    print(f"  COMBINED ANALYSIS: x(k·G) mod 2 across all curves")
    print(f"{'='*70}")

    valid_results = [r for r in results_table if r['status'] == 'analyzed']

    if valid_results:
        n_curves = len(valid_results)
        fig, axes = plt.subplots(min(n_curves, 6), 1, figsize=(16, 3 * min(n_curves, 6)))
        if min(n_curves, 6) == 1:
            axes = [axes]
        for idx, r in enumerate(valid_results[:6]):
            pp = r['p']
            G_pt = r['generator']
            order_r = r['order']
            # Recompute orbit for this
            x_orb = []
            cur = INF
            for k in range(1, order_r):
                cur = ec_add(cur, G_pt, pp)
                x_orb.append(cur[0])
            reduced_2 = [x % 2 for x in x_orb]
            axes[idx].step(range(1, len(reduced_2)+1), reduced_2, where='mid', linewidth=0.5)
            axes[idx].set_ylabel(f'p={pp}')
            axes[idx].set_yticks([0, 1])
            axes[idx].set_title(f'x(k·G) mod 2, p={pp}, n={order_r}', fontsize=10)
        axes[-1].set_xlabel('k')
        plt.tight_layout()
        comb_path = os.path.join(plots_dir, "combined_mod2.png")
        plt.savefig(comb_path, dpi=150, bbox_inches='tight')
        plt.close()
        print(f"  Saved: {comb_path}")

    # ============================================================
    # Summary table
    # ============================================================
    print(f"\n\n{'='*80}")
    print(f"  SUMMARY TABLE")
    print(f"{'='*80}")
    print(f"{'p':>5} {'order':>6} {'orbit':>6} {'dist_x':>7} {'uniq_d':>7} "
          f"{'max_ac':>8} {'ac_pks':>7} "
          f"{'m2_per':>7} {'m3_per':>7} {'m5_per':>7} {'m7_per':>7}")
    print("-" * 95)
    for r in results_table:
        if r['status'] != 'analyzed':
            print(f"{r['p']:>5} {r.get('order','?'):>6}  {'-- no generator --'}")
            continue
        mp = r.get('mod_periods', {})
        def fmt_period(m):
            info = mp.get(m, {})
            if info.get('is_exact'):
                return f"{info['exact_period']}"
            else:
                return f"~{info.get('approx_period', '?')}"
        print(f"{r['p']:>5} {r['order']:>6} {r['orbit_len']:>6} {r['distinct_x']:>7} "
              f"{r['unique_diffs']:>7} {r['max_autocorr']:>8.4f} {r['autocorr_peaks']:>7} "
              f"{fmt_period(2):>7} {fmt_period(3):>7} {fmt_period(5):>7} {fmt_period(7):>7}")

    # ============================================================
    # Final analysis / key findings
    # ============================================================
    print(f"\n\n{'='*80}")
    print(f"  KEY FINDINGS AND ANALYSIS")
    print(f"{'='*80}")

    any_short_period = False
    for r in results_table:
        if r['status'] != 'analyzed':
            continue
        mp = r.get('mod_periods', {})
        for m in mod_values:
            info = mp.get(m, {})
            if info.get('is_exact') and info.get('exact_period', r['orbit_len']) < r['orbit_len']:
                print(f"\n  *** SHORT EXACT PERIOD FOUND: p={r['p']}, mod {m}, "
                      f"period={info['exact_period']} vs orbit={r['orbit_len']} ***")
                any_short_period = True

    if not any_short_period:
        print("\n  No short exact periods found in x(k·G) mod {2,3,5,7} for any curve.")
        print("  The mod-reduced sequences appear to have full-period or no simple structure.")

    # Check autocorrelation findings
    print(f"\n  Autocorrelation summary:")
    for r in results_table:
        if r['status'] != 'analyzed':
            continue
        max_ac = r.get('max_autocorr', 0)
        noise_threshold = 2 / np.sqrt(r['orbit_len'])
        if max_ac > 2 * noise_threshold:
            print(f"    p={r['p']}: max|autocorr| = {max_ac:.4f} >> noise level {noise_threshold:.4f}  "
                  f"-> POSSIBLE STRUCTURE")
        else:
            print(f"    p={r['p']}: max|autocorr| = {max_ac:.4f} ~= noise level {noise_threshold:.4f}  "
                  f"-> pseudo-random")

    print(f"\n  Distribution summary (x(k·G) covers how many distinct x-values):")
    for r in results_table:
        if r['status'] != 'analyzed':
            continue
        coverage = r['distinct_x'] / r['p'] * 100
        # Expected: about (n-1)/2 distinct x-values if each x appears for ±y
        expected_approx = (r['orbit_len']) / 2
        print(f"    p={r['p']}: {r['distinct_x']}/{r['p']} = {coverage:.1f}% of field. "
              f"Orbit has {r['orbit_len']} pts. Expected ~{expected_approx:.0f} distinct x.")

    print("\n" + "=" * 80)
    print("  EXPERIMENT COMPLETE")
    print("=" * 80)


if __name__ == "__main__":
    run_experiment()
