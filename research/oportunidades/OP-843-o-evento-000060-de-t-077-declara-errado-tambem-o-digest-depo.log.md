---
id: research.historico.oportunidades-op-843-o-evento-000060-de-t-077-declara-errado-tambem-o-digest-depo
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-843-o-evento-000060-de-t-077-declara-errado-tambem-o-digest-depo.md
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# Histórico — OP-843-o-evento-000060-de-t-077-declara-errado-tambem-o-digest-depo.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-05 | sistema | T-077 | criacao | achado em T-077: o evento 000060 de T-077 declara errado tambem o digest 'depois' de propostas.md (d22f80c0, contra 2a2e8f0d medido em 6c6e575e), e OP-734 atribui essa divergencia so a reescrita posterior por propor.js confirmar | d8f91e369005 |
| 2 | 2026-10-05 | sub-agente-3-z | T-077 | correcao | corpo preenchido com a medicao conferida (sha256 do blob em 6c6e575e), criterio de morte e busca de duplicata, que o criar deixa em branco | 0763b75e77b4 |
| 3 | 2026-12-09 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-077/outbox/resultado.md — revisor-integrador-enc-1209-A: artefato produzido por agente-4 (executor da 10a passagem de T-077, eventos 000067-000069). Reconferi no ato: git show 6c6e575e:research/tarefas/T-077/outbox/propostas.md \| sha256sum -> 2a2e8f0d... (nao d22f80c0...); git show 9c8c86e6:... \| sha256sum -> e71765e6... (o antes declarado confere); grep -n d22f80c0 research/tarefas/T-077/eventos/000060-tarefa-transicao.md -> linha 18 (declara d22f80c0); variantes CRLF e sem LF final do blob 6c6e575e -> 1cc9aa53 e 79fe4cb9, nenhuma d22f80c0; os 3 commits que tocaram propostas.md tem digests distintos de d22f80c0 (contagem de d22f80c0 = 0). Criterio de morte da OP nao disparou e o fato esta registrado em errata datada em resultado.md l.558-559 e tabela l.586. Mecanismo geral (ferramenta conferir digest em motivo) nao e pedido pela OP. | a869dc1636f0 |
| 4 | 2026-12-10 | agente-cientifico | pendencias da revisao das OPs 2026-12-10 | correcao | correcao do motivo do encerramento: o texto diz 'os 3 commits que tocaram propostas.md', e esse numero nao foi contado pelo encerrador; git log lista 8 commits que tocaram o arquivo e a contagem de d22f80c0 sobre todos eles deu 0 (relato do proprio integrador, revisor-integrador-enc-1209-A). A conclusao do encerramento nao muda. | a869dc1636f0 |
