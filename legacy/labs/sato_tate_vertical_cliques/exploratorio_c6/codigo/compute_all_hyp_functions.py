import json
import numpy as np
import time

def get_generator(p):
    for g in range(2, p):
        seen = set()
        for power in range(1, p):
            seen.add(pow(g, power, p))
        if len(seen) == p - 1:
            return g
    return None

# We can precompute Gauss sums for a prime p to make compute_3F2 extremely fast!
# Gauss sum G(chi^m) for m in 0..p-2.
def precompute_gauss_sums(p, gen):
    g_sums = np.zeros(p - 1, dtype=np.complex128)
    # chi^m (x) = exp(2j * pi * m * log_gen(x) / (p-1))
    # We can compute log_gen(x) for all x
    log_gen = np.zeros(p, dtype=np.int64)
    for power in range(p - 1):
        val = pow(gen, power, p)
        log_gen[val] = power
    
    # Precompute add_char = exp(2j * pi * x / p)
    add_char = np.exp(2j * np.pi * np.arange(p) / p)
    
    for m in range(p - 1):
        # sum_{x=1}^{p-1} chi^m(x) * psi(x)
        val = 0.0 + 0.0j
        # We can vectorize this:
        # chi_vals = exp(2j * pi * m * log_gen[1:] / (p-1))
        # add_char_vals = add_char[1:]
        powers = (m * log_gen[1:]) % (p - 1)
        chi_vals = np.exp(2j * np.pi * powers / (p - 1))
        val = np.sum(chi_vals * add_char[1:])
        g_sums[m] = val
    return g_sums

def compute_3F2_fast(p, A1_frac, A2_frac, A3_frac, g_sums):
    # A1_frac is a float or Fraction, we want exponent = round(A1_frac * (p-1))
    A1_exp = int(round(A1_frac * (p - 1)))
    A2_exp = int(round(A2_frac * (p - 1)))
    A3_exp = int(round(A3_frac * (p - 1)))
    
    g_A1 = g_sums[A1_exp]
    g_A2 = g_sums[A2_exp]
    g_A3 = g_sums[A3_exp]
    
    # B1 = B2 = B3 = epsilon (exp = 0)
    total = 0.0 + 0.0j
    for k in range(p - 1):
        g_1 = g_sums[(A1_exp + k) % (p - 1)]
        g_2 = g_sums[(A2_exp + k) % (p - 1)]
        g_3 = g_sums[(A3_exp + k) % (p - 1)]
        
        g_bar_chi = g_sums[(-k) % (p - 1)]
        
        chi_neg1 = (-1)**k
        chi_x = 1.0
        
        # McCarthy 3F2 formula term
        term = (g_1 * g_2 * g_3) / (g_A1 * g_A2 * g_A3) * (-g_bar_chi**3) * chi_neg1 * chi_x
        total += term
        
    return -total / (p - 1)

# List of parameter sets (numerators, denominator is always 12 or 10)
# We represent each parameter set by its fractional values
param_sets = [
    (1/2, 1/2, 1/2),
    (1/2, 1/3, 2/3),
    (1/2, 1/4, 3/4),
    (1/2, 1/6, 5/6),
    (1/3, 1/2, 1/2),
    (1/6, 1/2, 1/2),
    (1/3, 1/3, 2/3),
    (1/4, 1/3, 2/3),
    (1/6, 1/3, 2/3),
    (1/3, 1/4, 3/4),
    (1/4, 1/4, 3/4),
    (1/6, 1/4, 3/4),
    (1/3, 1/6, 5/6),
    (1/4, 1/6, 5/6),
    (1/6, 1/6, 5/6),
    (1/2, 1/12, 11/12),
    (1/2, 1/10, 9/10)
]

# Let's label them
param_labels = [
    "F_1_2_1_2_1_2",
    "F_1_2_1_3_2_3",
    "F_1_2_1_4_2_4",
    "F_1_2_1_6_5_6",
    "F_1_3_1_2_1_2",
    "F_1_6_1_2_1_2",
    "F_1_3_1_3_2_3",
    "F_1_4_1_3_2_3",
    "F_1_6_1_3_2_3",
    "F_1_3_1_4_3_4",
    "F_1_4_1_4_3_4",
    "F_1_6_1_4_3_4",
    "F_1_3_1_6_5_6",
    "F_1_4_1_6_5_6",
    "F_1_6_1_6_5_6",
    "F_1_2_1_12_11_12",
    "F_1_2_1_10_9_10"
]

