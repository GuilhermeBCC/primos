#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script de busca e validação para Lifts de Klingen-Eisenstein em GSp(4)
para o invariante aritmético W3(p).
"""

import os
import json
import numpy as np

# Caminhos para os dados
BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
C6_PATH = os.path.join(BASE_DIR, "c6_data_corrected.json")
GENUS2_PATH = os.path.join(BASE_DIR, "genus2_a2_data.json")
CACHE_PATH = os.path.join(BASE_DIR, "all_cached_eigenvalues.json")

def kronecker_symbol_3(p):
    """Retorna (-3/p) usando a lei de reciprocidade quadrática."""
    if p % 3 == 0:
        return 0
    elif p % 3 == 1:
        return 1
    else:
        return -1

def load_data():
    with open(C6_PATH) as f:
        c6_data = json.load(f)
    with open(GENUS2_PATH) as f:
        g2_data = json.load(f)
    with open(CACHE_PATH) as f:
        cache_data = json.load(f)
        
    return c6_data, g2_data, cache_data

def main():
    c6_data, g2_data, cache_data = load_data()
    
    c6_map = {d['p']: d for d in c6_data}
    g2_results = g2_data['results']
    
    # 1. Ajuste do Ground Truth W3 a partir dos 33 primos
    entries33 = [d for d in c6_data if d['c6'] > 0]
    n33 = len(entries33)
    ps33 = np.array([d['p'] for d in entries33], dtype=float)
    c4gs33 = np.array([d.get('c4_gamma', 0) for d in entries33], dtype=float)
    us33 = np.array([d['u'] for d in entries33], dtype=float)
    M2tw33 = np.array([d['M2_twisted'] for d in entries33], dtype=float)
    T5s33 = M2tw33 + (ps33 - 3)
    
    X33 = np.column_stack([ps33**4, ps33**3, ps33**2, ps33, np.ones(n33),
                            us33*ps33**2, us33*ps33, us33, us33**2, T5s33])
    c33, _, _, _ = np.linalg.lstsq(X33, c4gs33, rcond=None)
    
    # 2. Extrair W3 para os 19 primos comuns
    primes = [r['p'] for r in g2_results]
    n = len(primes)
    ps = np.array(primes, dtype=float)
    us = []
    
    W3 = []
    for r in g2_results:
        p = r['p']
        d = c6_map[p]
        c4g = d.get('c4_gamma', 0)
        u = d['u']
        T5 = r['T5']
        
        # Calcular W3
        x = np.array([p**4, p**3, p**2, p, 1, u*p**2, u*p, u, u**2, T5])
        W3_val = c4g - x @ c33
        W3.append(W3_val)
        us.append(u)
        
    W3 = np.array(W3)
    us = np.array(us, dtype=float)
    
    # 3. Inicializar dicionário de recursos candidatos
    features_dict = {}
    
    # Recursos base polinomiais e de borda
    features_dict['p^4'] = ps**4
    features_dict['p^3'] = ps**3
    features_dict['p^2'] = ps**2
    features_dict['p'] = ps
    features_dict['1'] = np.ones(n)
    features_dict['u*p^2'] = us*ps**2
    features_dict['u*p'] = us*ps
    features_dict['u'] = us
    features_dict['u^2'] = us**2
    
    # Termos de Eisenstein e caracteres Dirichlet
    psi3 = np.array([kronecker_symbol_3(p) for p in primes], dtype=float)
    features_dict['psi3'] = psi3
    features_dict['Eis_Siegel'] = 1 + ps*psi3 + (ps**2)*psi3 + (ps**3)*(psi3**2)
    
    # Lifts de Klingen para as formas em cache (tratando corpos de coeficientes de grau d > 1)
    for form_name, form_info in cache_data.items():
        eigs = form_info['eigenvalues']
        
        # Determinar o grau d dos autovalores
        sample_val = next(iter(eigs.values()))
        d = len(sample_val) if isinstance(sample_val, list) else 1
        
        for idx in range(d):
            a_p_vals = []
            for p in primes:
                val = eigs.get(str(p), 0)
                if isinstance(val, list):
                    a_p = val[idx] if idx < len(val) else 0
                else:
                    a_p = val if idx == 0 else 0
                a_p_vals.append(a_p)
                
            a_p_arr = np.array(a_p_vals, dtype=float)
            suffix = f"_c{idx}" if d > 1 else ""
            
            # Klingen lift correspondente: a_p * (1 + p^2 * psi3)
            klingen_lift = a_p_arr * (1 + (ps**2)*psi3)
            features_dict[f"Klingen_{form_name}{suffix}"] = klingen_lift
            
            # Adicionar também o termo bruto a_p twisted
            features_dict[f"a_p_{form_name}{suffix}"] = a_p_arr
            features_dict[f"a_p_{form_name}{suffix}*p"] = a_p_arr * ps
            features_dict[f"a_p_{form_name}{suffix}*p^2"] = a_p_arr * (ps**2)
            features_dict[f"a_p_{form_name}{suffix}*u"] = a_p_arr * us
        
    fnames = list(features_dict.keys())
    X = np.column_stack([features_dict[k] for k in fnames])
    
    # Split rigoroso: 14 treino (p=97..241), 5 teste (p=257..293)
    train_idx = list(range(14))
    test_idx = list(range(14, 19))
    
    X_train = X[train_idx, :]
    W3_train = W3[train_idx]
    
    X_test = X[test_idx, :]
    W3_test = W3[test_idx]
    
    print("=" * 80)
    print("SIEVE DE LIFTS DE KLINGEN-EISENSTEIN COM VALIDAÇÃO OUT-OF-SAMPLE")
    print("=" * 80)
    print(f"Treino (14 primos): {[primes[i] for i in train_idx]}")
    print(f"Teste (5 primos):    {[primes[i] for i in test_idx]}")
    print(f"Total de recursos candidatos: {len(fnames)}")
    print()
    
    selected_indices = []
    remaining_indices = list(range(len(fnames)))
    
    max_steps = 10
    
    print(f"{'Passo':<6} | {'Recurso Adicionado':<35} | {'Max Res Treino':<15} | {'Max Res Teste':<15}")
    print("-" * 80)
    
    for step in range(1, max_steps + 1):
        best_idx = -1
        best_rss = float('inf')
        
        for idx in remaining_indices:
            trial_indices = selected_indices + [idx]
            X_train_trial = X_train[:, trial_indices]
            
            c, _, _, _ = np.linalg.lstsq(X_train_trial, W3_train, rcond=None)
            trial_resid = W3_train - X_train_trial @ c
            rss = np.sum(trial_resid**2)
            
            if rss < best_rss:
                best_rss = rss
                best_idx = idx
                
        selected_indices.append(best_idx)
        remaining_indices.remove(best_idx)
        
        # Ajuste no conjunto de treino
        X_train_sel = X_train[:, selected_indices]
        c, _, _, _ = np.linalg.lstsq(X_train_sel, W3_train, rcond=None)
        
        # Resíduos de treino
        train_resid = W3_train - X_train_sel @ c
        train_max_resid = np.max(np.abs(train_resid))
        
        # Resíduos de teste
        X_test_sel = X_test[:, selected_indices]
        test_resid = W3_test - X_test_sel @ c
        test_max_resid = np.max(np.abs(test_resid))
        
        feat_name = fnames[best_idx]
        print(f"{step:<6d} | {feat_name:<35} | {train_max_resid:<15.6f} | {test_max_resid:<15.6f}")
        
        if train_max_resid < 1e-4 and test_max_resid < 1e-4:
            print(f"\n[SUCESSO] Ajuste exato alcançado no passo {step}!")
            print("Coeficientes do modelo:")
            for fi, coef in zip(selected_indices, c):
                print(f"  {fnames[fi]:<30}: {coef:12.6f}")
            break

if __name__ == "__main__":
    main()
