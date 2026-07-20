import json

with open('c6_data_corrected.json') as f:
    data = json.load(f)

print("Type of data:", type(data))
print("Length of data:", len(data))
print("First 5 entries:")
for i in range(5):
    print(data[i])
print("Last 5 entries:")
for i in range(-5, 0):
    print(data[i])
