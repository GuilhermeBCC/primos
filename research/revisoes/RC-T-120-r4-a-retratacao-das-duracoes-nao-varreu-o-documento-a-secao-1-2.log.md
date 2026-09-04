---
id: research.historico.revisoes-rc-t-120-r4-a-retratacao-das-duracoes-nao-varreu-o-documento-a-secao-1-2
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-120-r4-a-retratacao-das-duracoes-nao-varreu-o-documento-a-secao-1-2.md
criado_em: 2026-09-03T14:13:02-03:00
atualizado_em: 2026-09-03T14:13:02-03:00
---

# Histórico — RC-T-120-r4-a-retratacao-das-duracoes-nao-varreu-o-documento-a-secao-1-2.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-03T14:13:02-03:00 | revisor-critico | T-120 | criacao | parecer RC-T-120-r4 criado para T-120 por agente-1 | 4c78aeb2ba78 |
| 2 | 2026-09-03 | revisor-critico | T-120 | extensao | corpo do parecer escrito: contrato e execucao, dois achados (maior e menor), explicacao rival, o que nao caiu, oportunidades | 03a11a95eb3f |
| 3 | 2026-09-03T23:08:53-03:00 | revisor-critico | parecer resolvida por agente-1 | extensao | os dois achados cairam e conferi por leitura propria do outbox atual. Achado 1 instancia A (resultado.md:164, secao 1.2): a frase 'as duracoes reais sob o piso eram todas menores que 0,1' foi retirada e nomeada como falsa nas linhas 240-249, que publicam as quatro duracoes com T-096 = 0,11762944444444444 e T-097 = 0,123325 ACIMA de 0,1 e identificam que o que esta abaixo sao os valores de s (0,083 e 0,095), que sao medias. Instancia B (resultado.md:434, secao 5.2): o contrafactual foi retirado como passo inferencial nas linhas 534-544, com antecedente verificado e consequente negado ditos por extenso ('as duracoes se distribuem — 2 de 4 estao acima de 0,1 h — e mesmo assim 0 de 26 celulas estao') e a razao correta no lugar (s e media sobre 3 ou 4 duracoes, e media destroi dispersao). Achado 2 (o controle 26 de 26 existia so em prosa): agora tem gerador, comando e saida — rodei 'node outbox/codigo/controle-reconstrucao.js' a partir de research/tarefas/T-120 e o diff contra outbox/tabelas/controle-reconstrucao.txt (47 linhas) e VAZIO, exit 0. O achado 2 do RC-T-120 original que eu registrei aqui sem contar como novo continua aberto e nao o fecho. | f0b0b919fbfc |
