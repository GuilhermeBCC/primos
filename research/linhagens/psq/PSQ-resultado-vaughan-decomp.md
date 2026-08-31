---
id: PSQ-resultado-vaughan-decomp
tipo_documento: estudo.relatorio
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
> - **origem legada:** `obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_vaughan_decomp.md`
> - **digest da origem:** `5b2273aba1fd8c4a…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: vaughan_decomp.cpp

---
# Resultado: Decomposição de Vaughan — Tipo I vs Tipo II
## Pesquisa de Guilherme Farias Lima
## Data: 14 de Maio de 2026 | Nível de Rigor: R3

---

## 🔴 RESULTADO PRINCIPAL: Tipo I Domina para k Grande

A decomposição de Vaughan (com U=V=N^{1/3}=36, N=50000) revela que a energia
espectral de S(chi) migra progressivamente do Tipo II para o Tipo I conforme k cresce:

| k | C_k(Lambda) | C_k(TypeI) | C_k(TypeII) | Ratio I/II | Dominante |
|---|-------------|------------|-------------|------------|-----------|
| 3 |     4.4874  |    3.0239  |     5.0857  |     0.05   | TIPO II   |
| 4 |     4.1670  |   11.5869  |     6.7733  |     0.22   | TIPO II   |
| 5 |     4.9028  |    7.7853  |     5.7815  |     0.39   | TIPO II   |
| 6 |     7.0942  |    8.9038  |    13.4248  |     1.16   | TIPO I    |
| 7 |     8.3469  |    7.9869  |    24.2865  |     2.75   | TIPO I    |

Tendência clara: Ratio I/II = {0.05, 0.22, 0.39, 1.16, 2.75} — crescente com k.

## Observações Críticas

1. **Cancelamento cruzado:** ||TypeI||^2 + ||TypeII||^2 = 194% + 94% = 288% > 100%.
   Os termos se cancelam parcialmente. Lambda total é MAIS uniforme que cada componente.

2. **C_k(TypeI) permanece O(k):** valores entre 3.0 e 11.6 — controlado.

3. **C_k(TypeII) cresce mais rápido:** 5.1 → 24.3 — mas sua energia relativa cai.

## Implicação para o Caminho Híbrido 2+4

A transição Tipo II → Tipo I conforme k cresce VALIDA a abordagem:
- Bonami-Beckner (grau 1) aplicável aos termos Tipo I
- Large Sieve controla os termos Tipo II (cuja contribuição diminui)
- O cancelamento cruzado garante que Lambda total é mais uniforme

## Programa Associado

| Programa | Função |
|---|---|
| `vaughan_decomp.cpp` | Decomposição de Vaughan + DFT tensorial por componente |

## Verificação

max|TypeI + TypeII - Lambda| = 1.45e-14 (precisão de máquina).
