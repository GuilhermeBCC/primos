---
id: OP-975
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: research/avaliacoes/estudo-prova-rh-2026-11-22/nota-de-leitura.md
papel_alvo: agente-cientifico
criado_em: 2026-11-22
atualizado_em: 2026-11-22
---

# OP-975 — Se GRH virou teorema, Montgomery 1971 da perna mais forte contra omega(P_p) = O(log p): conferir p congruente a 1 mod 4

## Oportunidade

**Hipótese falseável:** sob GRH existem infinitos primos p ≡ 1 (mod 4) com menor não-resíduo n(p) ≥ c·log p·log log p; com ω(P_p) ≥ n(p), isso exclui ω(P_p) = O(log p).

Leitura registrada em [[research/avaliacoes/estudo-prova-rh-2026-11-22/nota-de-leitura.md]]. Condicional à correção da prova de Alpöge + Claude, que este projeto não verificou.

Montgomery 1971, n(q) = Ω(log q · log log q) sob GRH [LIDO — só resumo de busca, via https://arxiv.org/html/2607.14515 e o survey de McGown–Treviño https://campus.lakeforest.edu/trevino/SurveyLeastNonResidue.pdf]. As fontes secundárias divergem no número do teorema (13.5 ou 13.15).

## Por que vale

A perna atual de `C-081` depende de Graham–Ringrose, registrada como não lida (`OP-209`, `OP-333`). Esta seria independente e mais forte, no grafo do carro-chefe. Não limita ω por cima e não executa a retratação de `C-081`.

## Custo estimado

Baixo a médio: abrir o teorema de Montgomery no corpo, ou reprovar sob GRH com a condição adicional mod 4, e separar o que depende da fonte anunciada.

## Critério de morte

Morre se a restrição p ≡ 1 (mod 4) não puder ser imposta no argumento, se o teorema lido no corpo tiver enunciado mais fraco que log p · log log p, ou se a cota já estiver publicada para Paley, caso em que vira só citação.

## Busca de duplicata

`git grep -l -I -w Montgomery -- research/oportunidades` e o mesmo com GRH em 2026-11-22. Vizinhas: `OP-895` e `OP-879` (encerrada; cota superior de n(p), direção oposta), `OP-209` e `OP-333` (profundidade da leitura de Graham–Ringrose). Nenhuma das abertas na busca trata desta cota inferior.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
