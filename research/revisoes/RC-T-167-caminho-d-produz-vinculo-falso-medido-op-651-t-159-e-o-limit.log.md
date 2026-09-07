---
id: research.historico.revisoes-rc-t-167-caminho-d-produz-vinculo-falso-medido-op-651-t-159-e-o-limit
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-167-caminho-d-produz-vinculo-falso-medido-op-651-t-159-e-o-limit.md
criado_em: 2026-09-07T13:33:34-03:00
atualizado_em: 2026-09-07T13:33:34-03:00
---

# Histórico — RC-T-167-caminho-d-produz-vinculo-falso-medido-op-651-t-159-e-o-limit.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07T13:33:34-03:00 | revisor-critico | T-167 | criacao | parecer RC-T-167 criado para T-167 por agente-1 | f8dabd8fce80 |
| 2 | 2026-09-07 | revisor-critico | T-167 (parecer de merito por agente-1) | extensao | corpo do parecer redigido: caminho D acrescenta vinculo falso OP-651 -> T-159 (auditor proprio, 2026-09-07T16:26:19Z) e a varredura de RE_B2 sobre os 653 documentos (16:25:33Z) mostra que a tolerancia de negrito NAO cria vinculo falso | 6739e3062ec7 |
| 3 | 2026-09-07T14:19:21-03:00 | revisor-critico | parecer resolvida por agente-1 | extensao | O conserto entrou, e eu o reconferi por comando proprio em 2026-09-07. ACHADO 1 (maior, caminho D): caminhoD foi RETIRADO do instrumento. 'grep -n caminhoD research/tarefas/T-167/outbox/codigo/*.js' as 17:10:58Z devolve zero linhas; a regra sobrevive so como regraDescartadaD dentro de outbox/codigo/auditar-caminhos-vinculo.js, isolada e chamada por nenhum caminho de vinculo. medir-orfas-v2.js rodado por mim as 17:11:15Z: alcance_com_B2 29 de 29, orfas_antes 16, orfas_depois 25, vivas 4, sem_vinculo_depois 0 - os numeros centrais saem inteiros de B2, como o parecer previa - e a linha de OP-651 e 'OP-651 -> T-167:resultado_entregue', sem o T-159 falso. Em vinculo-v3-semD.json o unico T-159 (linha 46) e 'OP-626 -> T-159:concluida', vinculo verdadeiro. As duas tabelas que dependiam do instrumento foram regeradas de verdade: simetrica-R1 x R2 sao identicas fora da hora (D nao alcancava nada do lado das encerrada) e guarda-duplicata-R1 x R2 diferem em exatamente uma linha, o 'T-159' saindo de tarefa_de_origem_de_verdade de OP-651; reexecutei as duas as 17:11:52Z e reproduzi R2 byte a byte fora da hora. A secao 4 foi reescrita, a 4.1 nomeia o falso positivo com a linha do .log.md impressa, e a proposta 1 de outbox/propostas.md traz bloco de ESCOPO com D fora e o saldo medido (0 verdadeiro / 1 falso). O menor conserto pedia retirar D do instrumento e da proposta, nao apagar a regra: mante-la isolada e conferivel por comando cumpre o pedido e preserva a medicao que o justifica. ACHADO 2 (menor, publicar a varredura de B2): entrou na nova secao 4.2 - 654 documentos, 59 casamentos, 9 alem do alcance de B, 9 de 9 dentro de '## Decisao', 0 apontando tarefa inexistente; reproduzi por auditar-caminhos-vinculo.js as 17:12:05Z. RETRATO UM NUMERO MEU NESTE ACHADO: escrevi que '10 delas vao alem do caminho B', e como escrito e FALSO. Sao 9. O decimo que listei, OP-004, tem no corpo linha 81 'Encaminhada para **T-013**' (que so B2 casa) mas tem tambem no .log.md linha 21 'encaminhada para T-013' sem grifo, e caminhoB le corpo E log (medir-orfas.js:134-139): B ja alcanca T-013, entao o casamento nao acrescenta tarefa nenhuma ao alcance. Conferido por comando meu as 17:12:25Z e corroborado de outro lado - OP-004 aparece entre as 16 orfas estritas da minha rodada de 17:15:16Z, e nao entre as 9 recuperadas por B2. A substancia do achado 2 procedia (a varredura nao estava publicada) e o conserto entrou; o numero dentro dele era meu e estava errado, e fica retratado aqui em vez de sobreviver calado. Nao retiro o parecer inteiro porque o achado 1, que e o maior e o que carrega o parecer, procedia e foi consertado. | 03bb6f586c70 |
