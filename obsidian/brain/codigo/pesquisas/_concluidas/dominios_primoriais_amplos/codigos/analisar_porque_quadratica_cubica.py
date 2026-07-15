#!/usr/bin/env python3
"""
Analisa a hipotese:
  "Elevacao Cubica descobre semiprimos e Elevacao Quadratica descobre primos"

O script separa tres leituras:
  1. Dominio intrinseco: r^2 e r^3 sem SPF, label primo vs composto.
  2. Dominio intrinseco: r^2 e r^3 sem SPF, label semiprimo vs composto 3+.
  3. Dominio misto: r^2 x SPF e r^3 x SPF, label semiprimo vs composto 3+.

Tambem mede a estrutura dos mapas de potencia em U_M:
  - quantidade de classes;
  - tamanho das fibras;
  - relacao de refinamento entre quadratico e cubico.

Uso:
  python3 analisar_porque_quadratica_cubica.py [LIMIT]

Padrao:
  LIMIT=10000000.
"""

from __future__ import annotations

from collections import Counter, defaultdict
from math import gcd, log2
from pathlib import Path
import sys

from analise_cruzada_quadratico_produto import omega_with_multiplicity, sieve_spf, units


ROOT = Path(__file__).resolve().parents[1]
RESULTS = ROOT / "resultados"
DEFAULT_LIMIT = 10_000_000
MODULES = (30, 210, 2310, 30030)
BEHAVIOR_MODULES = (30, 210, 2310)
MIN_TOTAL_SPF = {
    30: 5_000,
    210: 1_000,
    2310: 200,
}


def power_fibers(m: int, exponent: int) -> dict[int, list[int]]:
    fibers: dict[int, list[int]] = defaultdict(list)
    for r in units(m):
        fibers[pow(r, exponent, m)].append(r)
    return dict(fibers)


def hist(values: list[int]) -> list[tuple[int, int]]:
    return sorted(Counter(values).items())


def entropy(counter: Counter) -> float:
    total = sum(counter.values())
    if total == 0:
        return 0.0
    return -sum((count / total) * log2(count / total) for count in counter.values())


def update_binary(counter: Counter, positive: bool, pos_key: str, neg_key: str) -> None:
    counter["total"] += 1
    if positive:
        counter[pos_key] += 1
    else:
        counter[neg_key] += 1


def share(counter: Counter, pos_key: str) -> float:
    return counter[pos_key] / counter["total"] if counter["total"] else 0.0


def spread_by_class(counter_by_class: dict[object, Counter], pos_key: str, min_total: int = 1) -> dict[str, object]:
    rows = []
    for key, counter in counter_by_class.items():
        if counter["total"] < min_total:
            continue
        rows.append((key, counter["total"], share(counter, pos_key)))
    if not rows:
        return {
            "classes": 0,
            "min": 0.0,
            "max": 0.0,
            "spread": 0.0,
            "top": [],
            "bottom": [],
        }
    ordered = sorted(rows, key=lambda row: row[2])
    return {
        "classes": len(rows),
        "min": ordered[0][2],
        "max": ordered[-1][2],
        "spread": ordered[-1][2] - ordered[0][2],
        "top": list(reversed(ordered[-5:])),
        "bottom": ordered[:5],
    }


def structural(m: int) -> dict[str, object]:
    u = units(m)
    q_fibers = power_fibers(m, 2)
    c_fibers = power_fibers(m, 3)

    q_to_c: dict[int, set[int]] = defaultdict(set)
    c_to_q: dict[int, set[int]] = defaultdict(set)
    for r in u:
        q = pow(r, 2, m)
        c = pow(r, 3, m)
        q_to_c[q].add(c)
        c_to_q[c].add(q)

    return {
        "m": m,
        "phi": len(u),
        "quadratic_classes": len(q_fibers),
        "cubic_classes": len(c_fibers),
        "quadratic_fibers": hist([len(v) for v in q_fibers.values()]),
        "cubic_fibers": hist([len(v) for v in c_fibers.values()]),
        "q_to_c": hist([len(v) for v in q_to_c.values()]),
        "c_to_q": hist([len(v) for v in c_to_q.values()]),
    }


