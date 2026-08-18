import json
import numpy as np

with open('full_TS_data.json') as f:
    data = json.load(f)

results = data['results']
ps = np.array([r['p'] for r in results])
T_all = np.array([r['T'] for r in results])

# Let's find one S that does not have all 6 edge characters, but is classified as Level X
# The 14 bits of S are:
# bits 0-7: vertex indicators (8 bits)
# bits 8-13: edge indicators (6 bits)
# Wait! Let's check which bits are which.
# In exp07_full_TS_save.js, how is S constructed?
# Let's check.
