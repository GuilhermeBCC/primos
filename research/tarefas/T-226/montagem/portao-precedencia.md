---
id: T-226.montagem.portao-precedencia
tipo_documento: evidencia.saida_bruta
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico (cientifico-T226-s1), etapa 0
tarefa_id: T-226
criado_em: 2026-10-09
atualizado_em: 2026-10-09
---

# Portão de precedência da montagem de T-226 (saída integral)

Motor: `node research/ferramentas/portao-precedencia.js buscar` (Node v26.7.0), na raiz do repositório,
em 2026-10-09, antes de congelar o bundle. Saída: stdout integral (JSON), sha256 `e2688de0384b4fe2a9aea47f7197ce6360f589ae22094d5d358ad56a5ad94332` (bytes do stdout).

Comando, verbatim:

    node research/ferramentas/portao-precedencia.js buscar --termo Hagedorn --termo Ziller --termo Hajdu       --termo Saradha --termo Costello --termo Morack --termo "h(25)" --termo "j(P_25)" --termo "K_crit(97)"       --termo 258 --termo Iwaniec       --em fontes-legadas/brain/REGISTRY.md --em fontes-legadas/brain/.research/RETRACTIONS.md       --em fontes-legadas/brain/.research/STATE.md --em fontes-legadas/brain/pesquisas/primos_gaps       --em fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt --em research/linhagens/psq       --em research/labs/informacao-crivo-gaps       --controle "K_crit(97)::fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md"       --controle "Jacobsthal::fontes-legadas/brain/REGISTRY.md"       --controle "Iwaniec::fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md" --max-hits 400

Leitura da montagem (não é conclusão): 191 arquivos varridos, 42 hits; os três controles
reencontrados. Zero hits para estas consultas: `Ziller`, `Hajdu`, `Saradha`, `Costello`, `Morack`,
`h(25)`, `j(P_25)`. Os 9 hits de `Hagedorn` são todos a "temperatura de Hagedorn" (física), em
`research/linhagens/psq/` — outro objeto. Isto é "zero hits para estas consultas", não prova de
que o projeto nunca leu essas fontes fora das raízes varridas.

## Saída integral

