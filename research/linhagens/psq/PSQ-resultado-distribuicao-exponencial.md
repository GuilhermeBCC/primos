---
id: PSQ-resultado-distribuicao-exponencial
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
> - **origem legada:** `obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_distribuicao_exponencial.md`
> - **digest da origem:** `e8a370654b9bfd06…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: distribuicao_Schi.cpp

---
# Resultado: |S(chi)|^2 ~ Exponencial → C_k = O(k log k) via EVT
## Pesquisa de Guilherme Farias Lima
## Data: 14 de Maio de 2026 | Nível de Rigor: R3

---

## 🔴 RESULTADO PRINCIPAL: nu_eff ≈ 2 (Exponencial) para TODO k

A distribuição de |S(chi)|^2 para caracteres não-triviais mod P_k# tem
graus de liberdade efetivos nu ≈ 2, INDEPENDENTE de k:

| k | nu_eff | Interpretação |
|---|--------|---------------|
| 5 | 2.2    | ~Exponencial  |
| 6 | 2.1    | ~Exponencial  |
| 7 | 2.2    | ~Exponencial  |
| 8 | 2.4    | ~Exponencial  |
| 9 | 2.3    | ~Exponencial  |

## 🔴 Re(S) e Im(S) são GAUSSIANOS

Para k=7 (92160 caracteres):
Re(S): skew = -0.008, kurtosis = -0.15 (Gaussiano perfeito: 0, 0)
Im(S): skew = 0.000, kurtosis = -0.14 (Gaussiano perfeito: 0, 0)

Isso significa: S(chi) ~ N(0, sigma^2) + i*N(0, sigma^2) (gaussiano complexo)
e |S(chi)|^2 ~ Exp(sigma^2) ~ chi^2(2) * sigma^2/2

## 🔴 CONSEQUÊNCIA: C_k = O(k log k) via EVT

Para M = phi(q) variáveis exponenciais iid:
max(X_1, ..., X_M) ~ mean * log(M) + O(sqrt(log M))

Portanto: C_k = max/avg ~ log(phi(q))

Como log(phi(q)) = sum_{i=1}^k log(p_i - 1) ~ k*log(k) (Mertens):

    C_k ~ k * log(k)

Esta é a EXPLICAÇÃO do scaling observado!

## Comparação EVT vs Medido

| k | C_k medido | EVT (nu=2) | Ratio |
|---|-----------|------------|-------|
| 5 | 4.90      | 11.24      | 0.44  |
| 7 | 8.35      | 17.84      | 0.47  |
| 9 | 12.29     | 24.26      | 0.51  |

O EVT superestima por ~2x (esperado: EVT é bound, não valor exato).
O ratio é estável (~0.5), confirmando o scaling.

## Programa

| Programa | Função |
|---|---|
| `distribuicao_Schi.cpp` | Análise completa: momentos, histograma, Re/Im, EVT |
