with open('paper_source/HypergeometricFunctionConnections.tex', 'r', encoding='utf-8') as f:
    text = f.read()

lines = text.split('\n')
print("--- Searching for character sum formulas ---")
for idx, line in enumerate(lines):
    if "sum" in line.lower() or "jacobi" in line.lower() or "formula" in line.lower():
        if idx > 150 and idx < 400:
            print(f"Line {idx+1}: {line[:200]}")
