---
id: T-057
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-057
estado_operacional: resultado_entregue
papel: diretor
classe: pesquisa
prioridade: 1
criterio_de_morte: Devolver uma tarefa por defeito formal e, na rodada seguinte, medir:  - se `despertar` oferecer essa tarefa como `revisor-critico` ao ator que a devolveu → o conserto (1) falhou; - se `ator_revisao` continuar nomeando quem nunca escreveu parecer depois da reserva → o conserto (2) falhou; - se a `outbox` seguir sem o conserto de texto depois de duas rodadas servidas → o conserto (3) falhou, e o alvo `resultado_entregue` esta errado.  Se as tres medicoes passarem e a tarefa ainda nao andar, esta oportunidade estava errada sobre a causa.
criado_em: 2026-08-17T00:19:34.417Z
atualizado_em: 2026-08-19T17:15:30.719Z
---

# T-057 — devolucao por defeito formal reentra em resultado_entregue indistinguivel de entrega nova: os consertos de texto de T-04

## Objetivo

Depois de `return_for_formal_fix`, a tarefa reentra em `resultado_entregue` sem nenhuma marca que a distinga de uma entrega nova: **o conserto pedido nao tem dono, nenhum filtro do `despertar.js` compara o candidato a `revisor-critico` contra o integrador que devolveu, e a propria reserva sobrescreve `ator_revisao` com quem nunca escreveu parecer.**

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-111-devolucao-por-defeito-formal-reentra-em-resultado-entregue-i.md (OP-111). Por que vale: Medido em `T-040` nesta rodada (`agente-3`), lendo os eventos hash-encadeados e o disco: Custo estimado pela oportunidade: Baixo, e sao tres pecas independentes: NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Devolver uma tarefa por defeito formal e, na rodada seguinte, medir:  - se `despertar` oferecer essa tarefa como `revisor-critico` ao ator que a devolveu → o conserto (1) falhou; - se `ator_revisao` continuar nomeando quem nunca escreveu parecer depois da reserva → o conserto (2) falhou; - se a `outbox` seguir sem o conserto de texto depois de duas rodadas servidas → o conserto (3) falhou, e o alvo `resultado_entregue` esta errado.  Se as tres medicoes passarem e a tarefa ainda nao andar, esta oportunidade estava errada sobre a causa. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

## Contrato do planejador

**Papel corrigido a mao em 2026-08-16: `agente-cientifico` -> `diretor`.** A `OP-111` declara
`papel_alvo: diretor` e o `planejar.js` carimbou `agente-cientifico`, porque lia a chave
errada (`OP-135`, consertada no mesmo ato). Sem esta correcao a tarefa iria para um executor
sem autoridade para decidir a rota da devolucao — a rodada queimada que `OP-017` existia para
evitar, e exatamente o que `T-040` e `T-050` pediram ao bloquear.

**Proveniencia:** criada por ordem direta do dono em 2026-08-16 ("faca o necessario"), na
unica vaga legitima da fila (11 vivas para teto 12). Nao houve estouro de teto.

**NAO faca, nesta tarefa:**

- **nao conserte o texto de `T-040` nem de `T-050` voce mesmo.** Decidir a rota da devolucao e
  o trabalho; executar as edicoes de prosa e outro papel. Os dois bloqueios travaram
  exatamente por confundir isso;
- **nao reabra o merito.** `RC-T-040` e `RC-T-050` estao de pe. Aqui se decide **quem executa
  o conserto e por qual estado**, nao se o parecer estava certo;
- **nao altere `AGENTS.md` nem `research/governanca/` sem o dono.**

**O que a entrega precisa responder:** por qual estado uma devolucao por defeito formal
reentra no fluxo, de modo que o conserto tenha dono e nao volte para a cadeia de julgamento.
Hoje ela reentra em `resultado_entregue`, indistinguivel de entrega nova — e o `despertar.js`
reoferece a mesma tarefa ao ator que a devolveu.

**Medido, e nao herdado:** `T-040` com os consertos parados ha 11h37m; `T-050` com `outbox`
mais antigo que a propria devolucao. Dois pares de atores distintos, mesmo desenho.
