---
id: research.historico.zeladoria-z-018-propor-js-linha-195-trunca-o-titulo-em-120-caracteres-sem-re
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-018-propor-js-linha-195-trunca-o-titulo-em-120-caracteres-sem-re.md
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# Histórico — Z-018-propor-js-linha-195-trunca-o-titulo-em-120-caracteres-sem-re.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-27 | sistema | T-120 (PROP-T-120 proposta 7, confirmada por agente-1) | criacao | achado em T-120 (PROP-T-120 proposta 7, confirmada por agente-1): propor.js linha 195 trunca o titulo em 120 caracteres sem respeitar limite de palavra, e o titulo de T-120 perdeu a metade que nomeia as duas estatisticas | 97cbb656cd21 |
| 2 | 2026-08-27 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-2: Corte de titulo passou a respeitar fronteira de palavra e a deixar marca. tituloDeTarefa(titulo, max=120) nova em research/ferramentas/tarefas.js:744, exportada, e usada por propor.js:195 e planejar.js:335 no lugar de .slice(0,120) cru — as duas linhas tinham o mesmo defeito. Medido no caso do item: o titulo proposto de T-120 (129 chars) saia como '...sobrevivem sob ' com corte no meio e sem marca; agora sai '...sobrevivem…' (116 chars), e a truncagem fica visivel para quem le. Palavra unica acima do teto cai no corte duro, porque nao ha fronteira para respeitar. Suite: 190 pass, 0 fail. Preflight PASSOU, 4369 documentos. Ressalvas honestas, ambas deliberadas: (1) o teto de 120 NAO mudou e createTask continua sem validar tamanho — ha tarefas de 121 a 127 chars criadas por tarefas.js criar, entao o teto e local destes dois chamadores e nao norma; remover ou elevar seria decidir escopo, e isso promove em vez de resolver; (2) o titulo ja truncado de T-120 nao foi corrigido — titulo de tarefa e artefato de tarefa, que a secao 2 do papel manda para a fila de oportunidade, e a tarefa esta em_revisao. Nenhum .log.md criado para os .js: o pareamento cobre X.md sob research/, nao .js, mesmo criterio de Z-005 e Z-017; o porque ficou no comentario do codigo. | 4b0b2f28acf1 |
