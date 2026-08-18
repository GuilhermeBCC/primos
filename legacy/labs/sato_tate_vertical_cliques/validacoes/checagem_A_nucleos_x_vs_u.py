import re
from math import isqrt
from pathlib import Path


RESULT_FILE = Path(__file__).resolve().parents[1] / "resultados" / "red_team_decomposicao_nucleos_x_par_grande.txt"


def u_for_prime(p):
    for a in range(isqrt(p) + 1):
        b2 = p - a * a
        b = isqrt(b2)
        if b * b != b2:
            continue
        if a % 2 == 1 and b % 2 == 0:
            return a * a - b * b
        if b % 2 == 1 and a % 2 == 0:
            return b * b - a * a
    raise ValueError(f"sem representacao p=A^2+B^2 para p={p}")


def parsed_A_values():
    pattern = re.compile(r"p=\s*(\d+)\s+A=\s*(-?\d+)")
    values = []
    for line in RESULT_FILE.read_text(encoding="utf-8").splitlines():
        match = pattern.search(line)
        if match:
            values.append((int(match.group(1)), int(match.group(2))))
    return values


def main():
    print("[VALIDACAO]")
    print("hipotese: o residual comum A(p) dos nucleos x e igual a -6u(p)-12")
    print("arquivo_teorico: teorias/red_team_decomposicao_nucleos_x_par_grande_v1_beta.md")
    print("arquivo_teste: validacoes/checagem_A_nucleos_x_vs_u.py")
    print("entrada: valores A(p) salvos pelo red team dos nucleos x")
    print("criterio_sucesso: A(p)+6u(p)+12=0 para todos os primos do red team")
    print("nivel_rigor: R1 auxiliar; depende do resultado salvo do red team")
    print()

    failures = []
    for p, observed_A in parsed_A_values():
        u = u_for_prime(p)
        rel = observed_A + 6 * u + 12
        ok = rel == 0
        print(f"p={p:3d} A={observed_A:7d} u={u:5d} A_plus_6u_plus_12={rel:4d} ok={ok}")
        if not ok:
            failures.append((p, observed_A, u, rel))
    print()

    if failures:
        print(f"resultado_obtido: falhas={failures}")
        print("status: FALHOU")
    else:
        print("resultado_obtido: A(p)=-6u(p)-12 em todos os primos red-teamados")
        print("status: PASSOU_COMO_CHECAGEM_AUXILIAR")
    print("observacoes: proxima prova deve explicar A=-6u-12 e excepcional=48u+96")


if __name__ == "__main__":
    main()
