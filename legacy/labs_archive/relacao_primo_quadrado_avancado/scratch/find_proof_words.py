import re

def search_words(filename):
    print(f"\n=== Searching in {filename} ===")
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()
    
    matches = re.finditer(r'\b(provamos|provou|validamos|validado|validação|validar|valida)\b', content, re.IGNORECASE)
    for m in matches:
        # print context (approx 50 chars before and after)
        start = max(0, m.start() - 60)
        end = min(len(content), m.end() + 60)
        snippet = content[start:end].replace('\n', ' ')
        print(f"Line {content[:m.start()].count('\n')+1}: ...{snippet}...")

search_words('07_Rota_Unificacao_Draft_beta.md')
search_words('paper_spectralsquarefree.tex')
