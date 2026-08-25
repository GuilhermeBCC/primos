#!/usr/bin/env python3
"""S1-311 (T-050): graus individuais 7..14 e caudas 8..14 no gate completo.

Reusa, sem alterar:
  - o criterio de gate congelado em
    arquivos/.../validacoes/mapa_estratos_nao_globais_s1_309.py
    (somar contribuicao por estrato dentro do agrupamento, reduzir mod (p-5)
     em cada primo, FECHA sse todos os residuos sao zero);
  - os 5 agrupamentos pre-registrados no mesmo arquivo (group_key);
  - a forma fechada elementary_coeff(nonzero, negs, degree) congelada em
    arquivos/.../validacoes/contra_auditoria_p61_e7_e8.py.

Entrada: as tres CSVs congeladas do bundle. Nada e reenumerado (rota "forma fechada").
Saida: apenas dentro de outbox/.
"""
from __future__ import annotations

import csv
import random
import statistics
from collections import defaultdict
from math import comb
from pathlib import Path

OUTBOX = Path(__file__).resolve().parents[1]
ARQ = OUTBOX.parent / "bundle" / "arquivos" / "obsidian" / "labs" / "sato_tate_vertical_cliques"
RES = ARQ / "resultados"
TAB = OUTBOX / "tabelas"

NFACTORS = 14
PRIMES_GATE = [61, 73, 89, 97]

SOURCES = [
    RES / "contra_auditoria_p61_e7_e8_padroes.csv",
    RES / "classificacao_excecoes_agregados_e7_padroes.csv",
    RES / "granular_p97_estratos_sinais.csv",
]


# ---------------------------------------------------------------- congelado
def elementary_coeff(nonzero: int, negs: int, degree: int) -> int:
    """Verbatim de contra_auditoria_p61_e7_e8.py."""
    positives = nonzero - negs
    total = 0
    for j in range(max(0, degree - positives), min(negs, degree) + 1):
        total += (-1) ** j * comb(negs, j) * comb(positives, degree - j)
    return total


def group_key(name: str, negs: int) -> str:
    """Verbatim de mapa_estratos_nao_globais_s1_309.py."""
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


GROUPINGS = ["individual", "paridade", "metade", "complemento", "faixa_central"]


# ------------------------------------------------------------------ leitura
def load_strata():
    rows = []
    for src in SOURCES:
        with src.open(newline="", encoding="utf-8") as f:
            for row in csv.DictReader(f):
                rows.append(
                    {
                        "p": int(row["p"]),
                        "mod": int(row["mod"]),
                        "zeros": int(row["zeros"]),
                        "negs": int(row["negs"]),
                        "count": int(row["count"]),
                    }
                )
    return rows


