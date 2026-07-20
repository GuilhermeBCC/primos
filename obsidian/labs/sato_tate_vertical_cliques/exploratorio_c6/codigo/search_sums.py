import os

targets = ["L0_sum", "L3_sum"]
for root, dirs, files in os.walk('.'):
    for fname in files:
        if fname.endswith('.py'):
            fpath = os.path.join(root, fname)
            try:
                with open(fpath, 'r', encoding='utf-8', errors='ignore') as f:
                    content = f.read()
                    if any(t in content for t in targets):
                        print(f"Found in {fpath}")
            except:
                pass
