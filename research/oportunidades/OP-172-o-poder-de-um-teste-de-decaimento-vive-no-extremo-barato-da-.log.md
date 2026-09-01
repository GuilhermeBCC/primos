---
id: research.historico.oportunidades-op-172-o-poder-de-um-teste-de-decaimento-vive-no-extremo-barato-da-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-172-o-poder-de-um-teste-de-decaimento-vive-no-extremo-barato-da-.md
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Histórico — OP-172-o-poder-de-um-teste-de-decaimento-vive-no-extremo-barato-da-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-18 | sistema | T-063 | criacao | achado em T-063: o poder de um teste de decaimento vive no extremo barato da faixa, e o acervo orca contagem sempre pelo extremo caro | a89c29d19c5d |
| 2 | 2026-08-18 | revisor-critico | T-063 | correcao | corpo preenchido por agente-1 no encaminhamento das propostas de T-063 (parecer RC-T-063): separacao relativa da secao 5.2 transcrita, criterio de morte escrito e busca de duplicata refeita contra OP-118, OP-164 e OP-132 | 9532bbf97d31 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 8e44a2b4b572 |
| 4 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Fila de tarefas no teto (vagas=-10): oportunidade falseavel, distinta de OP-118/OP-164/OP-132, baixo custo, mas sem vaga nesta rodada. | 0d2b17984da4 |
| 5 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Retrospectiva executada em research/evidencias/op172-poder-faixa-barata-vs-cara.py sobre os 6 primos publicados por T-063 (2,3,5) e T-065 (7,11,13): ramo 1 do criterio de morte (separacao decrescente em m) sobrevive nos 6; ramo 2 (faixa barata sozinha exclui o que a faixa cara exclui) tambem sobrevive -- refeito o ajuste das 4 familias rivais restrito aos 3 pontos mais baratos de m, todas continuam excluidas por desvio 2,1e-2 a 12,6 vs 0 exato de A, nos 24 pares (p,familia) testados. OP-172 confirmada, nao refutada. Fechamento registrado em research/tarefas/T-065/outbox/resultado.md secao 8, que ja tinha deixado o achado em aberto ('alimenta OP-172'). | 59850231c1e6 |
| 6 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | acb5f822f061 |
