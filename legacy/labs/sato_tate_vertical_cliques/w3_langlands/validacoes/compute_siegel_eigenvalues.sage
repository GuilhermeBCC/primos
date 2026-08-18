# -*- coding: utf-8 -*-
"""
Script SageMath para computar autovalores Hecke das formas modulares de Siegel beta_3 e delta_3
associadas ao grupo de congruência Gamma0(3) com caráter quadrático psi_3 = (-3/p).

Fórmulas de Ibukiyama para geradores de peso 3:
  beta_3  = theta_E6 - 10*theta_A2^3 + 9*theta_E6_dual
  delta_3 = theta_E6 - 9*theta_E6_dual

Autor: Guilherme Farias Lima (e assistente IA)
Laboratório: 23 - Ponte de Langlands Geométrica
"""

import json
from sage.all import *

# 1. Definição das Redes e suas Matrizes Gram Inteiras
# Rede A2
G_A2 = matrix(ZZ, [[2, -1], [-1, 2]])

# Rede A2^3 (Soma direta de 3 cópias de A2)
G_A2_cube = block_matrix([[G_A2, 0, 0], [0, G_A2, 0], [0, 0, G_A2]])

# Rede E6
L_E6 = RootSystem(['E', 6]).root_lattice()
G_E6 = matrix(ZZ, L_E6.gram_matrix())

# Rede E6 Dual escalonada por 3 para ser inteira
# Como det(E6) = 3, o dual tem elementos múltiplos de 1/3.
# Multiplicando a Gram inversa por 3, obtemos uma matriz inteira.
G_E6_dual_scaled = matrix(ZZ, 3 * G_E6.inverse())

print("Matrizes Gram inicializadas com sucesso.")
print(f"Dimensões: A2^3 = {G_A2_cube.nrows()}x{G_A2_cube.ncols()}, E6 = {G_E6.nrows()}x{G_E6.ncols()}, E6_dual_scaled = {G_E6_dual_scaled.nrows()}x{G_E6_dual_scaled.ncols()}")

# 2. Função Otimizada para Contar Representações Conjuntas (Coeficientes de Fourier de Siegel)
def count_siegel_fourier_coeff(G, a, c, b):
    """
    Conta o número de pares of vetores x, y na rede com matriz Gram G tais que:
      x^t * G * x = a
      y^t * G * y = c
      2 * x^t * G * y = b  (produto interno bilinear inteiro)
    """
    if a < 0 or c < 0:
        return 0
    
    # Forma quadrática correspondente
    Q = QuadraticForm(ZZ, G.nrows(), G.list())
    
    # Encontra vetores com norma até o máximo necessário
    max_norm = max(a, c)
    sv = Q.short_vectors(max_norm)
    
    # Filtra vetores com norma exatamente a e c (incluindo os antipodais negativos)
    vectors_a = []
    vectors_c = []
    
    for v, val in sv:
        if val == a:
            vectors_a.append(v)
            vectors_a.append(-v)
        if val == c:
            vectors_c.append(v)
            vectors_c.append(-v)
            
    # Casos especiais se norma for 0
    if a == 0:
        vectors_a = [Q.parent()(0)]
    if c == 0:
        vectors_c = [Q.parent()(0)]
        
    # Contagem de pares com produto interno bilinear b
    count = 0
    for x in vectors_a:
        for y in vectors_c:
            val_bilinear = Q(x + y) - Q(x) - Q(y)
            if val_bilinear == b:
                count += 1
    return count

def get_fourier_coeff_theta(lattice_name, a, c, b):
    """
    Retorna o coeficiente de Fourier para a rede especificada, ajustando escalas.
    """
    if lattice_name == 'E6':
        return count_siegel_fourier_coeff(G_E6, a, c, b)
    elif lattice_name == 'A2_cube':
        return count_siegel_fourier_coeff(G_A2_cube, a, c, b)
    elif lattice_name == 'E6_dual':
        # E6_dual tem escala de norma multiplicada por 3
        # Então a -> 3a, c -> 3c, b -> 3b
        return count_siegel_fourier_coeff(G_E6_dual_scaled, 3*a, 3*c, 3*b)
    else:
        raise ValueError(f"Rede desconhecida: {lattice_name}")

