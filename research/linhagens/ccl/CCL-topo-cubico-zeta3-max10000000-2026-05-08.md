---
id: CCL-topo-cubico-zeta3-max10000000-2026-05-08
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/topo_cubico_zeta3_MAX10000000_2026-05-08.md`
> - **digest da origem:** `25d3cee5fb8643c5…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_topo_cubico_zeta3.py

---
# Topo Cubico e Fundos Semiprimos em zeta(3)

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/validar_topo_cubico_zeta3.py`

---

## Hipotese operacional

A leitura corrigida e:

> Em `zeta(3)`, o topo geometrico e `X^3`; os semiprimos sao os fundos proprios da lente cubica, isto e, a camada `Omega=2`.

A validacao separa:

- `topo`: limite geometrico `X^k` da bolha observacional;
- `camadas herdadas`: sobreviventes com `Omega < k-1`;
- `fundo proprio`: sobreviventes com `Omega = k-1`;
- `camadas impossiveis`: sobreviventes com `Omega >= k`.

- Limite computacional de topo: `10000000`

## Resultado numerico

| X | k | topo X^k | camada propria | herdados | proprios | proibidos Omega>=k | distribuicao Omega |
|---:|---:|---:|---:|---:|---:|---:|---|
| 7 | 2 | 49 | Omega=1 | 0 | 11 | 0 | Omega=1: 11 |
| 7 | 3 | 343 | Omega=2 | 64 | 13 | 0 | Omega=1: 64, Omega=2: 13 |
| 7 | 4 | 2401 | Omega=3 | 542 | 6 | 0 | Omega=1: 353, Omega=2: 189, Omega=3: 6 |
| 11 | 2 | 121 | Omega=1 | 0 | 25 | 0 | Omega=1: 25 |
| 11 | 3 | 1331 | Omega=2 | 212 | 64 | 0 | Omega=1: 212, Omega=2: 64 |
| 11 | 4 | 14641 | Omega=3 | 2960 | 81 | 0 | Omega=1: 1710, Omega=2: 1250, Omega=3: 81 |
| 20 | 2 | 400 | Omega=1 | 0 | 70 | 0 | Omega=1: 70 |
| 20 | 3 | 8000 | Omega=2 | 999 | 367 | 0 | Omega=1: 999, Omega=2: 367 |
| 20 | 4 | 160000 | Omega=3 | 26610 | 751 | 0 | Omega=1: 14675, Omega=2: 11935, Omega=3: 751 |
| 47 | 2 | 2209 | Omega=1 | 0 | 314 | 0 | Omega=1: 314 |
| 47 | 3 | 103823 | Omega=2 | 9901 | 4523 | 0 | Omega=1: 9901, Omega=2: 4523 |
| 47 | 4 | 4879681 | Omega=3 | 652690 | 24032 | 0 | Omega=1: 340606, Omega=2: 312084, Omega=3: 24032 |
| 100 | 2 | 10000 | Omega=1 | 0 | 1204 | 0 | Omega=1: 1204 |
| 100 | 3 | 1000000 | Omega=2 | 78473 | 42286 | 0 | Omega=1: 78473, Omega=2: 42286 |
| 200 | 2 | 40000 | Omega=1 | 0 | 4157 | 0 | Omega=1: 4157 |
| 200 | 3 | 8000000 | Omega=2 | 539731 | 295740 | 0 | Omega=1: 539731, Omega=2: 295740 |

## Leitura de zeta(3)

Nos casos cubicos medidos:

| X | primos herdados Omega=1 | semiprimos proprios Omega=2 | Omega>=3 | fracao semiprima entre sobreviventes |
|---:|---:|---:|---:|---:|
| 7 | 64 | 13 | 0 | 0.168831 |
| 11 | 212 | 64 | 0 | 0.231884 |
| 20 | 999 | 367 | 0 | 0.268668 |
| 47 | 9901 | 4523 | 0 | 0.313575 |
| 100 | 78473 | 42286 | 0 | 0.350169 |
| 200 | 539731 | 295740 | 0 | 0.353980 |

## Demonstracao curta

Na bolha `X -> X^k`, todos os primos `p <= X` ja foram usados como crivo.
Se um sobrevivente `n` ainda tivesse `Omega(n) >= k`, seus `k` menores fatores primos seriam todos maiores que `X`.
Assim, o produto desses fatores seria maior que `X^k`, contradizendo `n <= X^k`.
Portanto, dentro da bolha elevada, so podem existir camadas `Omega <= k-1`.

Para `k=3`, isso implica:

```text
sobreviventes em (X, X^3] depois de crivar p <= X
= primos herdados (Omega=1) + semiprimos proprios (Omega=2)
```

## Conclusao

- O topo da lente `zeta(3)` e a Elevacao Cubica `X^3`.
- Os semiprimos nao sao o topo; eles sao os fundos proprios da lente cubica.
- Os primos ainda existem na bolha cubica como camada herdada de `zeta(2)`.
- Ao isolar a camada caracteristica `Omega=2`, os primos desaparecem por definicao.
- A proxima pesquisa deve decompor a bolha cubica em `heranca zeta(2)` versus `camada propria zeta(3)` dentro dos dominios primoriais.
