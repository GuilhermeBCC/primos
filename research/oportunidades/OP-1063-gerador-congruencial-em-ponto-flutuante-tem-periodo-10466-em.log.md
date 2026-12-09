---
id: research.historico.oportunidades-op-1063-gerador-congruencial-em-ponto-flutuante-tem-periodo-10466-em
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-1063-gerador-congruencial-em-ponto-flutuante-tem-periodo-10466-em.md
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# Histórico — OP-1063-gerador-congruencial-em-ponto-flutuante-tem-periodo-10466-em.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-07 | sistema | revisão adversarial de teto-degeneracao-2026-12-07.md; período medido com detecção de ciclo (sementes 1, 2, 7, 12345) | criacao | achado em revisão adversarial de teto-degeneracao-2026-12-07.md; período medido com detecção de ciclo (sementes 1, 2, 7, 12345): Gerador congruencial em ponto flutuante tem período 10466 em 71 scripts do lab de clique | 212381173588 |
| 2 | 2026-12-09 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/labs/clique-maximo-espacos/triagem-gerador-op1063-2026-12-07.md — revisor-integrador-enc-1209-C (artefato produzido por arquiteto, em chat, 2026-12-07/08; encerrador distinto). Comandos meus, no ato: (1) script proprio em scratchpad (deteccao de ciclo por tabela hash sobre f(s)=(s*1103515245+12345)%2147483648 em Number): sementes 1, 2, 7, 12345 -> periodo 10466 em todas (pre-periodos 689, 6805, 4004, 5938); (2) grep -l -E 1103515245 experimentos/*.js \| wc -l -> 71 (de 305 .js hoje; a OP dizia 299); (3) node experimentos/op1063/densidade.js 200 -> vies reproduz: G(300,0.5) antigo z=59.3 densidade 0.5099 contra mulberry32 z=0.2 0.5000; G(40,*) \|z\|<=1.4 nos dois; G(100,0.9) antigo z=-10.3; (4) node experimentos/op1063/confere-troca.js -> 'resto total nos 22: 0'; (5) grep em experimentos/op1063/postos.saida.txt -> G(n,p) n>=146 z=6.6 t por linha 5.5 t por script 4.0, 9 de 10 scripts acima de 2,5; (6) grep -n 'OP-1063' nos seis relatorios e tail dos .log.md: notas datadas 2026-12-08 existem em relatorio-2026-10-29, regras-de-exclusao, motzkin-straus-ordem-2026-11-03, matriz-arvore-2026-11-30, aglomerados-log-2026-11-30, contador-aglomerados-2026-12-01, cada uma com entrada de historico. A pergunta da OP (mudou algum numero citado alem da variacao entre sementes?) esta respondida com comando: sim, sistematicamente em G(n,p) com n>=146 e p<=0,7; o criterio de morte (nenhuma mudanca -> sem efeito) NAO dispara, e por isso a OP nao fecha como sem efeito, e sim por resolucao do caminho que o proprio corpo da OP descreve (cada relatorio que cita numero sorteado 'regenerado ou anotado', §2.4): 22 scripts da classe A regenerados em 3 sementes, seis relatorios anotados sem reescrever o texto antigo, e regra para medicao nova (mulberry32, mais de uma semente, n>=100). Decisao 'scripts ficam como estao' fecha a OP porque os numeros registrados continuam reproduziveis e agora sinalizados; nao e correcao do gerador. Limites declarados no §5 do artefato e que permanecem: rascunho R1; classe B (37 scripts) so extrapolada, nao regenerada; papel da repeticao de padrao separado do vies de densidade nao medido; X10 (11662385 contra 9664433) nao conferido; nao rodei regenera.js (dura ate 20 min por rodada) e portanto nao reconferi a tabela §3.3 linha a linha. Encerrar OP nao e promocao ao canonico; a barra 2.5 nao se aplica. | 7f87073af7a4 |
