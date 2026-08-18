#!/usr/bin/env python3
"""
exp02_c6_regression.py — Lab 22, Experimento 02
=================================================
Regressão para encontrar fórmula de c₆(P_p).

Hipótese: c₆ = poly(p,u) + alpha·M₂_tw + beta·M₃_tw + gamma·(novo termo peso-3)

Abordagem:
1. Carregar dados de c6_data.json
2. Subtrair parte polinomial (fit OLS)
3. Analisar resíduo por correlação com momentos de Frobenius
4. Identificar o invariante peso-3

Uso: python exp02_c6_regression.py
"""
import json
import sys
import numpy as np
from pathlib import Path

def load_data():
    with open('c6_data_corrected.json', 'r') as f:
        data = json.load(f)
    # Filter out very small primes where c6=0
    return [d for d in data if d['p'] >= 37]

def polynomial_basis(d, degree=6):
    """Create polynomial features from p and u."""
    p = d['p']
    u = d['u']
    features = {}
    
    # Pure powers of p
    for i in range(degree + 1):
        features[f'p^{i}'] = p ** i
    
    # Cross terms with u
    for i in range(degree):
        features[f'u*p^{i}'] = u * (p ** i)
    
    # u²·p^i
    for i in range(degree - 1):
        features[f'u2*p^{i}'] = u * u * (p ** i)
    
    return features

