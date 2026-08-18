#!/usr/bin/env python3
"""Auditoria dos momentos lineares de a_v e da involucao orbita2=orbita1.

Alvos (teorias/prova_momentos_lineares_av_v1.md):

  Lema 0: sum_x chi(Ax^2+Bx+C) = -chi(A) se disc != 0, (p-1)chi(A) se disc = 0.
  Lema B: sum_{v != 0,1} a_v = -2, com a_0 = a_1 = 1.
  Lema C: sum_{v != 0,1} chi(v) a_v = -2; sum chi(1-v) a_v = -2; a_{1-v} = a_v.
  Lema D: sum_{v != 0,1} chi(v(v-1)) a_v = -2u.
  Prop E: monomio_orbita2(x,y,z) = monomio_orbita1(1-x,1-y,1-z) termo a termo
          no dominio restrito, e somas iguais.
  Cor. F: montagem lemma-based das partes das orbitas 1 e 4:
          parte linear = -2-2u, borda = -2, representante = -4-2u.

Independencia: recalcula tudo a partir de chi e da definicao de a_v;
nao importa modulos anteriores. Lema 0 e testado exaustivamente em todos os
(A,B,C) com A != 0 para os primos pequenos da lista LEMMA0_PRIMES.
"""

from __future__ import annotations

from math import isqrt

PRIMES = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149, 157, 173, 181, 193, 197]
LEMMA0_PRIMES = [5, 13, 17, 29, 37, 41]
INVOLUTION_PRIMES = [13, 17, 29, 37, 41]


def chi_table(p: int) -> list[int]:
    qr = [0] * p
    for x in range(1, p):
        qr[(x * x) % p] = 1
    return [0] + [1 if qr[x] else -1 for x in range(1, p)]


def two_squares(p: int) -> tuple[int, int]:
    for a in range(1, isqrt(p) + 1, 2):
        b2 = p - a * a
        b = isqrt(b2)
        if b * b == b2 and b % 2 == 0:
            return a, b
    raise ValueError(f"sem representacao para p={p}")


def audit_prime(p: int) -> list[str]:
    chi = chi_table(p)
    falhas: list[str] = []
    a, b = two_squares(p)
    u = a * a - b * b

    # tabela a_v pela definicao
    av = [0] * p
    for v in range(p):
        av[v] = -sum(chi[(t * (t - 1) * (t - v)) % p] for t in range(p))

    # Lema B
    if av[0] != 1 or av[1] != 1:
        falhas.append(f"B: a_0={av[0]}, a_1={av[1]} != 1,1")
    if sum(av) != 0:
        falhas.append(f"B: sum_total a_v = {sum(av)} != 0")
    sB = sum(av[v] for v in range(2, p))
    if sB != -2:
        falhas.append(f"B: sum_(v!=0,1) a_v = {sB} != -2")

    # Lema C
    sC1 = sum(chi[v] * av[v] for v in range(2, p))
    sC2 = sum(chi[(1 - v) % p] * av[v] for v in range(2, p))
    if sC1 != -2:
        falhas.append(f"C: sum chi(v)a_v = {sC1} != -2")
    if sC2 != -2:
        falhas.append(f"C: sum chi(1-v)a_v = {sC2} != -2")
    for v in range(p):
        if av[(1 - v) % p] != av[v]:
            falhas.append(f"C: a_(1-v) != a_v em v={v}")
            break

    # Lema D
    sD = sum(chi[(v * (v - 1)) % p] * av[v] for v in range(2, p))
    if sD != -2 * u:
        falhas.append(f"D: sum chi(v(v-1))a_v = {sD} != -2u = {-2 * u}")

    # Corolario F - montagem lemma-based, recomputada do zero
    # Orbita 4: parte linear e borda
    lin4 = sum(chi[(v * (1 - v)) % p] * (1 + chi[(v * (1 - v)) % p]) * av[v] for v in range(2, p))
    bor4 = sum(chi[(v * (1 - v)) % p] * (1 + chi[(v - 1) % p]) for v in range(2, p))
    if lin4 != -2 - 2 * u:
        falhas.append(f"F: linear orbita4 = {lin4} != -2-2u = {-2 - 2 * u}")
    if bor4 != -2:
        falhas.append(f"F: borda orbita4 = {bor4} != -2")
    # Orbita 1: parte linear (colapsada em w) e borda
    lin1 = sum(chi[(w * (w - 1)) % p] * (1 + chi[(w - 1) % p]) * av[w] for w in range(2, p))
    inv = lambda x: pow(x, p - 2, p)
    lin1_vt = 0
    bor1 = 0
    for v in range(2, p):
        cv = chi[(v * (1 - v)) % p]
        avi = av[inv(v)]
        soma_t = 0
        for t in range(p):
            if t in (0, 1, v):
                continue
            soma_t += chi[(t * (1 - t)) % p]
            bor1 -= cv * chi[(t * (1 - t)) % p] * chi[(t * (1 - t) * (v - t)) % p]
        lin1_vt += cv * (-chi[v]) * avi * soma_t
    if lin1 != -2 - 2 * u:
        falhas.append(f"F: linear orbita1 (forma w) = {lin1} != -2-2u")
    if lin1_vt != -2 - 2 * u:
        falhas.append(f"F: linear orbita1 (forma v,t) = {lin1_vt} != -2-2u")
    if lin1 != lin1_vt:
        falhas.append(f"F: colapso w vs v,t divergiu: {lin1} != {lin1_vt}")
    if bor1 != -2:
        falhas.append(f"F: borda orbita1 = {bor1} != -2")
    if lin4 + bor4 != -4 - 2 * u or lin1_vt + bor1 != -4 - 2 * u:
        falhas.append("F: representante != -4-2u")

    return falhas


