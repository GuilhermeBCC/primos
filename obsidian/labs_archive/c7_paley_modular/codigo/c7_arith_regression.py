#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_arith_regression.py
Deep regression analysis of the TRUE arithmetic part of c5(Gamma).
"""
import json
import math

DATA_PATH = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo\exp16_wht5_results.json"

with open(DATA_PATH, 'r') as f:
    data = json.load(f)

primes = data['primes']
orbits = data['orbitSums']
N = 1 << 20

# Compute true c5(Gamma)
c5_true = []
for i in range(len(primes)):
    total = sum(vals[i] for vals in orbits.values())
    c5_true.append(total / (120 * N))

# === Build arithmetic invariant library ===
def get_chi(p):
    chi = [0]*p
    for x in range(1, p):
        val = pow(x, (p-1)//2, p)
        chi[x] = -1 if val == p-1 else 1
    return chi

def decompose_prime(p):
    for a in range(1, int(p**0.5)+1, 2):
        rem = p - a*a
        b = int(round(rem**0.5))
        if b > 0 and b*b == rem and b%2 == 0:
            return a, b
    return None, None

inv = {}
# Polynomial basis
inv['1'] = [1]*len(primes)
inv['p'] = [p for p in primes]
inv['p2'] = [p**2 for p in primes]
inv['p3'] = [p**3 for p in primes]
inv['p4'] = [p**4 for p in primes]
inv['p5'] = [p**5 for p in primes]

# Jacobi decomposition invariants
inv['u'] = []
inv['u2'] = []
inv['ab'] = []
for p in primes:
    a, b = decompose_prime(p)
    u = a*a - b*b
    inv['u'].append(u)
    inv['u2'].append(u*u)
    inv['ab'].append(a*b)

# Cross terms
inv['u*p'] = [inv['u'][i]*primes[i] for i in range(len(primes))]
inv['u*p2'] = [inv['u'][i]*primes[i]**2 for i in range(len(primes))]
inv['u2*p'] = [inv['u2'][i]*primes[i] for i in range(len(primes))]
inv['ab*p'] = [inv['ab'][i]*primes[i] for i in range(len(primes))]
inv['ab*p2'] = [inv['ab'][i]*primes[i]**2 for i in range(len(primes))]

# Frobenius traces for Legendre curves
for p in primes:
    chi = get_chi(p)
    
# Redo with stored chi
ap_list = []
for p in primes:
    chi = get_chi(p)
    ap = 0
    for x in range(p):
        val = (x * (1 - x)) % p
        if val == 0:
            continue
        ap += chi[val]
    ap_list.append(-ap)  # a_p(E_{0,1})

inv['ap'] = ap_list
inv['ap2'] = [a*a for a in ap_list]
inv['ap*p'] = [ap_list[i]*primes[i] for i in range(len(primes))]
inv['ap2*p'] = [inv['ap2'][i]*primes[i] for i in range(len(primes))]
inv['ap*u'] = [ap_list[i]*inv['u'][i] for i in range(len(primes))]

# More Frobenius traces: a_p(E_v) for v = 2, 3, etc.
# E_v: y^2 = x(x-1)(x-v) -> a_p(v) = -sum chi(x(x-1)(x-v))
for v_param in [2, 3, 4]:
    ap_v = []
    for p in primes:
        chi = get_chi(p)
        s = 0
        for x in range(p):
            val = (x * ((x-1)%p) * ((x-v_param)%p)) % p
            if val == 0:
                continue
            s += chi[val]
        ap_v.append(-s)
    inv[f'ap_v{v_param}'] = ap_v

# Jacobi sums
# J(chi, chi) = sum chi(x)*chi(1-x)
inv['J2'] = []
for p in primes:
    chi = get_chi(p)
    j = 0
    for x in range(1, p):
        j += chi[x] * chi[(1-x) % p]
    inv['J2'].append(j)

inv['J2*p'] = [inv['J2'][i]*primes[i] for i in range(len(primes))]

# Higher Jacobi: J3 = sum chi(x)*chi(y)*chi(1-x-y)
inv['J3'] = []
for p in primes:
    chi = get_chi(p)
    j3 = 0
    for x in range(1, p):
        for y in range(1, p):
            z = (1 - x - y) % p
            if z == 0:
                continue
            j3 += chi[x] * chi[y] * chi[z]
    inv['J3'].append(j3)

inv['J3*p'] = [inv['J3'][i]*primes[i] for i in range(len(primes))]

# invH = sum chi(v^2-1)*a_p(v)
inv['invH'] = []
for p in primes:
    chi = get_chi(p)
    s = 0
    for v in range(2, p):
        val = (v*v - 1) % p
        if val == 0:
            continue
        # a_p(v) = -sum_x chi(x(x-1)(x-v))
        apv = 0
        for x in range(p):
            w = (x * ((x-1)%p) * ((x-v)%p)) % p
            if w == 0:
                continue
            apv += chi[w]
        s += chi[val] * (-apv)
    inv['invH'].append(s)

# Tq2 = sum chi(v^2-1)*a_p(v)^2
inv['Tq2'] = []
for p in primes:
    chi = get_chi(p)
    s = 0
    for v in range(2, p):
        val = (v*v - 1) % p
        if val == 0:
            continue
        apv = 0
        for x in range(p):
            w = (x * ((x-1)%p) * ((x-v)%p)) % p
            if w == 0:
                continue
            apv += chi[w]
        s += chi[val] * apv * apv
    inv['Tq2'].append(s)

print(f"Built {len(inv)} invariants for {len(primes)} primes")

# === Compute correlations with c5_true ===
print("\n=== CORRELATIONS WITH c5(Gamma) ===")
correlations = []
for name, vals in inv.items():
    n = len(primes)
    mean_x = sum(vals) / n
    mean_y = sum(c5_true) / n
    cov = sum((vals[i] - mean_x) * (c5_true[i] - mean_y) for i in range(n))
    var_x = sum((vals[i] - mean_x)**2 for i in range(n))
    var_y = sum((c5_true[i] - mean_y)**2 for i in range(n))
    if var_x > 0 and var_y > 0:
        r = cov / (var_x * var_y)**0.5
        correlations.append((abs(r), r, name))

correlations.sort(reverse=True)
for _, r, name in correlations[:25]:
    print(f"  {name:20s}: r = {r:+.6f}")

# === Stepwise regression ===
print("\n=== STEPWISE REGRESSION (forward selection) ===")
import numpy as np

y = np.array(c5_true)
feature_names = list(inv.keys())
X_all = np.column_stack([np.array(inv[name], dtype=float) for name in feature_names])

selected = []
remaining = list(range(len(feature_names)))
n_steps = min(12, len(feature_names))

for step in range(n_steps):
    best_r2 = -1
    best_idx = -1
    
    if not selected:
        for j in remaining:
            X = X_all[:, [j]]
            # Fit least squares
            coefs = np.linalg.lstsq(X, y, rcond=None)[0]
            pred = X @ coefs
            ss_res = np.sum((y - pred)**2)
            ss_tot = np.sum((y - np.mean(y))**2)
            r2 = 1 - ss_res / ss_tot
            if r2 > best_r2:
                best_r2 = r2
                best_idx = j
    else:
        for j in remaining:
            cols = selected + [j]
            X = X_all[:, cols]
            try:
                coefs = np.linalg.lstsq(X, y, rcond=None)[0]
                pred = X @ coefs
                ss_res = np.sum((y - pred)**2)
                ss_tot = np.sum((y - np.mean(y))**2)
                r2 = 1 - ss_res / ss_tot
                if r2 > best_r2:
                    best_r2 = r2
                    best_idx = j
            except:
                pass
    
    if best_idx < 0:
        break
    
    selected.append(best_idx)
    remaining.remove(best_idx)
    
    # Compute LOOCV
    cols = selected
    X = X_all[:, cols]
    n = len(y)
    loocv_errors = []
    for i in range(n):
        X_train = np.delete(X, i, axis=0)
        y_train = np.delete(y, i)
        try:
            coefs = np.linalg.lstsq(X_train, y_train, rcond=None)[0]
            pred_i = X[i] @ coefs
            loocv_errors.append((y[i] - pred_i)**2)
        except:
            loocv_errors.append(float('inf'))
    loocv_mse = np.mean(loocv_errors)
    
    # Final coefficients
    coefs = np.linalg.lstsq(X, y, rcond=None)[0]
    pred = X @ coefs
    ss_res = np.sum((y - pred)**2)
    max_err = np.max(np.abs(y - pred))
    
    names_sel = [feature_names[j] for j in selected]
    print(f"\n  Step {step+1}: +{feature_names[best_idx]}")
    print(f"    R^2 = {best_r2:.8f}, Max_err = {max_err:.4f}, LOOCV_MSE = {loocv_mse:.4f}")
    print(f"    Features: {names_sel}")
    print(f"    Coefficients: {[f'{c:.8f}' for c in coefs]}")

# === Final model details ===
print("\n=== FINAL MODEL (all selected features) ===")
cols = selected
X = X_all[:, cols]
coefs = np.linalg.lstsq(X, y, rcond=None)[0]
pred = X @ coefs
print(f"{'p':>5} {'c5_true':>12} {'predicted':>12} {'error':>12}")
print("-" * 45)
for i in range(len(primes)):
    print(f"{primes[i]:5d} {c5_true[i]:12.1f} {pred[i]:12.2f} {c5_true[i]-pred[i]:12.4f}")
