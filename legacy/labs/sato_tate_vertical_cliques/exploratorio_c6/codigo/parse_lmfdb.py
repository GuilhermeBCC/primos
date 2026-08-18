with open('lmfdb_weight3.html', encoding='utf-8') as f:
    for line in f:
        if '/ModularForm/GL2/Q/holomorphic/' in line:
            print(line.strip())
