---
id: research.historico.oportunidades-op-161-nenhum-dos-seis-scripts-de-kummer-calcula-um-coeficiente-bin
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-161-nenhum-dos-seis-scripts-de-kummer-calcula-um-coeficiente-bin.md
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Histórico — OP-161-nenhum-dos-seis-scripts-de-kummer-calcula-um-coeficiente-bin.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-18 | sistema | T-060 | criacao | achado em T-060: nenhum dos seis scripts de Kummer calcula um coeficiente binomial no lado medido, mas tres Rotas descrevem a forca bruta como verificacao de divisibilidade de cada coeficiente | 2c3b3cf3800f |
| 2 | 2026-08-18 | revisor-critico | T-060 | correcao | corpo preenchido por agente-2 no encaminhamento das propostas de T-060 (parecer RC-T-060): medicao regenerada do disco, criterio de morte e busca de duplicata escritos | 5cedd096d0eb |
| 3 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Conserto textual toca fontes-legadas/ (ex-obsidian/), o proprio documento declara ato do dono; medicao ja feita por T-062 (concluida). | df02e829214a |
| 4 | 2026-08-31 | planejador | conferencia externa da varredura de 2026-08-31 | reclassificacao | reclassificacao de recusada para aceita: bloqueio e governanca real (escrita em fontes-legadas e exclusiva do dono, PAPEIS.md par.7), nao falta de vaga | 12a3283ff283 |
| 5 | 2026-12-10 | planejador | oportunidades.js arquivar | reclassificacao | Alvo deixou de existir: os scripts 12_kummer_single_carry.py a 17_kummer_asymptotic_valuation.py e as Rotas 18, 19 e 20 que descrevem a forca bruta como verificacao de divisibilidade sairam com legacy/ (commit 329f324e, 2026-08-26); o preprint vivo 24 nao repete a descricao (grep -c -i -E devolve 0). Reexecutar: git ls-files \| grep -v -E '^research/(tarefas\|oportunidades\|revisoes\|avaliacoes)/' \| grep -c -i -E '(12_kummer_single_carry\|13_kummer_general_carry\|14_kummer_row_carry\|15_kummer_valuation_sum\|16_kummer_cumulative_valuation\|17_kummer_asymptotic_valuation\|18_Rota_Teorema_Carry_Linha\|19_Rota_Teorema_Soma_Valoracoes_Kummer\|20_Rota_Teorema_Valoracao_Acumulada)' devolve 0 (controle: o mesmo comando com 24_Rota_Fatoracao_Central_Kummer_Preprint devolve 1). Prova completa: bash research/tarefas/T-329/outbox/codigo/verificar.sh (secao OP-161). | 03134bc09afe |
