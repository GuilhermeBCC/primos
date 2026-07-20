import json
import os

path = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo\c7_full_analysis.json"
with open(path, "r") as f:
    data = json.load(f)

print(f"{'p':<5} | {'u':<5} | {'c7':<12} | {'c5':<12} | {'ratio c7/c5':<15}")
print("-" * 60)
for d in data[:10]:
    p = d['p']
    u = d['u']
    c7 = d['c7']
    c5 = d['c5']
    ratio = c7 / c5 if c5 != 0 else 0
    print(f"{p:<5} | {u:<5} | {c7:<12} | {c5:<12} | {ratio:<15.4f}")
