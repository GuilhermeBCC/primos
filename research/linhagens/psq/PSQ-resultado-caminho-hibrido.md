---
id: PSQ-resultado-caminho-hibrido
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
> - **origem legada:** `obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_caminho_hibrido.md`
> - **digest da origem:** `583fd9c169a130fe…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: vaughan_decomp.cpp, vaughan_hibrido.cpp

---
# Resultado: Caminho Híbrido 2+4 — Validação Computacional
## Pesquisa de Guilherme Farias Lima
## Data: 14 de Maio de 2026 | Nível de Rigor: R3

---

## 🔴 RESULTADO: Bonami-Beckner Satisfeito para Tipo I

Com U=V=N^{1/4}, C_k(Tipo I) < 9 para TODOS os k=3..7 testados:
k=3: 1.38, k=4: 4.55, k=5: 7.68, k=6: 5.54, k=7: 5.49

O bound teórico de Bonami-Beckner para funções de grau 1 em grupos produto
é C <= 9. O Tipo I da decomposição de Vaughan SATISFAZ este bound.

## 🔴 RESULTADO: Cancelamento Cruzado I-II é Crucial

C_k(Tipo II) explode com U crescente (15 → 63 para k=7).
Mas a energia do Tipo II CAI relativamente (ratio I/II cresce de 1.6 para ∞).
O C_k total permanece controlado (~8.3) porque:
- Tipo I domina em energia e satisfaz BB
- Tipo II tem alta concentração mas baixa energia  
- O cancelamento cruzado Lambda = TypeI + TypeII é mais uniforme que cada parte

## 🟢 RESULTADO: Independência CRT Confirmada

Contribuição marginal por dimensão decresce como ~1/phi(p_i):
p=3: 50%, p=5: 37%, p=7: 35%, p=11: 22%, p=13: 16%, p=17: 23%

Consistente com dimensões CRT efetivamente independentes.

## Implicação Teórica

Esboço de argumento para C_k = O(k):
1. Vaughan: Lambda = TypeI + TypeII (com U=N^{1/4})
2. TypeI satisfaz Bonami-Beckner: C_k(TypeI) <= 9 (grau efetivo 1)
3. TypeII tem energia relativa decrescente com k
4. Cancelamento cruzado garante C_k(Lambda) <= max(C_k(I), C_k(II)) * correção
5. Como C_k(I) = O(1) e E(II)/E(I) → 0: C_k(Lambda) = O(1) assintoticamente

ADVERTÊNCIA: O passo 4 NÃO é rigoroso. C_k(f+g) != C_k(f) + C_k(g).
O cancelamento cruzado precisa de um argumento de interferência construtiva limitada.

## Programas

| Programa | Função |
|---|---|
| `vaughan_decomp.cpp` | Decomposição básica, U=N^{1/3} |
| `vaughan_hibrido.cpp` | Análise aprofundada: transição, BB, dimensões CRT |
