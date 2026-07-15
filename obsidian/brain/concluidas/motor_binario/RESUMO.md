# Motor Binário — Resumo Final

> **Status:** MADURO | 12 arquivos + codigo/scratch/

---

## Principais Descobertas

| # | Descoberta | Verificação |
|---|------------|-------------|
| 1 | Motor V1: **4.78s em 10¹¹** (1.60× primesieve, 12 threads) | π(10¹¹) = 4.118.054.813 ✅ |
| 2 | Motor Binário v3 (tile+scatter): **0.139s em 10⁹** single-thread (1.70× PS) | Contagem correta ✅ |
| 3 | **popcount(fita) = φ(P#)** com 15 dígitos de precisão — fita É o Produto de Euler | ZQ4 Mertens ✅ |
| 4 | **γ medível via popcount** sem aritmética float: erro rel. 40.4%→0.75% (abs. 0.233→0.0043), P=7→997 | pnt_fita.cpp ✅ |
| 5 | **Entropia Shannon → 1.0** monotonicamente = PNT codificado em bits | ponte_mat_cs.cpp ✅ |
| 6 | **φ(P_k#)/φ(P_{k-1}#) = P-1** EXATO via popcount | 15 dígitos ✅ |
| 7 | **Scatter domina 77%** do tempo — tile é <15% | Profiling motor_binario_v2 ✅ |
| 8 | **var/mean² dos gaps cresce** de 0.10 a 0.32 com taxa DECRESCENTE → consistente com RH | cruzamento_completo.cpp ✅ |
| 9 | **Primeiro lixo = 49 = 7²** invariante em TODOS os níveis P₄..P₁₀ | Confirmado ✅ |
| 10 | **16 traduções PNT↔fita** verificadas (dicionário bidirecional Mat↔CS) | ponte_mat_cs.cpp ✅ |

## Inovações

1. **Arquitetura de 3 engrenagens**: Roda de Domínio + Roda Fixa + Roda Quadrática com clonagem fractal `memcpy+AND`
2. **Tile AND (p≤50)**: zero aritmética no regime 1 — SIMD-friendly
3. **Scatter 8-hits (p>50)**: 8 loops com step p, sem Duff's device — pesquisa original
4. **Ponte bidirecional CS↔Mat**: Mertens prevê popcount/segmento com 8-10% de erro ANTES de executar o crivo
5. **Fita como Objeto Fundamental (C13)**: inversão do PNT — a fita é o objeto exato, PNT é a sombra assintótica
6. **Portais nos hits**: masks de primos com mesmo resíduo mod 30 são idênticas — 6 portais de conjugação

## Desafios / Limitações

- **Regra de Ouro**: NÃO clonar primesieve (mod 30, Duff's device, sievingPrime=p/30 → PROIBIDO)
- **Limite da arquitetura**: scatter domina ~77% — otimizações no tile dão rendimento marginal (~15%)
- **Barreira 10T**: primesieve retoma liderança em 10T+ por gestão superior de RAM/L3
- **Roda P₆(30030) e P₅(2310)**: ambas mais lentas que P₄(210) — curva em U
- **Motor Binário v6 (scatter_const template)**: +70% mais lento — function pointer impede inlining
- **Prefetch**: neutro/pior em padrões irregulares de crivo

## Arquivos-chave
- `motor_primorial_v1.md` / `v2.md` — artigos do Motor
- `resultado_zq4_mertens.md` — Mertens via popcount
- `resultado_ponte_mat_cs.md` — dicionário 16 traduções
- `resultado_pnt_fita.md` — convergência de γ
- `resultado_cruzamento_completo.md` — gaps, portais, primeiro lixo
- `LOG_PESQUISA.md` — registro completo de técnicas testadas
