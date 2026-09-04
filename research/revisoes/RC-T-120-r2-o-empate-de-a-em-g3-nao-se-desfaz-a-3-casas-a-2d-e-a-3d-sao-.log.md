---
id: research.historico.revisoes-rc-t-120-r2-o-empate-de-a-em-g3-nao-se-desfaz-a-3-casas-a-2d-e-a-3d-sao-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-120-r2-o-empate-de-a-em-g3-nao-se-desfaz-a-3-casas-a-2d-e-a-3d-sao-.md
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Histórico — RC-T-120-r2-o-empate-de-a-em-g3-nao-se-desfaz-a-3-casas-a-2d-e-a-3d-sao-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-31 | revisor-critico | revisao critica de merito de T-120, segunda passagem | criacao | parecer RC-T-120-r2 criado para T-120 por agente-3 | 13bbe25e81f6 |
| 2 | 2026-08-31 | revisor-critico | T-120 | extensao | a ferramenta cria o parecer so com o esqueleto; o corpo (contrato, tres achados, explicacao rival, o que nao caiu e oportunidades) foi preenchido no mesmo ato, com a reproducao byte a byte da execucao e a conferencia do bloco G3 contra o corpo congelado de outbox/tabelas/medicao.txt | c3209f862e80 |
| 3 | 2026-09-03T23:00:12-03:00 | revisor-critico | parecer resolvida por agente-3 | extensao | conserto entrou e eu o conferi na entrega do evento 000025 (executor agente-2; eu nao executei). O achado media que a secao 4.1 afirmava 'a 3 casas o empate se desfaz' enquanto a tabela da mesma secao publicava A(2d) = A(3d) = 608,8795. Hoje: o titulo da 4.1 diz 'o piso ENGROSSANDO um empate que ja existia' (resultado.md:418); a prosa diz 'o empate nao se desfaz: ele encolhe de 3 para 2 membros' (:427); a igualdade estrita esta publicada como 608,8795180722891 (:430); e a estrutura exportada da secao 10, que era a consequencia que eu apontava, foi corrigida de 'a quantizacao fabrica empates que o refinamento resolve' para 'a quantizacao ENGROSSA um empate que tem nucleo exato' (:164). Reconferi os numeros na saida bruta, que reproduz byte a byte (diff vazio, exit 0, 728 linhas): 50,537/0,083 = 608,8795180722891 para W=2 e W=3, e 50,537/0,095 = 531,9684210526316 para W=1. Fecho o parecer que eu mesmo escrevi (papel secao 13) | bc6a19a2d070 |
