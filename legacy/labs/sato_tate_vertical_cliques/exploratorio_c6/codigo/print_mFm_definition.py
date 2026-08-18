with open('paper_source/HypergeometricFunctionConnections.tex', 'r', encoding='utf-8') as f:
    text = f.read()

lines = text.split('\n')
print("--- Lines 140 to 180 ---")
for i in range(139, 180):
    print(f"{i+1}: {lines[i]}")
