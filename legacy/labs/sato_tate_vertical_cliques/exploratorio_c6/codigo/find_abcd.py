def find_abcd(p):
    # p = a^2 + 5b^2 + 5c^2 + 5d^2
    # a = 4 mod 5
    # ab = d^2 - c^2 - cd
    import math
    limit = int(math.sqrt(p)) + 2
    for a in range(-limit, limit):
        if (a - 4) % 5 != 0:
            continue
        for b in range(-limit, limit):
            for c in range(-limit, limit):
                for d in range(-limit, limit):
                    if a**2 + 5*b**2 + 5*c**2 + 5*d**2 == p:
                        if a*b == d**2 - c**2 - c*d:
                            return a, b, c, d
    return None

for p in [41, 61, 29, 89]:
    res = find_abcd(p)
    if res:
        a, b, c, d = res
        print(f"p={p}: a={a}, b={b}, c={c}, d={d}")
        # S_10 is +1 if 4 does not divide a, -1 if 4 divides a
        S_10 = 1 if a % 4 != 0 else -1
        print(f"  S_10 = {S_10}")
    else:
        print(f"p={p}: No representation found")
