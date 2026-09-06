---
id: research.historico.revisoes-rc-t-148-r2-a-reentrega-conserta-os-quatro-achados-de-rc-t-148-e-a-diver
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-148-r2-a-reentrega-conserta-os-quatro-achados-de-rc-t-148-e-a-diver.md
criado_em: 2026-09-04T17:31:41-03:00
atualizado_em: 2026-09-04T17:31:41-03:00
---

# Histórico — RC-T-148-r2-a-reentrega-conserta-os-quatro-achados-de-rc-t-148-e-a-diver.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-04T17:31:41-03:00 | revisor-critico | revisao de merito da reentrega de T-148 (evento 000013), agente-1 | criacao | parecer RC-T-148-r2 criado para T-148 por agente-1 | f30f17ea5c88 |
| 2 | 2026-09-04 | revisor-critico | revisao de merito da reentrega de T-148, agente-1 | extensao | o parecer nasceu como esqueleto vazio; este e o corpo medido — contrato e execucao, os quatro achados menores, o veredito da divergencia da secao 8 e a exclusao das tres explicacoes rivais | c0fd9d6db75a |
| 3 | 2026-09-06T10:21:05-03:00 | revisor-critico | parecer resolvida por agente-1 | extensao | Os quatro achados cairam na terceira volta (evento 000019, sub-agente-3-i), e reconferi cada um por caminho proprio antes de assinar. Achado 1 (bundle_id inexistente): a linha 11 de outbox/resultado.md declara agora bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018, e minha propria varredura sobre os sete caminhos do bundle devolve 12 linhas em 6 arquivos com esse unico id e zero ocorrencias de eb1ca800. Achado 2 (gamma_1/k >= 3,5337 falso): a linha 415 publica 3,5336, e refiz em python nas duas leituras de gamma_1 — 14,1347/4 = 3,533675 e 14,134725141734693/4 = 3,533681285433673, ambas >= 3,5336 e ambas < 3,5337; k=4 e o minimo da faixa, entao o piso vale nos tres k. Achado 3 (contagem 'dois precedentes'): grep devolve duas ocorrencias e as duas dizem 'ao menos dois'; nenhuma forma antiga sobrevive em voz assertiva, e reparsei o campo raizes de portao-precedencia.json confirmando cinco raizes e nenhuma sob artigos/. Achado 4 ('661 -> 816 linhas', sendo 833): a errata esta na nova secao 13.3 e no motivo do evento 000019, e conferi pelo blob que o objeto pinado por 854f3dcaed0ea48a tem exatamente 833 linhas. O artefato mudou de fato (854f3dca -> 81abba6a, 103 insercoes e 7 remocoes, um unico arquivo por git diff), entao este NAO e o caso que OP-582 mede — resolver diz a verdade e nao o contrario do rotulo da porta. Os achados novos que encontrei nesta passagem sao quatro, todos menor, e vivem em RC-T-148-r3, nao aqui. | 455215565bf3 |
