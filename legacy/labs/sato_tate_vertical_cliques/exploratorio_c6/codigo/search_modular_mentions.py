import os

target = "20.3.d.a"
print(f"Searching for '{target}' in the current directory...")

for root, dirs, files in os.walk('.'):
    for fname in files:
        if fname.endswith('.py') or fname.endswith('.json') or fname.endswith('.md'):
            fpath = os.path.join(root, fname)
            try:
                with open(fpath, 'r', encoding='utf-8', errors='ignore') as f:
                    content = f.read()
                if target in content:
                    print(f"Found in {fpath}")
            except Exception as e:
                pass
