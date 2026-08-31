---
id: PSQ-uniformidade-tensorial-vaughan-readme
tipo_documento: sintese.relatorio_final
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
> - **origem legada:** `obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/README.md`
> - **digest da origem:** `a5eafb0f1509a3b2…`
> - **o original declara:** *"Status: ✅ Cadeia dedutiva completa"*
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
> - **verificação pendente:** corpo cita 8 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
# Uniformidade Tensorial via Vaughan — Pesquisa Completa

## Autor: Guilherme Farias Lima
## Data: 14 de Maio de 2026
## Status: ✅ Cadeia dedutiva completa

---

## Objetivo

Provar que $C_k = \mathcal{O}(k \log k)$ para módulos primoriais, onde
$$C_k = \frac{\max_{\chi \neq \chi_0} |S(\chi)|^2}{\text{avg}_{\chi \neq \chi_0} |S(\chi)|^2}, \quad S(\chi) = \sum_{n \le N} \Lambda(n)\chi(n)$$

## Cadeia Lógica Provada

```
CRT independência  →  CLT (Berry-Esseen=0.014)  →  S(χ)~N_C(0,σ²)  →  |S|²~Exp(ν=2)  →  C_k ~ log φ(q) ~ k log k
      ↑                                                                                          ↑
  Estrutura              Teorema ρ<0 (identidade algébrica)                              EVT + Mertens
  produto                                                                                
```

## Resultados Principais

| # | Resultado | Status |
|---|-----------|--------|
| 1 | Large Sieve: supressão 1.4×10⁹ para k=11 | ✅ Verificado |
| 2 | Elliott-Halberstam empírico: primoriais excedem BV por 10¹¹× | ✅ Verificado |
| 3 | Vaughan: Tipo I domina para k≥6 (ratio 2.6:1) | ✅ Verificado |
| 4 | **TEOREMA**: ρ(I,II) < 0 é estrutural | ✅ **PROVADO** |
| 5 | Fórmula: ρ = -1/√r + O(1/N), erro < 0.002 | ✅ Verificado |
| 6 | |S(χ)|² ~ Exp(σ²), ν_eff = 2 para todo k | ✅ Verificado |
| 7 | Re(S), Im(S) Gaussianos (KS D=0.005) | ✅ Verificado |
| 8 | Berry-Esseen bound = 0.014 | ✅ Calculado |
| 9 | C_k ~ log φ(q) ~ k log k via EVT | ✅ Derivado |

## Estrutura da Pasta

```
uniformidade_tensorial_vaughan/
├── README.md                       ← Este arquivo
├── codigo/                         ← 11 programas C++
│   ├── vaughan_decomp.cpp          — Decomposição Tipo I/II
│   ├── vaughan_hibrido.cpp         — Transição energia I/II, Bonami-Beckner
│   ├── cancelamento_cruzado.cpp    — Padrão de interferência por caractere
│   ├── cancelamento_full.cpp       — DFT completa k=3..9 com slicing
│   ├── cancelamento_k89.cpp        — Extensão k=8,9 (versão preliminar)
│   ├── prova_rho_negativo.cpp      — Verificação algébrica ρ = -1/√r
│   ├── distribuicao_Schi.cpp       — Momentos, histograma, ν_eff
│   ├── gaussianidade_CLT.cpp       — KS test, Berry-Esseen, convergência N
│   ├── large_sieve_primorial.cpp   — Supressão vs bound trivial
│   ├── ck_k11_v2.cpp              — C_k tensorial via DFT, k≤11
│   └── ck_estabilidade_N.cpp       — Estabilidade C_k/k vs N
├── teoria/                         ← Documentos teóricos
│   ├── prova_rho_negativo.md       — Demonstração formal do Teorema ρ<0
│   └── teorema_cancelamento_cruzado.md — Proposições e conjectura
└── resultados/                     ← 12 logs de pesquisa
    ├── resultado_vaughan_decomp.md
    ├── resultado_caminho_hibrido.md
    ├── resultado_interferencia_destrutiva.md
    ├── resultado_cancelamento_full_dft.md
    ├── resultado_prova_rho_negativo.md
    ├── resultado_distribuicao_exponencial.md
    ├── resultado_CLT_gaussianidade.md
    ├── resultado_conexao_teoria.md
    ├── resultado_large_sieve_granville.md
    ├── resultado_4_caminhos_prova_Ck.md
    ├── resultado_somas_caracteres_ck.md
    └── resultado_ck_k11_estabilidade.md
```

## Como Compilar e Executar

Todos os programas são single-file C++:
```bash
g++ -O3 -march=native -o prog programa.cpp -lm
./prog
```

## Referências Teóricas

1. Bober, Goldmakher, Granville, Koukoulopoulos — JEMS 2018 (caudas duplamente exponenciais)
2. Lamzouri — Math. Ann. 2023 (CLT para somas de caracteres)
3. Harper — arXiv:2012.15851 (better than square-root cancellation)
4. Kowalski, Sawin — Compos. Math. 2016 (caminhos Gaussianos)
5. Montgomery, Vaughan — Cambridge 2007 (framework clássico)
6. O'Donnell — Cambridge 2014 (análise em grupos produto)

## Conexão com o Preprint

Os resultados desta pesquisa estão integrados na **Seção 8.2** do preprint v1.0:
- `artigos/coordenadas_primoriais/en/preprint_v1.0.tex`
- `artigos/coordenadas_primoriais/pt_br/preprint_v1.0.tex`
