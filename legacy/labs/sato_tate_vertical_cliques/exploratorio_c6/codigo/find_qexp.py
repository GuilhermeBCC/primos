import re

with open('lmfdb_weight3.html', encoding='utf-8') as f:
    html = f.read()

# Let's extract <tr>...</tr> that contains 32/3/d/a/
rows = re.findall(r'<tr>(.*?)</tr>', html, re.DOTALL)
for row in rows:
    if '32/3/d/a/' in row:
        print(row.strip())
