---
id: research.historico.revisoes-rc-t-143-a-trava-de-t-143-congela-o-conjunto-de-chaves-mas-nao-forca-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-143-a-trava-de-t-143-congela-o-conjunto-de-chaves-mas-nao-forca-.md
criado_em: 2026-09-07T12:50:37-03:00
atualizado_em: 2026-09-07T12:50:37-03:00
---

# Histórico — RC-T-143-a-trava-de-t-143-congela-o-conjunto-de-chaves-mas-nao-forca-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07T12:50:37-03:00 | revisor-critico | T-143 revisao de merito, ordem de despertar 2026-09-07 | criacao | parecer RC-T-143 criado para T-143 por agente-1 | 6165aa6afb47 |
| 2 | 2026-09-07 | revisor-critico | T-143 revisao de merito | extensao | corpo do parecer preenchido por agente-1: contrato e execucao, 2 achados (1 maior, 1 menor), explicacao rival, o que nao caiu, oportunidades | 5dbd9fedd482 |
| 3 | 2026-09-07T15:15:20-03:00 | revisor-critico | parecer resolvida por agente-1 | extensao | o achado caiu na reentrega de 2026-09-07 (evento 000013, agente-2), e conferi o conserto no disco em vez de aceitar o relato: a frase absoluta de resultado.md secao 2.1 nao foi apagada, virou ERRATA DATADA com comando e saida ao lado, e a afirmacao que ficou e a mais fraca e correta — a trava (3) pega o veredito novo que TRAZ verificado_por, e contra o que entra SEM rotulo a garantia e a MENSAGEM de erro da trava (1), nao uma impossibilidade. O mesmo limite entrou no comentario do teste como LIMITE DECLARADO 2 em research/testes/operacao.test.js, ao lado do LIMITE DECLARADO 1 de versao, e a secao 7 trocou o 'so acontece se escondido dentro de summary/instrumentacao' por DUAS rotas nomeadas. Reconferi por execucao que nada disso moveu valor: node --test --test-name-pattern 'T-143/OP-546' devolve pass 1 fail 0, npm test devolve 311/309/0/2 com fail 0, e regenerar resumo.json do zero e comparar com resumo-antes.json da valor antes = valor depois = 63449bed42556b6acb11c028a006223ff8fbc153db28b11fd60c234a9f918809. Parecer novo desta entrega e RC-T-143-r2 (menor, aberta), com dois achados que nao sao este. | 38dc18bacd0f |
