import os

dir_path = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
files = os.listdir(dir_path)

for f in files:
    path = os.path.join(dir_path, f)
    if os.path.isdir(path):
        continue
    try:
        # read first 1MB max to avoid huge json files slowdown
        with open(path, "rb") as file:
            content = file.read(1024*1024)
            if b"Tq2" in content or b"158511" in content or b"158,511" in content or b"0.64" in content:
                print(f"Found in {f}")
    except Exception as e:
         pass
