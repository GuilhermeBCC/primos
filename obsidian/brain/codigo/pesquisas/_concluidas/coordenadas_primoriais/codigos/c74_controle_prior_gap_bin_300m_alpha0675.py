#!/usr/bin/env python3
"""C74: repetir C73 em N=300M, alpha=0.675."""

from __future__ import annotations

import c41_horizonte_5_10_300m as c41
import c73_controle_prior_gap_bin_200m_alpha0675 as c73


DATE = "2026-05-15"


def configure() -> None:
    c73.CONTROL_ID = "C74"
    c73.STATUS_OK = "C74_CONTROLE_PRIOR_GAP_BIN_300M_ALPHA0675_OK"
    c73.STATUS_INCONCLUSIVE = "C74_CONTROLE_PRIOR_GAP_BIN_INCONCLUSIVO"
    c73.NEXT_STEP_TEXT = (
        "Como C73 e C74 passaram em duas celulas full-data (`N=200M` e `N=300M`, `alpha=0.675`), "
        "o proximo passo natural e C75: auditar formalmente o escopo reforcado por controle "
        "`(janela, spoke, gap_prior_bin)`. Depois disso, escolher entre repetir em `alpha=0.70` "
        "ou testar assinatura deslocada temporalmente."
    )
    c73.LIMIT = c41.LIMIT
    c73.PI_REFERENCE = c41.PI_REFERENCE
    c73.WINDOW_COUNT = c41.WINDOW_COUNT
    c73.WINDOW_SIZE = c41.WINDOW_SIZE
    c73.ALPHA = 0.675
    c73.TEST_WINDOWS = tuple(range(20, 30))
    c73.JSON_OUT = c73.RESULTS / f"c74_controle_prior_gap_bin_300m_alpha0675_{DATE}.json"
    c73.MD_OUT = c73.RESULTS / f"c74_controle_prior_gap_bin_300m_alpha0675_{DATE}.md"


def main() -> None:
    configure()
    c73.main()


if __name__ == "__main__":
    main()
