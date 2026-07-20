with open(r'C:\Users\guilh\.gemini\antigravity\brain\11899bd8-8011-418b-b1d1-f62b19114c30\.system_generated\steps\281\content.md', encoding='utf-8') as f:
    html = f.read()

# Let's search for Fourier coefficients or q-expansion
# Let's print lines that contain numbers and are inside a table or list
for line in html.split('\n'):
    if 'q-expansion' in line.lower() or 'fourier' in line.lower() or 'coefficients' in line.lower():
        print(line.strip())
