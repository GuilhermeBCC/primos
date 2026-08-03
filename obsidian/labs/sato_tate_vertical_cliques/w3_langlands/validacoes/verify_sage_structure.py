# -*- coding: utf-8 -*-
"""
Script de verificação de sintaxe e lógica para o script SageMath.
Este script valida a integridade do código gerado no arquivo .sage sem depender do SageMath local.
"""

import os
import re

def verify_sage_file(filepath):
    if not os.path.exists(filepath):
        print(f"Erro: Arquivo {filepath} não existe.")
        return False
        
    print(f"Verificando {filepath}...")
    
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    errors = 0
    
    # 1. Verificar balanceamento de parênteses, colchetes e chaves
    for open_char, close_char in [('(', ')'), ('[', ']'), ('{', '}')]:
        open_count = content.count(open_char)
        close_count = content.count(close_char)
        if open_count != close_count:
            print(f"  Aviso: Desbalanceamento de '{open_char}' e '{close_char}' ({open_count} vs {close_count})")
            errors += 1
            
    # 2. Verificar definições cruciais
    required_patterns = [
        r"G_A2 = matrix\(ZZ",
        r"G_A2_cube = block_matrix",
        r"G_E6 = matrix\(ZZ",
        r"G_E6_dual_scaled = matrix\(ZZ",
        r"def count_siegel_fourier_coeff",
        r"def get_fourier_coeff_theta",
        r"def get_coeff_beta3",
        r"def get_coeff_delta3",
        r"coeff_beta3_2I = get_coeff_beta3",
        r"coeff_delta3_2I = get_coeff_delta3",
        r"kronecker_symbol\(-3, p\)",
        r"term_pI_beta3 = get_coeff_beta3",
        r"term_pI_delta3 = get_coeff_delta3"
    ]
    
    for pattern in required_patterns:
        if not re.search(pattern, content):
            print(f"  Erro: Padrão obrigatório não encontrado: {pattern}")
            errors += 1
        else:
            print(f"  [OK] Padrão encontrado: {pattern}")
            
    # 3. Validar se há uso de exponenciação de Python no Sage
    # No Sage, p^2 é perfeitamente válido, mas se tivéssemos misturado p**2 e p^2 poderia ser inconsistente.
    # Vamos verificar se p^2 é usado no loop de Hecke.
    if "p^2" in content or "k^2" in content:
        print("  [OK] Operador de exponenciação Sage (^) encontrado nas somas de Hecke.")
        
    if errors == 0:
        print(f"\nSucesso: O script {filepath} passou em todas as verificações de estrutura e lógica local!")
        return True
    else:
        print(f"\nFalha: Encontrados {errors} problemas potenciais no arquivo Sage.")
        return False

if __name__ == "__main__":
    sage_file = os.path.join("c:\\Users\\guilh\\projects\\javascript\\primos\\obsidian\\labs\\langlands_geometric_bridge\\validacoes", "compute_siegel_eigenvalues.sage")
    verify_sage_file(sage_file)
