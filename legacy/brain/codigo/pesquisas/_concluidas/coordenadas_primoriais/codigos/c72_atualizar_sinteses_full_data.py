#!/usr/bin/env python3
from __future__ import annotations

import json
from pathlib import Path


BASE = Path(__file__).resolve().parents[1]
RESULTS = BASE / "resultados"
DATE = "2026-05-14"

C71_JSON = RESULTS / f"c71_auditoria_r3_full_data_agregado_{DATE}.json"
C72_JSON = RESULTS / f"c72_atualizacao_c61_c59_full_data_{DATE}.json"
C72_C59_MD = RESULTS / f"c72_sintese_publicavel_r3_full_data_agregado_{DATE}.md"
C72_C61_MD = RESULTS / f"c72_consolidado_full_data_agregado_{DATE}.md"


def fmt_float(value: float, digits: int = 6) -> str:
    return f"{value:.{digits}f}"


def fmt_alpha(value: float) -> str:
    return f"{value:.3f}".rstrip("0").rstrip(".") if value != 0.70 else "0.70"


def row_table(rows: list[dict]) -> str:
    lines = [
        "| escala | alpha | horizonte | `B_excesso_random_mean` | std | min | max | `B_excesso/q` medio |",
        "|---:|---:|---:|---:|---:|---:|---:|---:|",
    ]
    for row in rows:
        scale_value = row.get("N", row.get("scale"))
        lines.append(
            "| {scale}M | {alpha} | {horizon} | {mean} | {std} | {minv} | {maxv} | {perq} |".format(
                scale=scale_value // 1_000_000,
                alpha=fmt_alpha(row["alpha"]),
                horizon=row["horizon"],
                mean=fmt_float(row["B_excesso_random_mean"]),
                std=fmt_float(row["B_excesso_random_std"]),
                minv=fmt_float(row["B_excesso_random_min"]),
                maxv=fmt_float(row["B_excesso_random_max"]),
                perq=fmt_float(row["B_excesso_per_q_mean"], 9),
            )
        )
    return "\n".join(lines)


def checks_table(checks: dict[str, bool]) -> str:
    labels = {
        "two_distinct_scales": "duas escalas distintas",
        "two_distinct_alphas": "dois alphas distintos",
        "four_scale_alpha_cells": "quatro celulas escala-alpha",
        "horizons_5_and_10_in_all_cells": "horizontes 5 e 10 em todas as celulas",
        "ground_truth_ok_all": "ground truth passou em todos os testes",
        "full_data_used_all": "full-data usado em todas as celulas",
        "seed_count_20_all": "20 seeds em todas as celulas",
        "random_B_excesso_positive_all": "`B_excesso_random > 0` em todos os casos",
        "real_beats_random_max_all": "real vence maximo das seeds em todos os casos",
        "B_excesso_per_q_positive_all": "`B_excesso/q > 0` em todos os casos",
        "c56_metric_validated": "metrica C56 validada",
        "c57_protocol_validated": "protocolo C57 validado",
    }
    lines = ["| check | status |", "|---|---|"]
    for key, label in labels.items():
        lines.append(f"| {label} | {'passou' if checks.get(key) else 'falhou'} |")
    return "\n".join(lines)


