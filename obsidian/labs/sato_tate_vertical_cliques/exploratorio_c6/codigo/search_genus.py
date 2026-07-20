with open('paper_source/HypergeometricFunctionConnections.tex', 'r', encoding='utf-8') as f:
    for i, line in enumerate(f):
        if any(w in line.lower() for w in ["genus", "abelian", "surface", "siegel", "weight three", "weight 3"]):
            print(f"L{i+1}: {line.strip()[:150]}")
