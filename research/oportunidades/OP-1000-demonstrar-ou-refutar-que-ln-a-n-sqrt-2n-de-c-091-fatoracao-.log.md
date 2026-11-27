---
id: research.historico.oportunidades-op-1000-demonstrar-ou-refutar-que-ln-a-n-sqrt-2n-de-c-091-fatoracao-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-1000-demonstrar-ou-refutar-que-ln-a-n-sqrt-2n-de-c-091-fatoracao-.md
criado_em: 2026-11-24
atualizado_em: 2026-11-24
---

# Histórico — OP-1000-demonstrar-ou-refutar-que-ln-a-n-sqrt-2n-de-c-091-fatoracao-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-24 | sistema | T-299 (RC-T-299) | criacao | achado em T-299 (RC-T-299): Demonstrar ou refutar que ln A_n/sqrt(2n) de C-091 (fatoracao bipartida de binom(2n,n)) e a quantidade C(N) de P-007 para theta=1/2 | 00165085dfc7 |
| 2 | 2026-11-24 | revisor-critico | T-299 (RC-T-299) | extensao | corpo da oportunidade preenchido pelo critico apos aceitar a proposta do executor de T-299, com medicao e criterio de morte | 00165085dfc7 |
| 3 | 2026-11-24 | revisor-critico | T-299 (RC-T-299) | correcao | a entrada 2 anterior foi gravada antes de o corpo existir (fill falhou por barras colapsadas no shell); corpo agora de fato preenchido com oportunidade, motivo, custo, criterio de morte e busca de duplicata | 9589a8711874 |
| 4 | 2026-11-27 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-306/outbox/prova.md — integrador-t306: node research/tarefas/T-306/outbox/codigo/t306-medicao.js -> saida sha256 62343d09183b7547405fdd6225569fbf7cef21471ff1aac016c52fadf7c023dc igual ao registrado, diferenca ln A_n - sqrt(N) C(N) = 0 em 11 escalas; tarefas.js verify T-306 = concluida events 9; criterio de morte clausula 1 disparou (identidade definicional, vira nota, aplicada em C-113 linha 96 e C-091 linha 89); artefato produzido por executor-t306 | cfad39791abb |
| 5 | 2026-11-27 | revisor-integrador | T-307 | correcao | 2026-11-27, integrador-t307: encerrada a partir de aberta, aresta que a secao 5 de oportunidades.md nao escrevia; RC-T-307 achados 1 e 2 (nao ha comando aceitar; create nao liga OP a tarefa, Z-109) explicam por que o caminho aberta->aceita nao existia por ferramenta. Pela leitura C (OP-1018 Decisao, T-307 concluida) a aresta aberta->encerrada passou a ser escrita, so para revisor-integrador com as tres provas. Estado mantido, sem aceita retroativa. O rotulo continua lacuna de norma: o criterio de morte desta OP disparou e a leitura C nao resolve isso (revisor-integrador.md diz que a decisao do rotulo segue aberta). | cfad39791abb |
