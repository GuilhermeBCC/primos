---
id: CCL-reavaliacao-m2310-fundo-squarefree-2026-05-09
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/reavaliacao_m2310_fundo_squarefree_2026-05-09.md`
> - **digest da origem:** `9a18dfb5b6ac5870…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: reavaliar_dominios_m2310_com_fundo.py

---
# Reavaliacao M2310 com Fundo Squarefree

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/reavaliar_dominios_m2310_com_fundo.py`

---

## Protocolo

- Limite: `10000000`.
- Corte de estabilidade: `24000`.
- Janela: `500000`.
- Universo: `gcd(n, 2310)=1`.
- Dominios: `M2310 quadratico_spf` e `M2310 q2 cofactor`.
- Camadas: `primos`, `squarefree compostos`, `nao-squarefree`.

## Distancia media por janela pos-24000

| dominio | TV primo vs sq comp | max | TV primo vs nao-sq | max | TV sq comp vs nao-sq | max |
|---|---:|---:|---:|---:|---:|---:|
| M2310 quadratico_spf | 0.968510 | 0.970167 | 0.981303 | 0.984602 | 0.489283 | 0.512740 |
| M2310 q2 cofactor | 0.966445 | 0.967655 | 0.965575 | 0.969605 | 0.034605 | 0.067046 |

## Distancia acumulada

| dominio | TV primo vs sq comp | TV primo vs nao-sq | TV sq comp vs nao-sq |
|---|---:|---:|---:|
| M2310 quadratico_spf | 0.968490 | 0.981181 | 0.423073 |
| M2310 q2 cofactor | 0.966457 | 0.965590 | 0.020993 |

## Fronteira classe 1 em q2 cofactor

| camada | total | classe 1 | share classe 1 | share fora classe 1 |
|---|---:|---:|---:|---:|
| primos | 664574 | 664574 | 1.000000 | 0.000000 |
| squarefree compostos | 1367138 | 45858 | 0.033543 | 0.966457 |
| nao-squarefree | 46208 | 1590 | 0.034410 | 0.965590 |

## Suporte q2 cofactor

| classes | suporte min | mediana | media | max |
|---:|---:|---:|---:|---:|
| 30 | 45538 | 47132 | 69264.00 | 712022 |

## Maiores residuos em q2 cofactor

| classe | residual | share primos | share sq comps | primos | sq comps |
|---:|---:|---:|---:|---:|---:|
| 1 | 0.966457 | 1.000000 | 0.033543 | 664574 | 45858 |
| 1831 | -0.032169 | 0.000000 | 0.032169 | 0 | 43980 |
| 331 | -0.032523 | 0.000000 | 0.032523 | 0 | 44464 |
| 631 | -0.032855 | 0.000000 | 0.032855 | 0 | 44918 |
| 709 | -0.032856 | 0.000000 | 0.032856 | 0 | 44919 |
| 1219 | -0.032875 | 0.000000 | 0.032875 | 0 | 44945 |
| 1681 | -0.033020 | 0.000000 | 0.033020 | 0 | 45143 |
| 361 | -0.033065 | 0.000000 | 0.033065 | 0 | 45204 |

## Menores residuos em q2 cofactor

| classe | residual | share primos | share sq comps | primos | sq comps |
|---:|---:|---:|---:|---:|---:|
| 1171 | -0.034038 | 0.000000 | 0.034038 | 0 | 46534 |
| 1549 | -0.034036 | 0.000000 | 0.034036 | 0 | 46532 |
| 991 | -0.034024 | 0.000000 | 0.034024 | 0 | 46515 |
| 1369 | -0.033872 | 0.000000 | 0.033872 | 0 | 46308 |
| 2209 | -0.033854 | 0.000000 | 0.033854 | 0 | 46283 |
| 169 | -0.033762 | 0.000000 | 0.033762 | 0 | 46157 |
| 961 | -0.033589 | 0.000000 | 0.033589 | 0 | 45921 |
| 2179 | -0.033511 | 0.000000 | 0.033511 | 0 | 45814 |

## Amostra de residuos extremos em quadratico_spf

| sinal | celula | residual | share primos | share sq comps | primos | sq comps |
|---|---|---:|---:|---:|---:|---:|
| positivo | `(2011, 1081)` | 0.002147 | 0.002147 | 0.000000 | 1427 | 0 |
| positivo | `(709, 697)` | 0.002146 | 0.002146 | 0.000000 | 1426 | 0 |
| positivo | `(421, 1469)` | 0.002141 | 0.002141 | 0.000000 | 1423 | 0 |
| positivo | `(361, 1339)` | 0.002135 | 0.002135 | 0.000000 | 1419 | 0 |
| positivo | `(1369, 1643)` | 0.002135 | 0.002135 | 0.000000 | 1419 | 0 |
| negativo | `(631, 13)` | -0.003543 | 0.000000 | 0.003543 | 0 | 4844 |
| negativo | `(1, 13)` | -0.003542 | 0.000000 | 0.003542 | 0 | 4843 |
| negativo | `(991, 13)` | -0.003542 | 0.000000 | 0.003542 | 0 | 4843 |
| negativo | `(709, 13)` | -0.003542 | 0.000000 | 0.003542 | 0 | 4842 |
| negativo | `(751, 13)` | -0.003542 | 0.000000 | 0.003542 | 0 | 4842 |

## Conclusao computacional

- `q2 cofactor` separa primos de compostos porque primos herdados ficam em `cofactor=1`.
- `quadratico_spf` amplia a separacao por codificar simultaneamente a classe quadratica de `n` e o residue do menor fator.
- A separacao entre primos e `squarefree compostos` fica muito maior nos dominios mistos do que em `Q2310` puro.
- Isso indica que o ganho operacional de `M2310 quadratico_spf` vem de informacao de composicao, nao apenas do fundo squarefree.
- A camada `nao-squarefree` continua util como controle de contaminacao quadratica.
