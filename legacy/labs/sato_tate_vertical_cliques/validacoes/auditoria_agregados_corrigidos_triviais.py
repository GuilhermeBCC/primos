from dataclasses import dataclass


@dataclass(frozen=True)
class Case:
    p: int
    mod: int
    d4: int
    sum_positive_res: int
    all_positive_term_res: int
    n_all_positive_ordered: int
    source: str


CASES = [
    Case(
        p=61,
        mod=56,
        d4=10923024,
        sum_positive_res=0,
        all_positive_term_res=0,
        n_all_positive_ordered=0,
        source="contra_auditoria_p61_e7_e8.txt + ausencia all-positive S1-305",
    ),
    Case(
        p=73,
        mod=68,
        d4=23319240,
        sum_positive_res=0,
        all_positive_term_res=0,
        n_all_positive_ordered=0,
        source="classificacao_excecoes_agregados_e7.csv + S1-305",
    ),
    Case(
        p=89,
        mod=84,
        d4=53421480,
        sum_positive_res=0,
        all_positive_term_res=0,
        n_all_positive_ordered=0,
        source="classificacao_excecoes_agregados_e7.csv + S1-305",
    ),
    Case(
        p=97,
        mod=92,
        d4=76405080,
        sum_positive_res=8,
        all_positive_term_res=8,
        n_all_positive_ordered=1680,
        source="produto_global_primeiro_c4_nao_zero.csv",
    ),
]


def residue(value: int, mod: int) -> int:
    return value % mod


def classify(name: str, residues: list[int], formula_reason: str) -> str:
    closes = all(r == 0 for r in residues)
    nonzero = [r for r in residues if r != 0]
    if closes and "identidade" in formula_reason.lower():
        return "TAUTOLOGICO"
    if closes:
        return "FECHA_NO_GATE_MAS_EXIGE_PROVA"
    if nonzero:
        return "REFUTADO_NO_GATE"
    return "INCONCLUSIVO"


def main() -> None:
    print("[VALIDACAO]")
    print("hipotese: agregados corrigidos por |D4| e massa all-positive podem deixar residuo nao trivial")
    print("arquivo_teorico: teorias/auditoria_agregados_corrigidos_triviais_v1.md")
    print("arquivo_teste: validacoes/auditoria_agregados_corrigidos_triviais.py")
    print("entrada: dados auditados de p=61,73,89,97")
    print("criterio_sucesso: sobreviver ao gate sem virar identidade tautologica")
    print("nivel_rigor: R2 operacional/pivot")
    print()

    print("[GROUND_TRUTH_LOCAL]")
    for case in CASES:
        print(
            f"p={case.p} mod={case.mod} d4_res={residue(case.d4, case.mod)} "
            f"sum_positive_res={case.sum_positive_res} "
            f"all_positive_term_res={case.all_positive_term_res} "
            f"N_all_positive_ordered={case.n_all_positive_ordered}"
        )
    print()

    candidates = []

    # Candidato 1: remover apenas o termo de dominio. Isso transforma a soma positiva
    # no termo all-positive, logo falha assim que c4(Gamma_e)>0 em p=97.
    candidates.append(
        (
            "C1=sum_positive+|D4|",
            [
                residue(case.sum_positive_res + residue(case.d4, case.mod), case.mod)
                for case in CASES
            ],
            "remove dominio; resta massa all-positive",
        )
    )

    # Candidato 2: remover dominio e massa all-positive. Pela identidade
    # sum_positive = 2^14*N_all_positive - |D4|, isso zera por definicao.
    candidates.append(
        (
            "C2=sum_positive+|D4|-2^14*N_all_positive",
            [
                residue(
                    case.sum_positive_res
                    + residue(case.d4, case.mod)
                    - case.all_positive_term_res,
                    case.mod,
                )
                for case in CASES
            ],
            "identidade ponto a ponto do produto global",
        )
    )

    # Candidato 3: subtrair apenas a massa all-positive. Isso restaura -|D4|,
    # que fecha porque |D4|=(p-2)(p-3)(p-4)(p-5) contem o fator p-5.
    candidates.append(
        (
            "C3=sum_positive-2^14*N_all_positive",
            [
                residue(case.sum_positive_res - case.all_positive_term_res, case.mod)
                for case in CASES
            ],
            "identidade de dominio: resta -|D4|",
        )
    )

    print("[CANDIDATOS]")
    any_nontrivial = False
    for name, residues, reason in candidates:
        status = classify(name, residues, reason)
        if status == "FECHA_NO_GATE_MAS_EXIGE_PROVA":
            any_nontrivial = True
        joined = ",".join(str(r) for r in residues)
        print(f"{name}: residues[p=61,73,89,97]={joined}; status={status}; motivo={reason}")

    print()
    print("[RESUMO]")
    print(f"status_global: {'INCONCLUSIVO' if any_nontrivial else 'PIVOT'}")
    print("resultado_obtido: nenhum candidato corrigido obvio produz residuo nao trivial")
    print("limite_da_validacao: audita apenas agregados globais obvios derivados de sum_positive")
    print("proximo_passo: pivotar para decomposicao por estratos/graus nao globais, sem X_k/W_3")


if __name__ == "__main__":
    main()
