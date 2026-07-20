with open('paper_source/HypergeometricFunctionConnections.tex', 'r', encoding='utf-8') as f:
    text = f.read()

# Let's search for "S_{10}"
lines = text.split('\n')
for idx, line in enumerate(lines):
    if "S_{10}" in line or "S_{12}" in line or "S_{6}" in line or "Table" in line and idx > 800 and idx < 1100:
        print(f"Line {idx+1}: {line}")

# Print lines 940 to 985
print("\n--- Lines 940 to 985 ---")
for i in range(940, 986):
    print(f"{i+1}: {lines[i]}")
