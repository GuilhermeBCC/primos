---
id: research.historico.zeladoria-z-008-o-preflight-passou-com-4158-documentos-as-18-16z-e-falha-com
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-008-o-preflight-passou-com-4158-documentos-as-18-16z-e-falha-com.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — Z-008-o-preflight-passou-com-4158-documentos-as-18-16z-e-falha-com.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | sistema | T-107, rodada de revisor-critico de agente-2 | criacao | achado em T-107, rodada de revisor-critico de agente-2: o preflight passou com 4158 documentos as 18:16Z e falha com 10 erros as 18:37Z: research/ferramentas/harness/ e research/schemas/execucao.schema.md entraram sem research-meta, sem historico companheiro e com tipo_documento que validar.js nao conhece | 8f30fe172d72 |
| 2 | 2026-08-26 | revisor-critico | T-107 | correcao | o corpo do item nasce vazio no ato de criar e a fila de zeladoria nao e triavel sem 'O que esta errado' e 'O menor conserto': preenchi os dois com a saida literal dos dez erros de validar.js, a janela medida entre o preflight que passou as 18:16Z e o meu que falhou as 18:37Z, e a razao de promover em vez de resolver | ebb9bae678fa |
| 3 | 2026-08-26 | revisor-critico | T-107 | correcao | transcrever o wikilink quebrado de execucao.schema.md com os colchetes duplos fez validar.js acusar o mesmo erro NESTE arquivo, subindo o preflight de 10 para 11: citar wikilink quebrado dentro do item que o registra propaga o defeito, entao o caminho passa a ser citado sem colchetes e a armadilha fica escrita para quem for consertar | 858099e78ce7 |
