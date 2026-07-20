with open('lmfdb_weight3.html', encoding='utf-8') as f:
    text = f.read()

lines = text.split('\n')
for idx, line in enumerate(lines):
    if "20.3.d.a" in line or "24.3.h.a" in line or "20/3/d/a" in line or "24/3/h/a" in line:
        print(f"Line {idx+1}: {line[:300]}")
