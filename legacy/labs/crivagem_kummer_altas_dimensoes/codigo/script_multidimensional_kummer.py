import numpy as np
import matplotlib.pyplot as plt

def sieve_primes(limit):
    is_p = np.ones(limit + 1, dtype=bool)
    is_p[:2] = False
    for i in range(2, int(np.sqrt(limit)) + 1):
        if is_p[i]:
            is_p[i*i::i] = False
    return np.where(is_p)[0]

def val_factorial(n, p):
    res = 0
    while n > 0:
        n //= p
        res += n
    return res

def trinomial_val(x, y, z, primes):
    vals = []
    for p in primes:
        v = val_factorial(x + y + z, p) - val_factorial(x, p) - val_factorial(y, p) - val_factorial(z, p)
        vals.append(v)
    return vals

N_MAX_LIST = [10, 20, 30, 40, 50, 60, 70, 80]
sq_free_densities = []
cube_free_densities = []

for N_MAX in N_MAX_LIST:
    primes = sieve_primes(N_MAX * 3)
    
    total_elements = 0
    sq_free_count = 0
    cube_free_count = 0
    
    # Iterate over simplex x + y + z <= N_MAX
    for x in range(N_MAX + 1):
        for y in range(N_MAX + 1 - x):
            for z in range(N_MAX + 1 - x - y):
                total_elements += 1
                
                # compute max valuation
                max_v = 0
                for p in primes:
                    v = val_factorial(x + y + z, p) - val_factorial(x, p) - val_factorial(y, p) - val_factorial(z, p)
                    if v > max_v:
                        max_v = v
                        if max_v >= 3:
                            break
                            
                if max_v < 2:
                    sq_free_count += 1
                if max_v < 3:
                    cube_free_count += 1
                    
    sq_density = sq_free_count / total_elements
    cube_density = cube_free_count / total_elements
    
    sq_free_densities.append(sq_density)
    cube_free_densities.append(cube_density)
    
    print(f"N={N_MAX}: SqFree Density = {sq_density:.4f}, CubeFree Density = {cube_density:.4f}")

plt.figure(figsize=(10, 6))
plt.plot(N_MAX_LIST, sq_free_densities, 'o-', label='Squarefree (2-free)')
plt.plot(N_MAX_LIST, cube_free_densities, 's-', label='Cubefree (3-free)')
plt.yscale('log')
plt.xlabel('Simplex size N')
plt.ylabel('Density (log scale)')
plt.title('Null Density Theorem in 3D (Trinomials)')
plt.legend()
plt.grid(True)
plt.savefig('densidade_nula_3d.png')
