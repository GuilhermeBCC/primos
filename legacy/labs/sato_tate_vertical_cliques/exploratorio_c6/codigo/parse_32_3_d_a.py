with open(r'C:\Users\guilh\.gemini\antigravity\brain\11899bd8-8011-418b-b1d1-f62b19114c30\.system_generated\steps\281\content.md', encoding='utf-8') as f:
    html = f.read()

for line in html.split('\n'):
    if any(k in line for k in ['q-expansion', 'raw-container', 'eta(z)', 'eta(4z)', 'eta(8z)', 'eta(16z)', 'f(z) =']):
        print(line.strip()[:800])
