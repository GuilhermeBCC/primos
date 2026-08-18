import os

step = 679 # 8.3.d.a
fpath = f"C:\\Users\\guilh\\.gemini\\antigravity\\brain\\11899bd8-8011-418b-b1d1-f62b19114c30\\.system_generated\\steps\\{step}\\content.md"
with open(fpath, 'r', encoding='utf-8') as f:
    content = f.read()

start_idx = content.find('aps_data')
eq_idx = content.find('=', start_idx)
bracket_start = content.find('[', eq_idx)

stack = []
bracket_end = -1
for idx in range(bracket_start, len(content)):
    char = content[idx]
    if char == '[':
        stack.append('[')
    elif char == ']':
        stack.pop()
        if not stack:
            bracket_end = idx
            break

aps_data_str = content[bracket_start:bracket_end+1]
print("Length of aps_data_str:", len(aps_data_str))
print("First 200 chars:")
print(aps_data_str[:200])
print("Last 200 chars:")
print(aps_data_str[-200:])
