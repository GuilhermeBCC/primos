import os

for root, dirs, files in os.walk(r'c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6'):
    for file in files:
        if file.endswith('.py') or file.endswith('.js') or file.endswith('.json'):
            path = os.path.join(root, file)
            try:
                with open(path, encoding='utf-8') as f:
                    content = f.read()
                    if '2396' in content:
                        print(f"Found in {path}")
            except Exception as e:
                pass
