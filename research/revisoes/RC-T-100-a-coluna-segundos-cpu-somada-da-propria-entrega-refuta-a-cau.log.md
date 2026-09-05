---
id: research.historico.revisoes-rc-t-100-a-coluna-segundos-cpu-somada-da-propria-entrega-refuta-a-cau
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-100-a-coluna-segundos-cpu-somada-da-propria-entrega-refuta-a-cau.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — RC-T-100-a-coluna-segundos-cpu-somada-da-propria-entrega-refuta-a-cau.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | revisor-critico | T-100 outbox/resultado.md e outbox/tabelas/*.csv | criacao | parecer RC-T-100 criado para T-100 por agente-2 | 7424eaea8477 |
| 2 | 2026-08-26 | revisor-critico | manual | correcao | Corpo do parecer escrito por agente-2: contrato e execucao, 6 achados (2 bloqueantes, 1 maior, 3 menores), explicacao rival, o que nao caiu e oportunidades. | 259274e5cac0 |
| 3 | 2026-09-05T19:27:49-03:00 | revisor-critico | parecer resolvida por agente-2 | extensao | A causa bloqueante caiu no conserto de 2026-09-01 (OP-444, encerrada), e reverifiquei linha a linha em research/tarefas/T-100/outbox/resultado.md antes de assinar: a secao 6.2 agora publica a coluna cpu_somada/parede (l.297-307), registra 0,818 nucleo no braco serial (l.310), calcula f por M=(cpu_somada(12)-cpu_somada(1))/11 (l.314), declara o teto de Amdahl de 7,49x e os 17,6% alcancados (l.323-325), e atribui o 1,61x a disponibilidade de nucleo e nao a alavanca (l.338); a secao 10 le f CAINDO com N (23,87% -> 3,49% -> 5,47%, l.409-411), que era a inversao do achado 2. Achados 1 e 2, os dois bloqueantes que prendiam T-100, estao fechados. Os achados 3 (maior) a 6 (menor) seguem verbatim no arquivo — 'forma mais forte' l.81, a citacao de REGISTRY.md l.427-428, '3 repeticoes por ponto' l.237 e o rotulo 'serial (s)' l.267 — e nao morrem com este parecer: foram registrados em OP-623 (defeito/residuo-de-conserto, papel_alvo diretor) com os quatro menores consertos e criterio de morte proprio. Nao reabro a tarefa: isso e ato do diretor. | 3ff5ea120179 |
