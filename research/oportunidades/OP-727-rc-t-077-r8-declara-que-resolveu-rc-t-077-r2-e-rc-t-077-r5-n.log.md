---
id: research.historico.oportunidades-op-727-rc-t-077-r8-declara-que-resolveu-rc-t-077-r2-e-rc-t-077-r5-n
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-727-rc-t-077-r8-declara-que-resolveu-rc-t-077-r2-e-rc-t-077-r5-n.md
criado_em: 2026-09-11
atualizado_em: 2026-09-11
---

# Histórico — OP-727-rc-t-077-r8-declara-que-resolveu-rc-t-077-r2-e-rc-t-077-r5-n.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-11 | sistema | T-077, rodada de sub-agente-1-am (revisor-critico, em_revisao), 2026-09-11 | criacao | achado em T-077, rodada de sub-agente-1-am (revisor-critico, em_revisao), 2026-09-11: RC-T-077-r8 declara que resolveu RC-T-077-r2 e RC-T-077-r5 na propria rodada, e os dois seguem estado aberta no disco, sem entrada de resolucao no historico .log.md: o revisao-critica.js resolver nao foi executado, e quem ler a lista de pareceres abertos de T-077 pelo corpo de r8 contara dois a menos | acbee0f589c7 |
| 2 | 2026-09-11 | revisor-critico | T-077 | extensao | corpo preenchido por sub-agente-1-am na mesma rodada da criacao: oportunidade, por que vale, custo, criterio de morte e busca de duplicata | 262c68122c97 |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador: RC-T-077-r8 declara resolvidos r2 e r5 sem o ato; conferencia cabe ao revisor-critico na reentrega de T-077 | 5231d48dcaac |
| 4 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/revisoes/RC-T-077-r2-a-frase-que-sustenta-o-veredito-negativo-repousa-num-agregad.md — revisor-integrador-enc-1210-C: grep -E '^(estado\|ator\|severidade):' em RC-T-077-r2, r5 e r8 -> estado: resolvida nos tres (r2 ator sub-agente-2-k, r5 sub-agente-1-af, r8 sub-agente-3-r); os .log.md de r2 e r5 trazem a entrada 3 de 2026-10-05T23:10:38-03:00 (resolvida por sub-agente-3-z, motivo com grep -n -F contra resultado.md@a4850082). O estado gravado e a narrativa de r8 deixaram de divergir, pelo caminho normal do revisao-critica.js (criterio de morte da OP nao disparou). O mecanismo geral (comparar corpo com estado) fica com OP-619, fora desta OP. Artefato produzido por sub-agente-3-z (revisor-critico); encerrador distinto. | b5a3b8250452 |