def analyze():
    data = load_data()
    n = len(data)
    print(f"Loaded {n} data points (p >= 37)")
    print()
    
    if n < 5:
        print("Not enough data. Wait for computation to finish.")
        return
    
    # ===== STEP 1: Edge-transitivity reduction =====
    print("=" * 72)
    print(" STEP 1: Edge-transitivity reduction")
    print("=" * 72)
    print()
    print(" c₆ = |E|/C(6,2) · c₄(Gamma) = p(p-1)/60 · c₄(Gamma)")
    print()
    
    for d in data[:10]:
        p = d['p']
        c6 = d['c6']
        edges = p * (p - 1) // 4
        c4_gamma_x60 = c6 * 60
        denom = p * (p - 1)
        if denom > 0 and c4_gamma_x60 % denom == 0:
            c4_gamma = c4_gamma_x60 // denom
            print(f"  p={p:>4}: c₆={c6:>10}, c₄(Gamma)={c4_gamma:>6} (exact)")
        else:
            print(f"  p={p:>4}: c₆={c6:>10}, c₄(Gamma)·60/{p}({p-1}) = {c6*60/(p*(p-1)):.4f} (NOT integer)")
    print()
    
    # ===== STEP 2: Polynomial regression for c₆ =====
    print("=" * 72)
    print(" STEP 2: Fit c₆ = poly(p, u) and analyze residual")
    print("=" * 72)
    print()
    
    # Construct feature matrix: c₆ ≈ sum of a_i · p^i + b_i · u·p^i + ...
    # From c₄ and c₅ structure, we expect:
    # c₆ ~ (p choose 6) * (1 + corrections)
    # = O(p^6/720) + lower order + u terms + Frobenius terms
    
    # Normalize: multiply by a constant to clear denominators
    # For c₅: 40·c₅/(p(p-1)) = c₃(Γ), then 3072·c₃(Γ) = poly
    # For c₆: 60·c₆/(p(p-1)) = c₄(Γ), need to find what×c₄(Γ) = poly + arith
    
    # First, let's understand c₄(Γ) better
    c4_gammas = []
    ps = []
    us = []
    M2s = []
    M3s = []
    M3p = []
    M2p = []
    M4p = []
    
    for d in data:
        p = d['p']
        c6 = d['c6']
        c4g_x60 = c6 * 60
        denom = p * (p - 1)
        c4_gammas.append(c4g_x60 / denom)
        ps.append(p)
        us.append(d['u'])
        M2s.append(d['M2_twisted'])
        M3s.append(d['M3_twisted'])
        M3p.append(d['M3_pure'])
        M2p.append(d['M2_pure'])
        M4p.append(d['M4_pure'])
    
    ps = np.array(ps, dtype=np.float64)
    us = np.array(us, dtype=np.float64)
    c4g = np.array(c4_gammas, dtype=np.float64)
    M2tw = np.array(M2s, dtype=np.float64)
    M3tw = np.array(M3s, dtype=np.float64)
    M3pu = np.array(M3p, dtype=np.float64)
    M2pu = np.array(M2p, dtype=np.float64)
    M4pu = np.array(M4p, dtype=np.float64)
    
    # Check if c4(Gamma) is always integer
    is_int = all(abs(x - round(x)) < 0.001 for x in c4g)
    print(f"  c₄(Gamma) always integer: {is_int}")
    if not is_int:
        print("  Trying alternative normalization...")
        # Maybe c₆ = p(p-1)/30 · c₄(Γ) instead?
        c4g_alt = np.array([d['c6'] * 30 / (d['p'] * (d['p']-1)) for d in data])
        is_int_alt = all(abs(x - round(x)) < 0.001 for x in c4g_alt)
        print(f"  c₆ = p(p-1)/30 · c₄(Γ): always integer: {is_int_alt}")
    print()
    
    # ===== STEP 3: Find multiplier K such that K·c₄(Γ) = poly + M₃ term =====
    print("=" * 72)
    print(" STEP 3: Polynomial fit + residual analysis")
    print("=" * 72)
    print()
    
    # Fit c₆ as polynomial in p of degree 5 (since c₆ ~ p^5/720)
    # Using c₆ directly rather than c₄(Γ)
    c6_arr = np.array([d['c6'] for d in data], dtype=np.float64)
    
    # Features: p^5, p^4, p^3, p^2, p, 1, u·p^3, u·p^2, u·p, u, u²·p, u²
    X_poly = np.column_stack([
        ps**5, ps**4, ps**3, ps**2, ps, np.ones_like(ps),
        us * ps**3, us * ps**2, us * ps, us,
        us**2 * ps, us**2
    ])
    
    # OLS fit
    coeffs_poly, residuals, rank, sv = np.linalg.lstsq(X_poly, c6_arr, rcond=None)
    
    c6_poly_pred = X_poly @ coeffs_poly
    residual = c6_arr - c6_poly_pred
    
    print(f"  Polynomial fit R² = {1 - np.sum(residual**2) / np.sum((c6_arr - np.mean(c6_arr))**2):.10f}")
    print(f"  Max |residual| = {np.max(np.abs(residual)):.4f}")
    print(f"  RMS residual = {np.sqrt(np.mean(residual**2)):.4f}")
    print()
    
    if np.max(np.abs(residual)) > 0.5:
        # There IS a non-polynomial component
        print("  Non-polynomial component detected!")
        print()
        
        # ===== STEP 4: Correlate residual with Frobenius moments =====
        print("=" * 72)
        print(" STEP 4: Correlate residual with Frobenius moments")
        print("=" * 72)
        print()
        
        candidates = {
            'M₂_twisted (Σχaₓ²)': M2tw,
            'M₃_twisted (Σχaₓ³)': M3tw,
            'M₃_pure (Σaₓ³)': M3pu,
            'M₂_pure (Σaₓ²)': M2pu,
            'M₄_pure (Σaₓ⁴)': M4pu,
        }
        
        for name, cand in candidates.items():
            if np.std(cand) > 0 and np.std(residual) > 0:
                corr = np.corrcoef(residual, cand)[0, 1]
                print(f"  corr(residual, {name}) = {corr:.6f}")
        
        print()
        
        # Try adding each candidate to the regression
        print("  Adding Frobenius moments to regression:")
        print()
        
        best_r2 = 0
        best_name = None
        
        for name, cand in candidates.items():
            X_full = np.column_stack([X_poly, cand])
            coeffs_full, _, _, _ = np.linalg.lstsq(X_full, c6_arr, rcond=None)
            pred_full = X_full @ coeffs_full
            resid_full = c6_arr - pred_full
            r2 = 1 - np.sum(resid_full**2) / np.sum((c6_arr - np.mean(c6_arr))**2)
            max_resid = np.max(np.abs(resid_full))
            
            print(f"  + {name}: R²={r2:.10f}, max|resid|={max_resid:.4f}, coeff={coeffs_full[-1]:.6f}")
            
            if r2 > best_r2:
                best_r2 = r2
                best_name = name
        
        print()
        print(f"  Best single addition: {best_name} (R²={best_r2:.10f})")
        
        # Try adding TWO candidates
        print()
        print("  Adding TWO Frobenius moments:")
        keys = list(candidates.keys())
        for i in range(len(keys)):
            for j in range(i+1, len(keys)):
                X_two = np.column_stack([X_poly, candidates[keys[i]], candidates[keys[j]]])
                coeffs_two, _, _, _ = np.linalg.lstsq(X_two, c6_arr, rcond=None)
                pred_two = X_two @ coeffs_two
                resid_two = c6_arr - pred_two
                r2 = 1 - np.sum(resid_two**2) / np.sum((c6_arr - np.mean(c6_arr))**2)
                max_resid = np.max(np.abs(resid_two))
                
                if max_resid < 1.0:
                    print(f"  + {keys[i]} + {keys[j]}: R²={r2:.10f}, max|resid|={max_resid:.6f}")
                    print(f"    Coefficients: {coeffs_two[-2]:.6f}, {coeffs_two[-1]:.6f}")
        
        print()
    else:
        print("  c₆ IS purely polynomial in (p, u)!")
        print("  No weight-3 contribution needed.")
        print()
        
        # Print the polynomial
        names = ['p^5', 'p^4', 'p^3', 'p^2', 'p', '1', 
                'u·p^3', 'u·p^2', 'u·p', 'u', 'u²·p', 'u²']
        print("  Polynomial coefficients:")
        for name, coeff in zip(names, coeffs_poly):
            if abs(coeff) > 1e-8:
                print(f"    {coeff:>15.6f} × {name}")
    
    # ===== STEP 5: Summary =====
    print()
    print("=" * 72)
    print(" SUMMARY")
    print("=" * 72)
    print()
    print(f"  Data points: {n}")
    print(f"  Range: p = {int(ps[0])} to {int(ps[-1])}")
    print(f"  M₃_twisted == M₃_pure always: {np.allclose(M3tw, M3pu)}")
    print()

if __name__ == "__main__":
    analyze()
