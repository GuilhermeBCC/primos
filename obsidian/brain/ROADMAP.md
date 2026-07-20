# ROADMAP — Registro de Oportunidades de Pesquisa
> **SSoT de oportunidades** | Atualizado automaticamente pelo agente de IA
> 
> **REGRA DO AGENTE:** Ao detectar uma oportunidade durante qualquer sessão de pesquisa,
> adicione-a na seção §1 (Pendentes) com o próximo ID disponível.
> Use o formato exato da tabela abaixo. NÃO edite seções §2 ou §3 sem aprovação do pesquisador.

---

## §1. Oportunidades Pendentes (Aguardando Análise)

| ID | Oportunidade | Origem | Frentes | Data | Notas |
|:--:|-------------|:------:|:-------:|:----:|-------|

| OP-012 | Repositório GitHub público para reprodutibilidade | Roadmap v1 | ALL | 15/mai | arXiv ANTES de GitHub |
| OP-015 | Transição NP × CM com B>97 (primos maiores) | REGISTRY | C | 15/mai | Enumerador C otimizado existe |
| OP-017 | Transformada qpair64 para geração Atkin/CRT | Objetivo 1 | O-01 | 26/mai | C-068..C-071 R3; 32 lanes compactos validados (`storage_ratio=0.391` em 10⁷), mas checks/hits=1.0; próximo: cache/masks periódicas |
| OP-021 | ✅/📕 **ENCERRADA (20/jul)** — feita E depois superada pela literatura. ~~Lema no-go da variância primorial: formalizar a identidade de Parseval como teorema de obstrução (nenhuma estatística L² invariante por mudança unitária de base nos resíduos reduz a variância total de ψ ⟹ sem atalho primorial para RH) | Revisão O-06 (Fable) | F-05, O-06 | 14/jul | Núcleo publicável do O-06 (resultado negativo rigoroso). Base: Parseval $V_q=\Delta^2/\varphi(q)+\sum_{\chi\ne\chi_0}\|\psi(x,\chi)\|^2/\varphi(q)$ (clássica, Davenport). Explica σ_eff(PRIM)=σ_eff(GEN) por unitariedade.~~ **Provado (C-109) e então rebaixado:** o objeto é a variância de Hooley e o resultado é publicado (Fiorilli–Martin, arXiv 2008.05837, §2). Não é núcleo publicável. Ver `artigos/10_rh_primorial_obstructions/literatura_17.md` |
| OP-022 | ✅ **CONCLUÍDA (17–20/jul)** — Curva de margem mínima de Nicolas: reprocessar os 50.8M primos de C-041 gravando a margem por década e medir o expoente do decaimento (esperado ~$(\ln N_k)^{-1/2}$ sob RH) | Revisão O-06 (Fable) | F-05, O-06 | 14/jul | Barato (dados de C-041 já existem). 2º termômetro de ½ independente de C-040 (θ≈0.503). Margem observada: +1.96 (k=2) → +0.0025 (k≈1.5×10⁵). Cautela: soma compensada para ln N_k. **Resultado:** 0 violações em 1.27M primoriais; β=0.4999/0.5012; lei completa margem≈$2e^\gamma/\sqrt{\ln N}$ (c→2.0005); **teste espectral** do resíduo com picos nos zeros (γ₁ 75×, shuffle-controlado); coeficiente 2 decomposto = 1 Mertens + 1 θ (exp05). Tudo **verificação**, não novidade — a lei não está em Choie–Planat–Solé, que tratam de monotonicidade |


---

## §2. Oportunidades Em Andamento

| ID | Oportunidade | Frentes | Início | Pesquisa/Lab | Status |
|:--:|-------------|:-------:|:------:|:------------|:------:|
| OP-013 | Survey unificado: 3 faces do CRT | A×B×C | 18/mai | `labs/survey_3_faces_crt/` | Iniciando Estrutura |

---

## §3. Oportunidades Fechadas (Concluídas ou Descartadas)

