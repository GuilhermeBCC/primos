import os

targets = ["Evans", "c4", "clique"]
for root, dirs, files in os.walk('.'):
    for fname in files:
        if fname.endswith('.py') or fname.endswith('.md') or fname.endswith('.tex'):
            fpath = os.path.join(root, fname)
            try:
                with open(fpath, 'r', encoding='utf-8', errors='ignore') as f:
                    for i, line in enumerate(f):
                        if any(t in line for t in targets) and "formula" in line:
                            print(f"{fpath}:{i+1}: {line.strip()[:150]}")
            except Exception as e:
                pass
