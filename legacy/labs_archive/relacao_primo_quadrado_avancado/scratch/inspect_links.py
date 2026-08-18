with open('07_Rota_Unificacao_Draft_beta.md', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for idx, line in enumerate(lines):
    if line.startswith('#'):
        print(f"Line {idx+1}: {line.strip()}")