# ------------------------------------------- verificacao contra o congelado
def check_ground_truth(strata):
    """Reproduz colunas congeladas a partir da forma fechada. Falhou aqui,
    nenhum numero abaixo vale."""
    out = []
    div = 0
    checked = 0

    def cf(n, d):
        return elementary_coeff(NFACTORS, n, d)

    with (RES / "contra_auditoria_p61_e7_e8_padroes.csv").open(encoding="utf-8", newline="") as f:
        for r in csv.DictReader(f):
            n, c, m = int(r["negs"]), int(r["count"]), int(r["mod"])
            pairs = (
                ("coeff_e7", cf(n, 7)),
                ("coeff_e8", cf(n, 8)),
                ("coeff_e7_e8", cf(n, 7) + cf(n, 8)),
                ("contribution_e7e8", c * (cf(n, 7) + cf(n, 8))),
                ("residue_e7e8", (c * (cf(n, 7) + cf(n, 8))) % m),
            )
            for col, val in pairs:
                checked += 1
                if int(r[col]) != val:
                    div += 1
                    out.append(f"DIVERGE p=61 negs={n} {col}: csv={r[col]} forma_fechada={val}")

    with (RES / "classificacao_excecoes_agregados_e7_padroes.csv").open(encoding="utf-8", newline="") as f:
        for r in csv.DictReader(f):
            n, c, m = int(r["negs"]), int(r["count"]), int(r["mod"])
            pairs = (
                ("coeff_e7_e8", cf(n, 7) + cf(n, 8)),
                ("contribution_e7e8", c * (cf(n, 7) + cf(n, 8))),
                ("residue_e7e8", (c * (cf(n, 7) + cf(n, 8))) % m),
            )
            for col, val in pairs:
                checked += 1
                if int(r[col]) != val:
                    div += 1
                    out.append(f"DIVERGE p={r['p']} negs={n} {col}: csv={r[col]} forma_fechada={val}")

    with (RES / "granular_p97_estratos_sinais.csv").open(encoding="utf-8", newline="") as f:
        for r in csv.DictReader(f):
            n, c, m = int(r["negs"]), int(r["count"]), int(r["mod"])
            pairs = (
                ("coeff_sum_e7", c * cf(n, 7)),
                ("coeff_sum_e8", c * cf(n, 8)),
                ("coeff_sum_e7e8", c * (cf(n, 7) + cf(n, 8))),
                ("residue_e7", (c * cf(n, 7)) % m),
                ("residue_e8", (c * cf(n, 8)) % m),
                ("residue_e7e8", (c * (cf(n, 7) + cf(n, 8))) % m),
            )
            for col, val in pairs:
                checked += 1
                if int(r[col]) != val:
                    div += 1
                    out.append(f"DIVERGE p=97 negs={n} {col}: csv={r[col]} forma_fechada={val}")

    out.insert(0, f"celulas_conferidas={checked} divergencias={div}")

    tot = defaultdict(int)
    for s in strata:
        tot[s["p"]] += s["count"]
    for p in PRIMES_GATE:
        exp = (p - 2) * (p - 3) * (p - 4) * (p - 5)
        ok = tot[p] == exp
        if not ok:
            div += 1
        out.append(f"|D4| p={p}: soma_counts={tot[p]} esperado={exp} ok={ok}")

    return out, div


# ------------------------------------------------------------- especificacoes
def spec_coeff(n, spec):
    """Coeficiente do estrato negs=n sob a especificacao de grau."""
    kind, k = spec.split("_")
    k = int(k)
    if kind == "E":
        return elementary_coeff(NFACTORS, n, k)
    if kind == "T":
        return sum(elementary_coeff(NFACTORS, n, d) for d in range(k, NFACTORS + 1))
    raise ValueError(spec)


SPECS = [f"E_{d}" for d in range(7, 15)] + [f"T_{s}" for s in range(7, 15)]


# ------------------------------------------------------------------- o gate
def run_gate(strata, spec):
    """Criterio congelado de mapa_estratos_nao_globais_s1_309.py, com a
    contribuicao trocada de e7+e8 para `spec`."""
    out = []
    for grouping in GROUPINGS:
        acc = defaultdict(lambda: {"sum": 0, "mod": 0})
        for row in strata:
            key = group_key(grouping, row["negs"])
            item = acc[(key, row["p"])]
            item["sum"] += row["count"] * spec_coeff(row["negs"], spec)
            item["mod"] = row["mod"]
        by_group = defaultdict(list)
        for (key, p), item in acc.items():
            by_group[key].append((p, item["sum"] % item["mod"], item["sum"]))
        for key, res in sorted(by_group.items()):
            res = sorted(res)
            out.append(
                {
                    "spec": spec,
                    "grouping": grouping,
                    "group": key,
                    "primos": [p for p, _, _ in res],
                    "residues_gate": ";".join(f"{p}:{r}" for p, r, _ in res),
                    "somas": {p: s for p, _, s in res},
                    "status_gate": "FECHA" if all(r == 0 for _, r, _ in res) else "FALHA",
                    "quatro_primos": [p for p, _, _ in res] == PRIMES_GATE,
                }
            )
    return out


def strata_negs_by_group(strata, grouping, key):
    return {r["negs"] for r in strata if group_key(grouping, r["negs"]) == key}


