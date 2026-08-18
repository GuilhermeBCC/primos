"""
Experiment 7: Exploiting the Special Form of p = 2^256 - 2^32 - 977

The secp256k1 prime has a VERY specific form:
  p = 2^256 - 2^32 - 977
  977 = 2^10 - 47 = 1024 - 47

This means modular reduction has special structure:
  x mod p: if x >= p, subtract p (which adds 2^32 + 977 in lower bits)

Question: does this special form create exploitable structure in:
1. The doubling map D(x)?
2. The addition map F(x)?
3. The orbit sequence x(k*G)?

Also investigate:
- What is ord(2, n) for secp256k1?
- Does the factorization of n-1 help?
"""

print("=" * 70)
print("EXPERIMENT 7: Structure of p = 2^256 - 2^32 - 977")
print("=" * 70)

p = 2**256 - 2**32 - 977
n = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
Gx = 0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798
Gy = 0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8

# =================================================================
# PART 1: Properties of p
# =================================================================
print("\n[1] PROPERTIES OF p")
print("-" * 50)
print(f"  p = 2^256 - 2^32 - 977")
print(f"  p mod 3 = {p % 3}")
print(f"  p mod 4 = {p % 4}  (=> p is 3 mod 4, sqrt via (p+1)/4 power)")
print(f"  p mod 8 = {p % 8}")
print(f"  p mod 12 = {p % 12}")
print(f"  p mod 7 = {p % 7}  (relevant since b=7)")
print(f"  p mod 6 = {p % 6}")

