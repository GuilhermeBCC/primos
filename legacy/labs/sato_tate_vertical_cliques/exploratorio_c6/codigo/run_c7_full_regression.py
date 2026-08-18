import json
import numpy as np

# Load data
with open('c7_full_analysis.json') as f:
    raw_data = json.load(f)

# Define functions to get features
def get_base_features(d):
    p, u = d['p'], d['u']
    c5 = d['c5']
    invA, invB, invC = d['invA'], d['invB'], d['invC']
    P1_sq, Tq2, invH, Sdisc2 = d['P1_sq'], d['Tq2'], d['invH'], d['Sdisc2']
    G2_A_cr2, c4g = d['G2_A_cross2'], d['c4g']
    M4_vert = d['M4_vert']
    tri_e2, q_e2 = d['tri_e2'], d['q_e2']
    quint_e2, quint_e1 = d['quint_e2'], d['quint_e1']
    
    feats = [
        # Layer 0: Polynomial (16 terms)
        p**5, p**4, p**3, p**2, p, 1.0,
        u * p**3, u * p**2, u * p, u,
        u**2 * p**2, u**2 * p, u**2,
        u**3 * p**2, u**3 * p, u**3,
        
        # Layer 1: Cliques (5 terms)
        c5, c5 * p, c5 * u, c5 * p**2, c5 * u**2,
        
        # Layer 2: 1st moment (9 terms)
        invA, invB, invC,
        invA * p, invB * p, invC * p,
        invA * u, invB * u, invC * u,
        
        # Layer 3: 2nd moment (5 terms)
        P1_sq * u, Tq2, Tq2 * p, invH * u, Sdisc2,
        
        # Layer 4: genus 2 + 4-clique (2 terms)
        G2_A_cr2, c4g,
        
        # Layer 5: 4th moment (2 terms)
        G2_A_cr2**2, M4_vert,
        
        # Layer 6: tri_e2 (1 term)
        tri_e2,
        
        # Layer 7: q_e2 (1 term)
        q_e2,
        
        # Layer 8: quint_e2, quint_e1 (2 terms)
        quint_e2, quint_e1
    ]
    return feats

# Gaussian elimination OLS solver
def solve_ols(X, y):
    n, k = X.shape
    XtX = X.T @ X
    Xty = X.T @ y
    
    A = np.column_stack([XtX, Xty]).astype(np.float64)
    for col in range(k):
        maxVal = 0.0
        maxRow = col
        for row in range(col, k):
            if abs(A[row, col]) > maxVal:
                maxVal = abs(A[row, col])
                maxRow = row
        if maxVal < 1e-14:
            continue
        # Swap rows
        A[[col, maxRow]] = A[[maxRow, col]]
        pivot = A[col, col]
        A[col] /= pivot
        for row in range(k):
            if row == col:
                continue
            factor = A[row, col]
            A[row] -= factor * A[col]
            
    beta = A[:, k]
    pred = X @ beta
    resid = y - pred
    return beta, pred, resid

# LOOCV solver using Gaussian elimination
def run_loocv(X, y):
    n, k = X.shape
    errors = np.zeros(n)
    for i in range(n):
        X_train = np.delete(X, i, axis=0)
        y_train = np.delete(y, i)
        c_i, _, _ = solve_ols(X_train, y_train)
        pred_i = X[i] @ c_i
        errors[i] = y[i] - pred_i
    return errors

# Growth exponent estimator
def estimate_growth_exponent(ps, resid, min_p=500):
    mask = ps > min_p
    if np.sum(mask) < 5:
        return np.nan
    log_p = np.log(ps[mask])
    log_err = np.log(np.abs(resid[mask]) + 1e-9)
    slope, _ = np.polyfit(log_p, log_err, 1)
    return slope

# Filter for primes where all required fields are present
data_full = []
for d in raw_data:
    if d['p'] < 97:
        continue
    required_keys = [
        'p', 'u', 'c7', 'c5', 'invA', 'invB', 'invC', 'P1_sq', 'Tq2', 'invH', 'Sdisc2',
        'G2_A_cross2', 'c4g', 'M4_vert', 'tri_e2', 'q_e2', 'quint_e2', 'quint_e1',
        'quint_e3', 'quint_e4', 'quint_p2', 'tri_g2'
    ]
    if all(k in d and d[k] is not None for k in required_keys):
        data_full.append(d)

data_198 = [d for d in data_full if d['p'] <= 2969]

print(f"Total data points (p >= 97) with all required invariants: {len(data_full)}")
print(f"Subset of 198 primes (p <= 2969): {len(data_198)}")

for dataset_name, data in [("198 Primes (p <= 2969)", data_198), ("Full 220 Primes (p <= 3373)", data_full)]:
    print("\n" + "="*80)
    print(f"{dataset_name:^80}")
    print("="*80)
    
    ps = np.array([d['p'] for d in data], dtype=np.float64)
    us = np.array([d['u'] for d in data], dtype=np.float64)
    c7 = np.array([d['c7'] for d in data], dtype=np.float64)
    
    X_G = np.array([get_base_features(d) for d in data], dtype=np.float64)
    
    models = {
        'G (base)': X_G,
        '+quint_e3': np.column_stack([X_G, [d['quint_e3'] for d in data]]),
        '+quint_e4': np.column_stack([X_G, [d['quint_e4'] for d in data]]),
        '+quint_p2': np.column_stack([X_G, [d['quint_p2'] for d in data]]),
        '+tri_g2': np.column_stack([X_G, [d['tri_g2'] for d in data]]),
        '+quint_p2_p': np.column_stack([X_G, [d['quint_p2'] * d['p'] for d in data]]),
    }
    
    for name, X in models.items():
        c, pred, resid = solve_ols(X, c7)
        train_max = np.max(np.abs(resid))
        train_rmse = np.sqrt(np.mean(resid**2))
        
        loocv_errors = run_loocv(X, c7)
        loocv_max = np.max(np.abs(loocv_errors))
        loocv_rmse = np.sqrt(np.mean(loocv_errors**2))
        
        overfit_ratio = loocv_max / train_max if train_max > 0 else np.nan
        
        gamma_all = estimate_growth_exponent(ps, resid, min_p=97)
        gamma_500 = estimate_growth_exponent(ps, resid, min_p=500)
        gamma_1000 = estimate_growth_exponent(ps, resid, min_p=1000)
        gamma_2000 = estimate_growth_exponent(ps, resid, min_p=2000)
        
        print(f"\nModel: {name} ({X.shape[1]} terms)")
        print(f"  Train max residual: {train_max:12.2f} | Train RMSE: {train_rmse:12.2f}")
        print(f"  LOOCV max error:    {loocv_max:12.2f} | LOOCV RMSE: {loocv_rmse:12.2f}")
        print(f"  LOOCV/Train Max Ratio: {overfit_ratio:.2f}")
        print(f"  Growth exponents (gamma):")
        print(f"    p > 97:   {gamma_all:.3f}")
        print(f"    p > 500:  {gamma_500:.3f}")
        print(f"    p > 1000: {gamma_1000:.3f}")
        if len(ps[ps > 2000]) >= 5:
            print(f"    p > 2000: {gamma_2000:.3f}")
