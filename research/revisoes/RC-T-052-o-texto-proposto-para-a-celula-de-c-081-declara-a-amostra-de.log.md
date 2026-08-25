---
id: research.historico.revisoes-rc-t-052-o-texto-proposto-para-a-celula-de-c-081-declara-a-amostra-de
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-052-o-texto-proposto-para-a-celula-de-c-081-declara-a-amostra-de.md
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# Histórico — RC-T-052-o-texto-proposto-para-a-celula-de-c-081-declara-a-amostra-de.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-21 | arquiteto | manual | criacao | parecer de merito da rodada 2 de T-052, emitido por agente-3 apos reproduzir a medicao do zero | ed5dc2777f13 |
| 2 | 2026-08-21 | arquiteto | manual | correcao | id corrigido de RC-T-052 para RC-T-052-r2: revisao-critica.js criar deriva o id do alvo e colide com o parecer da rodada anterior | f2c1c13d84df |
| 3 | 2026-08-25 | revisor-critico | parecer resolvida por agente-2 | extensao | Achado 1 sanado, medido nas duas ocorrencias que o parecer nomeou. Commit 3965756 (rodada 3, agente-1) muda 2 linhas de outbox/resultado.md e nada mais: a linha 240 (campo Claim da secao 6) passa a ler 'sobre os 95 primos, 13 <= p <= 1201, cresce de 1,4123 (p <= 557, n=47) para 1,6872 (p >= 569, n=48), e sobre os 116 passa de 2 em p=1289 e p=1481', e a linha 206 (nota de contestacao da secao 4.4) passa a ler 'sobre os 95 primos, 13 <= p <= 1201, cresce de 1,4123 (n=47, p <= 557) para 1,6872 (n=48, p >= 569) entre as metades, e sobre os 116 medidos chega a 2,0945 em p=1289'. As duas pecas agora declaram por estatistica a amostra de que ela e, e atribuem aos 116 so o que o proprio parecer mediu como sendo dos 116. Os rotulos n=47/n=48 conferem contra a tabela dos 9 numeros da secao 2.2 da propria entrega e contra a tabela do achado 1. Nenhuma medicao refeita e nenhum valor alterado, como o menor conserto pedia: git show --stat 3965756 da 2 insercoes e 2 delecoes em resultado.md. Segue aberta OP-334, que carregou a medicao para fora da pasta. | 455669d215f3 |
