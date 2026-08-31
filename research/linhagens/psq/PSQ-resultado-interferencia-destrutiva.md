---
id: PSQ-resultado-interferencia-destrutiva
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
> - **origem legada:** `obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_interferencia_destrutiva.md`
> - **digest da origem:** `1aa991db173b6cae…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: cancelamento_cruzado.cpp

---
# Resultado: Interferência Destrutiva Espectral — Mecanismo do Cancelamento
## Pesquisa de Guilherme Farias Lima
## Data: 14 de Maio de 2026 | Nível de Rigor: R3

---

## 🔴 DESCOBERTA: rho(I,II) → -1 quando k → ∞

A correlação espectral entre Tipo I e Tipo II da decomposição de Vaughan
torna-se progressivamente mais NEGATIVA conforme k cresce:

| k | rho(I,II) | % angulos 150-180° | Interpretação |
|---|-----------|--------------------|----|
| 5 | -0.13     | 23.0%              | Fraca interferência |
| 6 | -0.32     | 26.1%              | Moderada interferência |
| 7 | -0.65     | 44.5%              | FORTE interferência destrutiva |

Extrapolação: rho → -1 para k grande → cancelamento quase total.

## Mecanismo Físico

S_I(chi) e S_II(chi) apontam em DIREÇÕES OPOSTAS para a maioria dos
caracteres não-triviais. Isso significa que:

|S(chi)|^2 = |S_I(chi) + S_II(chi)|^2 << |S_I(chi)|^2 + |S_II(chi)|^2

A energia total de Lambda é MUITO MENOR que a soma das energias de cada parte.
Para k=7: E_F = 42.6 bilhões, mas E_I + E_II = 107.4 bilhões (2.5x maior).

## Esboço de Teorema

Teorema (Condicional). Seja q = P_k#, S(chi) = S_I(chi) + S_II(chi) via Vaughan.
Se a correlação espectral satisfaz rho_k → -1 quando k → ∞, então:

C_k(Lambda) ≤ (C_k(I) · avg|S_I|^2 + C_k(II) · avg|S_II|^2) / avg|S_F|^2

onde avg|S_F|^2 = avg|S_I|^2 + avg|S_II|^2 + 2·rho·sqrt(avg|S_I|^2·avg|S_II|^2).

Para rho → -1: o denominador → (sqrt(avg|S_I|^2) - sqrt(avg|S_II|^2))^2.
Se avg|S_I| ≫ avg|S_II| (Tipo I domina): C_k → C_k(I) ≤ 9 (Bonami-Beckner).

## Status da Prova

✅ C_k(Tipo I) ≤ 9 para k=3..7 (com U=N^{1/4}) — verificado computacionalmente
✅ rho cresce em magnitude com k: -0.13, -0.32, -0.65
✅ Tipo I domina para k≥6: ratio E_I/E_II = 0.1, 0.5, 2.1
⚠️ Falta: provar que rho → -1 é consequência estrutural do CRT
⚠️ Falta: formalizar que C_k(I) ≤ 9 é independente de k (não apenas k≤7)

## Programa

| Programa | Função |
|---|---|
| `cancelamento_cruzado.cpp` | Análise de interferência espectral I-II por caractere |
