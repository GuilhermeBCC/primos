---
id: OP-895
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-229 proposta 3, confirmada por critico-T229-s1
criado_em: 2026-10-10
atualizado_em: 2026-10-11
---

# OP-895 — anotar em F-03/C-081 que, condicional a openai/math 003a Cor. 1.2, n(p) <= C (log p)^A: a rota omega >= n(p) nunca refuta omega = O(polylog p)

## Oportunidade

Anotar em F-03 (REGISTRY l.30) e C-081 (l.130) que, **condicional à correção de openai/math 003a** (Corolário 1.2, l.285-308; não formalizado em Lean, `status: unchecked`), `n(p) ≤ C(log p)^A`, e portanto a rota do segmento inicial `ω(P_p) ≥ n(p)` nunca refuta `ω = O(polylog p)`. Falseável: se o corolário for retirado ou contestado pelos autores, a anotação cai.

## Por que vale

Proposta 3 de `T-229`, confirmada por `critico-T229-s1`. Evita que o próximo leitor de F-03 tente refutar o alvo polylog por segmentos iniciais. Ressalva do crítico (`RC-T-229`): sob GRH a mesma conclusão já valia pela cota clássica de Ankeny [não lido — conhecimento geral do revisor]; a anotação deve dizer que 003a a torna **incondicional**, não que a cria. A implicação semiplano → `n(p)` polilog é atribuída por 003b l.81 a Rodosskii / Montgomery–Vaughan [33, Thm 13.12].

## Custo estimado

Uma nota em duas células; REGISTRY é legado em fase preparada — a escrita segue `PROTOCOLO-DE-CONVIVENCIA.md`.

## Critério de morte

Morre se a leitura de F-03/C-081 no momento da escrita já trouxer nota equivalente.

## Busca de duplicata

Busca do crítico (`busca-np.js`, Node v26.7.0, 8 raízes do portão de T-229, 4444 arquivos UTF-8, 82 ignorados; controles `n(p)`@`n-menor-nao-residuo.js` e `menor não-resíduo`@`MED-C081` reencontrados): nenhuma cota superior de `n(p)` registrada no projeto fora de `OP-879`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
