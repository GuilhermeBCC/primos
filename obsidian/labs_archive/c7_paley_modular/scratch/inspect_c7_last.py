import json
import os

path = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo\c7_full_analysis.json"
with open(path, "r") as f:
    data = json.load(f)

print("Last 5 records:")
for d in data[-5:]:
    print(f"p={d['p']}, u={d['u']}, c7={d['c7']}, c5={d['c5']}, invA={d['invA']}, invB={d['invB']}, invC={d['invC']}, Tq2={d['Tq2']}")