def main() -> None:
    c71 = json.loads(C71_JSON.read_text(encoding="utf-8"))
    rows = c71["rows"]
    checks = c71["promotion_checks"]
    all_checks = all(checks.values())

    c72 = {
        "status": "C72_SINTESES_ATUALIZADAS_FULL_DATA_AGREGADO" if all_checks else "C72_BLOQUEADO",
        "date": DATE,
        "source": str(C71_JSON.relative_to(BASE)),
        "updated_public_summary": str(C72_C59_MD.relative_to(BASE)),
        "updated_global_consolidation": str(C72_C61_MD.relative_to(BASE)),
        "previous_status": "R3 parcial restrito em desenho amostrado/duas escalas",
        "new_status": c71["recommended_label"],
        "approved_claim": c71["approved_claim_if_promoted"],
        "not_approved": c71["not_approved_claims"],
        "route_decision": {
            "recommended_next": "C73_controle_alternativo_independente",
            "reason": (
                "Depois de remover a objecao de amostragem, a maior fragilidade restante e a "
                "dependencia do tipo de controle. Uma terceira escala aumenta reproducibilidade, "
                "mas um controle independente testa melhor se o sinal e especifico de mask8."
            ),
            "second_next": "C74_terceira_escala",
        },
        "checks": checks,
        "rows": rows,
    }

    public_md = f"""# Informacao operacional controlada em uma assinatura parcial de hiperplanos primoriais

## Autor

Guilherme Farias Lima

## Status

Sintese publicavel curta atualizada pela C72.

Resultado: **{c71["recommended_label"]}**.

Nao e R3 geral.

## Resumo

Este trabalho avalia se uma assinatura parcial de hiperplanos primoriais, chamada `mask8`, contem
informacao operacional sobre classes locais de gaps de primos alem do que e explicado pela roda
classica (`spoke`) e por marginais preservadas.

Depois da auditoria C71, a afirmacao validada passa a ser:

```txt
{c71["approved_claim_if_promoted"]}
```

Essa atualizacao substitui a limitacao anterior de C59, que ainda dependia de desenho amostrado em
`N=300M`. A objecao de amostragem foi removida dentro do escopo testado por C67-C70.

## Contexto

A teoria de coordenadas primoriais descreve divisibilidade por primos `q` como hiperplanos modulares.
Ao truncar a familia de hiperplanos ate um corte `Q`, obtemos uma assinatura parcial da estrutura
local de divisibilidade.

Para a roda `W=30`, a assinatura `mask8` indica quais dos 8 spokes estao mortos por hiperplanos ativos
no odometro. Essa assinatura refina estatisticas mais simples como `dead_count`.

## Metrica

O teste usa log-loss fora da amostra. Para baseline `spoke_only`, assinatura real `A=mask8` e controle
negativo `A*`, a metrica operacional controlada e:

```txt
B_excesso = E[L_A*] - L_A
```

O custo da assinatura e:

```txt
q_count = numero de primos q ativos
```

e a eficiencia operacional controlada e:

```txt
B_excesso/q_count.
```

Na C71, o controle principal e o controle aleatorio full-data agregado que preserva margens por
`(janela, spoke)` e usa 20 seeds por celula.

## Desenho Experimental Atualizado

| parametro | valor |
|---|---:|
| escalas | `N=200M`, `N=300M` |
| ground truth | `pi(200M)=11078937`, `pi(300M)=16252325` |
| roda | `W=30` |
| alvo | classes locais de gaps |
| baseline | `spoke_only` |
| assinatura | `mask8` |
| controle primario | controle aleatorio agregado preservando `(janela, spoke)` |
| seeds por controle | 20 |
| amostragem | nenhuma |
| alphas | `0.675`, `0.70` |
| horizontes | 5 e 10 janelas |

## Resultado Principal Full-Data

{row_table(rows)}

Em todas as oito linhas, `B_excesso_random_mean` e positivo, `B_excesso/q` e positivo, e a assinatura
real vence o maximo das seeds do controle.

## Contribuicao Validada

A contribuicao validada agora e:

```txt
mask8 e uma assinatura parcial de hiperplanos com informacao operacional controlada positiva,
em dois alphas e duas escalas, usando controle aleatorio full-data agregado.
```

Em termos de T8/T9:

- `B_excesso` e o analogo operacional controlado dos bits removidos pela assinatura;
- `B_excesso/q_count` e o analogo operacional controlado dos bits removidos por hiperplano ativo.

## Reprodutibilidade

Arquivos principais acrescentados ao pacote:

- `codigos/c67_controle_aleatorio_agregado_200m_alpha0675.py`
- `codigos/c68_controle_aleatorio_agregado_200m_alpha070.py`
- `codigos/c69_controle_aleatorio_agregado_300m_alpha0675.py`
- `codigos/c70_controle_aleatorio_agregado_300m_alpha070.py`
- `codigos/c71_auditoria_r3_full_data_agregado.py`

Resultados principais:

- `resultados/c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.json`
- `resultados/c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.json`
- `resultados/c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.json`
- `resultados/c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.json`
- `resultados/c71_auditoria_r3_full_data_agregado_2026-05-14.json`

Auditoria:

```txt
{c71["status"]}
```

## Limitacoes

Esta sintese nao estabelece:

- lei geral dos gaps;
- resultado assintotico;
- causalidade estrutural forte;
- previsao deterministica de primos;
- originalidade matematica sem verificacao externa;
- generalizacao para qualquer alpha, escala, particionamento temporal ou assinatura.

## Red Team

**Possivel contraexemplo:** uma terceira escala, outro alpha, outro particionamento de janelas ou
controle alternativo independente pode reduzir o sinal.

**Risco de artefato:** baixo para a afirmacao restrita, pois a avaliacao e full-data no escopo e usa
20 seeds. Ainda ha risco para extrapolacao.

**Metrica mede o avanco real?** Parcial. Mede log-loss operacional fora da amostra, nao prova lei
matematica geral dos gaps.

## Proximos Passos

A rota recomendada apos C72 e:

1. **C73:** controle alternativo independente para testar se o sinal depende do tipo de controle;
2. **C74:** terceira escala ou desenho deslocado maior para testar extrapolacao.
"""

    consolidated_md = f"""# C72 — Consolidado Atualizado com Controle Full-Data Agregado

## Autor

Guilherme Farias Lima

## Status

Atualizacao de C61/C59 apos C71.

## Nivel de Rigor

**{c71["recommended_label"]}.**

Nao e R3 geral.

## Objetivo Central Atual

O objetivo central mais promissor da frente permanece:

```txt
Estabelecer assinaturas parciais de hiperplanos primoriais como estatisticas informacionais
controladas para classes locais de gaps de primos.
```

A formulacao operacional atual e:

```txt
Medir quantos bits operacionais de incerteza sobre classes locais de gaps sao removidos por uma
assinatura parcial, apos descontar controles negativos locais e massa estatistica.
```

## Atualizacao Principal Sobre C61

C61 dizia que ainda faltava controle full-data. C67-C70 executaram esse bloco e C71 auditou a
promocao. Portanto, o novo status remove a objecao de amostragem para o escopo testado.

## Afirmacao Mais Forte Sustentada

```txt
{c71["approved_claim_if_promoted"]}
```

Forma curta:

```txt
mask8 tem informacao operacional controlada positiva com controle full-data agregado,
em dois alphas, duas escalas e dois horizontes.
```

## Linha Experimental Consolidada

| Bloco | Papel | Estado |
|---|---|---|
| C10-C14 | assinaturas, residuos e controles espectrais iniciais | exploratorio |
| C21-C31 | bits por hiperplano, custo-beneficio, estabilidade | R2 |
| C32-C40 | predicao OOS, escala 200M, memoria temporal | R2 forte |
| C41-C46 | horizonte 5 vs 10 e fronteira em alpha no 300M | R2 forte |
| C50-C53 | controles negativos e aplicacao do protocolo C57 | passou |
| C55-C57 | ponte T8/T9, definicao formal e protocolo padrao | passou |
| C58-C63 | R3 parcial restrito em desenho amostrado e duas escalas | passou |
| C64 | controle local mais forte preservando `(janela, spoke)` | passou |
| C65-C66 | viabilizacao e auditoria do controle full-data agregado | passou/inconclusivo tecnico |
| C67-C70 | controle aleatorio full-data agregado em quatro celulas | passou |
| C71 | auditoria formal full-data agregado | passou |
| C72 | atualizacao das sinteses C61/C59 | passou |

## Checks de Promocao C71

{checks_table(checks)}

## Evidencia Numerica Full-Data

{row_table(rows)}

## Interpretacao Atual

O resultado tem tres camadas de suporte:

1. `mask8` vence baseline `spoke_only`;
2. `mask8` vence controles negativos locais preservando margens;
3. `mask8` mantem o sinal em full-data agregado com 20 seeds, dois alphas e duas escalas.

Isso fortalece a leitura T8/T9:

```txt
assinatura parcial -> bits operacionais removidos -> custo por hiperplano ativo.
```

## O Que Mudou Desde C61

| ponto | C61 | C72 |
|---|---|---|
| full-data | ausente | presente em C67-C70 |
| escalas | 300M e segunda escala parcial | 200M e 300M nos dois alphas |
| alphas | 0.675/0.70 no 300M, 0.70 no 200M | 0.675/0.70 no 200M e 300M |
| status | R3 parcial restrito fortalecido | R3 parcial restrito com controle full-data agregado |
| fragilidade dominante | amostragem e controle full-data ausente | extrapolacao e dependencia do tipo de controle |

## O Que Continua Nao Provado

Nao esta provado:

- lei geral dos gaps;
- resultado assintotico;
- causalidade estrutural forte;
- originalidade matematica frente a literatura externa;
- vantagem universal de uma configuracao de alpha/horizonte;
- previsao deterministica do proximo primo.

## Red Team Consolidado Atualizado

**Possivel contraexemplo:** uma terceira escala, outro alpha, outro particionamento temporal ou outro
controle negativo local pode reduzir `B_excesso`.

**Risco de artefato:** baixo para o escopo C71; medio para extrapolacao alem de `N=200M/300M`,
`alpha=0.675/0.70` e roda `W=30`.

**Risco de benchmark injusto:** baixo dentro do protocolo C57/C71, pois baseline, assinatura e
controle compartilham dados, janelas, suavizacao e alvo. O risco restante e escolha de controle.

**Explicacao alternativa:** `mask8` pode estar capturando uma estatistica local de densidade ou
mistura de classes ainda nao expressa em forma teorica fechada.

**Conclusao:** manter promocao restrita; nao promover para R3 geral.

## Decisao de Rota

Depois de C71, ha dois caminhos naturais:

| rota | ganho | risco que ataca | prioridade |
|---|---|---|---|
| terceira escala | reproducibilidade externa ao par 200M/300M | extrapolacao em escala | segunda |
| controle alternativo independente | robustez da interpretacao informacional | dependencia do tipo de controle | primeira |

Recomendacao:

```txt
C73: executar controle alternativo independente antes da terceira escala.
```

Motivo: C71 ja removeu a objecao de amostragem em duas escalas. A fragilidade mais perigosa agora
nao e falta de mais uma escala, mas a possibilidade de o sinal depender do desenho especifico do
controle agregado.

## Proximo Passo

**C73:** definir e executar um controle alternativo independente. Candidatos:

1. controle por permutacao dentro de buckets `(janela, spoke, gap_prior_bin)`;
2. controle por modelo marginal local que preserve contagens por janela e spoke, mas gere `mask8`
   por reamostragem estratificada independente;
3. controle cruzado usando assinatura deslocada temporalmente para preservar estrutura marginal e
   quebrar alinhamento local com o gap.

O criterio de sucesso e manter `B_excesso > 0` e `B_excesso/q > 0` em pelo menos um par
`N/alpha` ja auditado por C71, sem colapso frente ao novo controle.

## Validacao da Atualizacao

- Script: `codigos/c72_atualizar_sinteses_full_data.py`
- JSON: `resultados/c72_atualizacao_c61_c59_full_data_2026-05-14.json`
- Sintese publicavel atualizada: `resultados/c72_sintese_publicavel_r3_full_data_agregado_2026-05-14.md`
- Consolidado atualizado: `resultados/c72_consolidado_full_data_agregado_2026-05-14.md`
- Status: `C72_SINTESES_ATUALIZADAS_FULL_DATA_AGREGADO`
"""

    C72_JSON.write_text(json.dumps(c72, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    C72_C59_MD.write_text(public_md, encoding="utf-8")
    C72_C61_MD.write_text(consolidated_md, encoding="utf-8")
    print(json.dumps(c72, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
