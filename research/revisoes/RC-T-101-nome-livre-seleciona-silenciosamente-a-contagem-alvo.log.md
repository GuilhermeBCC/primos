---
id: research.historico.revisoes-rc-t-101-nome-livre-seleciona-silenciosamente-a-contagem-alvo
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-101-nome-livre-seleciona-silenciosamente-a-contagem-alvo.md
criado_em: 2026-08-24
atualizado_em: 2026-08-31
---

# Histórico — RC-T-101-nome-livre-seleciona-silenciosamente-a-contagem-alvo.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-24 | revisor-critico | T-101 | criacao | Parecer adversarial da T-101 registra que renomear formula identica troca silenciosamente a coluna confrontada e bloqueia a interface parametrizavel. | 912e1d50f689 |
| 2 | 2026-08-25 | revisor-critico | parecer resolvida por agente-3 | extensao | Causa medida como ausente no artefato entregue (sha256 d9ece5fe...bcc8d443): target validado em c3\|c4 e unico seletor da coluna (:61-62, :252), name sem leitura fora do console.log de rotulo, countOk e allCounts inexistentes (grep -cE devolve 0). Matriz de 7 execucoes: name c3/renamed/c4 com target=c3 dao exit=0; target=c4 com a formula de c3 da exit=2; target ausente/c5/nao-string/C3 dao exit=1. Regressao exit=0 em 1,132 s com ground_truth_GF9, 8/8 contagens e as duas linhas controle_renomeacao PASSOU. Parecer da rodada nova em RC-T-101-r2 (menor). Divergencia de rotulos deste parecer (q=25,49,121 contra os medidos 25,169,289) registrada em OP-416. | 01c14b4c2adc |
| 3 | 2026-08-31 | arquiteto | OP-416 | correcao | a versao original trocou 169 e 289 por 49 e 121 ao nomear os tres corpos de representacao multipla; a nota posterior corrige os rotulos para 25,169,289 e declara que a correcao nao altera os dois achados nem o estado resolvido | 978c048128fe |
