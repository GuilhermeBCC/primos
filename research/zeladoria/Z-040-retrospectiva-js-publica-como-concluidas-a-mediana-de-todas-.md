---
id: Z-040
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/retrospectiva.js
origem: manual
ator_fechamento: auditoria-externa
criado_em: 2026-09-02
atualizado_em: 2026-09-02
---

# Z-040 — retrospectiva.js publica como concluidas a mediana de TODAS as terminais e mistura classes, e foi essa linha que produziu a manchete errada da auditoria de 2026-09-01

## O que esta errado

`research/ferramentas/retrospectiva.js:145-147` enche a lista `concluidas` com `TERMINAIS.has(t.status)` — e `TERMINAIS` e `{concluida, falhou, cancelada}`. A linha publicada (`:950`) diz *"concluidas: **N**, mediana de **Xh**"*. Duas afirmacoes falsas numa linha so:

1. **O conjunto.** Medido em 2026-09-01: 107 terminais com mediana 34,0h; so `concluida` sao 72, com mediana 39,4h. Canceladas (27) e falhadas (8) entram na conta de "concluidas".
2. **A mistura de classes.** A mediana agrega populacoes que diferem por ordem de grandeza: `plataforma` 9,2h em 13 tarefas contra `pesquisa` 85,0h em 55. Uma mediana unica nao descreve nenhuma das duas.

O custo ja foi pago: a auditoria externa de 2026-09-01 comparou os 33 min de `T-146` (plataforma) contra os 38,1h desta linha e concluiu um ganho de **70x** que nao existe. Contra a mediana da propria classe o numero e **16,7x**, e `T-102` ja tinha feito o rito completo em 12 min sob o cron, em 24/08.

## O menor conserto

Em `medirVazao`, separar o que hoje e um balde so:

- renomear a lista para `terminais` e publicar `total` com a decomposicao por desfecho (`concluida` / `falhou` / `cancelada`);
- publicar a mediana **por classe** (`plataforma`, `pesquisa`, `migracao`), alem da geral, porque e a mediana da classe que responde "esta tarefa demorou muito?";
- ajustar a linha de render (`:950`) para dizer `terminais` e nao `concluidas`.

Verificacao: `node research/ferramentas/retrospectiva.js --json true` devolve a decomposicao, os numeros batem com contagem independente por `estado_destino` nos eventos, e a linha publicada nao usa mais a palavra `concluidas` para o conjunto misto. `npm test` e `validar.js` verdes.
