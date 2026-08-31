---
id: CCL-compatibilidade-primos-pi2-2026-05-09
tipo_documento: estudo.registro_execucao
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/compatibilidade_primos_pi2_2026-05-09.md`
> - **digest da origem:** `53e5b7345995b2f5…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: analisar_compatibilidade_primos_pi2.py

---
# Compatibilidade Natural dos Dominios com Primos e pi^2/6

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/analisar_compatibilidade_primos_pi2.py`

---

## Protocolo

- Limite: `10000000`.
- Corte de estabilidade testado: `24000`.
- Janela pos-corte: `500000`.
- Dominios testados sem `SPF`/cofactor: rodas, classes quadraticas, classes cubicas e `2adico32`.
- Compatibilidade mede proximidade entre distribuicao dos primos e fundo squarefree, alem de estabilidade entre janelas.

## Fundo squarefree e 6/pi^2

| universo | elegiveis | squarefree | densidade medida | densidade esperada | erro abs |
|---|---:|---:|---:|---:|---:|
| todos | 9976000 | 6064699 | 0.607928929 | 0.607927102 | 0.000001828 |
| U30 | 2660266 | 2526958 | 0.949889222 | 0.949886097 | 0.000003125 |
| U210 | 2280227 | 2211092 | 0.969680650 | 0.969675390 | 0.000005260 |
| U2310 | 2072934 | 2026837 | 0.977762437 | 0.977756019 | 0.000006419 |
| U30030 | 1913477 | 1882057 | 0.983579630 | 0.983575995 | 0.000003635 |

## Ranking pos-24000

| rank | dominio | tipo | celulas | TV primo vs esperado | TV primo vs squarefree | volatilidade | min suporte | score |
|---:|---|---|---:|---:|---:|---:|---:|---:|
| 1 | `Q2310` | potencia_2 | 30 | 0.006723 | 0.006768 | 0.010321 | 953 | 0.836092 |
| 2 | `U210` | roda | 48 | 0.007927 | 0.007904 | 0.012368 | 591 | 0.807059 |
| 3 | `2adico32` | 2adico | 16 | 0.003922 | 0.003946 | 0.006193 | 1812 | 0.795928 |
| 4 | `C210` | potencia_3 | 16 | 0.004254 | 0.004242 | 0.006873 | 1800 | 0.787724 |
| 5 | `U30` | roda | 8 | 0.002425 | 0.002425 | 0.003939 | 3651 | 0.765478 |
| 6 | `C30` | potencia_3 | 8 | 0.002425 | 0.002425 | 0.003939 | 3651 | 0.765478 |
| 7 | `Q210` | potencia_2 | 6 | 0.002076 | 0.002082 | 0.003215 | 4827 | 0.758164 |
| 8 | `Q30` | potencia_2 | 2 | 0.000756 | 0.000752 | 0.001224 | 14711 | 0.751587 |
| 9 | `C2310` | potencia_3 | 160 | 0.016525 | 0.016600 | 0.024895 | 163 | 0.626377 |
| 10 | `Q30030` | potencia_2 | 180 | 0.019645 | 0.019659 | 0.029873 | 141 | 0.563406 |
| 11 | `U2310` | roda | 480 | 0.030708 | 0.030832 | 0.046839 | 42 | 0.367704 |
| 12 | `C30030` | potencia_3 | 640 | 0.039121 | 0.039061 | 0.057919 | 31 | 0.256442 |
| 13 | `U30030` | roda | 5760 | 0.126623 | 0.125871 | 0.184951 | 0 | 0.000000 |

## Instabilidade antes de 24000

| dominio | primos pre | TV pre primo vs squarefree | TV media pos | volatilidade pos | razao pre/pos |
|---|---:|---:|---:|---:|---:|
| `Q2310` | 2663 | 0.011850 | 0.006768 | 0.010321 | 1.75 |
| `U210` | 2664 | 0.021200 | 0.007904 | 0.012368 | 2.68 |
| `2adico32` | 2667 | 0.010441 | 0.003946 | 0.006193 | 2.65 |
| `C210` | 2664 | 0.010308 | 0.004242 | 0.006873 | 2.43 |
| `U30` | 2665 | 0.005524 | 0.002425 | 0.003939 | 2.28 |
| `C30` | 2665 | 0.005524 | 0.002425 | 0.003939 | 2.28 |
| `Q210` | 2664 | 0.002722 | 0.002082 | 0.003215 | 1.31 |
| `Q30` | 2665 | 0.001370 | 0.000752 | 0.001224 | 1.82 |
| `C2310` | 2663 | 0.044808 | 0.016600 | 0.024895 | 2.70 |
| `Q30030` | 2662 | 0.054480 | 0.019659 | 0.029873 | 2.77 |
| `U2310` | 2663 | 0.093857 | 0.030832 | 0.046839 | 3.04 |
| `C30030` | 2662 | 0.119612 | 0.039061 | 0.057919 | 3.06 |
| `U30030` | 2662 | 0.412232 | 0.125871 | 0.184951 | 3.28 |

## Top 5 por compatibilidade com squarefree

| dominio | TV primo vs squarefree | TV max | celulas | min suporte |
|---|---:|---:|---:|---:|
| `Q30` | 0.000752 | 0.001787 | 2 | 14711 |
| `Q210` | 0.002082 | 0.003802 | 6 | 4827 |
| `U30` | 0.002425 | 0.003182 | 8 | 3651 |
| `C30` | 0.002425 | 0.003182 | 8 | 3651 |
| `2adico32` | 0.003946 | 0.005446 | 16 | 1812 |

## Leitura

- `6/pi^2` aparece como densidade global do fundo squarefree.
- Ao condicionar por rodas primoriais, a densidade squarefree sobe porque os quadrados dos primos da roda ja foram removidos.
- Para primos naturais, os dominios mais compativeis sao os que preservam equidistribuicao e baixa volatilidade pos-24000.
- Classes quadraticas comprimem a roda e tendem a estabilizar mais cedo, mas podem esconder resolucao.
- Rodas maiores aumentam resolucao, mas perdem suporte por celula.

## Conclusao

O dominio mais equilibrado pelo score desta validacao foi `Q2310`.

A constante `pi^2/6` nao aparece como seletor direto de primos; ela aparece como normalizador do fundo squarefree sobre o qual os primos se distribuem.