def materializa_vazios(strata):
    """Materializa com count=0 os estratos (p, negs) ausentes das tabelas.

    O gate congelado ignora estrato ausente, e por isso um grupo que so existe
    num primo e julgado com UM residuo. Materializando, o grupo passa a existir
    nos quatro primos -- mas com soma vazia onde a massa e zero. As duas
    leituras sao reportadas lado a lado; a diferenca entre elas e o achado.
    Verificado pelo controle de reenumeracao: a ausencia e massa zero real,
    nao linha perdida (outbox/tabelas/saida_controle_counts.txt).
    """
    mods = {r["p"]: r["mod"] for r in strata}
    tem = {(r["p"], r["negs"]) for r in strata}
    out = list(strata)
    for p in PRIMES_GATE:
        for n in range(NFACTORS + 1):
            if (p, n) not in tem:
                out.append({"p": p, "mod": mods[p], "zeros": 0, "negs": n, "count": 0})
    return out


def massa_do_grupo(strata, grouping, key, p):
    return sum(r["count"] for r in strata
               if r["p"] == p and group_key(grouping, r["negs"]) == key)


# ------------------------------------------------------- nulo de emparelhamento
def null_permutation(strata, specs, seeds):
    """Permuta a coluna `count` entre estratos, dentro de cada primo.
    Preserva |D4| por primo e a forma fechada dos coeficientes."""
    by_p = defaultdict(list)
    for r in strata:
        by_p[r["p"]].append(r)
    per_seed_close = []
    per_seed_close_4p = []
    for seed in range(seeds):
        rng = random.Random(1000 + seed)
        perm = []
        for p, rows in by_p.items():
            counts = [r["count"] for r in rows]
            rng.shuffle(counts)
            for r, c in zip(rows, counts):
                perm.append(dict(r, count=c))
        nclose = 0
        nclose4 = 0
        for spec in specs:
            for res in run_gate(perm, spec):
                if res["status_gate"] == "FECHA":
                    nclose += 1
                    if res["quatro_primos"]:
                        nclose4 += 1
        per_seed_close.append(nclose)
        per_seed_close_4p.append(nclose4)
    return per_seed_close, per_seed_close_4p


def stats(xs):
    m = statistics.mean(xs)
    s = statistics.pstdev(xs) if len(xs) > 1 else 0.0
    return f"{m:.3f} +/- {s:.3f} (min={min(xs)}, max={max(xs)}, M={len(xs)})"


