with open('paper_source/HypergeometricFunctionConnections.tex', 'r', encoding='utf-8') as f:
    text = f.read()

lines = text.split('\n')
print("--- Lines 780 to 850 ---")
for i in range(779, 850):
    print(f"{i+1}: {lines[i]}")
