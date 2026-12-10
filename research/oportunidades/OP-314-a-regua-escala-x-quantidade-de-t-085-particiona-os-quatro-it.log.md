---
id: research.historico.oportunidades-op-314-a-regua-escala-x-quantidade-de-t-085-particiona-os-quatro-it
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-314-a-regua-escala-x-quantidade-de-t-085-particiona-os-quatro-it.md
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Histórico — OP-314-a-regua-escala-x-quantidade-de-t-085-particiona-os-quatro-it.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-20 | sistema | T-085, achado 1 bloqueante de RC-T-085 | criacao | achado em T-085, achado 1 bloqueante de RC-T-085: a regua escala x quantidade de T-085 particiona os quatro itens de :64-68 exatamente como 'tem linha na tabela de :47-48', e a secao 4 le essa particao como proveniencia: em :66 o par que faz o item passar esta na tabela e nao no item | 1cfa1710f647 |
| 2 | 2026-08-20 | revisor-critico | T-085 | extensao | preenchimento do corpo (Oportunidade, Por que vale, Custo estimado, Criterio de morte, Busca de duplicata) pelo revisor-critico que a criou: criar grava so front matter e titulo, e a fila e triada pelo corpo | 8cc84b5a2344 |
| 3 | 2026-08-31 | planejador | OP-314, triagem em 2026-08-31 | reclassificacao | triagem E1: conserto exige tarefa derivada, escolha explicitamente de quem monta | 9394b2f2adeb |
| 4 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-085/outbox/resultado.md — revisor-integrador-enc-1210-A: criterio de morte de OP-314 (regua e linha de :47-48 discordam, ou :66 fecha o par dentro do item) nao disparou; rota textual executada. Reconferido por mim: sed -n '47,48p;64,68p' resultados_m2_ec_2026-05-16.md -> item :66 traz so 'θ=1.5' e a escala 5.7M/quantidade esta na tabela :48; grep -n 'NAO DECIDIDA' e '### 4.3' em T-085/outbox/resultado.md -> secao 4.3 'As duas leituras rivais, nomeadas e nao decididas', veredito anterior retirado; saida_medicao.txt bloco :66 ':48 ... Nenhum'. Ressalva: node medicao.js nao reexecuta hoje (bundle/arquivos/legacy renomeado, ENOENT), entao a conferencia foi pelo documento e pela saida armazenada, que o integrador de T-085 reproduziu no evento 000018. Artefato produzido por agente-1 (rodada 2 de T-085); encerrador distinto. | 5a0c1c18bcbf |
