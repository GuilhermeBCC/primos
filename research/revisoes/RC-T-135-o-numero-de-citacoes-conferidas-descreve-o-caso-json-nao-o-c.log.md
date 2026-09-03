---
id: research.historico.revisoes-rc-t-135-o-numero-de-citacoes-conferidas-descreve-o-caso-json-nao-o-c
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-135-o-numero-de-citacoes-conferidas-descreve-o-caso-json-nao-o-c.md
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# Histórico — RC-T-135-o-numero-de-citacoes-conferidas-descreve-o-caso-json-nao-o-c.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-31 | revisor-critico | revisao critica avulsa | criacao | parecer RC-T-135 criado para T-135 por agente-1 | 3f4a0f18285e |
| 2 | 2026-08-31 | revisor-critico | T-135 | correcao | parecer preenchido: 1 bloqueante, 2 maiores, 2 menores, explicacao rival e decisao das propostas | 751b35164497 |
| 3 | 2026-08-31 | revisor-critico | T-135 | correcao | nota de reprodutibilidade: medicoes decisivas repetidas contra o motor.py committado, e ausencia do caso de C-074 reconferida | 0bf45a046c31 |
| 4 | 2026-09-03T19:42:56-03:00 | revisor-critico | parecer resolvida por agente-1 | extensao | O conserto do achado 1 (bloqueante) entrou em motor.py sob OP-553: resumo() agora conta as referencias 'citation:' do CAMINHO certificado e o driver imprime as duas grandezas separadas ('N conferida(s) na ENTRADA, M no CAMINHO certificado'), com 'no_caminho' gravado tambem em resumo.json. Remedi hoje contra a arvore viva o mesmo caso.json adversarial do parecer — 1 metodo alcancavel com evidencia inventada, 2 inalcancaveis com citacao valida — e a saida devolve '2 conferida(s) na ENTRADA, 0 no CAMINHO certificado', com resumo.json trazendo conferidas=2, no_caminho=0: o numero inflacionavel de fora deixou de ficar colado ao veredito sem contraste. Os achados 2 (prosa da §7 afirma que caso com citacao inventada nao roda, e ele roda) e 3 (linha C-074 da tabela §2 sem artefato regeneravel) continuam de pe, ambos 'maior' e nenhum bloqueante; para nao morrerem dentro do parecer fechado, foram registrados como OP-584 e OP-585 com a medicao reconferida hoje. | 3fcda78c76a8 |