def analyze_module(m: int, limit: int, spf: list[int], is_prime: list[bool]) -> dict[str, object]:
    unit_set = set(units(m))
    prime_q: dict[int, Counter] = defaultdict(Counter)
    prime_c: dict[int, Counter] = defaultdict(Counter)
    semiprime_q: dict[int, Counter] = defaultdict(Counter)
    semiprime_c: dict[int, Counter] = defaultdict(Counter)
    semiprime_q_spf: dict[tuple[int, int], Counter] = defaultdict(Counter)
    semiprime_c_spf: dict[tuple[int, int], Counter] = defaultdict(Counter)

    prime_global: Counter = Counter()
    comp_global: Counter = Counter()

    for n in range(2, limit + 1):
        r = n % m
        if r not in unit_set:
            continue
        q = pow(r, 2, m)
        c = pow(r, 3, m)
        if is_prime[n]:
            update_binary(prime_global, True, "prime", "composite")
            update_binary(prime_q[q], True, "prime", "composite")
            update_binary(prime_c[c], True, "prime", "composite")
            continue

        update_binary(prime_global, False, "prime", "composite")
        update_binary(prime_q[q], False, "prime", "composite")
        update_binary(prime_c[c], False, "prime", "composite")

        omega = omega_with_multiplicity(n, spf)
        is_semiprime = omega == 2
        update_binary(comp_global, is_semiprime, "semiprime", "composite_3plus")
        update_binary(semiprime_q[q], is_semiprime, "semiprime", "composite_3plus")
        update_binary(semiprime_c[c], is_semiprime, "semiprime", "composite_3plus")

        p_mod = spf[n] % m
        update_binary(semiprime_q_spf[(q, p_mod)], is_semiprime, "semiprime", "composite_3plus")
        update_binary(semiprime_c_spf[(c, p_mod)], is_semiprime, "semiprime", "composite_3plus")

    return {
        "m": m,
        "prime_baseline": share(prime_global, "prime"),
        "semiprime_baseline": share(comp_global, "semiprime"),
        "prime_quadratic": spread_by_class(prime_q, "prime"),
        "prime_cubic": spread_by_class(prime_c, "prime"),
        "semiprime_quadratic": spread_by_class(semiprime_q, "semiprime"),
        "semiprime_cubic": spread_by_class(semiprime_c, "semiprime"),
        "semiprime_quadratic_spf": spread_by_class(semiprime_q_spf, "semiprime", MIN_TOTAL_SPF[m]),
        "semiprime_cubic_spf": spread_by_class(semiprime_c_spf, "semiprime", MIN_TOTAL_SPF[m]),
        "q_spf_entropy": entropy(Counter({k: v["total"] for k, v in semiprime_q_spf.items()})),
        "c_spf_entropy": entropy(Counter({k: v["total"] for k, v in semiprime_c_spf.items()})),
    }


def format_spread(obj: dict[str, object]) -> str:
    return f"{obj['min']:.6f}/{obj['max']:.6f}/{obj['spread']:.6f}"


