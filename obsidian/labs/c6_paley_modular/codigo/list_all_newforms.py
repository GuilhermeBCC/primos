import re

with open('lmfdb_weight3.html', encoding='utf-8') as f:
    text = f.read()

# Let's find all occurrences of labels like \d+\.3\.[a-z]\.[a-z]
pattern = r'href="/ModularForm/GL2/Q/holomorphic/(\d+)/3/([a-z]+)/([a-z]+)/"'
matches = re.findall(pattern, text)

# Get unique labels
unique_labels = sorted(list(set(matches)), key=lambda x: (int(x[0]), x[1], x[2]))

print(f"Total unique weight 3 newform labels found: {len(unique_labels)}")
for label in unique_labels[:50]:
    print(f"  {label[0]}.3.{label[1]}.{label[2]}")
