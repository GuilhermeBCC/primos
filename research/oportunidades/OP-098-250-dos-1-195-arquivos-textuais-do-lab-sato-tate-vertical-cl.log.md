---
id: research.historico.oportunidades-op-098-250-dos-1-195-arquivos-textuais-do-lab-sato-tate-vertical-cl
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-098-250-dos-1-195-arquivos-textuais-do-lab-sato-tate-vertical-cl.md
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# Histórico — OP-098-250-dos-1-195-arquivos-textuais-do-lab-sato-tate-vertical-cl.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-15 | sistema | T-050 (agente-1, montador-contexto) | criacao | achado em T-050 (agente-1, montador-contexto): 250 dos 1.195 arquivos textuais do lab sato_tate_vertical_cliques estao em UTF-16LE e montar-contexto.js os recusa com INVALID_TEXT: a montagem de T-050 perdeu 2 saidas do proprio gate que a tarefa manda reproduzir | 0bbf645cee27 |
| 2 | 2026-08-15 | montador-contexto | T-050 | correcao | corpo preenchido no mesmo ato da criacao: varredura de encoding dos 1195 arquivos textuais do lab (250 UTF-16LE, todos sob resultados/, 0 outros nao-UTF8), o aborto medido de montar-contexto.js build, custo em 3 rotas, criterio de morte pelos outros 17 labs e busca de duplicata (OP-026 conferida como eixo de digest, nao de ingestibilidade) | b0f54defa192 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 0ebf8ad3abb7 |
| 4 | 2026-08-30 | sistema | oportunidades.js encerrar | reclassificacao | A rota (2) foi implementada: textFile detecta BOM UTF-16LE/BE, decodifica com falha fechada e congela UTF-8 sem tocar na fonte. A prova publica encoding, bytes/digest brutos e bytes/digest congelados; o manifesto continua ancorado nos bytes legados originais. A regressao OP-098 monta o padrao UTF-16LE do caso e confirma que fonte UTF-8 ja montavel conserva o mesmo digest. A contagem historica de 250 nao foi reivindicada como reproduzida porque o acervo completo foi excluido. | 4c1e08fa425f |