def get_coeff_beta3(a, c, b):
    c_E6 = get_fourier_coeff_theta('E6', a, c, b)
    c_A2 = get_fourier_coeff_theta('A2_cube', a, c, b)
    c_E6_dual = get_fourier_coeff_theta('E6_dual', a, c, b)
    return c_E6 - 10 * c_A2 + 9 * c_E6_dual

def get_coeff_delta3(a, c, b):
    c_E6 = get_fourier_coeff_theta('E6', a, c, b)
    c_E6_dual = get_fourier_coeff_theta('E6_dual', a, c, b)
    return c_E6 - 9 * c_E6_dual

# 3. Computação dos Coeficientes para T = 2*I
print("\nComputando coeficientes básicos para a matriz de teste T = 2*I:")
a_test, c_test, b_test = 2, 2, 0
coeff_beta3_2I = get_coeff_beta3(a_test, c_test, b_test)
coeff_delta3_2I = get_coeff_delta3(a_test, c_test, b_test)
print(f"  beta_3(2*I)  = {coeff_beta3_2I}")
print(f"  delta_3(2*I) = {coeff_delta3_2I}")

# 4. Loop de Extração dos Autovalores Hecke para Primos p
primes_list = [97, 101, 109, 113, 137, 139, 149, 157, 173, 181, 193, 197, 229, 233, 241, 257, 269, 277, 281, 293]
eigenvalues_data = {}

print("\nIniciando cálculo dos autovalores Hecke...")
for p in primes_list:
    # Caráter Dirichlet quadrático de condutor 3: psi_3(p) = (-3/p)
    psi3 = kronecker_symbol(-3, p)
    
    # Termos Hecke para T = 2*I
    # A Hecke trace relation: lambda_p * A(2*I) = A(2*p*I) + p * psi_3(p) * A_sub
    # onde A_sub = A(2*p^2, 2, 0) + sum_{k=0}^{p-1} A(2, 2*k^2 + 2*p^2, 4*k)
    
    # Função para computar a soma do termo Hecke central
    def compute_hecke_sum(get_coeff_func):
        # Primeiro termo de A_sub: a = 2*p^2, c = 2, b = 0
        term1 = get_coeff_func(2 * p^2, 2, 0)
        
        # Somatória
        sum_terms = 0
        for k in range(p):
            sum_terms += get_coeff_func(2, 2 * k^2 + 2 * p^2, 4 * k)
            
        return term1 + sum_terms

    # Para beta_3
    term_pI_beta3 = get_coeff_beta3(2 * p, 2 * p, 0)
    hecke_sum_beta3 = compute_hecke_sum(get_coeff_beta3)
    rhs_beta3 = term_pI_beta3 + p * psi3 * hecke_sum_beta3
    lambda_beta3 = rhs_beta3 / coeff_beta3_2I if coeff_beta3_2I != 0 else 0
    
    # Para delta_3
    term_pI_delta3 = get_coeff_delta3(2 * p, 2 * p, 0)
    hecke_sum_delta3 = compute_hecke_sum(get_coeff_delta3)
    rhs_delta3 = term_pI_delta3 + p * psi3 * hecke_sum_delta3
    lambda_delta3 = rhs_delta3 / coeff_delta3_2I if coeff_delta3_2I != 0 else 0
    
    eigenvalues_data[str(p)] = {
        "psi3": int(psi3),
        "lambda_beta3": float(lambda_beta3),
        "lambda_delta3": float(lambda_delta3)
    }
    
    print(f"Prime {p:3d}: psi3 = {psi3:2d} | lambda_beta3 = {lambda_beta3:10.2f} | lambda_delta3 = {lambda_delta3:10.2f}")

# Salva os autovalores computados em formato JSON
output_file = "siegel_eigenvalues_results.json"
with open(output_file, 'w') as f:
    json.dump(eigenvalues_data, f, indent=2)

print(f"\nAutovalores Hecke salvos com sucesso em {output_file}")
