with open('07_Rota_Unificacao_Draft_beta.md', 'r', encoding='utf-8') as f:
    content = f.read()

if 'convenção' in content or 'border' in content or 'borda' in content:
    print("Found 'convenção' or 'borda' in Markdown draft.")
else:
    print("Not found in Markdown draft.")
