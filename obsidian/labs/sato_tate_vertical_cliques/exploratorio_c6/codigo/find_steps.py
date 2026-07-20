import os

steps_dir = r'C:\Users\guilh\.gemini\antigravity\brain\11899bd8-8011-418b-b1d1-f62b19114c30\.system_generated\steps'
if os.path.exists(steps_dir):
    print("Folders in steps_dir:", sorted([int(x) for x in os.listdir(steps_dir) if x.isdigit()]))
else:
    print("steps_dir does not exist")
