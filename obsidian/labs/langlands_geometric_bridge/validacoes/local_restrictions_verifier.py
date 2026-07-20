#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script para analisar as restrições aritméticas locais de W3(p)
modulo 3, 9 e 27, dividindo os primos em split (1 mod 3) e inerte (2 mod 3).
"""

import os
import json
import numpy as np

# Caminhos para os dados
BASE_DIR = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
C6_PATH = os.path.join(BASE_DIR, "c6_data_corrected.json")
GENUS2_PATH = os.path.join(BASE_DIR, "genus2_a2_data.json")

def load_data():
    with open(C6_PATH) as f:
        c6_data = json.load(f)
    with open(GENUS2_PATH) as f:
        g2_data = json.load(f)
    return c6_data, g2_data

def main():
    c6_data, g2_data = load_data()
    c6_map = {d['p']: d for d in c6_data}
    g2_results = g2_data['results']
    
    # 1. Ajuste do Ground Truth W3 a partir de todos os primos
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
    
    # 2. Computar W3(p) para os 19 primos comuns
    split_primes_data = []
    inerte_primes_data = []
    
    for r in g2_results:
        p = r['p']
        d = c6_map[p]
        c4g = d.get('c4_gamma', 0)
        u = d['u']
        T5 = r['T5']
        
        # Calcular W3
        x = np.array([p**4, p**3, p**2, p, 1, u*p**2, u*p, u, u**2, T5])
        W3_val = float(c4g - x @ c33)
        
        entry = {
            "p": p,
            "u": u,
            "W3": W3_val,
            "W3_round": int(round(W3_val))
        }
        
        if p % 3 == 1:
            split_primes_data.append(entry)
        else:
            inerte_primes_data.append(entry)
            
    print("=" * 80)
    print("ANÁLISE DE RESTRIÇÕES ARITMÉTICAS LOCAIS DE W3(p) MODULO 3 E 9")
    print("=" * 80)
    
    # Função para imprimir as estatísticas de um grupo
    def analyze_group(name, group_data):
        print(f"\nGrupo: {name} (Total: {len(group_data)} primos)")
        print("-" * 55)
        print(f"{'p':<5} | {'u':<4} | {'W3 (Real)':<12} | {'W3 (Int)':<8} | {'Mod 3':<5} | {'Mod 9':<5} | {'Mod 27':<6}")
        print("-" * 55)
        
        res3, res9, res27 = [], [], []
        for d in group_data:
            val = d['W3_round']
            m3 = val % 3
            m9 = val % 9
            m27 = val % 27
            
            res3.append(m3)
            res9.append(m9)
            res27.append(m27)
            
            print(f"{d['p']:<5d} | {d['u']:<4d} | {d['W3']:<12.4f} | {val:<8d} | {m3:<5d} | {m9:<5d} | {m27:<6d}")
            
        print("-" * 55)
        print(f"Resíduos únicos Mod 3:  {sorted(list(set(res3)))}")
        print(f"Resíduos únicos Mod 9:  {sorted(list(set(res9)))}")
        print(f"Resíduos únicos Mod 27: {sorted(list(set(res27)))}")
        
    analyze_group("Primos Split (p = 1 mod 3)", split_primes_data)
    analyze_group("Primos Inert (p = 2 mod 3)", inerte_primes_data)
    
    print("\n" + "=" * 80)
    print("CONCLUSÕES DA ASSINATURA LOCAL DE SIEVEL:")
    print("=" * 80)
    # Comparar distribuições
    inert_res3 = [d['W3_round'] % 3 for d in inerte_primes_data]
    split_res3 = [d['W3_round'] % 3 for d in split_primes_data]
    
    print(f"Mod 3 - Inerte: {inert_res3}")
    print(f"Mod 3 - Split:  {split_res3}")
    
    if len(set(inert_res3)) < len(set(split_res3)):
        print("\n[CONFIRMADO] Os primos inertes apresentam maior restrição residual mod 3!")
    else:
        print("\nOs resíduos mod 3 estão igualmente distribuídos em ambos os grupos.")
        
if __name__ == "__main__":
    main()
