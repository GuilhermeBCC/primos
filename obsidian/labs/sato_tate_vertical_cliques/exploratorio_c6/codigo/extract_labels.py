import re

with open('lmfdb_weight3.html', encoding='utf-8') as f:
    html = f.read()

# Let's find labels of the form \d+/3/[a-z]/[a-z]
pattern = r'/ModularForm/GL2/Q/holomorphic/(\d+)/3/([a-z]+)/([a-z]+)/'
matches = re.findall(pattern, html)

# Let's extract the q-expansion or traces for each match
# We can find the rows by finding <tr> that contain the link
rows = re.findall(r'<tr>(.*?)</tr>', html, re.DOTALL)

print(f"Parsed {len(rows)} table rows.")
print(f"{'Label':<12} | {'Dim':<3} | {'CM':<6} | {'q-expansion'}")
print("-" * 65)

for row in rows:
    link_match = re.search(pattern, row)
    if link_match:
        lvl, char, orbit = link_match.groups()
        label = f"{lvl}.3.{char}.{orbit}"
        
        # Dim
        dim_match = re.search(r'<td class="col-dim"[^>]*>(.*?)</td>', row, re.DOTALL)
        dim = dim_match.group(1).strip() if dim_match else "?"
        # Strip html tags from dim
        dim = re.sub(r'<[^>]*>', '', dim)
        
        # CM
        cm_match = re.search(r'<td class="col-cm"[^>]*>(.*?)</td>', row, re.DOTALL)
        cm = cm_match.group(1).strip() if cm_match else "?"
        cm = re.sub(r'<[^>]*>', '', cm)
        
        # q-expansion
        qexp_match = re.search(r'<td class="col-qexp"[^>]*>(.*?)</td>', row, re.DOTALL)
        qexp = qexp_match.group(1).strip() if qexp_match else "?"
        qexp = re.sub(r'<[^>]*>', '', qexp)
        qexp = qexp.replace(r'\(', '').replace(r'\)', '').replace(r'\cdots', '...').replace('&minus;', '-')
        
        print(f"{label:<12} | {dim:<3} | {cm:<6} | {qexp}")
