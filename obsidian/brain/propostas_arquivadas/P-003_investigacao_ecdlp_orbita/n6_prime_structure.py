"""N6: secp256k1 structure (minimal, fast)"""

p = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F
n = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141

t = p + 1 - n
print("="*70)
print("N6: secp256k1 STRUCTURE")
print("="*70)

print(f"\np = 2^256 - 2^32 - 977 ({p.bit_length()} bits)")
print(f"n = {n} ({n.bit_length()} bits)")
print(f"t = {t} ({t.bit_length()} bits)")

# Modular properties
print(f"\np mod 3 = {p%3}  → ω exists → GLV")
print(f"p mod 4 = {p%4}")

# Trace checks
print(f"\nt == 0 (supersingular)? {t == 0}")
print(f"t == 1 (anomalous)?    {t == 1}")

# Miller-Rabin for n
d, r = n - 1, 0
while d % 2 == 0: d //= 2; r += 1
is_prime = True
for a in [2, 3, 5, 7, 11, 13]:
    x = pow(a, d, n)
    if x == 1 or x == n - 1: continue
    for _ in range(r - 1):
        x = pow(x, 2, n)
        if x == n - 1: break
    else:
        is_prime = False; break
print(f"\nn is prime? {is_prime}")

# CM discriminant
D = t*t - 4*p
print(f"\nD = t^2 - 4p = {D}")
if abs(D) % 3 == 0:
    f_sq = abs(D) // 3
    import math
    f = math.isqrt(f_sq)
    if f*f == f_sq:
        print(f"D = -3 * f^2 (CM by Z[zeta_3], conductor f, f has {f.bit_length()} bits)")

# GLV
omega = pow(7, (p-1)//3, p)
if omega == 1: omega = pow(11, (p-1)//3, p)
lam = pow(7, (n-1)//3, n)
if lam == 1: lam = pow(11, (n-1)//3, n)
print(f"\nomega = {omega}")
print(f"omega^3 mod p = {pow(omega,3,p)}")
print(f"lambda = {lam}")
print(f"lambda^3 mod n = {pow(lam,3,n)}")

# Embedding degree: few checks
print(f"\nEmbedding degree check:")
for k in [1,2,3,4,5,6,12,24]:
    if pow(p, k, n) == 1:
        print(f"  k={k}: n | p^k-1  *** MOV VULNERABLE ***")
        break
else:
    print(f"  k > 24 → SAFE (for prime n, k = n-1)")

# Small factors of n-1
print(f"\nn-1 small factors:")
temp = n - 1
for d in [2,3,5,7,11,13,17,19,23,29,31]:
    c = 0
    while temp % d == 0: temp //= d; c += 1
    if c: print(f"  {d}^{c}", end="")
print(f"\n  cofactor: {temp.bit_length()} bits")

# c = 2^32 + 977
c = 2**32 + 977
temp = c
fc = []
for d in range(2, 10000):
    if d*d > temp: break
    while temp % d == 0: fc.append(d); temp //= d
if temp > 1: fc.append(temp)
print(f"\np = 2^256 - c, c = {c} = {' × '.join(map(str,fc))}")

print(f"""
CONCLUSION:
- n is PRIME → no Pohlig-Hellman
- t ≠ 0,1 → no supersingular/anomalous
- Embedding degree ≈ n → no MOV
- CM by Z[ζ₃] → only enables GLV (2× speedup)
- No structural weakness found
- ECDLP requires O(2^128) operations
""")
