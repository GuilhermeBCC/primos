---
id: research.historico.oportunidades-op-112-duas-agendas-concorrentes-leem-o-mesmo-resultado-entregue-e-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-112-duas-agendas-concorrentes-leem-o-mesmo-resultado-entregue-e-.md
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# Histórico — OP-112-duas-agendas-concorrentes-leem-o-mesmo-resultado-entregue-e-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-16 | sistema | T-034 (agente-2, revisor-critico, despertar de 2026-08-16T13:27Z) | criacao | achado em T-034 (agente-2, revisor-critico, despertar de 2026-08-16T13:27Z): duas agendas concorrentes leem o mesmo resultado_entregue e a perdedora nao recebe ordem nenhuma: despertar --reservar de agente-2 morreu com em_revisao -> em_revisao nao permitido enquanto a fila tinha T-034 servivel | 1c4d03549152 |
| 2 | 2026-08-16 | revisor-critico | T-034 (agente-2, despertar de 2026-08-16T13:27Z) | correcao | corpo preenchido no mesmo ato do registro: o par medido T-040 evento 11 (agente-3, 13:27:24.652Z) contra a saida de erro do despertar de agente-2 no mesmo minuto, mais a prova de que a fila tinha T-034 servivel logo depois; distincao escrita contra OP-030 e OP-037, que mediram o efeito oposto | 740cdf012e08 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 90006a25259e |
| 4 | 2026-08-27 | sistema | oportunidades.js encerrar | reclassificacao | Resolvida pela reentrada seletiva depois de colisao: node --test --test-name-pattern 'OP-112\|Z-010' research/testes/operacao.test.js reproduz duas reservas simultaneas, confirma que a perdedora nomeia INVALID_TRANSITION em recusadas e reserva a proxima tarefa, preservando tambem o diagnostico de portas nao concorrentes; 2/2 testes passaram. | 6405c48e9150 |
