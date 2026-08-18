import sys
import time
from pysat.solvers import Glucose4
from pysat.formula import CNF

def solve_cnf(filename):
    print(f"Resolvendo {filename}...", end=" ", flush=True)
    formula = CNF(filename)
    start = time.time()
    
    with Glucose4(bootstrap_with=formula.clauses) as g:
        result = g.solve()
        elapsed = time.time() - start
        
        status = "SAT" if result else "UNSAT"
        print(f"-> {status} ({elapsed:.3f}s)")
        
        if result:
            # Salvar o modelo (a atribuicao das variaveis)
            model = g.get_model()
            with open(filename + ".model", "w") as f:
                f.write(" ".join(map(str, model)) + "\n")

if __name__ == "__main__":
    if len(sys.argv) > 1:
        files = sys.argv[1:]
    else:
        files = [
            "ramsey_3_3_v5.cnf",
            "ramsey_3_3_v6.cnf",
            "ramsey_4_4_v17.cnf",
            "ramsey_4_4_v18.cnf"
        ]
    print(">>> EXECUTANDO SOLVER SAT (Glucose4) <<<")
    for f in files:
        solve_cnf(f)
