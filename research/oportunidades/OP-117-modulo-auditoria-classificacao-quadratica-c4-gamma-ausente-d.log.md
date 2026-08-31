---
id: research.historico.oportunidades-op-117-modulo-auditoria-classificacao-quadratica-c4-gamma-ausente-d
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-117-modulo-auditoria-classificacao-quadratica-c4-gamma-ausente-d.md
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# Histórico — OP-117-modulo-auditoria-classificacao-quadratica-c4-gamma-ausente-d.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-16 | sistema | T-050 | criacao | achado em T-050: modulo auditoria_classificacao_quadratica_c4_gamma ausente do bundle e das exclusoes | 4b0a1e5e69aa |
| 2 | 2026-08-16 | arquiteto | manual | correcao | corpo preenchido por agente-1 (revisor-critico de T-050): defeito encaminhado de outbox/propostas.md; classe divergencia-nao-comparada e rota para montador-contexto declaradas na criacao | 7052bc91cdb8 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 57974ae3e1af |
| 4 | 2026-08-30 | sistema | oportunidades.js encerrar | reclassificacao | A montagem agora descobre dependencias estaticas CommonJS, ESM e Python. O plan inclui o fecho transitivo, inclusive modulo legado sem research-meta; o build de manifesto manual compara imports contra Arquivos e Exclusoes e falha CONTEXT_UNRESOLVED se houver omissao. A regressao OP-117 reproduz o import de auditoria_classificacao_quadratica_c4_gamma: omissao falha e inclusao congela o modulo. | 64a083f183f2 |
