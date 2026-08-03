#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script de busca e validação para momentos não-lineares de gênero 2
para o invariante W3(p).
"""

import os
import json
import numpy as np

# Caminhos para os dados
BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
C6_PATH = os.path.join(BASE_DIR, "c6_data_corrected.json")
GENUS2_PATH = os.path.join(BASE_DIR, "genus2_a2_data.json")
CROSS_TERMS_PATH = os.path.join(BASE_DIR, "cross_terms_data.json")

def load_data():
    with open(C6_PATH) as f:
        c6_data = json.load(f)
    with open(GENUS2_PATH) as f:
        g2_data = json.load(f)
    with open(CROSS_TERMS_PATH) as f:
        ct_data = json.load(f)
    return c6_data, g2_data, ct_data

def main():
    c6_data, g2_data, ct_data = load_data()
    c6_map = {d['p']: d for d in c6_data}
    g2_results = g2_data['results']
    ct_results = {r['p']: r for r in ct_data['results']}
    
    # 1. Ajuste do Ground Truth W3 a partir de todos os 33 primos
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
    
    # 2. Extrair W3 e recursos comuns para os 19 primos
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
        W3_val = float(c4g - x @ c33)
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
    
    # Invariantes de gênero 2 brutos
    g2_keys = ["S_a1", "S_chi_a1", "S_edge_a1", "S_vert_a1", "S_chi3_a1", 
               "S_a1_sq", "S_chi_a1_sq", "S_a1_cube", "S_chi_a1_cube",
               "S_a2", "S_chi_a2", "S_edge_a2", "S_vert_a2", "S_chi3_a2", 
               "S_a1a2", "S_chi_a1a2", "S_a2_sq", "S_chi_a2_sq", 
               "S_a1_sq_a2", "S_chi_a1_sq_a2", "S_a1_quad", "S_chi_a1_quad"]
               
    for k in g2_keys:
        features_dict[k] = np.array([r[k] for r in g2_results], dtype=float)
        
    # Invariantes de cross-terms
    ct_keys = ["CT1", "CT2", "CT3", "CT4", "CT5", "CT6", "CT7", "CT8", "CT9", "CT10", "T6b"]
    for k in ct_keys:
        features_dict[k] = np.array([ct_results[p][k] for p in primes], dtype=float)
        
    # 4. Construção de Recursos Não-Lineares de Gênero 2 (Cruzamentos de Segunda Ordem)
    # Selecionar os momentos de gênero 2 de maior relevância para cruzamentos
    selected_g2_for_cross = ["S_a1", "S_chi_a1", "S_edge_a1", "S_vert_a1", "S_chi3_a1", "S_a2", "S_chi_a2"]
    
    for i, k1 in enumerate(selected_g2_for_cross):
        v1 = features_dict[k1]
        for k2 in selected_g2_for_cross[i:]:
            v2 = features_dict[k2]
            
            # Produto cruzado: k1 * k2
            name_prod = f"{k1}*{k2}"
            features_dict[name_prod] = v1 * v2
            
            # Escalados por u e por p
            features_dict[f"{name_prod}/p"] = (v1 * v2) / ps
            features_dict[f"{name_prod}/p^2"] = (v1 * v2) / (ps**2)
            features_dict[f"{name_prod}*u"] = (v1 * v2) * us
            
    # Adicionar também normalizações individuais por potências de p e twists por u
    all_raw_keys = g2_keys + ct_keys
    for k in all_raw_keys:
        features_dict[f"{k}/p"] = features_dict[k] / ps
        features_dict[f"{k}/p^2"] = features_dict[k] / (ps**2)
        features_dict[f"{k}/p^3"] = features_dict[k] / (ps**3)
        features_dict[f"{k}*u"] = features_dict[k] * us
        features_dict[f"{k}*u/p"] = (features_dict[k] * us) / ps
        features_dict[f"{k}*u^2"] = features_dict[k] * (us**2)
        
    fnames = list(features_dict.keys())
    X = np.column_stack([features_dict[k] for k in fnames])
    
    # 5. Split Rigoroso: 14 treino (p=97..241), 5 teste (p=257..293)
    train_idx = list(range(14))
    test_idx = list(range(14, 19))
    
    X_train = X[train_idx, :]
    W3_train = W3[train_idx]
    
    X_test = X[test_idx, :]
    W3_test = W3[test_idx]
    
    print("=" * 80)
    print("SIEVE DE MOMENTOS NÃO-LINEARES DE GENUS-2 COM VALIDAÇÃO OUT-OF-SAMPLE")
    print("=" * 80)
    print(f"Treino (14 primos): {[primes[i] for i in train_idx]}")
    print(f"Teste (5 primos):    {[primes[i] for i in test_idx]}")
    print(f"Total de recursos candidatos construídos: {len(fnames)}")
    print()
    
    selected_indices = []
    remaining_indices = list(range(len(fnames)))
    
    # Limite estrito de no máximo 8 recursos para evitar overfitting na amostra de treino de tamanho 14
    max_steps = 8
    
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
        
        if train_max_resid < 0.5 and test_max_resid < 0.5:
            print(f"\n[SUCESSO] Ajuste exato alcançado no passo {step}!")
            print("Coeficientes do modelo:")
            for fi, coef in zip(selected_indices, c):
                print(f"  {fnames[fi]:<30}: {coef:12.6f}")
            break
            
if __name__ == "__main__":
    main()
