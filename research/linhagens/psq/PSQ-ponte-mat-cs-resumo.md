---
id: PSQ-ponte-mat-cs-resumo
tipo_documento: operacao.estado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/RESUMO.md`
> - **digest da origem:** `4a2d10944d349863…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema

---
# Ponte Matemática ↔ Ciência da Computação — Resumo & Próximos Passos

> **Frente F** | **Status:** MADURO — 24 programas C++, 100K zeros, 6 equivalências RH testadas

---

## Estado Atual

### Tier 1 — Verificações Exatas (certificadas)
| # | Verificação | Resultado | Escala |
|---|-------------|-----------|:------:|
| 1 | **Nicolas Inequality** | Zero violações, excesso +2.98×10⁻⁶ no último primo | 50.847.533 primos (10⁹) |
| 2 | **Robin Inequality** | Zero violações acima de 5040 (26 violadores conhecidos confirmados) | 99.994.960 valores (10⁸) |
| 3 | **Bound de ψ(x)** | \|ψ(x)-x\|/√x ≤ 0.457, oscilante, sem tendência de crescimento | 10¹¹ |
| 4 | **π(x) verificado** | Erro < 0.01% contra x/ln(x) | 10⁶–10¹² |

### Tier 2 — Com 100K zeros (convergido)
| # | Resultado | Dados |
|---|-----------|-------|
| 5 | **Fórmula Explícita**: erro 0.003 com 100K zeros (106× melhor que 1 zero) | 10⁶ |
| 6 | **Discriminação Re=0.5 vs Re=0.6**: Re=0.5 vence 7/7 (até 1286×) | 100K zeros |
| 7 | **Li Criterion**: λ_n > 0 para n=1..100 (λ₁ = 0.023074, 99.9% do exato) | 100K zeros |

### Tier 3 — Padrões observados
| # | Padrão | Dados |
|---|--------|-------|
| 8 | **R_crivo < 0** em todas as escalas, depende da roda (NÃO universal) | 4 rodas |
| 9 | **Autocorrelação negativa**: lag-1 = -0.029 (10⁹), decai com escala | 10⁹–10¹⁸ |
| 10 | **Lemke-Oliver**: deficiência ~6pp em 10¹¹, decai como C/ln(x) | 10⁶–10¹¹ |

### Tier 4 — Resultados Negativos (documentados)
| # | Hipótese | Resultado |
|---|----------|-----------|
| 11 | **CLT → RH** | ❌ FALHOU — STRONG ratio cresce 10× (π-li dominado por zeros) |
| 12 | **R_crivo "universal"** | ❌ Corrigido — depende da roda, sinal invertido, exemplo fabricado |

## As 5 Lições

1. **A fita é um oráculo preciso** — π(x) com 0.01% de erro
2. **100K zeros bastam para quase-exatidão** — λ₁ a 99.9%
3. **Verificar ≠ provar** — 50M primos sem violação não é prova
4. **Propriedades locais ≠ globais** — var/mean² < 1 não implica |π-li| limitado
5. **Auditar é tão importante quanto descobrir** — errata R_crivo detectada por auditoria

## Próximos Passos

| # | Ação | Prioridade | Esforço |
|:-:|------|:----------:|:-------:|
| 1 | **Escalar Nicolas para 10¹¹** (streaming) — fortalecer evidência | 🥇 | 1 sessão |
| 2 | **Fórmula Explícita com 1M zeros** — testar convergência em 10⁹ | 🥈 | dados + 1 sessão |
| 3 | **R_crivo convergência**: medir com roda 30030 e 510510 para confirmar → 0 | 🥈 | 1 sessão |
| 4 | **Paper "Laboratório Computacional da RH"** — compilar Tiers 1-3 como artigo de matemática experimental | 🥈 | 2 sessões |
| 5 | **Nota técnica**: Autocorrelação e Hardy-Littlewood como errata metodológica | 🥉 | 1 sessão |
| 6 | **Conectar com Frente A**: medir C_k análogo ponderado por Λ nos módulos da ponte | 🥉 | exploratório |

## Bloqueadores

- Precisa de dataset de 1M zeros de Odlyzko (público, mas falta download/parse)
- R_crivo → 0 precisa de mais 2 rodas para confirmar tendência

## Arquivos-chave
- `revisao_completa.md` — revisão final com todos os Tiers (10KB)
- `17_fatos.md` — 17 fatos verificados (20KB)
- `LOG_PESQUISA.md` — registro completo (18KB)
- `roadmap_rh.md` — roadmap para RH (10KB)
- `conservacao_julia_primorial.md` — Julia-Spector (12KB)
- `medida_zero.md` — análise de medida zero (11KB)
- `codigo/` — 24 programas C++ verificados