def audit_lemma0(p: int) -> list[str]:
    chi = chi_table(p)
    falhas = []
    for A in range(1, p):
        for B in range(p):
            for C in range(p):
                disc = (B * B - 4 * A * C) % p
                s = sum(chi[(A * x * x + B * x + C) % p] for x in range(p))
                expected = (p - 1) * chi[A] if disc == 0 else -chi[A]
                if s != expected:
                    falhas.append(f"L0: p={p} (A,B,C)=({A},{B},{C}) soma={s} esperado={expected}")
                    return falhas
    return falhas


def audit_involution(p: int) -> list[str]:
    chi = chi_table(p)
    falhas = []
    tot1 = tot2 = 0
    for x in range(p):
        for y in range(p):
            for z in range(p):
                fs = (x, x - 1, y, y - 1, z, z - 1, x - y, x - z, y - z)
                if any(f % p == 0 for f in fs):
                    continue
                m2 = chi[(x * (x - 1) * y * (y - 1) * (z - 1) * (x - y) * (x - z)) % p]
                xi, yi, zi = (1 - x) % p, (1 - y) % p, (1 - z) % p
                m1_at_img = chi[(xi * (xi - 1) * yi * (yi - 1) * zi * (xi - yi) * (xi - zi)) % p]
                if m2 != m1_at_img:
                    falhas.append(f"E: termo divergiu em p={p} (x,y,z)=({x},{y},{z})")
                    return falhas
                tot2 += m2
                tot1 += chi[(x * (x - 1) * y * (y - 1) * z * (x - y) * (x - z)) % p]
    if tot1 != tot2:
        falhas.append(f"E: totais divergiram em p={p}: orb1={tot1} orb2={tot2}")
    return falhas


def run() -> int:
    print("[AUDITORIA_MOMENTOS_LINEARES_AV]")
    print("alvos: Lema 0 (soma quadratica), Lemas B/C/D (momentos de a_v),")
    print("       Prop E (involucao orbita2=orbita1), Cor F (montagem -2-2u e -2)")
    print(f"entrada: lemas B/C/D/F em p={PRIMES}")
    print(f"         Lema 0 exaustivo em p={LEMMA0_PRIMES}; involucao em p={INVOLUTION_PRIMES}")
    print("nivel_rigor: auditoria R3 dos lemas isolados")
    print()

    all_ok = True
    for p in LEMMA0_PRIMES:
        falhas = audit_lemma0(p)
        ok = not falhas
        all_ok = all_ok and ok
        print(f"lema0 p={p:3d} (A,B,C) exaustivo status={'PASSOU' if ok else 'FALHOU'}"
              + ("" if ok else "\n  " + "\n  ".join(falhas)))
    print()
    for p in PRIMES:
        falhas = audit_prime(p)
        ok = not falhas
        all_ok = all_ok and ok
        a, b = two_squares(p)
        u = a * a - b * b
        print(f"lemasBCDF p={p:3d} u={u:5d} status={'PASSOU' if ok else 'FALHOU'}"
              + ("" if ok else "\n  " + "\n  ".join(falhas)))
    print()
    for p in INVOLUTION_PRIMES:
        falhas = audit_involution(p)
        ok = not falhas
        all_ok = all_ok and ok
        print(f"involucao p={p:3d} termo a termo status={'PASSOU' if ok else 'FALHOU'}"
              + ("" if ok else "\n  " + "\n  ".join(falhas)))

    print()
    print("[RESUMO]")
    print("status: PASSOU" if all_ok else "status: FALHOU")
    print("escopo: fecha as identidades auxiliares (ii)-(iv) das orbitas corretivas;")
    print("        a contabilidade formal completa das reparametrizacoes segue beta")
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(run())
