import os

dir_path = r"c:\Users\guilh\projects\javascript\primos\obsidian\labs\sato_tate_vertical_cliques\exploratorio_c6\codigo"
files = [f for f in os.listdir(dir_path) if f.endswith(".py")]

for f in files:
    path = os.path.join(dir_path, f)
    try:
        with open(path, "r", encoding="utf-8") as file:
            content = file.read()
            if "Tq2" in content or "c7_full" in content:
                print(f"Found in: {f}")
    except Exception as e:
        print(f"Error reading {f}: {e}")
