with open('paper_source/HypergeometricFunctionConnections.tex', 'r', encoding='utf-8') as f:
    text = f.read()

lines = text.split('\n')
print("--- Searching for hypergeometric definition ---")
for idx, line in enumerate(lines):
    if "F_2" in line or "Greene" in line or "character sum" in line:
        if idx > 100 and idx < 600:
            print(f"Line {idx+1}: {line}")
