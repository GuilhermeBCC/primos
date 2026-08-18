import json

with open('c7_full_analysis.json') as f:
    d = json.load(f)

d113 = [x for x in d if x['p'] == 113][0]

p = 113
chi = [0] * p
for x in range(1, p):
    chi[x] = -1 if pow(x, (p - 1) // 2, p) == p - 1 else 1

ap = [0] * p
for v in range(2, p):
    s = 0
    for t in range(p):
        val = (t * (t - 1) * (t - v)) % p
        if val != 0:
            s += chi[val]
    ap[v] = -s

invA = 0
invB = 0
invC = 0
for x in range(2, p):
    cx, cx1 = chi[x], chi[(x - 1) % p]
    if cx == 0 or cx1 == 0:
        continue
    for y in range(x + 1, p):
        cy, cy1 = chi[y], chi[(y - 1) % p]
        if cy == 0 or cy1 == 0:
            continue
        cxy = chi[(x - y) % p]
        if cxy == 0:
            continue
        w = cx * cx1 * cy * cy1 * cxy
        ax, ay = ap[x], ap[y]
        invA += w * ax * ay
        invB += w * (ax + ay)
        invC += w * ax * ay * (ax + ay)

print("JSON values for p=113:")
print("  invA:", d113['invA'])
print("  invB:", d113['invB'])
print("  invC:", d113['invC'])

print("\nManual pair calculations for p=113:")
print("  invA:", invA)
print("  invB:", invB)
print("  invC:", invC)
