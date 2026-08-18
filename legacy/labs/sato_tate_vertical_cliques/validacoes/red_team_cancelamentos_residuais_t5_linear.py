from collections import defaultdict

from analise_classes_suporte_t5_linear import canonical_mask, eval_mask_on_signs, signs_for_edge_pattern
from validacao_expansao_caracteres_t5_linear import character_coefficients, mobius_edge_coefficients


PAIRS_TO_TEST = [
    (0x00B7, 0x03FF),
    (0x00BB, 0x00FF),
]


def build_groups():
    char_coeffs = character_coefficients(mobius_edge_coefficients())
    groups = defaultdict(list)
    for mask, coeff in enumerate(char_coeffs):
        if coeff:
            groups[canonical_mask(mask)].append((mask, coeff))
    return groups


def class_value_on_pattern(terms, edge_pattern):
    signs = signs_for_edge_pattern(edge_pattern)
    return sum(coeff * eval_mask_on_signs(mask, signs) for mask, coeff in terms)


def main():
    groups = build_groups()
    print("[VALIDACAO]")
    print("hipotese: os pares residuais da classificacao de T5_linear cancelam como funcoes booleanas dos 10 pares")
    print("arquivo_teorico: red_team/cancelamentos_residuais_t5_linear_red_team.md")
    print("arquivo_teste: validacoes/red_team_cancelamentos_residuais_t5_linear.py")
    print("entrada: todos os 2^10 padroes de arestas")
    print("nivel_rigor: R2")
    print("criterio_sucesso: para cada par residual, a soma das duas classes deve ser zero em todo padrao de arestas")
    print()

    failures = []
    for left, right in PAIRS_TO_TEST:
        pair_failures = []
        for edge_pattern in range(1 << 10):
            left_value = class_value_on_pattern(groups[left], edge_pattern)
            right_value = class_value_on_pattern(groups[right], edge_pattern)
            if left_value + right_value != 0:
                pair_failures.append((edge_pattern, left_value, right_value, left_value + right_value))
        print(
            "pair=({left:04x},{right:04x}) failures={n} status={status}".format(
                left=left,
                right=right,
                n=len(pair_failures),
                status="ok" if not pair_failures else "falhou",
            )
        )
        if pair_failures:
            print("  primeiras_falhas:", pair_failures[:5])
            failures.extend((left, right, item) for item in pair_failures)

    print()
    if failures:
        print(f"resultado_obtido: falhas={failures[:10]} total={len(failures)}")
        print("status: FALHOU")
        print("observacoes: o cancelamento residual nao e identidade booleana; pode depender de Paley.")
    else:
        print("resultado_obtido: os dois pares residuais cancelam exatamente em todos os 2^10 padroes de arestas.")
        print("status: PASSOU")
        print("observacoes: o cancelamento e algebrico no nivel da funcao booleana, antes de qualquer soma em Paley.")


if __name__ == "__main__":
    main()
