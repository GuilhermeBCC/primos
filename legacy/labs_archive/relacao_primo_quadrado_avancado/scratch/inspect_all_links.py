import re

def check_file(filename):
    print(f"\nChecking: {filename}")
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()
    
    links = re.findall(r'file:///[\w:/._%-]+', content)
    for l in links:
        print(f"Found: {l}")

check_file('07_Rota_Unificacao_Draft_beta.md')
check_file('paper_spectralsquarefree.tex')