| ID | Oportunidade | Frentes | Resultado | Data |
|:--:|-------------|:-------:|:---------:|:----:|
| OP-016 | Teorema de Ramsey e Grafos de Paley (Clique Máximo) | C | ✅ CONCLUÍDA — Repulsão R3, multiscale validada, SAT+FWL finalizado, arquivado | 30/mai |
| OP-018 | Derivar c₆(P_p) via formas modulares peso 3 / superfícies abelianas | F-09 | ✅ CONCLUÍDA — Verificado exato via Hecke peso-3 20.3.d.a e $_3F_2$ hipergeométrica, report em labs/ | 31/mai |
| OP-019 | Paper unificado Paley-Clique-Ramsey (c₂→c₅ + isomorfismo + algoritmo O(p^1.88)) | F-03, F-09 | ✅ CONCLUÍDA — LaTeX preprint revisado e compilado com sucesso com provas de c₃/c₄ e c₆ | 31/mai |
| OP-020 | Investigação teórica da Ponte BTT para o Gap de Circularidade | E×H | ✅ CONCLUÍDA — Validado BTT via FFT e Peneira de Eratóstenes até k=8 na escala 5·10⁶ | 31/mai |
| OP-001 | Fechar 4º Momento via Hiperplanos (A×E→H) | A×E | ✅ FECHADO — R_k = 2 - 1/π_q, gap 0.4% | 14/mai |
| OP-002 | Zeros de L(E,s) × Termômetro M₂ (B×F) | B×F | ❌ RETRATADO — M₂ não transfere de ζ(s) para L(E,s) (R-09, R-10) | 17/mai |
| OP-011 | M₂ EC: detrend logarítmico + escala 10¹⁰ → θ → 0.5 | B×F | ❌ RETRATADO — abordagem M₂ EC abandonada (R-09, R-10) | 17/mai |
| OP-003 | Transição NP × Ressonador CM (C×B) | C×B | ✅ VALIDADO — K_crit(R)=4, K_crit(N)=3, Δ=1 | 15/mai |
| OP-004 | ~~Duplicação Selberg como Paper (F+H)~~ | F+H | ❌ DESCARTADO (R-11) — identidade trivial de Fourier | 15/mai |
| OP-005 | Variância CRT → Gap de Circularidade (E×H) | E×H | ⚠️ PARCIAL — disp_min RETRATADO (R-08), pair corr 99.8% OK | 16/mai |
| OP-006 | Submeter preprint Uniformidade Tensorial | A | 📝 PENDENTE submissão | 15/mai |
| OP-007 | Submeter preprint CM Resonance | B | 📝 PENDENTE submissão | 15/mai |
| OP-008 | Completar NP/SAT com B>97 | C | 🔄 Migrado para OP-015 | 15/mai |
| OP-009 | ~~Paper Selberg Duplication final~~ | F+H | ❌ DESCARTADO (R-11) — identidade trivial de Fourier, não publicável isoladamente | 15/mai |
| OP-010 | Puzzle 135 — V56 CUDA | D | 🟡 EM ESPERA — depende de validação | 15/mai |
| OP-014 | Schoof ℓ≥3: Frobenius no anel quociente puro | B | ✅ FECHADO — fallback era curvas singulares, não bug Frobenius. JS+C++ 100% | 18/mai |

---

## §4. Protocolo do Agente

```
QUANDO detectar uma oportunidade durante pesquisa em labs/:
  1. Ler ROADMAP.md
  2. Verificar se já existe uma OP similar
  3. Se NÃO existe:
     - Atribuir próximo ID (OP-NNN)
     - Adicionar linha na tabela §1 (Pendentes)
     - Campos: ID, Descrição, Origem, Frentes relacionadas, Data, Notas
  4. Se JÁ existe:
     - Atualizar a coluna Notas com nova evidência
  5. Salvar o arquivo

QUANDO uma oportunidade for APROVADA pelo pesquisador:
  - Mover a linha de §1 para §2 (Em Andamento)
  - Criar pasta em obsidian/labs/ para o experimento

QUANDO uma oportunidade for CONCLUÍDA:
  - Mover a linha de §2 para §3 (Fechadas)
  - Registrar resultado na coluna Resultado
  - Se produziu conhecimento R3: atualizar REGISTRY.md
```

---

## §5. Métricas

| Métrica | Valor |
|---------|:-----:|
| Total de oportunidades | **22** |
| Fechadas/Concluídas | **16** |
| Em andamento | **1** |
| Pendentes | **5** |

---

## §6. A Grande Visão

```
                    ┌─────────────────────────────────┐
                    │    TEORIA UNIFICADA PRIMORIAL    │
                    │  "O CRT governa tudo:            │
                    │   uniformidade, ressonância,     │
                    │   complexidade."                 │
                    └────────────────┬────────────────┘
                                    │
              ┌─────────────────────┼─────────────────────┐
              ▼                     ▼                     ▼
    ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
    │   UNIFORMIDADE   │  │   RESSONÂNCIA    │  │  COMPLEXIDADE    │
    │ C_k ~ k log k    │  │ (d/q)=+1 filtra │  │ K~0.43·π²       │
    │ A + E + F + H    │  │ B                │  │ C + G            │
    └──────────────────┘  └──────────────────┘  └──────────────────┘
              │                     │                     │
              └─────────────────────┼─────────────────────┘
                                    ▼
                         Três faces do mesmo diamante.
```