# Check: is 7 a QR mod p?
leg_7 = pow(7, (p-1)//2, p)
print(f"  Legendre(7, p) = {1 if leg_7 == 1 else -1}")
print(f"  (7 is a {'QR' if leg_7 == 1 else 'QNR'} mod p)")

# Check: is -7 a QR?
leg_m7 = pow(p-7, (p-1)//2, p)
print(f"  Legendre(-7, p) = {1 if leg_m7 == 1 else -1}")

# =================================================================
# PART 2: Factorization of n-1
# =================================================================
print(f"\n\n[2] FACTORIZATION OF n-1")
print("-" * 50)
nm1 = n - 1
print(f"  n - 1 = {nm1}")

# Extract powers of 2
v2 = 0
temp = nm1
while temp % 2 == 0:
    v2 += 1
    temp //= 2
print(f"  n - 1 = 2^{v2} * {temp}")
print(f"  v_2(n-1) = {v2}")

# Check small prime factors of the odd part
odd_part = temp
small_primes = [3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47,
                53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 
                109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167,
                173, 179, 181, 191, 193, 197, 199, 211, 223, 227, 229,
                233, 239, 241, 251]
print(f"\n  Small prime factors of odd part:")
factors = []
for sp in small_primes:
    if odd_part % sp == 0:
        exp = 0
        while odd_part % sp == 0:
            odd_part //= sp
            exp += 1
        factors.append((sp, exp))
        print(f"    {sp}^{exp}")
print(f"  Remaining: {odd_part}")
print(f"  Remaining is {'probably prime' if pow(2, odd_part-1, odd_part) == 1 else 'composite'}")
print(f"  Remaining bit length: {odd_part.bit_length()}")

# =================================================================
# PART 3: Order of 2 mod n
# =================================================================
print(f"\n\n[3] ORDER OF 2 MOD n")
print("-" * 50)
print(f"  ord(2, n) divides n-1")
print(f"  n-1 = 2^{v2} * odd_part")

# The order of 2 must divide n-1
# Check if ord(2, n) = n-1 (i.e., 2 is a primitive root mod n)
# For this, 2^((n-1)/q) != 1 for each prime q | (n-1)

print(f"\n  Checking if 2 is a primitive root mod n:")
# We need prime factors of n-1
# n-1 = 2^6 * 3 * ... * remaining
# Check 2^((n-1)/2) mod n
test_2 = pow(2, (n-1)//2, n)
print(f"    2^((n-1)/2) mod n = {test_2}")
is_prim = (test_2 != 1)
print(f"    2^((n-1)/2) != 1: {is_prim}")

if factors:
    for q, _ in factors:
        test_q = pow(2, (n-1)//q, n)
        is_not_1 = (test_q != 1)
        print(f"    2^((n-1)/{q}) mod n {'!=' if is_not_1 else '=='} 1")
        if not is_not_1:
            is_prim = False

print(f"    2 is {'a' if is_prim else 'NOT a'} primitive root mod n")

# Compute actual order of 2 by checking divisors
# Since n-1 = 2^6 * 3 * large_prime (potentially)
# The order of 2 divides n-1. Let's find it.
# Start with n-1 and remove factors that keep 2^d = 1
d = n - 1
for q, e in [(2, v2)] + factors:
    while d % q == 0:
        test = pow(2, d // q, n)
        if test == 1:
            d //= q
        else:
            break
print(f"\n  ord(2, n) = {d}")
print(f"  ord(2, n) bit length: {d.bit_length()}")
print(f"  (n-1) / ord(2, n) = {(n-1) // d}")

# =================================================================
# PART 4: The D-cycle structure on secp256k1
# =================================================================
print(f"\n\n[4] D-CYCLE STRUCTURE ON SECP256K1")
print("-" * 50)

# Since D(x(k*G)) = x(2k*G), the cycle of Gx under D has length
# equal to ord(2, n) if 2^m = 1 mod n means m*G = G (i.e., (2^m-1)*G = O => n | 2^m-1)
# Actually: D^m(Gx) = x(2^m * G) returns to Gx when 2^m * G = +/- G
# i.e., 2^m = +/-1 mod n
# If 2^m = 1 mod n => cycle length = ord(2, n)
# If 2^m = -1 mod n for some m < ord(2, n) => cycle length = m (since x(-G) = x(G))

ord_2 = d  # computed above

# Check: is there m < ord_2 such that 2^m = -1 mod n?
# 2^m = n-1 mod n iff 2^(2m) = 1 mod n iff 2m >= ord_2
# So m = ord_2/2 if ord_2 is even AND 2^(ord_2/2) = -1 mod n
if ord_2 % 2 == 0:
    half_test = pow(2, ord_2 // 2, n)
    if half_test == n - 1:
        print(f"  2^(ord/2) = -1 mod n: YES")
        print(f"  D-cycle of Gx has length ord/2 = {ord_2 // 2}")
        print(f"  (Because x(2^(ord/2) * G) = x(-G) = x(G) = Gx)")
        D_cycle_len = ord_2 // 2
    else:
        print(f"  2^(ord/2) = -1 mod n: NO (got {half_test})")
        D_cycle_len = ord_2
else:
    print(f"  ord(2, n) is odd, no -1 shortcut")
    D_cycle_len = ord_2

print(f"  D-cycle length of Gx: {D_cycle_len}")
print(f"  D-cycle length bits: {D_cycle_len.bit_length()}")

# =================================================================
# PART 5: The D-chain on secp256k1 — first few values
# =================================================================
print(f"\n\n[5] D-CHAIN ON SECP256K1: First 10 values")
print("-" * 50)

def D_map(x, p):
    """Doubling map: D(x) = (x^4 - 56x)/(4x^3 + 28) mod p"""
    num = (pow(x, 4, p) - 56*x) % p
    den = (4*pow(x, 3, p) + 28) % p
    return (num * pow(den, p-2, p)) % p

x_curr = Gx
print(f"  D^0(Gx)  = 0x{x_curr:064X}")
for m in range(1, 11):
    x_curr = D_map(x_curr, p)
    print(f"  D^{m:2d}(Gx) = 0x{x_curr:064X}")

# =================================================================
# PART 6: Binary structure of D values
# =================================================================
print(f"\n\n[6] BINARY STRUCTURE OF D VALUES")
print("-" * 50)
print(f"  Looking for patterns in the BINARY representation of D^m(Gx)")

x_curr = Gx
d_values = [Gx]
for m in range(1, 50):
    x_curr = D_map(x_curr, p)
    d_values.append(x_curr)

# Check: high bits
print(f"\n  Top byte of D^m(Gx):")
for m in range(20):
    top_byte = d_values[m] >> 248
    print(f"    m={m:2d}: 0x{top_byte:02X} ({top_byte:3d})")

# Check: low bits (mod small numbers)
print(f"\n  D^m(Gx) mod small primes:")
for mod_val in [2, 3, 5, 7, 11, 13]:
    seq = [x % mod_val for x in d_values[:30]]
    print(f"    mod {mod_val:2d}: {seq}")

# Check for any short period in the mod-sequence
print(f"\n  Period check for D^m(Gx) mod small primes:")
for mod_val in [2, 3, 5, 7, 11, 13]:
    seq = [x % mod_val for x in d_values[:50]]
    # Check periods from 1 to 25
    found_period = None
    for per in range(1, 26):
        is_periodic = True
        for i in range(per, len(seq)):
            if seq[i] != seq[i % per]:
                is_periodic = False
                break
        if is_periodic:
            found_period = per
            break
    if found_period:
        print(f"    mod {mod_val:2d}: PERIOD = {found_period}! sequence = {seq[:found_period*2]}")
    else:
        print(f"    mod {mod_val:2d}: no period <= 25")

print(f"\n\n{'='*70}")
print("EXPERIMENT 7 SUMMARY")
print(f"{'='*70}")
