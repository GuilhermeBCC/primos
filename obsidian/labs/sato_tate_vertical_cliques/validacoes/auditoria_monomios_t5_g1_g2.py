#!/usr/bin/env python3
"""Auditoria da prova S_253 = S_255 = T5 (orbitas G1/G2 do bloco T5).

Alvos (teorias/prova_monomios_t5_g1_g2_v1.md):

  Lema T(ii): a_{1/v} = chi(v) a_v para todo v != 0,1.
  Lema W:     sum chi(v(v-1)) a_v^2 = sum chi(v) a_v^2.
  Passo interno: para todo x != 0,1,
                 sum_w chi(w(w-1)(w-x)) = -a_x  e  sum_w chi(w(w-1)(x-w))^2 = p-3.
  Prop 1: S_253 (soma direta tripla restrita) = T5.
  Prop 2: S_255 (soma direta tripla restrita) = T5.

Independencia: recomputa tudo da definicao; soma direta tripla sem atalhos.
"""

from __future__ import annotations

PRIMES = [13, 17, 29, 37, 41, 53, 61, 73]


def chi_table(p: int) -> list[int]:
    qr = [0] * p
    for x in range(1, p):
        qr[(x * x) % p] = 1
    return [0] + [1 if qr[x] else -1 for x in range(1, p)]


def audit_prime(p: int) -> list[str]:
    chi = chi_table(p)
    falhas: list[str] = []
    inv = lambda x: pow(x, p - 2, p)

    av = [-sum(chi[(t * (t - 1) * (t - v)) % p] for t in range(p)) for v in range(p)]
    t5 = sum(chi[v] * av[v] * av[v] for v in range(2, p)) + p - 3

    # Lema T(ii)
    for v in range(2, p):
        if av[inv(v)] != chi[v] * av[v]:
            falhas.append(f"T(ii): a_(1/v) != chi(v)a_v em v={v}")
            break

    # Lema W
    sW1 = sum(chi[(v * (v - 1)) % p] * av[v] * av[v] for v in range(2, p))
    sW2 = sum(chi[v] * av[v] * av[v] for v in range(2, p))
    if sW1 != sW2:
        falhas.append(f"W: {sW1} != {sW2}")

    # passos internos
    for x in range(2, p):
        sf = sum(chi[(w * (w - 1) * (w - x)) % p] for w in range(p))
        sf2 = sum(chi[(w * (w - 1) * (x - w)) % p] ** 2 for w in range(p))
        if sf != -av[x]:
            falhas.append(f"passo: sum f != -a_x em x={x}")
            break
        if sf2 != p - 3:
            falhas.append(f"passo: sum f^2 = {sf2} != p-3 em x={x}")
            break

    # Props 1 e 2 por soma direta tripla restrita
    s253 = 0
    s255 = 0
    for x in range(p):
        for y in range(p):
            for z in range(p):
                fs = (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)
                cs = [chi[f % p] for f in fs]
                if 0 in cs:
                    continue
                base = cs[2] * cs[3] * cs[4] * cs[5] * cs[6] * cs[7]
                s253 += cs[0] * base
                s255 += cs[0] * cs[1] * base
    if s253 != t5:
        falhas.append(f"P1: S_253 = {s253} != T5 = {t5}")
    if s255 != t5:
        falhas.append(f"P2: S_255 = {s255} != T5 = {t5}")

    return falhas


def run() -> int:
    print("[AUDITORIA_MONOMIOS_T5_G1_G2]")
    print("alvos: Lema T(ii) twist, Lema W troca de peso, passos internos, S_253=S_255=T5")
    print(f"entrada: p em {PRIMES}")
    print("nivel_rigor: auditoria R3 dos 9 monomios G1/G2")
    print()

    all_ok = True
    for p in PRIMES:
        falhas = audit_prime(p)
        ok = not falhas
        all_ok = all_ok and ok
        print(f"p={p:3d} status={'PASSOU' if ok else 'FALHOU'}"
              + ("" if ok else "\n  " + "\n  ".join(falhas)))

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("escopo: 9/15 monomios do bloco T5 provados individualmente iguais a T5(p)")
    print("limite: orbita G3 (6 monomios com y-z) segue pendente; rota via soma quartica")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
