---
id: research.historico.oportunidades-op-109-med-c108-troca-a-celula-de-evidencia-de-um-claim-confirmado-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-109-med-c108-troca-a-celula-de-evidencia-de-um-claim-confirmado-.md
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# Histórico — OP-109-med-c108-troca-a-celula-de-evidencia-de-um-claim-confirmado-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-16 | sistema | T-043 (agente-1, montador-contexto) | criacao | achado em T-043 (agente-1, montador-contexto): MED-C108 troca a celula de Evidencia de um claim confirmado com 9 escalas medidas em 794 s, e o programa que as produziu nao esta no repositorio: a verificacao tem de reimplementar o metodo a partir de prosa | 534f2025dd71 |
| 2 | 2026-08-16 | montador-contexto | T-043 | correcao | corpo preenchido na criacao: medicao, custo, criterio de morte e busca de duplicata | 5537d5d24e81 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | d5267e949282 |
| 4 | 2026-08-30 | sistema | oportunidades.js encerrar | reclassificacao | O criterio de morte confirmou ocorrencia unica entre as medicoes computacionais externas dedicadas: MED-C081 e MED-C093 publicam programa/caminho e comando; MED-C108 era a excecao. O item pontual foi corrigido sem inventar o gerador: MED-C108 declara gerador_original ausente, aponta a reproducao independente revisada de T-043 e registra que ela nao e o programa original e que duas linhas estavam um primo alem do corte. O revisor-integrador agora exige programa/comando/entrada/saida independentemente de o documento ser rotulado avaliacao.auditoria. Regressao OP-109 passou. | d429053a605c |
