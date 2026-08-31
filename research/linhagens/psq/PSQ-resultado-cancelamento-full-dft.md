---
id: PSQ-resultado-cancelamento-full-dft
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
> - **origem legada:** `obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_cancelamento_full_dft.md`
> - **digest da origem:** `0654439eaf15fc61…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: cancelamento_full.cpp

---
# Resultado: Cancelamento Cruzado — DFT Completa k=3..9
## Pesquisa de Guilherme Farias Lima
## Data: 14 de Maio de 2026 | Nível de Rigor: R3

---

## 🔴 RESULTADO PRINCIPAL: Interferência Destrutiva com rho ~ -0.64

A correlação espectral estabiliza (não converge para -1):
k=3: +0.002, k=4: -0.261, k=5: -0.128, k=6: -0.321, k=7: -0.647, k=8: -0.641, k=9: -0.622

O valor de equilíbrio é rho ~ -0.64 (forte, mas não total).

## 🟡 RESULTADO: Bonami-Beckner (C<=9) NÃO é suficiente

C_k(Tipo I) para k>=8 excede 9:
k=7: 5.49 ✅, k=8: 11.87 ❌, k=9: 15.91 ❌

O Tipo I de Vaughan NÃO tem grau efetivo 1 no grupo CRT.

## 🔴 RESULTADO: O Mecanismo Real é a Interferência, Não BB

O que mantém C_k(Lambda) controlado é:
1. rho ~ -0.64 constante (interferência destrutiva forte)
2. r = E_I/E_II crescendo (Tipo I domina em energia)
3. C_k(II) cresce mais rápido que C_k(I), mas perde energia

A combinação desses 3 fatores dá:
C_k(Lambda) ~ max[C_k(I), C_k(II)] * fator_de_supressão(rho, r)

## Dados Completos (DFT exata, slicing correto)

| k | rho    | r     | C_k(F) | C_k(I) | C_k(II) | %150-180 |
|---|--------|-------|--------|--------|---------|----------|
| 3 | +0.002 | 0.01  | 4.49   | 1.38   | 4.28    | 14.3%    |
| 4 | -0.261 | 0.02  | 4.17   | 4.55   | 4.56    | 34.0%    |
| 5 | -0.128 | 0.11  | 4.90   | 7.68   | 5.47    | 23.0%    |
| 6 | -0.321 | 0.47  | 7.09   | 5.54   | 8.19    | 26.1%    |
| 7 | -0.647 | 2.14  | 8.35   | 5.49   | 14.95   | 44.5%    |
| 8 | -0.641 | 2.43  | 9.17   | 11.87  | 31.84   | 44.4%    |
| 9 | -0.622 | 2.60  | 12.29  | 15.91  | 49.92   | 39.9%    |

## Conclusão Atualizada

A tese C_k = O(k log k) permanece fortemente suportada empiricamente,
mas o mecanismo é mais sutil que o caminho híbrido simples:
- NÃO é Bonami-Beckner puro (C_k(I) > 9 para k >= 8)
- É a INTERFERÊNCIA DESTRUTIVA CONSTANTE (rho ~ -0.64) que suprime
- Isso é uma propriedade estrutural da identidade de Vaughan + CRT

## Programas

| Programa | Função |
|---|---|
| `cancelamento_full.cpp` | DFT completa com slicing correto, k=3..9 |
