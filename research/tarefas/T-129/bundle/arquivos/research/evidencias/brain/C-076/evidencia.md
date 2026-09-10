---
id: EVD-A-BRAIN-C-076
tipo_documento: evidencia.dossie
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
alvo: "[[research/evidencias/brain/C-076/evidencia.md#^A-BRAIN-C-076]]"
tipo_enunciado: afirmacao_condicional
estado_epistemico: confirmado_no_escopo
rigor: R2
originalidade: nao_avaliada
modo_sustentacao:
  - evidencia_computacional
legado_id: C-076
legado_status: CONFIRMED
legado_claim_sha256: 6f4a28057beef92f01bbde43f8998b539ae0e716aa60450299c3f52ab9d9d51f
legado_evidencia_sha256: 385c07c718b701380ae484622a1545368638f702ef90ed23f4a22cf0613e9948
legado_registry_sha256: c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26
relacoes:
  cita:
    - '[[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]'
---

# Dossiê preparado — C-076

> [!afirmacao] A-BRAIN-C-076 — afirmacao_condicional
> Algoritmo O(p^1.88) polinomial (condicional) para ω(P_p): BacktrackGreedy com budget B=⌈log₂p⌉
> Evidência: [[research/evidencias/brain/C-076/evidencia.md]]
^A-BRAIN-C-076

## Estado legado

- Status: CONFIRMED
- Escopo: F-09
- Data: 24/mai

## Evidência registrada no legado

95 primos (p≤1201), verificado exato vs BK para 49 primos (p≤569)

## Limitações

Equivalente em fase `preparada`: não é autoritativo e não altera o claim legado. Classificação e equivalência exigem revisão do revisor-integrador.

## Proveniência e reprodução

Fonte: [[research/linhagens/src/SRC-BRAIN-REGISTRY-036C032F.md]]. SHA-256 do arquivo: `036c032f34243aaf900c9e2d30da772225954a4edfb933f7365128950bf39463`.

## Nota de investigação — a condição não nomeada (OP-178, 2026-08-31)

**Achado, por leitura de fonte primária, não executado.** A linha do `REGISTRY` marca o
algoritmo como *"(condicional)"* sem nomear a condição. O preprint que descreve
`BacktrackGreedy` —
`artigos/_outros-do-legado/labs_archive/ramsey_paley_clique/docs/PREPRINT_DRAFT.md` — nomeia a
condição explicitamente, em duas camadas que a linha do REGISTRY funde numa palavra só:

1. **§4.2–4.3 (linhas 139–153):** o resultado condicional depende da conjectura **GAPS-S**
   (`σ*(p) ≤ β·ω(P_p)`), "empiricamente verificada" para 362 primos `p ≤ 6000`. Até aqui, a
   condição é a que o custo estimado desta OP previa como caso barato.
2. **Mas a prova do Teorema 4.3 (linha 153) não para em GAPS-S.** Ela escreve *"With
   `σ* ≤ βω = O(log p)`"* — substituindo `ω(P_p)` por `O(log p)` **dentro da própria prova**,
   sem justificar a substituição. Essa substituição é exatamente a **Paley Clique Conjecture**
   (`ω(P_p) = O(log p)`), que o §6.1 do mesmo preprint classifica, na própria hierarquia que os
   autores desenharam, como **Nível 1 — "the hardest", "Open (50+ years)"** — distinta e mais
   forte que GAPS-S (Nível 5, "the easiest", empiricamente verificada). O §6 chega a provar um
   "Barrier Theorem" mostrando que as vias-padrão para provar o Nível 5 diretamente **reduzem
   ao Nível 2**, "essencialmente equivalente" ao Nível 1.

**Consequência.** A condição real do "(condicional)" do C-076 não é só GAPS-S: é GAPS-S **e**
`ω(P_p) = O(log p)`, e a segunda é exatamente a conjectura de Paley que `OP-106` mediu falsa
por citação (Graham–Ringrose 1990: `n(p) = Ω(log p · log log log p)` para infinitos `p`, logo
`ω(P_p)/log p` ilimitado — o próprio §1.2 do preprint, linha 39, chama essa conjectura de
"Paley Clique Conjecture" e a deixa em aberto, não resolvida, então o preprint **não** afirma
tê-la provado; a substituição da linha 153 é um salto não justificado dentro da prova do
Teorema 4.3, não uma alegação consciente de resolvê-la).

**O que esta nota não faz — e por quê.** Esta nota não altera a célula ✅ nem o texto do
`REGISTRY` (`fontes-legadas/brain/REGISTRY.md`): uma mudança na linha de C-076 é adição à
superfície canônica de claims (`AGENTS.md` §2.5) e exige parecer de mérito do
`revisor-critico` e conformidade do `revisor-integrador`, dois atores distintos de quem
escreve esta nota. O achado fica registrado aqui, citável e verificável por qualquer um que
leia as linhas 139–153 e 236–246 do preprint, para quando essa revisão formal acontecer.
