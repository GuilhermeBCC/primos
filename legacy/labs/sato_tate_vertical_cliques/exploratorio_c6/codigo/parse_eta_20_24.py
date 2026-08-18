with open(r'C:\Users\guilh\.gemini\antigravity\brain\11899bd8-8011-418b-b1d1-f62b19114c30\.system_generated\steps\315\content.md', encoding='utf-8') as f:
    html = f.read()

print("--- 20.3.d.a ---")
for line in html.split('\n'):
    if '\(' in line or '\[' in line:
        print(line.strip()[:800])

with open(r'C:\Users\guilh\.gemini\antigravity\brain\11899bd8-8011-418b-b1d1-f62b19114c30\.system_generated\steps\317\content.md', encoding='utf-8') as f:
    html = f.read()

print("\n--- 24.3.h.a ---")
for line in html.split('\n'):
    if '\(' in line or '\[' in line:
        print(line.strip()[:800])
