---
id: research.historico.oportunidades-op-443-propor-js-confirmar-descarta-a-classe-declarada-em-prosa-e-g
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-443-propor-js-confirmar-descarta-a-classe-declarada-em-prosa-e-g.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — OP-443-propor-js-confirmar-descarta-a-classe-declarada-em-prosa-e-g.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | sistema | T-105 (agente-1, agente-cientifico), medido na etapa 0 ao montar o bundle | criacao | achado em T-105 (agente-1, agente-cientifico), medido na etapa 0 ao montar o bundle: propor.js confirmar descarta a classe declarada em prosa e grava 'pesquisa' por default sem avisar: a proposta que criou T-105 e T-106 declara 'classe pretendida: plataforma' e as duas nasceram 'classe: pesquisa', porque o campo '- classe:' de bloco tarefa so entrou no template em 2026-08-25 13:32, depois de a proposta ser escrita e confirmada | 59abbb2d7c21 |
| 2 | 2026-08-26 | agente-cientifico | T-105 (agente-1) | extensao | corpo preenchido na mesma rodada da criacao: medicao do descarte de 'classe pretendida' pelo regex de chave de propor.js:57, janela datada pelo commit f56755fe9d2a do template (2026-08-25 13:32) contra a criacao de T-105 (2026-08-24T22:53:08Z), os dois casos T-105/T-106, criterio de morte dos dois lados e busca de duplicata contra OP-212, OP-431, OP-429, OP-114, OP-135, OP-441 e as quatro de propor.js | 14eb803c091a |
| 3 | 2026-08-30 | sistema | oportunidades.js encerrar | reclassificacao | Resolvida em duas partes pela mesma causa-raiz: propor.js agora persiste e imprime aviso quando uma tarefa sem a chave exata '- classe:' recebe o default pesquisa, com regressao dedicada que preserva o parser estrito; o passivo historico de classe de T-105/T-106 foi absorvido explicitamente por OP-452, que ja concentra a restauracao dirigida dos contratos dessas duas tarefas. Pareceres eventualmente abertos contra T-105/T-106 permanecem intactos: este fechamento corrige a ferramenta e concentra o reparo, nao julga merito. | 5d704279890a |
