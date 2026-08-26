"""Driver do primos para o motor de grafo de solução.

Substitui o `_harness.py` do repositório de origem, que arrasta `fluxo/` (2,3 MB
de baseline e métricas) e o andaime dos treze experimentos. Aqui fica só o que
este repositório precisa, e fica sob o controle deste repositório.

    python motor.py <entrada.json> --saida <dir>

A ENTRADA é um JSON com `corpus`, `metodos`, `destino` e `criterio` — ver
`research/schemas/execucao.schema.md`. A SAÍDA é `resumo.json` mais o relatório
inteiro, que é gitignorado por ser regenerável.

O que este arquivo NÃO faz: julgar. Ele produz; quem integra é outro ator
(princípio 8 do MANIFESTO).
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
import subprocess
import sys
import tempfile

RAIZ = Path(__file__).resolve().parent
if str(RAIZ) not in sys.path:
    sys.path.insert(0, str(RAIZ))

from src import solution_graph as planejador  # noqa: E402
from src import discovery_harness as cli       # noqa: E402


# ---------------------------------------------------------------------------
# montagem
# ---------------------------------------------------------------------------

def metodo(mid: str, rotulo: str, pre: list, efeitos: list, evidencia: list,
           apaga: list | None = None) -> dict:
    """Um método declarado. ``evidencia`` é posicional e obrigatória.

    O motor recusa evidência vazia (`planning.methods[i].evidence cannot be
    empty`) — a regra 2 do protocolo era convenção escrita e nada a fiscalizava,
    até um corpus com zero citações produzir caminho verificado.
    """
    return {"id": mid, "label": rotulo, "procedure": f"aplicar {rotulo}",
            "preconditions": list(pre), "effects": list(efeitos),
            "delete_effects": list(apaga or []), "evidence": list(evidencia)}


def parametros(*pares: tuple) -> list:
    return [{"name": n, "value": v, "kind": "categorical",
             "unit": None, "tolerance": None} for n, v in pares]


def problema(enunciado: str, corpus: list, metodos: list, criterio: str,
             *, limites: dict | None = None) -> dict:
    return {
        "schema_version": "1.1",
        "problem": {"statement": enunciado, "success_criteria": [criterio]},
        "knowledge": {"claims": [{"statement": s} for s in corpus]},
        "discovery": {"analyzers": [{"type": "model", "model": "primos-offline"}]},
        "planning": {"model": "primos-offline", "methods": metodos,
                     "limits": limites or {"max_rounds": 12, "max_nodes": 400,
                                           "max_transitions": 4000,
                                           "max_model_calls": 24}},
    }


def contrato(prob: dict, destino: str, dimensoes: list, params: list) -> dict:
    """Origem e destino fixados ANTES da busca, e assinados.

    As condições do destino são sempre as `success_criteria` do problema, para
    que a meta publicada e a meta buscada não possam divergir.
    """
    nucleo = {
        "contract_version": "1.0",
        "problem_sha256": planejador.digest(prob["problem"]),
        "origin_assertions": [
            {"id": f"origin-{i}", "statement": c["statement"], "evidence_ref": f"claim:{i}"}
            for i, c in enumerate(prob["knowledge"]["claims"])],
        "destination": {"statement": destino,
                        "conditions": [{"id": f"goal-{i}", "statement": s}
                                       for i, s in enumerate(prob["problem"]["success_criteria"])]},
        "initial_dimensions": list(dimensoes),
        "origin_parameters": list(params),
        "goal_parameters": list(params),
    }
    return planejador.approve_contract(
        {**nucleo, "contract_sha256": planejador.digest(nucleo), "approved": False})


def relatorio_vazio(prob: dict) -> dict:
    """O relatório de descoberta vazio. Nada aqui é descoberto: é tudo declarado."""
    return {"input_sha256": planejador.digest(prob),
            "run_id": f"run-{planejador.digest(prob)[:16]}",
            "discoveries": [], "summary": {"discoveries_returned": 0}}


# ---------------------------------------------------------------------------
# o proponente
# ---------------------------------------------------------------------------

class ProponenteCorpus:
    """Proponente determinístico: só oferece passo que um método declarado sustenta.

    Portado do `CorpusProposer` de `experiments/registry_claims/_harness.py` do
    repositório de origem, com os nomes traduzidos. O teste de aplicabilidade é
    o mesmo: a pré-condição vale no estado, e os efeitos mudariam o estado.

    MEDIDO no piloto de 2026-08-26 e registrado aqui para ninguém redescobrir:
    este proponente **nunca gera obstáculo**, porque nunca propõe passo que um
    método não sustente. Fronteira exaurida sem obstáculo significa "nenhuma rota
    declarada", não "achei o que falta". Nomear o que falta exige um proponente
    que TENTE, e isso hoje quer dizer modelo de linguagem, com custo e com o
    corpus inteiro exposto. Não confunda os dois resultados.
    """

    provider = "primos-offline"
    dimensao = "estado da arte declarado"
    carrega_evidencia = True     # as citações precisam aparecer no caminho

    def __init__(self, params: list | None = None) -> None:
        self.calls = 0
        self._params = params or parametros(("dominio", "primos"))

    def evidence_refs(self, acao: dict) -> list:
        if self.carrega_evidencia:
            return [acao["evidence_ref"]] + acao["evidence"]
        return [acao["evidence_ref"]]

    def structured(self, **kwargs):
        prompt = json.loads(kwargs["input_text"])
        self.calls += 1
        expansoes = []
        for estado in prompt["frontier_states"]:
            afirmado = set(estado["assertions"])
            for acao in prompt["declared_methods"]:
                pre = set(acao["preconditions"])
                eff = set(acao["effects"])
                apaga = set(acao.get("delete_effects", []))
                if not pre <= afirmado:
                    continue
                if (afirmado - apaga) | eff == afirmado:
                    continue
                expansoes.append({
                    "from_state_id": estado["id"], "search_direction": "forward",
                    "dimension": self.dimensao,
                    "step": {"label": acao["label"], "method": acao["procedure"],
                             "kind": "atomic",
                             "preconditions": acao["preconditions"],
                             "effects": acao["effects"],
                             "delete_effects": acao.get("delete_effects", []),
                             "evidence_refs": self.evidence_refs(acao),
                             "subproblem": None},
                    "target": {"label": f"apos {acao['id']}", "assertions": sorted(eff),
                               "parameters": self._params},
                    "obstacles": [], "connection_attempts": []})
        saida = {"expansions": expansoes}
        return saida, {"provider": self.provider,
                       "requested_model": kwargs["model"],
                       "schema_sha256": planejador.digest(kwargs["schema"]),
                       "parsed_output": saida}


# ---------------------------------------------------------------------------
# busca, auditoria e resumo
# ---------------------------------------------------------------------------

def busca(prob: dict, contr: dict, proponente) -> dict:
    return planejador.solve(prob, relatorio_vazio(prob), contr, [], proponente)


def audita(prob: dict, rel: dict) -> tuple:
    """O auditor independente, em SUBPROCESSO.

    Subprocesso e não import: o auditor tem de poder discordar do motor, e
    dividir processo com o código sob auditoria é como isso deixa de ser verdade.
    """
    with tempfile.TemporaryDirectory() as tmp:
        p_spec = Path(tmp) / "spec.json"
        p_rel = Path(tmp) / "report.json"
        p_spec.write_text(json.dumps(prob, ensure_ascii=False), encoding="utf-8")
        p_rel.write_text(json.dumps(rel, ensure_ascii=False), encoding="utf-8")
        feito = subprocess.run(
            [sys.executable, str(RAIZ / "src" / "independent_audit.py"),
             str(p_spec), str(p_rel)],
            capture_output=True, text=True, encoding="utf-8")
    if feito.returncode == 0:
        return 0, json.loads(feito.stdout or "{}")
    return feito.returncode, (feito.stderr or "").strip()


def resumo(rel: dict) -> dict:
    """O resumo compacto MAIS as referências de cada passo do caminho.

    CORREÇÃO medida no piloto: `plan_found` sozinho engana. Uma das execuções
    chegou ao destino por um único passo marcado `conjectural:` — e o motor
    aceita, porque a regra é evidência NÃO-VAZIA, não evidência boa. Quem lesse
    só o status concluiria o contrário do que o corpus sustenta. Por isso o
    caminho sai aqui com as referências à vista, e `toca_conjectural` sai
    calculado.
    """
    compacto = cli.concise_solution_report(rel)
    passos = {n["id"]: n for n in rel["graph"]["nodes"] if n["type"] == "step"}
    otimo = rel.get("optimal_path") or {}
    caminho, refs = [], []
    for sid in otimo.get("step_ids", []):
        p = passos.get(sid, {})
        r = p.get("evidence_refs", [])
        refs += r
        caminho.append({"rotulo": p.get("label"), "referencias": r})
    return {
        **compacto,
        "search_exhaustive": rel["search_exhaustive"],
        "termination_reason": rel["termination_reason"],
        "caminho": caminho,
        "toca_conjectural": any(str(x).startswith("conjectural:") for x in refs),
        "engine_sha256": rel["engine_sha256"],
        "verdict_epoch": rel["verdict_epoch"],
        "input_sha256": rel["input_sha256"],
        "contract_sha256": rel["contract_sha256"],
    }


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("entrada", help="JSON com corpus, metodos, destino e criterio")
    ap.add_argument("--saida", required=True, help="diretorio da execucao")
    args = ap.parse_args(argv)

    e = json.loads(Path(args.entrada).read_text(encoding="utf-8"))
    metodos = [metodo(m["id"], m["rotulo"], m["pre"], m["efeitos"],
                      m["evidencia"], m.get("apaga")) for m in e["metodos"]]
    prob = problema(e["enunciado"], e["corpus"], metodos, e["criterio"],
                    limites=e.get("limites"))
    params = parametros(*[tuple(p) for p in e.get("parametros", [["dominio", "primos"]])])
    contr = contrato(prob, e["destino"], e.get("dimensoes", ["estado da arte declarado"]), params)

    rel = busca(prob, contr, ProponenteCorpus(params))
    codigo, veredito = audita(prob, rel)

    saida = Path(args.saida)
    (saida / "entrada").mkdir(parents=True, exist_ok=True)
    (saida / "saida").mkdir(parents=True, exist_ok=True)
    escreve = lambda p, o: p.write_text(
        json.dumps(o, ensure_ascii=False, indent=2, sort_keys=True), encoding="utf-8", newline="\n")
    escreve(saida / "entrada" / "problema.json", prob)
    escreve(saida / "entrada" / "contrato.json", contr)
    r = resumo(rel)
    r["auditor"] = {"codigo": codigo, "veredito": veredito}
    escreve(saida / "saida" / "resumo.json", r)
    (saida / "relatorio.json").write_text(
        json.dumps(rel, ensure_ascii=False, separators=(",", ":")), encoding="utf-8", newline="\n")

    print(f"status            {r['status']}")
    print(f"search_exhaustive {r['search_exhaustive']}   {r['termination_reason']}")
    print(f"passos            {r.get('atomic_steps')}")
    print(f"toca_conjectural  {r['toca_conjectural']}")
    print(f"obstaculos        {len(r.get('blocking_frontier') or [])}")
    print(f"auditor           {codigo} {veredito if codigo else 'verificado'}")
    print(f"motor             {r['engine_sha256'][:12]}  epoca {r['verdict_epoch']}")
    return 0 if codigo == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
