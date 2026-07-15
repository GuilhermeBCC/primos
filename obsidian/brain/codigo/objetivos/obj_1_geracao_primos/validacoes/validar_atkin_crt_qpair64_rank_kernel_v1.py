#!/usr/bin/env python3
"""
Valida rank/nucleo da transformacao qpair64 -> lane_mask sobre F2.

O dominio relevante para Atkin modulo 64 nao e 64*64 completo, mas os pares
de residuos quadraticos (x^2 mod 64, y^2 mod 64). Ainda assim o script mede
ambos os dominios para separar a algebra geral da parte atingivel.
"""

from __future__ import annotations

from dataclasses import dataclass
from itertools import combinations


WORD_BITS = 64


@dataclass(frozen=True)
class Form:
    form_id: int
    coeff: int
    sign: int

    def lane(self, x2_mod: int, y2_mod: int) -> int:
        return (self.coeff * x2_mod + self.sign * y2_mod) % WORD_BITS


FORMS = {
    1: Form(1, 4, 1),
    2: Form(2, 3, 1),
    3: Form(3, 3, -1),
}


@dataclass
class RankCase:
    name: str
    form_ids: tuple[int, ...]
    domain_size: int
    codomain_size: int
    rank: int
    nullity: int
    reachable_outputs: int
    compression_vs_qpair4096: float
    compression_vs_restricted_domain: float
    independent_outputs: list[str]
    kernel_examples: list[str]


def gf2_rank(rows: list[int]) -> tuple[int, list[int]]:
    basis: dict[int, int] = {}
    pivot_source_rows: list[int] = []

    for row_idx, original in enumerate(rows):
        value = original
        while value:
            pivot = value.bit_length() - 1
            if pivot not in basis:
                basis[pivot] = value
                pivot_source_rows.append(row_idx)
                break
            value ^= basis[pivot]

    return len(basis), pivot_source_rows


def output_rows(domain: list[tuple[int, int]], form_ids: tuple[int, ...]) -> tuple[list[int], list[str]]:
    rows = []
    labels = []
    for form_id in form_ids:
        form = FORMS[form_id]
        for lane in range(WORD_BITS):
            row = 0
            for col_idx, (x2_mod, y2_mod) in enumerate(domain):
                if form.lane(x2_mod, y2_mod) == lane:
                    row |= 1 << col_idx
            rows.append(row)
            labels.append(f"F{form_id}:lane{lane}")
    return rows, labels


def reachable_output_count(rows: list[int]) -> int:
    return sum(1 for row in rows if row)


def kernel_examples(domain: list[tuple[int, int]], form_ids: tuple[int, ...], max_examples: int = 5) -> list[str]:
    examples: list[str] = []
    for left, right in combinations(range(len(domain)), 2):
        if all(FORMS[form_id].lane(*domain[left]) == FORMS[form_id].lane(*domain[right]) for form_id in form_ids):
            examples.append(f"{domain[left]} xor {domain[right]}")
            if len(examples) >= max_examples:
                return examples
    return examples


def run_case(name: str, domain: list[tuple[int, int]], form_ids: tuple[int, ...]) -> RankCase:
    rows, labels = output_rows(domain, form_ids)
    rank, pivot_rows = gf2_rank(rows)
    codomain_size = len(form_ids) * WORD_BITS
    independent_outputs = [labels[idx] for idx in pivot_rows]
    return RankCase(
        name=name,
        form_ids=form_ids,
        domain_size=len(domain),
        codomain_size=codomain_size,
        rank=rank,
        nullity=len(domain) - rank,
        reachable_outputs=reachable_output_count(rows),
        compression_vs_qpair4096=rank / (WORD_BITS * WORD_BITS),
        compression_vs_restricted_domain=rank / max(1, len(domain)),
        independent_outputs=independent_outputs,
        kernel_examples=kernel_examples(domain, form_ids),
    )


def square_residue_domain() -> list[tuple[int, int]]:
    residues = sorted({(z * z) % WORD_BITS for z in range(WORD_BITS)})
    return [(x2, y2) for x2 in residues for y2 in residues]


def full_domain() -> list[tuple[int, int]]:
    return [(x2, y2) for x2 in range(WORD_BITS) for y2 in range(WORD_BITS)]


def print_case(case: RankCase) -> None:
    print(f"case: {case.name}")
    print(f"  forms: {case.form_ids}")
    print(f"  domain_size: {case.domain_size}")
    print(f"  codomain_size: {case.codomain_size}")
    print(f"  reachable_output_rows: {case.reachable_outputs}")
    print(f"  rank: {case.rank}")
    print(f"  nullity: {case.nullity}")
    print(f"  minimal_exact_linear_projection_bits: {case.rank}")
    print(f"  compression_vs_qpair4096: {case.compression_vs_qpair4096:.6f}")
    print(f"  compression_vs_domain: {case.compression_vs_restricted_domain:.6f}")
    print(f"  independent_outputs_count: {len(case.independent_outputs)}")
    print(f"  independent_outputs_prefix: {case.independent_outputs[:12]}")
    print(f"  kernel_examples: {case.kernel_examples}")


def main() -> int:
    domains = [
        ("full_64x64", full_domain()),
        ("quadratic_residue_12x12", square_residue_domain()),
    ]
    form_sets = [
        (1,),
        (2,),
        (3,),
        (2, 3),
        (1, 2, 3),
    ]

    cases = [run_case(f"{domain_name}_forms_{''.join(map(str, form_ids))}", domain, form_ids) for domain_name, domain in domains for form_ids in form_sets]

    print("[VALIDACAO]")
    print("hipotese: medir posto/nucleo de qpair64 -> lane_mask e procurar projecao menor exata")
    print("arquivo_teste: validar_atkin_crt_qpair64_rank_kernel_v1.py")
    print("entrada: dominio completo 64x64 e dominio de residuos quadraticos modulo 64")
    print(f"square_residue_count: {len({(z * z) % WORD_BITS for z in range(WORD_BITS)})}")
    print(f"square_residues: {sorted({(z * z) % WORD_BITS for z in range(WORD_BITS)})}")
    for case in cases:
        print_case(case)

    restricted = {case.form_ids: case for case in cases if case.name.startswith("quadratic_residue_12x12")}
    expected = {
        (1,): 25,
        (2,): 43,
        (3,): 33,
    }
    mismatches = sum(1 for form_ids, rank in expected.items() if restricted[form_ids].rank != rank)

    # Para uma transformacao linear, nenhuma projecao linear exata pode ter
    # menos bits que o rank. A propria imagem em uma base independente atinge
    # esse limite.
    has_exact_smaller_projection = all(case.rank < case.domain_size for case in restricted.values())
    ok = mismatches == 0 and has_exact_smaller_projection

    print(f"resultado_esperado: ranks individuais restritos {expected}; projecao minima = rank")
    print(
        "resultado_obtido: "
        f"mismatches={mismatches}; "
        f"forms23_rank={restricted[(2, 3)].rank}; "
        f"forms123_rank={restricted[(1, 2, 3)].rank}"
    )
    print(f"status: {'PASSOU' if ok else 'FALHOU'}")
    print("nivel_rigor: R3 para algebra linear finita; R1 para utilidade algoritmica")
    print(
        "observacoes: existe projecao linear exata muito menor que qpair64, "
        "mas ela e equivalente a computar uma base independente do lane_mask; "
        "o ganho algoritmico depende de gerar essa imagem sem enumerar eventos."
    )
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
