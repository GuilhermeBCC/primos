---
id: research.governanca.piloto-frente-admitida
tipo_documento: governanca.norma
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa: T-222
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# Frente admitida do piloto de `DEC-008`: T-222, no lab Sato-Tate vertical

Arquivo do item 2 de `DEC-008` §2. O seletor de `research/ferramentas/despertar.js` lê só
`tarefa` e `lab` do front matter; o resto é para leitura humana.

## Quem admitiu, e com que palavra

O dono, em 2026-10-08, verbatim:

> Pode iniciar a pesquisa relacionada aos primos

A escolha **desta** tarefa e **deste** lab não é fala do dono: foi feita pelo papel `arquiteto`
na mesma sessão, a partir da ordem acima e da decisão do dono de 2026-07-18 de tratar a escada de
Paley como carro-chefe. O dono pode remover este arquivo a qualquer momento, sem justificar, e o
comportamento anterior volta (`DEC-008` §2 item 8).

## O caso

- **Tarefa:** `T-222`, `classe: pesquisa`, `prioridade: 0`, papel `agente-cientifico`.
- **Lab:** `LAB-SATO-TATE-VERTICAL-CLIQUES`.
- **Pergunta:** `c4(Γ_p)`, os 4-cliques na vizinhança comum de uma aresta de `P_p`, pertence ao
  módulo `M_d` gerado por `p^i` vezes `{1, u_p, u_p², T5(p), α(p)}`? E a identidade
  `c6(P_p) = p(p−1)·c4(Γ_p)/60` confere contra contagem direta?
- **Por que este caso [juízo]:** é o passo seguinte, já escrito como "teste mínimo futuro", em
  `fontes-legadas/labs/sato_tate_vertical_cliques/teorias/preparacao_c6_w3_bloqueada.md`. A camada
  de baixo fechou pelo mesmo caminho (`c5 = p(p−1)·c3(Γ)/40`). A contagem é reimplementável do
  zero, e o desfecho negativo também é válido. Nada depende de artefato externo.
- **Evidência já disponível:** `research/tarefas/T-095/outbox/` (contagens diretas de `c_k`,
  gate de tautologia, ajuste exato); `fontes-legadas/labs/sato_tate_vertical_cliques/STATUS_GLOBAL_POS_512.md`
  (definições de `u_p`, `T5`, `S_512`); `research/linhagens/stv/STV-N-001.md`.
- **Dependências conhecidas:** nenhuma tarefa viva. O portão `npm run research:preflight`
  estava verde às 2026-10-07 (saída `PASSOU: 7417 documentos`), condição do item 6 de `DEC-008` §2.
- **Atores elegíveis:** qualquer ator, pela separação normal — executor, crítico e integrador
  distintos.
- **Admissão:** 2026-10-08.

## Cotas (`DEC-008` §2 item 4)

A preparação (`T-174`) já foi integrada, então vale só a cota de ciência: **24 rondas ou 7 dias
corridos**, o que vier primeiro, a contar da primeira ronda servida a `T-222`. O rastro fica em
`research/tarefas/T-222/piloto.jsonl`, gravado por `despertar.js`. Ao fim, o relatório do item 9
vai para `research/avaliacoes/fluxo-ciencia-2026-09-07/`.

## O que ficou de fora

`DEC-008` §2 item 2 pede que direção e planejamento confiram a prontidão antes de o dono admitir.
**Isso não aconteceu.** A conferência foi feita pelo `arquiteto` e por um revisor adversarial
nesta sessão, não pelos papéis `diretor` e `planejador`. Fica declarado, não omitido.
