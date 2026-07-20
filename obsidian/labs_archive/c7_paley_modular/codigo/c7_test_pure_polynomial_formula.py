#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
c7_test_pure_polynomial_formula.py — Computes the exact polynomial + orbit formula:
c5(Gamma) = p^5 - 105*p^3 + 4904*p - 14520 + (2/3)*O256 - (10/3)*O11
Evaluates the absolute and relative errors for all 31 primes in the database.
"""
import os
import json
import numpy as np

# Paths
BASE_C6_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
W5_ORBITS_PATH = os.path.join(BASE_C6_DIR, "exp16_wht5_results.json")

def main():
    if not os.path.exists(W5_ORBITS_PATH):
        print(f"Error: {W5_ORBITS_PATH} not found.")
        return
        
    with open(W5_ORBITS_PATH, 'r') as f:
        data = json.load(f)
        
    primes = np.array(data['primes'], dtype=float)
    orbit_sums = data['orbitSums']
    num_p = len(primes)
    
    c5s = np.array(orbit_sums["0_rep0x0_sz1"], dtype=float)
    o256 = np.array(orbit_sums["256_rep0xc00_sz30"], dtype=float)
    o11 = np.array(orbit_sums["11_rep0x16_sz30"], dtype=float)
    
    print(f"Evaluating formula on {num_p} primes...")
    print("-" * 75)
    print(f"{'p':<4} | {'c5(Gamma) Target':<17} | {'Formula Value':<17} | {'Error (Float64)':<15} | {'Rel Error'}")
    print("-" * 75)
    
    errors = []
    for idx, p in enumerate(primes):
        target_val = c5s[idx]
        
        # Exact arithmetic representation using floats
        # c5(Gamma) = p^5 - 105*p^3 + 4904*p - 14520 + (2/3)*O256 - (10/3)*O11
        poly = p**5 - 105.0 * p**3 + 4904.0 * p - 14520.0
        formula_val = poly + (2.0 / 3.0) * o256[idx] - (10.0 / 3.0) * o11[idx]
        
        err = target_val - formula_val
        errors.append(err)
        
        rel_err = abs(err) / target_val if target_val != 0 else 0
        print(f"{int(p):4d} | {target_val:17.1f} | {formula_val:17.1f} | {err:+15.8f} | {rel_err:.2e}")
        
    errors = np.array(errors)
    max_err = np.max(np.abs(errors))
    mean_sq_err = np.mean(errors**2)
    
    print("-" * 75)
    print(f"Max Absolute Error: {max_err:.8f}")
    print(f"Root Mean Squared Error: {np.sqrt(mean_sq_err):.8f}")
    
    # Check if target is perfectly matched in exact integer form
    # 3 * c5(Gamma) - 2 * O256 + 10 * O11 - (3*p^5 - 315*p^3 + 14712*p - 43560) == 0
    print("\nInteger check (exact 3*c5 - 2*O256 + 10*O11 - P(p)):")
    for idx, p in enumerate(primes):
        p_int = int(p)
        c5_int = int(round(c5s[idx]))
        o256_int = int(round(o256[idx]))
        o11_int = int(round(o11[idx]))
        
        target_int = 3 * c5_int - 2 * o256_int + 10 * o11_int
        poly_int = 3 * p_int**5 - 315 * p_int**3 + 14712 * p_int - 43560
        diff = target_int - poly_int
        status = "OK" if diff == 0 else f"DIFF={diff}"
        print(f"  p = {p_int:3d} : {status}")

if __name__ == "__main__":
    main()