# --------------------------------------------------------------------- main
def main():
    TAB.mkdir(parents=True, exist_ok=True)
    strata = load_strata()

    print("[GROUND_TRUTH] forma fechada x colunas congeladas")
    gt_lines, gt_div = check_ground_truth(strata)
    for line in gt_lines:
        print("  " + line)
    if gt_div:
        print("  STATUS=FALHOU -- nenhum resultado abaixo vale")
        return 1
    print("  STATUS=OK")
    print()

    print("[REPRODUCAO_S1_309] gate e7+e8 refeito pela rota da forma fechada")
    baseline = {}
    for grouping in GROUPINGS:
        acc = defaultdict(lambda: {"sum": 0, "mod": 0})
        for row in strata:
            key = group_key(grouping, row["negs"])
            it = acc[(key, row["p"])]
            it["sum"] += row["count"] * (
                elementary_coeff(NFACTORS, row["negs"], 7)
                + elementary_coeff(NFACTORS, row["negs"], 8)
            )
            it["mod"] = row["mod"]
        by_group = defaultdict(list)
        for (key, p), it in acc.items():
            by_group[key].append((p, it["sum"] % it["mod"]))
        for key, res in sorted(by_group.items()):
            res = sorted(res)
            baseline[(grouping, key)] = (
                ";".join(f"{p}:{r}" for p, r in res),
                "FECHA" if all(r == 0 for _, r in res) else "FALHA",
            )
    froz = {}
    with (RES / "mapa_estratos_nao_globais_s1_309.csv").open(encoding="utf-8", newline="") as f:
        for r in csv.DictReader(f):
            froz[(r["grouping"], r["group"])] = (r["residues_gate"], r["status_gate"])
    mism = [k for k in froz if baseline.get(k) != froz[k]]
    print(f"  linhas_congeladas={len(froz)} linhas_reproduzidas={len(baseline)} divergencias={len(mism)}")
    for k in mism:
        print(f"  DIVERGE {k}: congelado={froz[k]} reproduzido={baseline.get(k)}")
    if mism or len(froz) != len(baseline):
        print("  STATUS=FALHOU")
        return 1
    print(f"  STATUS=OK ({len(froz)}/{len(froz)})")
    print()

    print("[BATERIA] 5 agrupamentos pre-registrados x especificacoes de grau")
    grupos = sorted({(g, k) for g in GROUPINGS for k in
                     {group_key(g, r["negs"]) for r in strata}})
    print(f"  agrupamentos={len(GROUPINGS)} grupos_distintos={len(grupos)}")
    print(f"  specs_graus_individuais={[s for s in SPECS if s.startswith('E_')]}")
    print(f"  specs_caudas={[s for s in SPECS if s.startswith('T_')]}")
    dup = [s for s in SPECS if s.startswith("T_") and
           all(spec_coeff(n, s) == spec_coeff(n, "E_" + s.split("_")[1]) for n in range(15))]
    print(f"  specs_redundantes (cauda identica a grau individual)={dup}")
    print(f"  specs_declarados={len(SPECS)} specs_distintos={len(SPECS) - len(dup)}")
    print()

    all_rows = []
    for spec in SPECS:
        all_rows.extend(run_gate(strata, spec))

    testados = len(all_rows)
    testados_distintos = len([r for r in all_rows if r["spec"] not in dup])
    fecham = [r for r in all_rows if r["status_gate"] == "FECHA"]
    fecham4 = [r for r in fecham if r["quatro_primos"]]

    print("[MULTIPLICIDADE]")
    print(f"  candidatos_ao_gate={testados} (= {len(SPECS)} specs x {len(grupos)} grupos)")
    print(f"  candidatos_ao_gate_sem_specs_redundantes={testados_distintos}")
    print(f"  fecham_no_gate_congelado={len(fecham)}")
    print(f"  fecham_nos_QUATRO_primos={len(fecham4)}")
    print()

    with (TAB / "gate_graus_caudas_s1_311.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["spec", "grouping", "group", "primos_presentes",
                                          "residues_gate", "status_gate", "quatro_primos"])
        w.writeheader()
        for r in all_rows:
            w.writerow({"spec": r["spec"], "grouping": r["grouping"], "group": r["group"],
                        "primos_presentes": len(r["primos"]), "residues_gate": r["residues_gate"],
                        "status_gate": r["status_gate"], "quatro_primos": r["quatro_primos"]})

    print("[FECHAMENTOS]")
    if not fecham:
        print("  candidatos_que_fecham=[]")
    for r in fecham:
        negs = sorted(strata_negs_by_group(strata, r["grouping"], r["group"]))
        dep_ap = 0 in negs
        ident = all(spec_coeff(n, r["spec"]) == 0 for n in negs)
        print(f"  - {r['spec']}::{r['grouping']}::{r['group']} -> {r['residues_gate']}"
              f" | quatro_primos={r['quatro_primos']}"
              f" | estratos_negs={negs}"
              f" | depende_all_positive={dep_ap}"
              f" | coeficientes_todos_zero={ident}"
              f" | somas={r['somas']}")
    print()

    print("[COBERTURA_POR_GRUPO] grupos ausentes em algum dos quatro primos")
    faltantes = {}
    for r in run_gate(strata, "E_7"):
        if not r["quatro_primos"]:
            faltantes[(r["grouping"], r["group"])] = r["primos"]
    for k, v in faltantes.items():
        print(f"  {k[0]}::{k[1]} presente so em p={v}")
    print(f"  grupos_incompletos={len(faltantes)} de {len(grupos)}")
    print()

    print("[ESTRATO_ALL_POSITIVE] (zeros=0, negs=0)")
    for p in PRIMES_GATE:
        c = [r["count"] for r in strata if r["p"] == p and r["negs"] == 0]
        print(f"  p={p}: {'count=' + str(c[0]) if c else 'estrato AUSENTE da tabela congelada'}")
    print()

    print("[ZEROS] distribuicao da coluna zeros nas tabelas congeladas")
    zs = defaultdict(int)
    for r in strata:
        zs[r["zeros"]] += 1
    print(f"  zeros -> linhas: {dict(zs)}")
    print()

    print("[GATE_VARIANTE_MATERIALIZADA] estratos ausentes entram com count=0")
    strata_m = materializa_vazios(strata)
    rows_m = []
    for spec in SPECS:
        rows_m.extend(run_gate(strata_m, spec))
    fecham_m = [r for r in rows_m if r["status_gate"] == "FECHA"]
    fecham_m4 = [r for r in fecham_m if r["quatro_primos"]]
    print(f"  candidatos_ao_gate={len(rows_m)}")
    print(f"  fecham_nos_quatro_primos={len(fecham_m4)}")
    novos = {(r["spec"], r["grouping"], r["group"]) for r in fecham_m4} - {
        (r["spec"], r["grouping"], r["group"]) for r in fecham4}
    print(f"  fechamentos_que_so_existem_nesta_variante={sorted(novos)}")
    for r in fecham_m4:
        if (r["spec"], r["grouping"], r["group"]) not in novos:
            continue
        vazios = [p for p in PRIMES_GATE if massa_do_grupo(strata_m, r["grouping"], r["group"], p) == 0]
        print(f"  - {r['spec']}::{r['grouping']}::{r['group']}: somas={r['somas']}"
              f" | primos_com_soma_VAZIA(massa=0)={vazios}"
              f" | primos_com_cancelamento_real={[p for p in PRIMES_GATE if p not in vazios]}")
    print()

    print("[NULO_1_EMPARELHAMENTO] permuta `count` entre estratos, dentro de cada primo")
    per_seed, per_seed4 = null_permutation(strata, SPECS, seeds=200)
    print("  permutacoes=200 (piso exigido: 20)")
    print(f"  fechamentos_por_permutacao (gate congelado): {stats(per_seed)}")
    print(f"  fechamentos_por_permutacao (exigindo os 4 primos): {stats(per_seed4)}")
    print(f"  permutacoes_com_ao_menos_1_fechamento_4p={sum(1 for x in per_seed4 if x > 0)}/200")
    print(f"  observado_real (gate congelado)={len(fecham)} ; observado_real (4 primos)={len(fecham4)}")
    print(f"  primeiras_20_seeds={per_seed[:20]}")
    print("  ATENCAO: com M=200 o percentil extremo resolvivel e 1-1/200 = p99.5")
    print()

    print("[NULO_2_IDENTIDADE_FORMAL] (anti-R-13) so se aplica a candidato que fecha")
    if not fecham:
        print("  nao aplicavel: nenhum candidato fechou; nao ha expressao em p para avaliar fora do gate")
    else:
        for r in fecham:
            negs = sorted(strata_negs_by_group(strata, r["grouping"], r["group"]))
            ident = all(spec_coeff(n, r["spec"]) == 0 for n in negs)
            marca = "IDENTIDADE FORMAL (colapso; S1-311 manda pivotar)" if ident else "requer avaliacao fora do gate"
            print(f"  - {r['spec']}::{r['grouping']}::{r['group']}: coeficientes_identicamente_zero={ident} -> {marca}")
            if ident:
                continue
            # decomposicao aritmetica do unico mecanismo restante
            for p, soma in r["somas"].items():
                m = p - 5
                print(f"      p={p} mod={m}: soma={soma} = "
                      + " + ".join(f"{massa_do_grupo(strata, r['grouping'], r['group'], p)}*"
                                   f"{spec_coeff(n, r['spec'])}"
                                   for n in sorted(strata_negs_by_group(strata, r["grouping"], r["group"]))))
                fator_m = [d for d in range(2, m + 1) if m % d == 0 and soma % d == 0]
                print(f"      divisores de mod={m} que dividem a soma: {fator_m}")
    print()

    print("[RESUMO]")
    print("  rota=forma_fechada (elementary_coeff), sem reenumerar D4")
    print(f"  candidatos_ao_gate={testados}")
    print(f"  fecham_nos_quatro_primos={len(fecham4)}")
    veredito_estagio = (
        "REPROVOU_GRAUS_E_CAUDAS" if not fecham4 else "HA_CANDIDATO(%d)" % len(fecham4)
    )
    print("  estagio: graus_e_caudas (gate congelado, antes dos controles)")
    print(f"  veredito_do_estagio_graus_e_caudas: {veredito_estagio}")
    print("  veredito_final_pos_anti_R13: NENHUM_SOBREVIVENTE"
          " -- fora deste estagio; ver nulo2_fora_do_gate.py e resultado.md secao 6.2")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
