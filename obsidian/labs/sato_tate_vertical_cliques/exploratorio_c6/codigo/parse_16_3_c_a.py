with open(r'C:\Users\guilh\.gemini\antigravity\brain\11899bd8-8011-418b-b1d1-f62b19114c30\.system_generated\steps\307\content.md', encoding='utf-8') as f:
    html = f.read()

for line in html.split('\n'):
    if 'q^' in line or 'q-expansion' in line or 'raw-container' in line:
        print(line.strip()[:800])
