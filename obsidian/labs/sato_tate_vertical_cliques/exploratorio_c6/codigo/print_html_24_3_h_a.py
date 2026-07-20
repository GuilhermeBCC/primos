with open(r'C:\Users\guilh\.gemini\antigravity\brain\11899bd8-8011-418b-b1d1-f62b19114c30\.system_generated\steps\619\content.md', encoding='utf-8') as f:
    text = f.read()

lines = text.split('\n')
for idx, line in enumerate(lines):
    if "q-expansion" in line or "Hecke" in line or "Fourier" in line or "coeff" in line or "a_" in line:
        if idx > 300 and idx < 1200:
            print(f"Line {idx+1}: {line[:300]}")
