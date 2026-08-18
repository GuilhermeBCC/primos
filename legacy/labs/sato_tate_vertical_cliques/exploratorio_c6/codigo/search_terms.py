import os

targets = ["Dawsey", "McCarthy", "3F2", "Gauss", "hypergeometric"]
for root, dirs, files in os.walk('.'):
    for fname in files:
        if fname.endswith('.tex') or fname.endswith('.md'):
            fpath = os.path.join(root, fname)
            try:
                with open(fpath, 'r', encoding='utf-8', errors='ignore') as f:
                    for i, line in enumerate(f):
                        for target in targets:
                            if target in line:
                                print(f"{fpath}:{i+1} ({target}): {line.strip()[:120]}")
                                break
            except Exception as e:
                pass