```json
{
  "consultas": [
    {
      "original": "Hagedorn",
      "efetiva": "hagedorn",
      "code_points": [
        "U+0048",
        "U+0061",
        "U+0067",
        "U+0065",
        "U+0064",
        "U+006F",
        "U+0072",
        "U+006E"
      ]
    },
    {
      "original": "Ziller",
      "efetiva": "ziller",
      "code_points": [
        "U+005A",
        "U+0069",
        "U+006C",
        "U+006C",
        "U+0065",
        "U+0072"
      ]
    },
    {
      "original": "Hajdu",
      "efetiva": "hajdu",
      "code_points": [
        "U+0048",
        "U+0061",
        "U+006A",
        "U+0064",
        "U+0075"
      ]
    },
    {
      "original": "Saradha",
      "efetiva": "saradha",
      "code_points": [
        "U+0053",
        "U+0061",
        "U+0072",
        "U+0061",
        "U+0064",
        "U+0068",
        "U+0061"
      ]
    },
    {
      "original": "Costello",
      "efetiva": "costello",
      "code_points": [
        "U+0043",
        "U+006F",
        "U+0073",
        "U+0074",
        "U+0065",
        "U+006C",
        "U+006C",
        "U+006F"
      ]
    },
    {
      "original": "Morack",
      "efetiva": "morack",
      "code_points": [
        "U+004D",
        "U+006F",
        "U+0072",
        "U+0061",
        "U+0063",
        "U+006B"
      ]
    },
    {
      "original": "h(25)",
      "efetiva": "h 25",
      "code_points": [
        "U+0068",
        "U+0028",
        "U+0032",
        "U+0035",
        "U+0029"
      ]
    },
    {
      "original": "j(P_25)",
      "efetiva": "j p 25",
      "code_points": [
        "U+006A",
        "U+0028",
        "U+0050",
        "U+005F",
        "U+0032",
        "U+0035",
        "U+0029"
      ]
    },
    {
      "original": "K_crit(97)",
      "efetiva": "k crit 97",
      "code_points": [
        "U+004B",
        "U+005F",
        "U+0063",
        "U+0072",
        "U+0069",
        "U+0074",
        "U+0028",
        "U+0039",
        "U+0037",
        "U+0029"
      ]
    },
    {
      "original": "258",
      "efetiva": "258",
      "code_points": [
        "U+0032",
        "U+0035",
        "U+0038"
      ]
    },
    {
      "original": "Iwaniec",
      "efetiva": "iwaniec",
      "code_points": [
        "U+0049",
        "U+0077",
        "U+0061",
        "U+006E",
        "U+0069",
        "U+0065",
        "U+0063"
      ]
    }
  ],
  "raizes": [
    "fontes-legadas/brain/REGISTRY.md",
    "fontes-legadas/brain/.research/RETRACTIONS.md",
    "fontes-legadas/brain/.research/STATE.md",
    "fontes-legadas/brain/pesquisas/primos_gaps",
    "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt",
    "research/linhagens/psq",
    "research/labs/informacao-crivo-gaps"
  ],
  "arquivos_varridos": 191,
  "controles": [
    {
      "termo": "K_crit(97)",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md",
      "passou": true
    },
    {
      "termo": "Jacobsthal",
      "arquivo": "fontes-legadas/brain/REGISTRY.md",
      "passou": true
    },
    {
      "termo": "Iwaniec",
      "arquivo": "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md",
      "passou": true
    }
  ],
  "hits": [
    {
      "termo": "K_crit(97)",
      "arquivo": "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md",
      "linha": 23,
      "trecho": "| 2 | **K_crit(97) ≥ 257** — confirmado por CP-SAT (vs 250 do annealing) | SAT solver ✅ |"
    },
    {
      "termo": "258",
      "arquivo": "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md",
      "linha": 24,
      "trecho": "| 3 | **Transição abrupta**: K=257 SAT (713s) → K=258 TIMEOUT (4h) | Reproduzível ✅ |"
    },
    {
      "termo": "Iwaniec",
      "arquivo": "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md",
      "linha": 37,
      "trecho": "4. **Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)"
    },
    {
      "termo": "258",
      "arquivo": "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md",
      "linha": 45,
      "trecho": "| 3 | **Prova formal de UNSAT para K=258** (B=97) — certificado de impossibilidade | 🥈 | difícil |"
    },
    {
      "termo": "258",
      "arquivo": "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md",
      "linha": 53,
      "trecho": "- K=258 TIMEOUT não prova UNSAT — precisa de solver mais potente ou certificado"
    },
    {
      "termo": "258",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
      "linha": 605,
      "trecho": "| 258 | TIMEOUT |   4 h |"
    },
    {
      "termo": "258",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
      "linha": 609,
      "trecho": "A transição entre K=257 e K=258 é abrupta do ponto de vista computacional. O salto de cerca de 12 minutos para timeout em 4 horas sugere que K=258 pode estar próximo da fronteira combinatória real, embora o timeout não prove insatisfatibilidade. Assim, a conclusão formal permitida é:"
    },
    {
      "termo": "K_crit(97)",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
      "linha": 611,
      "trecho": "K_crit(97) >= 257."
    },
    {
      "termo": "K_crit(97)",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
      "linha": 613,
      "trecho": "A hipótese K_crit(97) = 257 permanece plausível, mas exige uma prova de UNSAT para K=258, seja por aumento de tempo, melhoria de formulação, extração de certificado ou uso de outro solver."
    },
    {
      "termo": "258",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/Bacias Compostas Induzidas por CRT.md",
      "linha": 613,
      "trecho": "A hipótese K_crit(97) = 257 permanece plausível, mas exige uma prova de UNSAT para K=258, seja por aumento de tempo, melhoria de formulação, extração de certificado ou uso de outro solver."
    },
    {
      "termo": "K_crit(97)",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md",
      "linha": 17,
      "trecho": "| 3 | **K_crit(97) ≥ 257** (CP-SAT confirma SAT; K=258 TIMEOUT 4h) | Solver ✅ |"
    },
    {
      "termo": "258",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md",
      "linha": 17,
      "trecho": "| 3 | **K_crit(97) ≥ 257** (CP-SAT confirma SAT; K=258 TIMEOUT 4h) | Solver ✅ |"
    },
    {
      "termo": "Iwaniec",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md",
      "linha": 22,
      "trecho": "| 8 | **Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅ |"
    },
    {
      "termo": "258",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md",
      "linha": 52,
      "trecho": "| 5 | **Prova UNSAT para K=258** (B=97) — via SAT/ILP com certificado | 🥈 | difícil |"
    },
    {
      "termo": "258",
      "arquivo": "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md",
      "linha": 60,
      "trecho": "- K=258 TIMEOUT não prova UNSAT"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/linhagens/psq/PSQ-artigo-final-primorial-dilation.md",
      "linha": 108,
      "trecho": "| 7 | $5.67\\times10^{26}$ | 116.0 | 1.009 | Quase Hagedorn |"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/linhagens/psq/PSQ-artigo-final-primorial-dilation.md",
      "linha": 109,
      "trecho": "| $\\infty$ | $\\infty$ | $\\infty$ | $1^+$ | **Hagedorn** (polo de $\\zeta$) |"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/linhagens/psq/PSQ-artigo-final-primorial-dilation.md",
      "linha": 124,
      "trecho": "4. **Regime Assintótico (Quase Hagedorn - $\\beta \\to 1^+$):** A capacidade calorífica $C_V$ dispara para além de 119. O sistema ganha graus de liberdade exponencialmente perto da temperatura crítica, exigindo o \"arrefecimento estatístico\" compensatório do Teorema dos Números Primos."
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/linhagens/psq/PSQ-artigo-final-primorial-dilation.md",
      "linha": 125,
      "trecho": "5. **Transição de Fase de Hagedorn (Pólo Crítico - $\\beta \\to 1$):** A fronteira onde a temperatura computacional atinge o zénite ($T_{\\text{EQ}} \\to \\infty$). É aqui que a rigidez harmónica de Riemann (repulsão GUE) colapsa para a aleatoriedade de Poisson, validando o limite macroscópico do modelo térmico."
    },
    {
      "termo": "258",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 636,
      "trecho": "| 258 | TIMEOUT |   4 h |"
    },
    {
      "termo": "258",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 640,
      "trecho": "A transição entre K=257 e K=258 é abrupta do ponto de vista computacional. O salto de cerca de 12 minutos para timeout em 4 horas sugere que K=258 pode estar próximo da fronteira combinatória real, embora o timeout não prove insatisfatibilidade. Assim, a conclusão formal permitida é:"
    },
    {
      "termo": "K_crit(97)",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 642,
      "trecho": "K_crit(97) >= 257."
    },
    {
      "termo": "K_crit(97)",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 644,
      "trecho": "A hipótese K_crit(97) = 257 permanece plausível, mas exige uma prova de UNSAT para K=258, seja por aumento de tempo, melhoria de formulação, extração de certificado ou uso de outro solver."
    },
    {
      "termo": "258",
      "arquivo": "research/linhagens/psq/PSQ-bacias-compostas-induzidas-por-crt.md",
      "linha": 644,
      "trecho": "A hipótese K_crit(97) = 257 permanece plausível, mas exige uma prova de UNSAT para K=258, seja por aumento de tempo, melhoria de formulação, extração de certificado ou uso de outro solver."
    },
    {
      "termo": "K_crit(97)",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 54,
      "trecho": "| 2 | **K_crit(97) ≥ 257** — confirmado por CP-SAT (vs 250 do annealing) | SAT solver ✅ |"
    },
    {
      "termo": "258",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 55,
      "trecho": "| 3 | **Transição abrupta**: K=257 SAT (713s) → K=258 TIMEOUT (4h) | Reproduzível ✅ |"
    },
    {
      "termo": "Iwaniec",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 68,
      "trecho": "4. **Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)"
    },
    {
      "termo": "258",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 76,
      "trecho": "| 3 | **Prova formal de UNSAT para K=258** (B=97) — certificado de impossibilidade | 🥈 | difícil |"
    },
    {
      "termo": "258",
      "arquivo": "research/linhagens/psq/PSQ-complexidade-np-bacias-crt-resumo.md",
      "linha": 84,
      "trecho": "- K=258 TIMEOUT não prova UNSAT — precisa de solver mais potente ou certificado"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/linhagens/psq/PSQ-conexao-zeta2-elevacao.md",
      "linha": 74,
      "trecho": "| 1.0 | **∞** | $X^1$ (trivial) | ❌ Polo = Hagedorn |"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/linhagens/psq/PSQ-conexao-zeta2-elevacao.md",
      "linha": 132,
      "trecho": "| Hagedorn: temperatura infinita | Primeiro nível \"frio\" |"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/linhagens/psq/PSQ-elevacao-fraccional-selberg.md",
      "linha": 49,
      "trecho": "| 1.01 | 11.45 | 8.7% | $X^{0.50}$ | ~0 | 🔥 Hagedorn |"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/linhagens/psq/PSQ-elevacao-fraccional-selberg.md",
      "linha": 69,
      "trecho": "s=1.01  🔥 HAGEDORN ──────────── ζ enorme (11.5), quase inútil"
    },
    {
      "termo": "K_crit(97)",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.md",
      "linha": 48,
      "trecho": "| 3 | **K_crit(97) ≥ 257** (CP-SAT confirma SAT; K=258 TIMEOUT 4h) | Solver ✅ |"
    },
    {
      "termo": "258",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.md",
      "linha": 48,
      "trecho": "| 3 | **K_crit(97) ≥ 257** (CP-SAT confirma SAT; K=258 TIMEOUT 4h) | Solver ✅ |"
    },
    {
      "termo": "Iwaniec",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.md",
      "linha": 53,
      "trecho": "| 8 | **Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅ |"
    },
    {
      "termo": "258",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.md",
      "linha": 83,
      "trecho": "| 5 | **Prova UNSAT para K=258** (B=97) — via SAT/ILP com certificado | 🥈 | difícil |"
    },
    {
      "termo": "258",
      "arquivo": "research/linhagens/psq/PSQ-primos-gaps-resumo.md",
      "linha": 91,
      "trecho": "- K=258 TIMEOUT não prova UNSAT"
    },
    {
      "termo": "Iwaniec",
      "arquivo": "research/linhagens/psq/PSQ-prova-ck-ok.md",
      "linha": 293,
      "trecho": "6. H. Iwaniec and E. Kowalski, *Analytic Number Theory*, AMS, 2004."
    },
    {
      "termo": "258",
      "arquivo": "research/linhagens/psq/PSQ-resultado-ck-k11-estabilidade.md",
      "linha": 82,
      "trecho": "| 10.000 | 0.835 | 2.152 | 1.491 | 1.258 | 0.994 | 1.323 | 1.579 |"
    },
    {
      "termo": "Hagedorn",
      "arquivo": "research/linhagens/psq/PSQ-rh-elevacao-fraccional-fases.md",
      "linha": 64,
      "trecho": "### I. Regime do Gás Quente (Hagedorn) — $s \\in (1.00, 1.10)$"
    },
    {
      "termo": "Iwaniec",
      "arquivo": "research/linhagens/psq/PSQ-uniformidade-elliott-halberstam.md",
      "linha": 148,
      "trecho": "1. **Território novo:** Não existe na literatura um resultado de tipo BV com nível $> 1/2$ para qualquer família de módulos (excepto resultados muito especiais de Fouvry-Iwaniec e Bombieri-Friedlander-Iwaniec para módulos individuais)."
    }
  ],
  "total_hits": 42,
  "conclusao": "ocorrencias para as consultas declaradas"
}
```
