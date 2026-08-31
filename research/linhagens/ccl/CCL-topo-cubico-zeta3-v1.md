---
id: CCL-topo-cubico-zeta3-v1
tipo_documento: avaliacao.relatorio_validacao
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/10_elevacoes_zeta/topo_cubico_zeta3_v1.md`
> - **digest da origem:** `6a73bf4b6458a25f…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_topo_cubico_zeta3.py

---
# Topo Cubico zeta(3) V1

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao computacional: `codigos/validar_topo_cubico_zeta3.py`
> Relatorio: `resultados/topo_cubico_zeta3_MAX10000000_2026-05-08.md`

---

## 1. Correcao conceitual

A Elevação Cúbica não deve ser lida como "o domínio onde não existem primos" sem qualificação.

A formulação sustentada é:

> Em `zeta(3)`, o topo geométrico é `X^3`; os semiprimos são os fundos próprios da lente cúbica, isto é, a camada `Omega=2`.

Portanto existem duas leituras diferentes:

| Objeto | Significado |
|---|---|
| Topo cúbico | A fronteira geométrica `X^3`. |
| Fundo próprio de `zeta(3)` | A camada `Omega=2`, formada por semiprimos. |
| Camada herdada | A camada `Omega=1`, formada por primos vindos da lente `zeta(2)`. |

---

## 2. Teorema operacional da bolha elevada

Considere uma bolha `X -> X^k`.

1. Usamos todos os primos `p <= X` como crivo.
2. Observamos os sobreviventes em `(X, X^k]`.
3. Qualquer sobrevivente tem todos os fatores primos maiores que `X`.

Se um sobrevivente `n <= X^k` tivesse `Omega(n) >= k`, então `n` teria pelo menos `k` fatores primos, todos maiores que `X`.
O produto desses fatores seria maior que `X^k`, contradizendo a condição `n <= X^k`.

Logo:

```text
Depois de crivar por p <= X, a bolha X^k contem apenas camadas Omega <= k-1.
```

Para `k=3`:

```text
Bolha cubica X^3 = primos herdados Omega=1 + semiprimos proprios Omega=2.
```

---

## 3. Resultado validado

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/validar_topo_cubico_zeta3.py 10000000
```

Resultado para os casos cúbicos:

| X | primos herdados `Omega=1` | semiprimos próprios `Omega=2` | `Omega>=3` |
|---:|---:|---:|---:|
| 7 | 64 | 13 | 0 |
| 11 | 212 | 64 | 0 |
| 20 | 999 | 367 | 0 |
| 47 | 9901 | 4523 | 0 |
| 100 | 78473 | 42286 | 0 |
| 200 | 539731 | 295740 | 0 |

Em todos os casos medidos, `Omega>=3` foi zero.

---

## 4. Interpretação para a pesquisa de domínios

A Cúbica possui dois níveis:

1. **Geometria do topo:** `X^3` define a bolha observável.
2. **Fundo próprio:** dentro da bolha, a novidade de `zeta(3)` é a camada `Omega=2`.

Os primos ainda aparecem no topo cúbico porque são sobreviventes de qualquer crivo por fatores menores.
Mas eles não são a contribuição característica de `zeta(3)`.

Ao projetar a lente cúbica para a camada própria:

```text
zeta(3) propria = sobreviventes cubicos com Omega=2.
```

Nesse recorte, os primos desaparecem por definição.

---

## 5. Consequência imediata

As próximas análises de Elevação Cúbica devem medir separadamente:

| Medida | Pergunta |
|---|---|
| `cubica_total` | Como a bolha `X^3` distribui todos os sobreviventes? |
| `cubica_herdada` | Como os primos `Omega=1` se distribuem dentro da bolha? |
| `cubica_propria` | Como os semiprimos `Omega=2` se distribuem como fundo de `zeta(3)`? |
| `cubica_exclusao` | Onde a camada `Omega>=3` começaria se o topo fosse ampliado? |

Essa separação deve substituir a leitura anterior "Cúbica descobre semiprimos" por:

> A Elevação Cúbica define o topo `X^3`; a projeção própria de `zeta(3)` isola semiprimos como fundos da camada cúbica.
