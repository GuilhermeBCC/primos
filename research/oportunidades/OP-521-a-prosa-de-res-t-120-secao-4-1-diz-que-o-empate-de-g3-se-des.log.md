---
id: research.historico.oportunidades-op-521-a-prosa-de-res-t-120-secao-4-1-diz-que-o-empate-de-g3-se-des
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-521-a-prosa-de-res-t-120-secao-4-1-diz-que-o-empate-de-g3-se-des.md
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Histórico — OP-521-a-prosa-de-res-t-120-secao-4-1-diz-que-o-empate-de-g3-se-des.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-31 | sistema | T-123 | criacao | achado em T-123: a prosa de RES-T-120 secao 4.1 diz que o empate de G3 se desfaz a 3 casas e a tabela da mesma secao publica A(2d)=A(3d)=608,8795 | a2af9e2c3865 |
| 2 | 2026-08-31 | revisor-critico | T-123 | extensao | a ferramenta cria a oportunidade so com o esqueleto; o corpo (enunciado, por que vale, custo, criterio de morte e busca de duplicata) foi preenchido no mesmo ato, com a conferencia contra o corpo congelado de RES-T-120 secao 4.1 | 0bcee5b231db |
| 3 | 2026-09-01 | planejador | triagem de fila, 2026-09-01 | correcao | sincroniza digest do historico apos edicao da secao Decisao na triagem de 2026-09-01 | dee00f6c9eb5 |
| 4 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-120/outbox/resultado.md — revisor-integrador-enc-1210-B: (a) leitura de research/tarefas/T-120/outbox/tabelas/medicao.txt linhas de W=2 e W=3 (script awk proprio): max 50.537 e min 0.083 nas duas, A P2 = 608.8795 nas duas; node -e 'const a=50.537/0.083; a===50.537/0.083' -> 608.8795180722891 true => A(2d)=A(3d) em precisao cheia, o criterio de morte da OP (A(2d)!=A(3d)) NAO disparou e a divergencia era real; (b) grep -n 'se desfaz' research/tarefas/T-120/outbox/resultado.md -> so a linha 229 (tabela de erratas) e a 668 (errata de reentrega) citam a frase antiga, e §4.1 (linha 637) agora diz 'a 3 casas o empate nao se desfaz: ele encolhe de tres membros para dois', com A(2d)===A(3d)=608,8795180722891; nenhum numero de tabela mudou. Reentrega de T-120 consertou a frase (execucao agente-2); T-120 esta terminal (falhou, evento final por sub-agente-3-h), nenhuma tarefa derivada em curso. Artefato produzido por agente-2; encerrador distinto. | b2e64d90d5df |
