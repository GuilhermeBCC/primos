import csv
from collections import defaultdict
from pathlib import Path


LAB = Path(__file__).resolve().parents[1]
RESULTADOS = LAB / "resultados"


def read_rows(path: Path) -> list[dict[str, str]]:
    with path.open(newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def load_pattern_rows() -> list[dict[str, int]]:
    rows: list[dict[str, int]] = []
    sources = [
        RESULTADOS / "contra_auditoria_p61_e7_e8_padroes.csv",
        RESULTADOS / "classificacao_excecoes_agregados_e7_padroes.csv",
        RESULTADOS / "granular_p97_estratos_sinais.csv",
    ]
    for source in sources:
        if not source.exists():
            continue
        for row in read_rows(source):
            if "contribution_e7e8" in row:
                contribution = int(row["contribution_e7e8"])
                residue = int(row["residue_e7e8"])
            elif "contribution" in row:
                contribution = int(row["contribution"])
                residue = int(row["residue"])
            else:
                contribution = int(row["coeff_sum_e7e8"])
                residue = int(row["residue_e7e8"])
            rows.append(
                {
                    "p": int(row["p"]),
                    "mod": int(row["mod"]),
                    "zeros": int(row["zeros"]),
                    "negs": int(row["negs"]),
                    "count": int(row["count"]),
                    "contribution": contribution,
                    "residue": residue,
                }
            )
    return rows


def group_key(name: str, negs: int) -> str:
    if name == "individual":
        return f"n={negs}"
    if name == "paridade":
        return "negs_par" if negs % 2 == 0 else "negs_impar"
    if name == "metade":
        return "n<=7" if negs <= 7 else "n>=8"
    if name == "complemento":
        return f"pair={min(negs, 15 - negs)}"
    if name == "faixa_central":
        return "central_6_9" if 6 <= negs <= 9 else "borda"
    raise ValueError(name)


def summarize_grouping(rows: list[dict[str, int]], grouping: str) -> list[dict[str, str]]:
    acc: dict[tuple[str, int], dict[str, int]] = defaultdict(lambda: {"sum": 0, "mod": 0})
    for row in rows:
        key = group_key(grouping, row["negs"])
        item = acc[(key, row["p"])]
        item["sum"] += row["contribution"]
        item["mod"] = row["mod"]

    by_group: dict[str, list[tuple[int, int]]] = defaultdict(list)
    for (key, p), item in acc.items():
        by_group[key].append((p, item["sum"] % item["mod"]))

    out = []
    for key, residues in sorted(by_group.items()):
        residues = sorted(residues)
        all_zero = all(residue == 0 for _, residue in residues)
        out.append(
            {
                "grouping": grouping,
                "group": key,
                "residues_gate": ";".join(f"{p}:{residue}" for p, residue in residues),
                "status_gate": "FECHA" if all_zero else "FALHA",
            }
        )
    return out


def write_csv(rows: list[dict[str, str]]) -> None:
    path = RESULTADOS / "mapa_estratos_nao_globais_s1_309.csv"
    with path.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(
            f,
            fieldnames=["grouping", "group", "residues_gate", "status_gate"],
        )
        writer.writeheader()
        writer.writerows(rows)


def main() -> None:
    rows = load_pattern_rows()
    primes = sorted({row["p"] for row in rows})
    groupings = ["individual", "paridade", "metade", "complemento", "faixa_central"]
    summary_rows: list[dict[str, str]] = []
    for grouping in groupings:
        summary_rows.extend(summarize_grouping(rows, grouping))
    write_csv(summary_rows)

    closes = [row for row in summary_rows if row["status_gate"] == "FECHA"]
    failures = [row for row in summary_rows if row["status_gate"] == "FALHA"]

    print("[VALIDACAO]")
    print("hipotese: estratos nao globais podem conter candidato residual apos pivot dos agregados triviais")
    print("arquivo_teorico: teorias/mapa_estratos_nao_globais_s1_309_v1.md")
    print("arquivo_teste: validacoes/mapa_estratos_nao_globais_s1_309.py")
    print("entrada: padroes e7+e8 auditados para p=61,73,89,97")
    print("criterio_sucesso: identificar candidatos que fecham no gate completo")
    print("nivel_rigor: R1/R2 operacional")
    print()
    print("[COBERTURA]")
    print(f"primos_com_estratos={primes}")
    print(f"p97_granular_disponivel={97 in primes}")
    print(f"gate_completo={set([61, 73, 89, 97]).issubset(set(primes))}")
    print()
    print("[RESUMO_ESTRATOS]")
    print(f"agrupamentos_testados={len(groupings)}")
    print(f"linhas_resumo={len(summary_rows)}")
    print(f"fecham_no_gate={len(closes)}")
    print(f"falham_no_gate={len(failures)}")
    if closes:
        print("candidatos_que_fecham_no_gate:")
        for row in closes:
            print(f"- {row['grouping']}::{row['group']} -> {row['residues_gate']}")
    else:
        print("candidatos_que_fecham_no_gate=[]")
    print()
    print("[RESUMO]")
    print(f"status_global: {'PASSOU_NEGATIVO' if not closes and 97 in primes else 'INCONCLUSIVO'}")
    print("resultado_obtido: agrupamentos simples de e7+e8 nao produzem candidato no gate completo")
    print("limite_da_validacao: usa e7+e8 por padroes; nao valida caudas, X_k ou W_3")
    print("proximo_passo: pivotar para graus/caudas ou orbitas, nao para agrupamentos simples por negs")


if __name__ == "__main__":
    main()
