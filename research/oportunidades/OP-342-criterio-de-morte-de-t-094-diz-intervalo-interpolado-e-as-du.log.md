---
id: research.historico.oportunidades-op-342-criterio-de-morte-de-t-094-diz-intervalo-interpolado-e-as-du
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-342-criterio-de-morte-de-t-094-diz-intervalo-interpolado-e-as-du.md
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# Histórico — OP-342-criterio-de-morte-de-t-094-diz-intervalo-interpolado-e-as-du.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-21 | sistema | T-094 (montagem por agente-2) | criacao | achado em T-094 (montagem por agente-2): criterio de morte de T-094 diz intervalo interpolado e as duas convencoes de interpolacao diferem por 5.348e-5 a 10^7 e 9.359e-5 a 10^8, contra a tolerancia de 1e-5 que ele declara: sob essa leitura o veredito e da convencao e nao dos dados | 508c9b7aab13 |
| 2 | 2026-08-21 | montador-contexto | T-094 montagem | extensao | corpo preenchido pelo montador-contexto de T-094 (agente-2): aritmetica das duas convencoes de interpolacao, leitura conservadora adotada no bundle, criterio de morte e busca de duplicata contra OP-194 e OP-330 | 702b6c261a7b |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 33de9c42177d |
| 4 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | criterio de morte da propria oportunidade disparou: varredura de outbox/propostas.md e tarefa.md em todo o repositorio acha o padrao (criterio compara a alvo derivado sem receita) em um unico lugar, a propria proposta que originou T-094; e T-094 foi reescopada pelo diretor em 25/ago antes de executar com aquele criterio (tarefa.md hoje e outro objeto, RC-T-094). Erro isolado e caso de origem que deixou de existir: os dois disparam a morte declarada. Sem segundo caso, a clausula normativa custaria mais do que resolve | 4e2efd1e31a9 |
| 5 | 2026-09-01 | planejador | OP-342, conserto real em 2026-08-31, historico completado em 2026-09-01 | correcao | conserto real aplicado, ver secao Decisao do proprio arquivo para detalhe -- registro de historico que faltou por watchdog do agente ter parado a rodada | b79db3610e3d |