def markdown(limit: int, structures: list[dict[str, object]], analyses: list[dict[str, object]]) -> str:
    lines: list[str] = []
    lines.append("# Por que Quadrática e Cúbica se Comportam Diferente")
    lines.append("")
    lines.append("> Autoria da pesquisa: Guilherme Farias Lima.")
    lines.append("> Validação: `../codigos/analisar_porque_quadratica_cubica.py`")
    lines.append("")
    lines.append("---")
    lines.append("")
    lines.append("## Hipótese testada")
    lines.append("")
    lines.append("Hipótese verbal:")
    lines.append("")
    lines.append("> A Elevação Cúbica descobre semiprimos e a Elevação Quadrática descobre primos.")
    lines.append("")
    lines.append("Esta validação separa três leituras:")
    lines.append("")
    lines.append("1. Quadrática/Cúbica sem `SPF`, medindo `primo` vs `composto`.")
    lines.append("2. Quadrática/Cúbica sem `SPF`, medindo `semiprimo` vs `composto 3+`.")
    lines.append("3. Quadrática/Cúbica com `SPF`, medindo `semiprimo` vs `composto 3+`.")
    lines.append("")
    lines.append(f"- Limite analisado: `{limit}`")
    lines.append("")

    lines.append("## Estrutura dos mapas")
    lines.append("")
    lines.append("| M | phi(M) | classes q=r² | fibras q | classes c=r³ | fibras c | q -> c | c -> q |")
    lines.append("|---:|---:|---:|---|---:|---|---|---|")
    for s in structures:
        lines.append(
            f"| {s['m']} | {s['phi']} | {s['quadratic_classes']} | {s['quadratic_fibers']} | "
            f"{s['cubic_classes']} | {s['cubic_fibers']} | {s['q_to_c']} | {s['c_to_q']} |"
        )
    lines.append("")

    lines.append("## Resultado comportamental")
    lines.append("")
    lines.append("| M | baseline primos | primos por q min/max/spread | primos por c min/max/spread | baseline semiprimos | semiprimos por q | semiprimos por c | semiprimos por q×SPF | semiprimos por c×SPF |")
    lines.append("|---:|---:|---|---|---:|---|---|---|---|")
    for a in analyses:
        lines.append(
            f"| {a['m']} | {a['prime_baseline']:.6f} | {format_spread(a['prime_quadratic'])} | "
            f"{format_spread(a['prime_cubic'])} | {a['semiprime_baseline']:.6f} | "
            f"{format_spread(a['semiprime_quadratic'])} | {format_spread(a['semiprime_cubic'])} | "
            f"{format_spread(a['semiprime_quadratic_spf'])} | {format_spread(a['semiprime_cubic_spf'])} |"
        )
    lines.append("")

    lines.append("## Leitura")
    lines.append("")
    lines.append("- A leitura literal da hipótese não é sustentada para primos: sem `SPF`, a Quadrática não separa primos de compostos de forma forte; ela mostra simetria.")
    lines.append("- Para semiprimos, a Cúbica isolada também separa pouco. O sinal forte aparece quando a classe cúbica é condicionada por `SPF`.")
    lines.append("- Em `M=210`, o mapa quadrático comprime `48` casas em `6` classes, enquanto o cúbico comprime em `16` classes. A Quadrática agrega mais resíduos por classe, então reduz ruído e fortalece o sinal quando cruzada com `SPF`.")
    lines.append("- O mapa cúbico cria uma organização mais fina ligada a simetrias de ordem `3`; isso ajuda semiprimos em `M=210`, mas fragmenta mais que a Quadrática.")
    lines.append("- Em `M=30`, o cubo é uma permutação das casas coprimas, então não cria uma compressão nova.")
    lines.append("- Em `M=2310`, a Cúbica fragmenta muito para `10M`, e o sinal positivo fica fraco sob threshold de suporte.")
    lines.append("")
    lines.append("## Formulação corrigida")
    lines.append("")
    lines.append("A formulação sustentada pelos dados atuais é:")
    lines.append("")
    lines.append("> A Quadrática organiza melhor o domínio misto `classe × SPF` em `M=210`; a Cúbica cria uma organização auxiliar útil para semiprimos, mas menos estável que a Quadrática. Para primos sem fatoração, ambas revelam simetria, não seleção forte.")
    lines.append("")
    lines.append("## Próxima ação")
    lines.append("")
    lines.append("Decompor `M210 quadratico_spf`: medir quanto do ganho vem das 6 classes quadráticas e quanto vem das famílias `SPF mod 210`.")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    limit = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_LIMIT
    spf, is_prime = sieve_spf(limit)
    structures = [structural(m) for m in MODULES]
    analyses = [analyze_module(m, limit, spf, is_prime) for m in BEHAVIOR_MODULES]
    report = markdown(limit, structures, analyses)
    out = RESULTS / f"porque_quadratica_cubica_N{limit}_2026-05-08.md"
    out.write_text(report, encoding="utf-8")
    print(f"Relatorio gerado: {out}")
    print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