with open('c6_data_corrected.json') as f:
    c6data = json.load(f)

entries = [d for d in c6data if d['p'] >= 97]
n = len(entries)

ps = np.array([d['p'] for d in entries], dtype=np.float64)
c4gs = np.array([d.get('c4_gamma', round(60*d['c6']/(d['p']*(d['p']-1)))) for d in entries], dtype=np.float64)
us = np.array([d['u'] for d in entries], dtype=np.float64)
T5s = np.array([d['T5'] for d in entries], dtype=np.float64)

# Precompute hypergeometric values for each prime
hyp_values = {lbl: [] for lbl in param_labels}

for p in ps:
    p_int = int(p)
    gen = get_generator(p_int)
    g_sums = precompute_gauss_sums(p_int, gen)
    
    for (a1, a2, a3), lbl in zip(param_sets, param_labels):
        # Check if parameters are defined for this prime
        # Specifically, check if the denominators divide p-1
        # Denominators are 2, 3, 4, 6, 10, 12
        denominators = []
        for frac in [a1, a2, a3]:
            # find denominator
            if abs(frac - 1/2) < 1e-9: denominators.append(2)
            elif abs(frac - 1/3) < 1e-9 or abs(frac - 2/3) < 1e-9: denominators.append(3)
            elif abs(frac - 1/4) < 1e-9 or abs(frac - 3/4) < 1e-9: denominators.append(4)
            elif abs(frac - 1/6) < 1e-9 or abs(frac - 5/6) < 1e-9: denominators.append(6)
            elif abs(frac - 1/10) < 1e-9 or abs(frac - 9/10) < 1e-9: denominators.append(10)
            elif abs(frac - 1/12) < 1e-9 or abs(frac - 11/12) < 1e-9: denominators.append(12)
            
        is_defined = all((p_int - 1) % d == 0 for d in denominators)
        if is_defined:
            val = compute_3F2_fast(p_int, a1, a2, a3, g_sums)
            hyp_values[lbl].append(val.real)
        else:
            hyp_values[lbl].append(0.0)

# Run regression
base_features = {
    'p^4': ps**4, 'p^3': ps**3, 'p^2': ps**2, 'p': ps, '1': np.ones(n),
    'u*p^2': us*ps**2, 'u*p': us*ps, 'u': us,
    'u^2*p': us**2*ps, 'u^2': us**2, 'u^3': us**3,
    'T5*p': T5s*ps, 'T5': T5s, 'T5*u': T5s*us,
}

# Also include M2_pure and M4_pure from c6data as candidate features!
M2_pures = np.array([d['M2_pure'] for d in entries], dtype=np.float64)
M4_pures = np.array([d['M4_pure'] for d in entries], dtype=np.float64)
M2_twisteds = np.array([d['M2_twisted'] for d in entries], dtype=np.float64)
M3_twisteds = np.array([d['M3_twisted'] for d in entries], dtype=np.float64)
M3_pures = np.array([d['M3_pure'] for d in entries], dtype=np.float64)

base_features.update({
    'M2_pure': M2_pures,
    'M4_pure': M4_pures,
    'M2_twisted': M2_twisteds,
    'M3_twisted': M3_twisteds,
    'M3_pure': M3_pures,
})

all_features = {}
all_features.update(base_features)
for lbl in param_labels:
    all_features[lbl] = np.array(hyp_values[lbl], dtype=np.float64)

fnames = list(all_features.keys())
X = np.column_stack([all_features[k] for k in fnames])

c, _, _, _ = np.linalg.lstsq(X, c4gs, rcond=None)
pred = X @ c
resid = c4gs - pred
max_r = np.max(np.abs(resid))

print(f"Regression of c₄(Γ) using {len(base_features)} base/moment features and {len(param_labels)} hypergeometric features:")
print(f"Total features: {len(fnames)}")
print(f"Max residual: {max_r:.6f}")

print("\nTop coefficients:")
sorted_idx = np.argsort(np.abs(c))[::-1]
for idx in sorted_idx:
    if np.abs(c[idx]) > 1e-6:
        print(f"  {fnames[idx]:<25}: {c[idx]:>18.6f}")

# Save the calculated hypergeometric values to a json file for future use
with open('calculated_hyp_values.json', 'w') as f:
    json.dump({
        'primes': ps.tolist(),
        'hypergeometric': {lbl: vals for lbl, vals in hyp_values.items()}
    }, f, indent=2)
print("\nSaved calculated_hyp_values.json")
