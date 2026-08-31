---
id: PSQ-uniformidade-tensorial-vaughan-resumo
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
> - **origem legada:** `obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/RESUMO.md`
> - **digest da origem:** `a8ddd85e8a7f0a1a…`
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
# Uniformidade Tensorial Vaughan — Resumo & Próximos Passos

> **Frente A** | **Status:** Cadeia dedutiva COMPLETA, preprint PENDENTE

---

## Estado Atual

Cadeia lógica provada:
```
CRT independência → CLT (Berry-Esseen=0.014) → S(χ)~N_C(0,σ²) → |S|²~Exp(ν=2) → C_k ~ k log k
      ↑                                                                              ↑
  Estrutura               Teorema ρ<0 (identidade algébrica)                  EVT + Mertens
```

## Resultados Confirmados

| # | Resultado | Status |
|---|-----------|:------:|
| 1 | Large Sieve: supressão 1.4×10⁹ para k=11 | ✅ |
| 2 | Elliott-Halberstam: primoriais excedem BV por 10¹¹× | ✅ |
| 3 | Vaughan: Tipo I domina para k≥6 (ratio 2.6:1) | ✅ |
| 4 | **TEOREMA**: ρ(I,II) < 0 é estrutural | ✅ PROVADO |
| 5 | ρ = -1/√r + O(1/N), erro < 0.002 | ✅ |
| 6 | |S(χ)|² ~ Exp(σ²), ν_eff = 2 | ✅ |
| 7 | Re(S), Im(S) Gaussianos (KS D=0.005) | ✅ |
| 8 | Berry-Esseen bound = 0.014 | ✅ |
| 9 | C_k ~ log φ(q) ~ k log k via EVT | ✅ |

**11 programas C++** | **12 relatórios de resultados** | **6 referências teóricas**

## Próximos Passos

| # | Ação | Prioridade | Esforço |
|:-:|------|:----------:|:-------:|
| 1 | **Figuras de alta fidelidade** (6 gráficos: C_k vs k, distribuição |S|², ρ vs k, Large Sieve, etc.) | 🥇 | 1 sessão |
| 2 | **Revisão final de inglês** do preprint v1.0 | 🥇 | 30 min |
| 3 | **Criar conta arXiv e submeter** — math.NT + math.CO | 🥇 | 30 min |
| 4 | **Sincronizar preprint PT-BR** com últimas correções | 🥈 | 30 min |
| 5 | **Escalar C_k para k=12** se memória permitir, ou bound por amostragem | 🥈 | 1 sessão |
| 6 | **Formalizar ρ<0 em desigualdade quantitativa** para C_k (incluindo Tipo I, Tipo II, potências de primos) | 🥉 | difícil |

## Bloqueadores

- Preprint v1.0 LaTeX já compilado → faltam apenas figuras + inglês
- arXiv ANTES de GitHub (proteger prioridade intelectual)

## Arquivos-chave
- `README.md` — visão geral completa
- `codigo/` — 11 programas C++ (single-file, g++ -O3)
- `teoria/prova_rho_negativo.md` — demonstração formal do teorema
- `resultados/` — 12 relatórios
- Preprint: `artigos/coordenadas_primoriais/en/preprint_v1.0.tex`
