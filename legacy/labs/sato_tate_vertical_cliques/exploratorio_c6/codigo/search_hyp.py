import os

for root, dirs, files in os.walk('.'):
    for fname in files:
        if fname.endswith('.py'):
            fpath = os.path.join(root, fname)
            try:
                with open(fpath, 'r', encoding='utf-8', errors='ignore') as f:
                    content = f.read()
                    if 'def ' in content and ('hyper' in content or '3F2' in content or 'Greene' in content):
                        print(f"Found function in {fpath}")
            except:
                pass
