---
id: research.historico.oportunidades-op-420-a-divergencia-de-tarefa-sha256-que-op-157-mede-como-silencio
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-420-a-divergencia-de-tarefa-sha256-que-op-157-mede-como-silencio.md
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# Histórico — OP-420-a-divergencia-de-tarefa-sha256-que-op-157-mede-como-silencio.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-25 | sistema | T-076 (montagem etapa 0, agente-cientifico, agente-2) | criacao | achado em T-076 (montagem etapa 0, agente-cientifico, agente-2): a divergencia de tarefa_sha256 que OP-157 mede como silenciosa BLOQUEIA na segunda volta: em T-076 o contexto_sha256 e exato e as 42/42 fontes congeladas conferem, o unico byte divergente e o atualizado_em que a propria transicao escreveu, e nao ha saida sem apagar o bundle porque plan e build recusam --output fora da pasta da tarefa | 65e9b382e07d |
| 2 | 2026-08-25 | agente-cientifico | T-076 (montagem etapa 0, agente-2) | correcao | corpo preenchido pelo agente-cientifico de T-076: tabela de integridade do bundle (contexto_sha256 exato, 42/42 fontes), diff de uma linha, a porta rodada de verdade com BUNDLE_NOT_READY e exit=1 sem consumir o degrau, as tres recusas de --output em montar-contexto.js, custo, criterio de morte e busca de duplicata sobre 13+4+2 arquivos rodada ANTES da criacao; o template so trazia placeholders | 6db0bc7694cb |
| 3 | 2026-08-26 | arquiteto | OP-157, OP-273 e OP-420 | correcao | segunda volta passou com bundle legado sem remontagem porque estado e data deixaram de contaminar o digest do contrato | 9313984b4574 |
