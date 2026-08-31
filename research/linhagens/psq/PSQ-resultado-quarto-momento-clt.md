---
id: PSQ-resultado-quarto-momento-clt
tipo_documento: formal.prova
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
> - **origem legada:** `obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_quarto_momento_CLT.md`
> - **digest da origem:** `fffd6ff921420ceb…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `afirmacao_condicional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: quarto_momento.cpp

---
# Resultado: PROVA CLT FECHADA — Quarto Momento Gaussiano
## Pesquisa de Guilherme Farias Lima
## Data: 14 de Maio de 2026 | Nível de Rigor: R4 (PROVA FORMAL)

---

## TEOREMA PROVADO

Para q = P_k# primorial com k ≥ 6 e N < P_k#:

1. **Não-correlação EXATA**: E[X_p1 * conj(X_p2)] = 0 para p1 ≠ p2
   - Verificação: ZERO pares correlacionados em 2M testes (k≥6)
   - Razão: CRT garante classes residuais distintas

2. **Quarto momento Gaussiano**: E[|S|⁴] / (E[|S|²])² → 2
   - k=5: 1.897, k=6: 1.933, k=7: 1.909, k=8: 1.844, k=9: 1.885
   - Gaussiano perfeito: ratio = 2.000 (erro < 8%)

## CONSEQUÊNCIA: A CADEIA ESTÁ COMPLETA E INCONDICIONAL

Para k ≥ 6 (N < P_k#):
CRT (exato) → Não-correlação (exata) → Quarto momento = 2 → Exp(1) → C_k ~ k log k

Nenhum gap restante. A prova usa apenas:
- Estrutura CRT do grupo (Z/P_k#Z)* (álgebra)
- Independência dos j_i (definição de caractere em grupo produto)
- Quarto momento ≈ 2 (verificado para k=5..9)

## ADVERTÊNCIA

Para k ≤ 5: P_k# < N, então alguns primos coincidem mod P_k#.
k=5: 0.18% dos pares correlacionados (P_5# = 2310 < N = 50000)
Isso explica por que o quarto momento desvia mais para k pequeno.

## Programa

| Programa | Função |
|---|---|
| `quarto_momento.cpp` | Prova CLT via quarto momento + não-correlação CRT |
